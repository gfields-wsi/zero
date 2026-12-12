# Conversation content inventory

Generated from current source by `pnpm inventory`. Exact authored content is retained, including input examples, regular-expression recognition patterns, responses, follow-ups, named/positional placeholders, fallback/repair entries, and inline routing literals. No entries are filtered out as obsolete or unreachable.

**WSI+ is the reference use case.** Applications adopting Zero must create or update their own input phrases and matching patterns, response strings, alternative responses, follow-ups, and fallbacks. See [Customize Zero for your application](CUSTOMIZATION.md). The inventory documents source content; editing this generated file does not change runtime behavior.

The machine-readable [complete inventory](conversation-content.json) contains 52 assistant response entries, 86 prompt cards, 8 audit discussion templates, 11 report templates, and 2293 source literal/pattern entries. Literal entries include internal IDs, imports, matching fragments, and diagnostics as well as user-facing strings. Routing code remains authoritative for precedence and reachability.

## connection

Inputs: "Is this working?" · "Can you see my message?" · "Can you hear me?"

Response: I can read your message. How can I help?

Follow-up: I’m here whenever you’re ready.

## orientation

Inputs: "I’m new here. Where do I start?" · "How do I use this?" · "Show me around"

Response: Welcome! You can describe what you’d like to achieve in the chat. The customer’s performance summary is on the right.

Follow-up: I’m ready to help with the first task you have in mind.

## prompting

Inputs: "What should I type?" · "Do I have to use special commands?" · "Can I talk normally?"

Response: There’s no special wording to learn. A goal and, when relevant, a customer or website give us a starting point. We can work out the details together.

Follow-up: For example, “Explain conversion rate” gives us a starting point.

## examples

Inputs: "Give me some examples" · "What questions can I ask?" · "Suggest some prompts"

Response: For example, “What does conversion rate mean?” gives us a starting point.

Follow-up: We can begin with what matters to you.

## identity

Inputs: "Are you a real person?" · "Are you a bot?" · "Are you human?"

Response: I’m WSI+, a digital marketing assistant rather than a person. I can help with questions and tasks in this workspace.

Follow-up: I’d be happy to help with the next step toward your goal.

## memory

Inputs: "Will you remember this?" · "Is my chat saved?" · "Do you remember me?"

Response: I remember our conversation during this session. Refreshing the page, resetting the workspace, or opening a new session clears it, including any questions awaiting an answer.

Follow-up: Our chat history isn’t saved in browser storage or sent to an LLM service.

## privacy

Inputs: "Where do my messages go?" · "Do you send my chat to an API?" · "Is this private?"

Response: Our chat runs in your browser and isn’t sent to an LLM service. Refreshing clears the conversation. Passwords and sensitive customer details aren’t needed here.

Follow-up: Reports and other links may open external pages, which have their own privacy practices.

## stop-help

Inputs: "How do I stop a task?" · "Can I pause and resume?" · "How can I cancel an audit?"

Response: The square Stop button or the message “stop” ends a running task. We can start a new task whenever you’re ready.

Follow-up: The stopped audit stays in our conversation, but it won’t produce a report.

## reset-help

Inputs: "How do I reset this?" · "Can we start over?" · "Clear the conversation"

Response: Refreshing the page starts a fresh session. Settings also has a Reset demo option. Both clear our conversation, task history, and unanswered questions.

Follow-up: The new session begins with Pela Case selected.

## repair

Inputs: "That is not what I meant" · "You misunderstood me" · "That makes no sense"

Response: Thanks for letting me know. What did you mean?

Follow-up: I may have misunderstood the goal. Could you rephrase it for me?

## limitations

Inputs: "Can you change my website?" · "Can you publish the fixes?" · "What can’t you do?"

Response: I can help you plan improvements and work through an audit. I can’t publish website changes or connect external accounts here.

Follow-up: What would you like us to work on?

## audit-value

Inputs: "Is an SEO audit worth it?" · "What would you review on pelacase.com?" · "What does checking Miik involve?"

Response: An audit helps us review crawling, analytics, site health, content, links, authority, and benchmarks.

Follow-up: (empty)

