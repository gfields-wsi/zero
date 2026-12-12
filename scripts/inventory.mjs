import ts from 'typescript';
import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {assistantResponses} from '../src/assistantResponses.ts';
import {promptCards} from '../src/promptLibrary.ts';
import {auditDiscussionMessages} from '../src/auditTopic.ts';
import {reportMessages} from '../src/reportConversation.ts';
const literals=[];
for(const name of readdirSync('src').filter(n=>n.endsWith('.ts')&&n!=='index.ts')){
 const path='src/'+name;const source=ts.createSourceFile(path,readFileSync(path,'utf8'),ts.ScriptTarget.Latest,true);
 function visit(node){if(ts.isStringLiteral(node)||ts.isNoSubstitutionTemplateLiteral(node)||ts.isTemplateExpression(node)||ts.isRegularExpressionLiteral(node)){
  const pos=source.getLineAndCharacterOfPosition(node.getStart(source));literals.push({source:path,line:pos.line+1,kind:ts.SyntaxKind[node.kind],literal:node.getText(source),...('text' in node?{value:node.text}:{})});
 }ts.forEachChild(node,visit)}visit(source);
}
const cards=promptCards.map(c=>({...c,patterns:c.patterns.map(String)}));
const inventory={assistantResponses,promptCards:cards,auditDiscussionMessages,reportMessages,literals};
writeFileSync('docs/conversation-content.json',JSON.stringify(inventory,null,2)+'\n');
let md='# Conversation content inventory\n\nGenerated from current source by `pnpm inventory`. Exact authored content is retained, including input examples, regular-expression recognition patterns, responses, follow-ups, named/positional placeholders, fallback/repair entries, and inline routing literals. No entries are filtered out as obsolete or unreachable.\n\n';
md+='**WSI+ is the reference use case.** Applications adopting Zero must create or update their own input phrases and matching patterns, response strings, alternative responses, follow-ups, and fallbacks. See [Customize Zero for your application](CUSTOMIZATION.md). The inventory documents source content; editing this generated file does not change runtime behavior.\n\n';
md+='The machine-readable [complete inventory](conversation-content.json) contains '+assistantResponses.length+' assistant response entries, '+cards.length+' prompt cards, '+Object.keys(auditDiscussionMessages).length+' audit discussion templates, '+Object.keys(reportMessages).length+' report templates, and '+literals.length+' source literal/pattern entries. Literal entries include internal IDs, imports, matching fragments, and diagnostics as well as user-facing strings. Routing code remains authoritative for precedence and reachability.\n';
for(const c of cards)md+='\n## '+c.id+'\n\nInputs: '+c.examples.map(x=>JSON.stringify(x)).join(' · ')+'\n\nResponse: '+c.response+'\n\nFollow-up: '+(c.followup||'(empty)')+'\n'+(c.followups?'\nContextual follow-ups: '+JSON.stringify(c.followups)+'\n':'');
md+='\n## Fallbacks, templates, and inline strings\n\nAll assistant entries, report/audit templates, regular expressions, and source literals are included verbatim in the JSON inventory with source locations. Source files are copied without editorial rewriting; only audit transport/store code was removed.\n';
writeFileSync('docs/CONVERSATION-CONTENT.md',md);
console.log(JSON.stringify({assistantResponses:assistantResponses.length,promptCards:cards.length,auditTemplates:Object.keys(auditDiscussionMessages).length,reportTemplates:Object.keys(reportMessages).length,literals:literals.length}));
