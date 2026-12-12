import { auditDiscussionMessage } from './auditTopic.ts';
import { stripGreetingPrefix, isInformationalRequest, isAuditDecline, hasAuditExecutionIntent, hasUnresolvedWebsiteTarget } from './languageInput.ts';
import { assistantResponse } from './assistantResponses.ts';
export const AUDIT_STAGES = ['Checking website access','Reviewing pages','Running additional checks','Preparing findings','Generating report'] as const;
export type AuditRun = {
    id:string;customerId:string;site:string;startedAt:number;elapsedMs:number;
    status:'running'|'complete'|'partial'|'failed'|'stopped';
    stage?:number;pagesChecked?:number;requestedUrl?:string;reportUrl?:string;summary?:string;error?:string;limitations?:string[];
};
export function stageProgress(run:AuditRun,index:number):number {return run.status==='complete'||run.status==='partial'||index<(run.stage??0)?100:0;}
export function activeStage(run:AuditRun):number {return Math.min(AUDIT_STAGES.length-1,run.stage??0);}
/** Syntax guard only. The service independently checks DNS, access and redirects. */
export function isAuditUrl(value:string):boolean {
    if(!value||/[\s\\]/.test(value))return false;
    try {
        const u=new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(value)?value:'https://'+value);
        return ['http:','https:'].includes(u.protocol)&&!u.username&&!u.password&&
            (!u.port||u.port==='80'||u.port==='443')&&
            /^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i.test(u.hostname)&&
            !/\.(?:local|localhost|internal|invalid|test)$/i.test(u.hostname);
    }catch{return false;}
}