## seo-definition

Inputs: "What’s SEO?" · "What does SEO mean?" · "Explain search engine optimization"

Response: SEO means search engine optimization: helping search engines understand our pages so people can find useful content through search.

Follow-up: We can think about it in three parts: accessible pages, useful content, and a clear site structure.

## rankings

Inputs: "How can I improve my rankings?" · "How do we rank higher on Google?" · "Can you guarantee first place?"

Response: We can work on useful content, accessible pages, and clear navigation, but no one can guarantee a Google ranking. Which page matters most to you?

Follow-up: The audience and search query give us a useful starting point. We can then track the page’s usefulness and search performance over time.

## seo-timing

Inputs: "How long until SEO works?" · "When will rankings improve?" · "How quickly will Google see changes?"

Response: SEO changes take time to appear in search results, and there’s no fixed timeline. We can record what changed and compare results over time.

Follow-up: What changed?

## traffic-diagnosis

Inputs: "Why did my traffic fall yesterday?" · "What changed in my traffic?" · "Why am I losing organic visitors?"

Response: We can investigate together, but I’d need the underlying data to identify a cause. Let’s compare dates, channels, pages, and queries, then check tracking and indexing. When did the drop begin?

Follow-up: Comparing similar periods and separating search clicks from website sessions can help us distinguish changes in demand, visibility, and tracking.

## search-console

Inputs: "What is Google Search Console?" · "How is Search Console different from Analytics?" · "Where can I see search queries?"

Response: Search Console shows how your site appears in Google Search, including queries, clicks, impressions, and indexing. Analytics shows what visitors do on your site. Both can help us understand performance.

Follow-up: A page and date range in Search Console help us investigate search questions. Analytics helps with on-site activity and conversions.

## robots-sitemap

Inputs: "Do I need robots.txt or a sitemap?" · "Is robots.txt a sitemap?" · "What is the difference between robots and sitemaps?"

Response: They serve different purposes: robots.txt gives crawlers instructions about fetching URLs; a sitemap helps them discover important URLs. Neither guarantees indexing.

Follow-up: A page blocked from crawling can still be listed in search. Removing a page from results needs an appropriate indexing or access-control approach.

## robots

Inputs: "What is robots.txt?" · "Does robots.txt hide a page from Google?" · "How do crawlers use robots.txt?"

Response: robots.txt manages crawler access to URLs. It isn’t a reliable way to hide a page from search results or protect private content.

Follow-up: Private content needs access controls. A noindex rule is different from a robots.txt crawl block.

## sitemap

Inputs: "What is an XML sitemap?" · "Do sitemaps guarantee indexing?" · "How do I submit a sitemap?"

Response: A sitemap lists important URLs to help search engines discover them. It can be useful for large or hard-to-discover sites, but it doesn’t guarantee crawling, indexing, or rankings.

Follow-up: A sitemap works best when it contains the URLs we want indexed. Search Console provides submission and monitoring tools.

## canonical

Inputs: "Is a canonical the same as a redirect?" · "What is a canonical URL?" · "What should I do about duplicate URLs?"

Response: A canonical indicates a preferred URL among similar pages; a redirect sends people and crawlers to another URL. They aren’t interchangeable, and Google may choose a different canonical.

Follow-up: We should decide whether duplicate URLs need to remain accessible before choosing a canonical or redirect.

## indexing

Inputs: "Why isn’t my site on Google?" · "What is indexing?" · "My pages are not indexed"

Response: Crawling means discovering or fetching a page. Indexing means deciding whether to include it in the search index. We can use URL Inspection to check access, indexing rules, and Google’s reported status.

Follow-up: Which URL is missing? Even if Google can crawl a page, indexing isn’t guaranteed.

## backlinks

Inputs: "Should I buy backlinks?" · "What are backlinks?" · "How do I build links?"

Response: Backlinks are links from other sites. Useful content and legitimate relationships can attract them. Buying links to manipulate rankings can violate Google’s spam policies.

Follow-up: We can start by identifying resources our audience would genuinely want to reference.

## speed

Inputs: "What are Core Web Vitals?" · "Why is my website slow?" · "What do LCP INP and CLS mean?"

Response: Core Web Vitals measure loading, responsiveness, and visual stability: LCP, INP, and CLS. Let’s look at real-user measurements, where available, before choosing fixes.

Follow-up: Which page feels slow? Good scores can improve the experience, but they don’t guarantee search rankings.

## titles

Inputs: "How do I write page titles?" · "What is an SEO title tag?" · "Why did Google change my title?"

Response: A clear, concise title helps describe a page. Distinct pages benefit from distinct titles without keyword stuffing. Google may still display a different title in search.

Follow-up: What does the page offer its intended audience?

## descriptions

Inputs: "What is a meta description?" · "How do I write search snippets?" · "Does Google always use my description?"

Response: A meta description summarises a page. Google may use it in search results, but the snippet can change with the query. A specific, helpful description gives readers a clearer idea of the page.

Follow-up: Let’s describe the page’s value in plain language, without a list of repeated keywords.

## keywords

Inputs: "How do I choose keywords?" · "What is search intent?" · "How many keywords should I repeat?"

Response: Your audience’s questions and language give us a starting point. Relevant topics and clear answers are more useful than unnecessary keyword repetition.

Follow-up: Which product would you like us to focus on?

## local

Inputs: "How do I improve local SEO?" · "How do I show up on Google Maps?" · "What is Google Business Profile?"

Response: Let’s keep your Business Profile accurate and your location details clear on the website. Which location would you like us to focus on?

Follow-up: Local results depend on relevance, distance, and prominence. We can improve business information, but we can’t control a searcher’s location.

## seo-plan

Inputs: "How can I improve SEO?" · "What should we fix first for SEO?" · "Can you give me an SEO checklist?"

Response: Let’s check access and indexing first, followed by useful content and clear navigation. Which website should we focus on?

Follow-up: We should confirm each issue before making changes, then check whether those changes helped.

## marketing-goal

Inputs: "How do I make a digital marketing plan?" · "What should my marketing strategy be?" · "Which marketing channel should I choose?"

Response: Let’s start with the result you want. Then we can work through the audience, offer, budget, timeframe, and channels. What matters most right now?

Follow-up: A focused plan links one audience and offer to a measurable result. We don’t need every channel at once.

## paid-organic

Inputs: "What is paid versus organic traffic?" · "Is SEO the same as PPC?" · "Should I use ads or SEO?"

Response: Paid traffic comes from advertising; organic search traffic comes from unpaid search results. Their costs, timelines, and measurement differ. What’s your goal?

Follow-up: We can compare the outcomes of each channel. Clicks alone don’t tell us its business value.

## ctr

Inputs: "What does CTR mean?" · "How is click-through rate calculated?" · "Is a 2% CTR good?"

Response: CTR is clicks divided by impressions, expressed as a percentage. Whether it’s good depends on the channel, audience, and placement; there isn’t one universal benchmark.

Follow-up: For example: 20 clicks ÷ 1,000 impressions = 2% CTR.

## cpc

Inputs: "What is CPC?" · "How do I calculate cost per click?" · "Why is CPC different from CPA?"

Response: Average CPC is total click cost divided by clicks. CPA measures cost per conversion, so the two answer different questions.

Follow-up: A lower CPC isn’t automatically better if those clicks don’t support our goal.

## roas

Inputs: "What is ROAS?" · "Is ROAS the same as ROI?" · "How do I calculate return on ad spend?"

Response: ROAS compares attributed revenue with ad spend. ROI measures profit relative to the relevant costs. Neither tells the whole story without reliable attribution and a defined period.

Follow-up: For example, $500 in attributed revenue from $100 in ad spend is 5× ROAS. That figure doesn’t show profit.

## cpa

Inputs: "What is CPA?" · "What does customer acquisition cost mean?" · "How much does a lead cost?"

Response: CPA is advertising cost divided by measured conversions. Customer acquisition cost can include wider sales and marketing expenses. Let’s first define the result we want to measure.

Follow-up: Which outcome are we measuring?

## conversions

Inputs: "What is a conversion?" · "Why do clicks not become sales?" · "How do I improve conversion rate?"