/** Keep an explicit URL's scheme, host and case-sensitive path when routing resolves its customer. */
export function requestedAuditUrl(request:string,fallback:string):string {
    const matches=request.match(/(?:https?:\/\/)?(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}(?::\d+)?(?:[/?#][^\s<>"',;)]*)?/gi)||[];
    const host=(v:string)=>{try{return new URL(/^https?:/i.test(v)?v:'https://'+v).hostname.toLowerCase().replace(/^www\./,'');}catch{return '';}};
    return matches.length===1?matches[0]:matches.find(m=>host(m)===host(fallback))||fallback;
}

export type AuditIntent = {
    kind: 'audit';
    customerId: string;
    site?: string;
    targets?: {customerId:string;site:string}[];
} | {
    kind: 'clarify';
    text: string;
    reason?: 'request' | 'target' | 'declined' | 'unsupported';
};
export type RoutingCustomer = {
    id: string;
    domain: string;
    name?: string;
    aliases?: readonly string[];
    domainAliases?: readonly string[];
};
function normalizeWords(value: string): string { return value.normalize('NFKD').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' '); }
function customerNames(customer: RoutingCustomer): string[] { return [...new Set([customer.name, customer.domain.split('.')[0], ...(customer.aliases || [])].filter((name): name is string => !!name).flatMap(name => { const normalized = normalizeWords(name); return [normalized, normalized.replaceAll(' ', '')]; }))]; }
/** Resolve the requested tool before interpreting remaining words as a site. */
export function unsupportedAuditType(text:string, customers:readonly RoutingCustomer[]=[]):string|undefined {
    // Strip URL tokens so their hostnames can never name a tool.
    const withoutUrls=stripGreetingPrefix(text).text.toLowerCase().replace(/https?:\/\/[^\s]+|\b(?:[a-z0-9-]+\.)+[a-z]{2,}(?:[/?#][^\s]*)?/gi,'');
    const action=withoutUrls.split(/\b(?:for|on|of)\b/)[0];
    const types:[string,string][]=[
        ['(?:agentic|ai)[ -]+commerce','Agentic Commerce Audit'],
        ['(?:e[ -]?commerce|commerce)','Commerce Audit'],
        ['(?:accessibility|wcag)','Accessibility Audit'],
        ['(?:cyber[ -]?security|security|penetration)','Security Audit'],
        ['(?:privacy|gdpr|compliance)','Compliance Audit'],
        ['(?:financial|finance|accounting)','Financial Audit'],
        ['(?:social[ -]+media|social)','Social Media Audit'],
        ['(?:ppc|paid[ -]+search|advertising|google ads)','Advertising Audit'],
        ['(?:conversion|cro)','Conversion Audit'],
        ['(?:email(?:[ -]+marketing)?)','Email Marketing Audit'],
        ['brand','Brand Audit'],['content','Content Audit'],['(?:ux|usability)','Usability Audit'],
    ];
    for(const [type,label] of types){
        if(new RegExp('\\b'+type+'\\s+(?:(?:readiness|performance|strategy)\\s+)?audits?\\b').test(action)||
           new RegExp('\\baudits?\\s+of\\s+(?:an?\\s+)?'+type+'\\b').test(withoutUrls))return label;
    }
    // An unfamiliar modifier before “audit” names a requested audit type,
    // not a target. Explicit for/on/of targets are parsed separately.
    const typed=action.match(/\b(?:run|conduct|perform|start|do)\s+(.+?)\s+audits?\b/);
    if(typed&&!isInformationalRequest(text)){
        let qualifier=normalizeWords(typed[1]);
        for(const customer of customers)for(const name of customerNames(customer))qualifier=(' '+qualifier+' ').replaceAll(' '+name+' ',' ').trim();
        qualifier=qualifier.replace(/\b(?:a|an|the|another|new|same|my|our|this|current|selected|customer|account|site|website|seo|search|engine|optimization|optimisation|technical|quick|full|complete|comprehensive|thorough|basic|detailed|please|me|us)\b/g,' ').replace(/\s+/g,' ').trim();
        if(qualifier)return qualifier.replace(/\b\w/g,char=>char.toUpperCase())+' Audit';
    }
}
export function parseAuditIntent(text: string, selectedId: string, customers: readonly RoutingCustomer[]): AuditIntent {
    const clean = stripGreetingPrefix(text).text.toLowerCase().replace(/\bas well as\b/g,'and').replace(/\s+to\s+(?:check|review|assess|inspect|find|identify|evaluate)\b[\s\S]*$/,'').replace(/\s+(?:including|covering|focusing on|for)\s+(?:duplicate content|broken links|structured data|schema markup|core web vitals|indexing|redirects?|redirect chains|internal links)\b[\s\S]*$/,'');
    const clarify = (message = assistantResponse('R033'), reason: 'request' | 'target' | 'declined' | 'unsupported' = 'request'): AuditIntent => ({ kind: 'clarify', text: message, reason });
    if (isAuditDecline(text)||/\b(?:cancel|stop|not now)\b/.test(clean))
        return clarify(assistantResponse('R031'), 'declined');
    const unsupported=unsupportedAuditType(text,customers);
    if(unsupported)return clarify(assistantResponse('R053',unsupported),'unsupported');
    if(isInformationalRequest(text))return clarify(assistantResponse('R033'));
    const domainPattern = /\b(?:https?:\/\/)?(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}(?=[:/#\s?!,;)'’]|$|\.(?:\s|$))(?::\d+)?(?:[/?#][^\s<>"',;)]*)?/gi;
    const matches = [...clean.matchAll(domainPattern)];
    const domains = matches.map(match => { try {
        return new URL(/^https?:/.test(match[0]) ? match[0] : 'https://' + match[0]).hostname.replace(/^www\./, '');
    }
    catch {
        return '';
    } });
    const targets = new Set<string>();
    const externalSites = new Set<string>();
    for (const domain of domains) {
        const customer = customers.find(c => [c.domain, ...(c.domainAliases || [])].some(base => domain === base || domain.endsWith('.' + base)));
        if (customer)
            targets.add(customer.id);
        else
            externalSites.add(domain);
    }
    const nonDomains = normalizeWords(clean.replace(domainPattern, ' '));
    for (const customer of customers) {
        const aliases = customerNames(customer);
        if (aliases.some(name => (' ' + nonDomains + ' ').includes(' ' + name + ' ')))
            targets.add(customer.id);
    }
    if(hasUnresolvedWebsiteTarget(text)&&!targets.size&&!externalSites.size)return clarify(auditDiscussionMessage('differentTarget'),'target');
    const bareUrl = matches.length > 0 && normalizeWords(clean.replace(domainPattern, ' ')) === '';
    const repeatIntent = /^(?:please\s+)?(?:(?:run|try|do|start)(?:\s+(?:it|that|this))?\s+(?:again|once more)|again)[.!?]*$/.test(clean);
    const intent = repeatIntent || (hasAuditExecutionIntent(text)&&(targets.size>0||externalSites.size>0||/\b(?:seo|search|website|site)\b/.test(clean))) || /\b(?:audits?|seo|scan|analy[sz]e|assess|evaluate)\b/.test(clean) || /\b(?:check|review|look at)\b/.test(clean) && (/\b(?:site|website|search|visibility|ranking|rankings|optimization|optimisation)\b/.test(clean) || targets.size > 0 || externalSites.size > 0);
    const namedSeoShortcut=/^seo\s+/.test(clean)&&customers.some(customer=>customerNames(customer).includes(normalizeWords(clean.replace(/^seo\s+/,''))));
    if ((!intent||(!hasAuditExecutionIntent(text)&&!namedSeoShortcut)) && !bareUrl)
        return clarify(assistantResponse('R033'));
    // Consume known names before validating leftover explicit targets; never drop an unknown second brand.
    let remainder = nonDomains.replace(/(\b(?:for|on|of)\s+)(.*)/,(_,prefix,target)=>prefix+target.replace(/\bnow\b/g,'targetwordnow'));
    const knownNames = customers.flatMap(customerNames).sort((a, b) => b.length - a.length);
    for (const name of knownNames)
        remainder = (' ' + remainder + ' ').replaceAll(' ' + name + ' ', ' ').trim();
    let unexplained = remainder.replace(/\b(?:i|we|us|am|m|d|will|like|want|need|to|have|get|give|looking|really|please|could|can|may|would|you|me|help|conduct|perform|run|start|an?|the|seo|audits?|scan|check|review|analyze|analyse|assess|evaluate|carry|out|mind|running|conducting|performing|starting|of|for|on|my|our|current|selected|this|site|website|customer|account|search|engine|optimization|optimisation|visibility|rankings?|again|another|new|now|thanks|same|that|one|once|more|try|do|it|and|also|then|with|look|at|its|s|quick|full|complete|comprehensive|thorough|basic|detailed|technical|find|identify|issues|problems|opportunities|recommendations|improvements|performance|content|links|structure|health|backlinks|generate|create|provide|send|report|reports|result|results|about|is|are|homepage|kick|off|scan|checkup|diagnostic|pull|right|too|both|spot|wins|fixing)\b/g, ' ').trim();
    unexplained=unexplained.replace(/\btargetwordnow\b/g,'now');
    if(unexplained&&(targets.size||externalSites.size)&&!/\b(?:and|also|plus)\b/.test(remainder))unexplained='';
    // Named customers and arbitrary websites are valid audit targets. No connection is required.
    const resolved = [...targets].map(id=>({customerId:id,site:customers.find(customer=>customer.id===id)!.domain}));
    externalSites.forEach(site=>resolved.push({customerId:selectedId,site}));
    if (unexplained) {
        const label=unexplained.replace(/\s+/g,' ').trim();
        const originalLabel=text.match(new RegExp(label.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i'))?.[0]||label;
        resolved.push({customerId:selectedId,site:originalLabel});
    }
    if (resolved.length>1)return {kind:'audit',customerId:selectedId,targets:resolved};
    if (resolved.length===1) {
        const target=resolved[0];
        return externalSites.has(target.site)||unexplained?{kind:'audit',customerId:target.customerId,site:target.site}:{kind:'audit',customerId:target.customerId};
    }
    return { kind: 'audit', customerId: selectedId };
}