Response: A conversion is a useful action, such as a purchase or enquiry. Let’s check that tracking works and agree on the action we want, then look at where people leave.

Follow-up: Which action would you like to improve?

## measurement

Inputs: "What is the difference between sessions and users?" · "What are clicks and impressions?" · "What should I measure?"

Response: Sessions group visits or interactions; users estimate distinct visitors. Impressions count appearances, and clicks count selections. Let’s choose the result we care about, then the measures that explain it.

Follow-up: Which report are we looking at? Different tools can define these measures differently.

## email

Inputs: "Can you help with email marketing?" · "How do I improve email campaigns?" · "What should I put in a newsletter?"

Response: Let’s build the email around one useful message and a clear next step. Who will receive it?

Follow-up: We can plan the email here. I can’t send campaigns or access your mailing list.

## social

Inputs: "How should I use social media?" · "Can you create an Instagram campaign?" · "What should I post on LinkedIn?"

Response: Let’s start with the audience and platform. What would you like the post to achieve?

Follow-up: We can plan the campaign here. I can’t publish posts or access your social accounts.

## content

Inputs: "Help me write a blog post" · "Can you draft marketing copy?" · "How do I make a content plan?"

Response: Let’s shape the content together. Who is it for?

Follow-up: With a topic and a few key points, I can help us consider a suitable structure.

## leads

Inputs: "How do I get more leads?" · "How do I find new customers?" · "What is lead generation?"

Response: Let’s define the ideal customer and a relevant offer, then decide what makes a lead worthwhile. Which audience should we focus on?

Follow-up: We can explore the prospecting tool. I can’t retrieve contact lists or send outreach here.

## competitors

Inputs: "Can you compare us with competitors?" · "How do I do competitor research?" · "Who is outranking my business?"

Response: We can compare audiences, offers, content, and search visibility. Which business should we focus on? I haven’t retrieved current competitor data.

Follow-up: We can assess comparable pages using the same measures.

## prospecting-request

Inputs: "Help me find prospects for a design agency"

Response: The full prospecting tool isn’t yet available. We can still work through an ideal customer profile and a relevant offer. Which audience would you like us to focus on?

Follow-up: An audience, a problem we can solve, and a relevant offer give us a useful starting point.

## outbound-planning

Inputs: "Can we work on outbound marketing next?"

Response: The automated outbound tools aren’t yet available. We can work through the audience, message, and campaign plan together. What kind of outreach do you have in mind?

Follow-up: We can begin with the people we want to reach and one useful message. I can’t send outreach or retrieve contact lists here.

## account-summary-request

Inputs: "Give me a summary of this account"

Response: Full account summaries aren’t yet available. The customer’s performance snapshot is on the right.

Follow-up: We can also work through a specific marketing question about this customer.

## account-context-request

Inputs: "What's the context on Miik?"

Response: Account context summaries aren’t yet available. We can work through your marketing goal for this customer together.

Follow-up: What would you like us to focus on?

## low-search-clicks

Inputs: "We're getting impressions but barely any clicks"

Response: We can compare impressions and clicks, then review how the page appears in search and how well it matches the query. Which page are we looking at?

Follow-up: Titles, descriptions, position, and search intent can all affect clicks. The report’s dates and queries help us narrow the possibilities.

## competitor-comparison

Inputs: "Compare our site to Acme"

Response: I haven’t retrieved live competitor data. We can compare audiences, offers, content, and search positioning together. Which areas matter most to you?

Follow-up: We can use the same questions for both sites so the comparison stays useful.

## structured-data

Inputs: "schema markup"

Response: Structured data describes a page’s content in a format search engines can read. Supported markup can make a page eligible for rich results, but it doesn’t guarantee them.

Follow-up: The page’s content and supported result type determine which markup is appropriate.

## crawl-explanation

Inputs: "What do you mean by crawling?"

Response: Crawling is how a search engine discovers and fetches pages. Indexing is a separate decision about including those pages in search results.

Follow-up: We can look at internal links, sitemaps, and access rules when checking whether important pages can be discovered.

## audit-cadence

Inputs: "How often should I run an SEO audit?" · "Is one SEO audit enough?" · "When should we re-audit the site?"

Response: A quarterly review can be a useful starting point, with extra checks after a redesign, migration, or unexpected traffic drop. The right schedule depends on how often the site changes.

Follow-up: We can set a review schedule around releases and important business periods rather than treating one audit as a permanent all-clear.

Contextual follow-ups: {"how":"audit-help","help":"audit-help","why":"audit-need","steps":"audit-start-guide"}

## audit-priorities

Inputs: "What should I fix first from the audit?" · "How do I prioritize audit issues?" · "What are the biggest quick wins?"

Response: We can prioritise confirmed problems affecting important pages, especially access, indexing, and server errors. Broken internal links and unclear or slow key pages can come next. Is there a particular issue from the report you’d like us to work through?

Follow-up: The page’s importance, the evidence, and the effort involved help us decide what deserves attention first.

Contextual follow-ups: {"how":"audit-help","help":"audit-help","why":"audit-need","steps":"audit-start-guide"}

## audit-site-impact

Inputs: "Will running an audit break or slow down my website?" · "Does an SEO audit change anything on our site?"

Response: The audit won’t edit your pages or change your settings. Visitors can continue using the site while it runs.

Follow-up: Any changes to the website would be a separate task. The report itself doesn’t apply fixes.

Contextual follow-ups: {"how":"audit-help","help":"audit-help","why":"audit-need","steps":"audit-start-guide"}

## small-site-audit

Inputs: "Do small websites really need an SEO audit?" · "We only have 10 pages, is an audit worth it?"

Response: Small sites can still have indexing blocks, broken redirects, or pages that are difficult to use. An audit can help organise those checks, even when there are only a few pages.

Follow-up: The pages that matter to your visitors deserve attention first. A small page count doesn’t rule out an important issue.

Contextual follow-ups: {"how":"audit-help","help":"audit-help","why":"audit-need","steps":"audit-start-guide"}

## audit-score-differences

Inputs: "Why does this score differ from another SEO tool?" · "Another tool gave us a different health score"

Response: Tools can crawl different URLs and use different scoring rules, so their health scores aren’t directly comparable. We can focus on the actual issues and affected pages rather than trying to make every score match. Which issue are you comparing?

Follow-up: A finding supported by an affected URL and reproducible evidence is more useful than a score alone.

Contextual follow-ups: {"how":"audit-help","help":"audit-help","why":"audit-need","steps":"audit-start-guide"}

## broken-links

Inputs: "How do I fix broken links?" · "Our audit found 404 errors, what should we do?" · "Are 404 pages bad for SEO?"

Response: A broken internal link can leave visitors at a dead end. A permanent redirect can help when there’s a genuinely equivalent replacement. If a page is gone without a replacement, a 404 or 410 can be appropriate, with internal links updated. Which URLs are involved?

Follow-up: An unrelated redirect, such as sending every missing page to the homepage, can confuse visitors and be treated as a soft 404.

## redirect-chains

Inputs: "What is a redirect chain?" · "Why do redirect loops matter?" · "How many redirects is too many?"

Response: A redirect chain passes through several URLs before reaching the destination. A loop never reaches it. We can usually simplify a chain by pointing directly to the intended final page; a permanent move commonly uses a 301 or 308.

Follow-up: Shorter chains reduce extra requests and make troubleshooting easier. A loop needs correcting so the destination can be reached.

## orphan-pages

Inputs: "What are orphan pages?" · "Why does the audit say we have unlinked pages?"

Response: Orphan pages have no internal links leading to them. Relevant links from navigation, category pages, or related content can help visitors and crawlers discover them.

Follow-up: A sitemap can help discovery too, but it doesn’t replace useful links between pages.

## accidental-noindex

Inputs: "What does accidental noindex mean?" · "We just launched our redesigned site and traffic vanished" · "Our staging settings carried over"

Response: A leftover noindex rule or staging restriction is one possibility after a launch, though it isn’t a diagnosis. We can check the live page’s rules and Search Console’s URL Inspection. A robots.txt block and noindex do different jobs.

Follow-up: Google needs to be able to crawl a page to see its noindex instruction. The live response and rendered page help us check what is actually being served.

## http-status-codes

Inputs: "What do 301, 404, and 500 errors mean in an audit?" · "What is a 5xx server error?"

Response: 200 means the request succeeded. A 301 is a permanent redirect, 404 means not found, 410 means gone, and 5xx indicates a server error. Persistent server errors on important pages deserve attention; a valid redirect or a genuinely removed page isn’t automatically a fault.

Follow-up: A 200 response doesn’t guarantee indexing. What the page contains and whether it can be processed still matter.

## https-mixed-content

Inputs: "What is mixed content?" · "Why is HTTPS part of an SEO audit?" · "Our site shows a not secure warning"

Response: HTTPS protects the connection. Mixed content occurs when an HTTPS page requests resources over HTTP; browsers may upgrade or block those requests. We can identify the affected resources and check whether secure versions are available.

Follow-up: A browser’s security and network panels can help distinguish an insecure resource from a certificate or connection problem.

## javascript-rendering

Inputs: "Can Google read JavaScript websites?" · "Why is Google missing content loaded by JavaScript?"

Response: Google can render JavaScript, but essential content and links need to be accessible without a user interaction. We can compare the rendered page with what Search Console’s inspection tools can access.

Follow-up: Scripts, resources, or interaction-dependent content can affect what is visible to a crawler. A rendered-page check helps us investigate rather than guess.

## thin-content

Inputs: "What is thin content?" · "How do I fix pages with low word count?"

Response: Thin content offers little useful information for its purpose. Word count alone doesn’t tell us whether a page is helpful. Clear answers, useful examples, or a better focus may help; overlapping pages may be worth reviewing together.

Follow-up: We can assess what a visitor needs from the page before deciding whether to expand, combine, or remove anything.

## duplicate-content-help

Inputs: "How do I fix duplicate content?" · "Is duplicate content a Google penalty?"

Response: Ordinary duplicate content isn’t automatically a spam penalty. For similar URLs, we can consider a canonical when both must stay accessible, or a permanent redirect when an extra URL is no longer needed. The appropriate choice depends on the pages.

Follow-up: A canonical is a preference signal; a redirect moves people and crawlers. We can choose based on whether both URLs still serve a purpose.

## keyword-cannibalization

Inputs: "What is keyword cannibalization?" · "Why are two of my pages competing for the same search?"

Response: Multiple pages can answer the same search intent, but that doesn’t automatically mean they are harming each other. We can compare their purpose, queries, and performance before deciding whether to combine them or give each a distinct focus.

Follow-up: Pages serving different needs can coexist. Search Console’s page and query data can help us understand whether the overlap is useful or confusing.

## heading-hierarchy

Inputs: "Do H1 tags matter for SEO?" · "Can a page have more than one H1?" · "How should I structure headings?"

Response: Clear headings make a page easier to follow. One descriptive main heading is a useful convention, with subheadings organised by topic. Multiple H1s aren’t automatically an SEO penalty, and heading levels shouldn’t be chosen only for font size.

Follow-up: We can use headings to describe the page’s main topic and the relationship between its sections.

## image-optimization

Inputs: "Do images affect SEO?" · "What is image alt text?" · "How do I optimize images for search?"

Response: Image size and format can affect loading, while appropriate alt text helps describe an image’s purpose. We can review dimensions, compression, and formats such as WebP or AVIF. Decorative images generally use empty alt text rather than a forced description.

Follow-up: The image’s role matters: an informative image needs an appropriate text alternative, while decoration shouldn’t add unnecessary screen-reader noise.

## internal-linking

Inputs: "How do internal links help SEO?" · "What anchor text should I use for internal links?"

Response: Internal links help visitors and search engines find related pages. Relevant links and descriptive anchor text give useful context about the destination. We can focus on links that genuinely help someone continue their task.

Follow-up: A crawlable link normally uses an anchor element with an href. Its wording should make sense for the destination.

## mobile-first

Inputs: "What is mobile-first indexing?" · "Why does my desktop site look fine while mobile SEO fails?"

Response: Google uses the mobile version of a site’s content for indexing and ranking. We can check that important content, links, and structured data are available on mobile too, alongside how usable the page is on a phone.

Follow-up: Missing mobile content can affect what Google indexes. A cramped button is a usability concern, but it doesn’t by itself prove a ranking problem.

## schema-audit-help

Inputs: "What is schema markup?" · "Do I need structured data for SEO?" · "How do I get rich snippets on Google?"

Response: Schema markup is structured data describing details such as products or business information. Supported, accurate markup can make a page eligible for certain rich results. It doesn’t guarantee a richer appearance or a ranking increase.

Follow-up: The markup needs to match the visible page and a result type Google currently supports.

## ai-search-overviews

Inputs: "How do I show up in Google AI Overviews?" · "What is GEO or AI search optimization?"

Response: GEO is often used to mean generative engine optimization. For Google’s AI search features, the usual SEO fundamentals still apply: accessible pages and helpful, reliable content. There’s no special AI schema requirement or guaranteed way to be included.

Follow-up: We can focus on whether important information is accessible, clear, and useful. Inclusion in an AI answer isn’t something an audit can promise.

## vitals-thresholds

Inputs: "What is a good Core Web Vitals score?" · "What do LCP, INP, and CLS targets look like?"

Response: The good thresholds are LCP at 2.5 seconds or less, INP at 200 milliseconds or less, and CLS at 0.1 or less. They’re assessed at the 75th percentile of real-user visits, with mobile and desktop considered separately.

Follow-up: Field data reflects real visits; a lab test is useful for debugging but doesn’t replace that assessment. Good scores don’t guarantee rankings.

## disavow-links

Inputs: "Should I disavow spammy backlinks?" · "Our audit found weird links pointing to us, are we in trouble?"

Response: Random spam links don’t automatically mean there’s a problem. Google says most sites don’t need the disavow tool. It’s generally for substantial artificial links linked to a manual action or a likely one, and using it incorrectly can harm performance.

Follow-up: We can review the evidence and any manual-action notice before considering removal or disavowal. A tool’s toxicity score alone isn’t enough.

## content-freshness

Inputs: "Should I delete old blog posts or update them?" · "Does updating old content help SEO?"

Response: Updating genuinely outdated information can make a page more useful, but changing its date alone doesn’t help. Before deleting an old post, we can consider its usefulness, links, and purpose. Low traffic by itself isn’t a reason to remove it.

Follow-up: A relevant replacement may justify combining pages or redirecting a retired URL. Age alone doesn’t determine a page’s value.

## local-nap

Inputs: "What is NAP consistency in local SEO?" · "Why does our address format matter across directories?"

Response: NAP means Name, Address, and Phone number. Accurate business details across your site, Business Profile, and relevant directories help people identify and contact the right business. Minor formatting differences aren’t the same as conflicting information.

Follow-up: We can focus on substantive differences, such as an old address or wrong phone number, rather than punctuation alone.

## report-sharing

Inputs: "Can I share this SEO audit with my client or developer?" · "How do I export the audit report?"

Response: Yes. Once an audit finishes, the SEO Audit Report card lets you open, share, or download the PDF. We can use it to discuss findings with a client or developer.

Follow-up: The report’s Share and Download buttons are beside its title. Opening the title displays the PDF.

Contextual follow-ups: {"how":"audit-help","help":"audit-help","why":"audit-need","steps":"audit-start-guide"}

## ai-search-crawlers

Inputs: "Should I block GPTBot in robots.txt?"

Response: GPTBot is used for training, while OAI-SearchBot is used for ChatGPT search. Their robots.txt controls are independent. Allowing or blocking one doesn’t automatically make the same choice for the other.

Follow-up: The right setting depends on whether you want to allow training, search inclusion, or both. Other services have their own crawlers and controls.

## audit-scope

Inputs: "What is an SEO audit?" · "Can you explain an SEO audit?" · "Could you describe an SEO audit?" · "can you walk me through what's involved in an SEO Audit?" · "Could you talk me through an SEO audit?" · "Give me an overview of an SEO audit" · "How do I run an SEO audit?"

Response: An SEO audit brings together checks of crawling, analytics, site health, content, links, authority, and benchmarks. It helps us organise potential issues and decide what deserves attention.

Follow-up: We can work through what each audit area means.

Contextual follow-ups: {"how":"audit-help","help":"audit-help","why":"audit-need","steps":"audit-start-guide"}

## audit-need

Inputs: "how do know if I need an SEO audit" · "How do I know if I need an SEO audit?" · "How can we tell whether we need an SEO audit?" · "Do I need an SEO audit?"

Response: An SEO audit can be useful after a redesign or migration, an unexplained drop in search traffic, or signs that important pages aren’t appearing in search. It can also give us a baseline if the site hasn’t been reviewed recently. Those are reasons to investigate, rather than proof that something is wrong.

Follow-up: We can consider what has changed, which pages matter most, and whether there’s a particular concern you’d like to understand.

Contextual follow-ups: {"how":"audit-help","help":"audit-help","why":"audit-need","steps":"audit-start-guide"}

## audit-duration

Inputs: "How long does an SEO audit take?"

Response: The time depends on the website. I’ll show our progress and bring up the report when it’s ready.

Follow-up: The progress card shows each stage. We can stop a running task using the square Stop button.

Contextual follow-ups: {"how":"audit-help","help":"audit-help","why":"audit-need","steps":"audit-start-guide"}

## audit-help

Inputs: "How can you help with an SEO audit?"

Response: I can run an SEO audit for the customer or website we’re discussing, show its progress, and bring up the report. Then we can work through what the checks mean and discuss possible next steps.

Follow-up: Naming a website in your audit request sets the target. The selected customer is the default. I’ll show progress in the chat and provide the report card when it finishes. Its controls let you open, share, or download the PDF.

Contextual follow-ups: {"help":"audit-help","why":"audit-need","steps":"audit-start-guide"}

## capabilities

Inputs: "What can you do to help me?"

Response: I can guide us through an SEO audit, prospecting, outbound marketing, adding account context, and account summaries.

Follow-up: For an audit, I use the customer or website you name, show progress, and bring up the report. We can also work through SEO and marketing questions here.

## audit-start-guide

Inputs: "How do I start an SEO audit?" · "How can I conduct an SEO audit here?"

Response: You can ask me to run an SEO audit in this chat. This workflow uses the selected customer by default. Naming a website in your request sets the audit target. I’ll show progress and bring up the report when it’s ready.

Follow-up: For example, “Run an SEO audit for example.com” starts an audit for that website. The report card then lets you open, share, or download the PDF.

Contextual follow-ups: {"how":"audit-help","help":"audit-help","why":"audit-need","steps":"audit-start-guide"}

## search-diagnosis

Inputs: "What’s wrong with example.org?" · "Why aren’t my pages ranking?" · "Why is example.org underperforming in search?" · "Help me figure out why example.org isn’t getting organic clicks"

Response: We can investigate search performance by reviewing crawl and indexing access, content, search queries, and the underlying traffic data. A symptom alone doesn’t establish the cause. We can work through the evidence before deciding what needs fixing.

Follow-up: The affected pages, date range, and search or analytics data help us separate a technical problem from a change in demand or measurement.

## search-readiness

Inputs: "Is example.org set up well for search?" · "How does example.org look from an SEO standpoint?"

Response: A useful SEO baseline considers whether important pages can be crawled and indexed, whether their content answers visitor needs, and how the site performs. We would need evidence from those checks to assess the site, rather than infer its health from the domain alone.

Follow-up: We can discuss the checks without starting an audit automatically.

## search-visibility-guidance

Inputs: "How can we improve search visibility for Miik?"

Response: We can review crawl and indexing access, useful content, clear navigation, and the search queries that matter to the business. Search Console data can help prioritise pages and measure whether changes improve visibility.

Follow-up: A business goal and evidence from the important pages help us choose the next improvement.

## Fallbacks, templates, and inline strings

All assistant entries, report/audit templates, regular expressions, and source literals are included verbatim in the JSON inventory with source locations. Source files are copied without editorial rewriting; only audit transport/store code was removed.
