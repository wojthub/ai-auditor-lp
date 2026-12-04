**Ranking in Claude means getting Claude to cite your website in answers that use web search and to describe your business correctly. It starts with robots.txt. Anthropic runs three crawlers, and Claude-SearchBot and Claude-User are the ones responsible for search visibility, so neither can be blocked, in the file or in your firewall. Beyond that, the same things count as in other AI answers - the index of the external search engines Claude uses, and content with specific answers and sources.**

Key takeaways:

- Anthropic uses **three crawlers** - ClaudeBot for model training, Claude-SearchBot for the search index and Claude-User for fetching pages at a user's request.
- **Blocking ClaudeBot does not remove your site from Claude's search**, while blocking Claude-SearchBot or Claude-User may, according to Anthropic, reduce your visibility.
- Claude searches the web when it helps the answer and **adds citations to every answer that uses search**.
- Anthropic's list of search subprocessors includes **Brave Search and Parallel Web Systems**, among others.
- AI crawlers are often stopped by **a firewall or CDN**, such as Cloudflare's default settings for new domains, even when robots.txt is open.

This Claude SEO guide is for SEO specialists, marketers and site owners who want Claude to cite their content and recommend their business. Similar guides for other platforms are [how to rank in ChatGPT](/blog/how-to-rank-in-chatgpt) and [how to rank in Gemini](/blog/how-to-rank-in-gemini).

## When Claude searches the web

**Claude uses web search when it decides that search will help the answer** - for questions about current data, specific businesses, products and prices. Anthropic's help center explains that the current version of the app has no separate search toggle and Claude decides on its own when to use it. On Team and Enterprise plans, an organization owner first has to turn web search on.

For general questions, Claude answers from knowledge stored in the model during training. **A link to your page appears only in an answer that uses search**, because according to Anthropic every such answer includes citations the user can check.

Your page can therefore reach Claude in two ways. As part of the training data, it shapes what the model knows about your industry and business, and as a source in search, it brings a citation and traffic.

## Anthropic's three crawlers

**Anthropic uses three crawlers - ClaudeBot for model training, Claude-SearchBot for the search index and Claude-User for fetching pages at a user's request.** On its help page, Anthropic lists the effect of blocking each of them, and a mistake in robots.txt can switch your site off from Claude's search.

| Crawler | Job | Effect of blocking it |
|---|---|---|
| ClaudeBot | Collects content for model training | Your site's future content is excluded from training data |
| Claude-SearchBot | Indexes pages for search | Anthropic does not index your site, which may reduce visibility and accuracy in search results |
| Claude-User | Fetches a page when a user asks a question | Claude cannot retrieve your content for that question, which may reduce visibility |

<figure><img src="/blog/en/claude-anthropic-crawlers.svg" alt="Diagram of three Anthropic crawlers. ClaudeBot collects content for training, and blocking it does not affect search in Claude. Claude-SearchBot indexes pages for search and Claude-User fetches a page at a user's request - blocking either of them may reduce visibility in Claude answers." width="640" height="448" loading="lazy" decoding="async"><figcaption>Claude-SearchBot and Claude-User drive citations in Claude, while ClaudeBot only concerns training. Source: Anthropic help center.</figcaption></figure>

Anthropic states that its crawlers honor standard robots.txt directives and support the non-standard `Crawl-delay`. You need to set the rules **separately for every subdomain**. Anthropic advises against blocking by IP address, because it may not work reliably over time, and it publishes the IP addresses of its crawlers in a `bots.json` file.

> [!REMEMBER]
> You can block ClaudeBot to opt out of training and still be visible in Claude's search. The condition is that Claude-SearchBot and Claude-User can access your site.

## Where Claude gets its search results

**Anthropic does not publicly describe exactly how it assembles search results**, but its subprocessor list gives some clues. Under web search, it lists Brave Search, Parallel Web Systems and TurboPuffer. In an October 2026 update, Anthropic stated that Parallel provides search for all products except Claude for Government.

On top of that comes its own Claude-SearchBot crawler, which builds Anthropic's index. In my view, a reasonable assumption is that Claude combines its own index with results from external providers, but nobody outside Anthropic knows the proportions or the selection rules. **That is why the safest approach is to be present in all of these sources at once**, instead of guessing which one decides.

"If the providers keep changing, why think about them at all?"

Because one of them can be checked and fixed. Brave Search has its own index and a URL submission form, and according to Brave's documentation, its crawler does not fetch pages that Googlebot is not allowed to fetch. A page blocked for Googlebot is therefore invisible to Brave as well.

## 6 steps to rank in Claude

Steps 1-3 check whether Claude can fetch your site at all, and steps 4-6 raise the chance that it picks your page as a source.

### 1. Check robots.txt for all three crawlers

Open your robots.txt file and look for entries for `ClaudeBot`, `Claude-SearchBot` and `Claude-User`, as well as general rules for `User-agent: *`. **Claude-SearchBot and Claude-User must not have `Disallow: /`** if you want citations. You can block ClaudeBot without affecting search if you do not want your content used for training.

Here is a file that blocks training and keeps search open:

```
User-agent: ClaudeBot
Disallow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
Allow: /
```

### 2. Check your firewall and CDN

**AI crawlers are blocked by firewalls more often than by robots.txt.** Since July 2025, Cloudflare has asked every new domain whether to allow AI crawlers and blocks them by default, and it has since expanded these settings with separate crawler categories. Check the AI crawler rules in your CDN dashboard and compare them with your robots.txt. You will find the IP addresses of Anthropic's crawlers in the `bots.json` file that Anthropic publishes.

### 3. Make sure you are in the Google and Brave indexes

Brave Search builds its own index, and its crawler does not identify itself with a separate name and does not fetch pages that Googlebot cannot fetch. **A page open to Googlebot and present in Google's index therefore meets the basic condition for getting into Brave's index.** Important pages missing from Brave results can be submitted through Brave Search's URL submission form.

### 4. Answer questions directly

Claude, like other models, builds its answer from passages of several pages. **A section that opens with a 1-2 sentence answer is more likely to be cited** than one that gets to the point after three paragraphs. In practice, a section ready to be cited has:

- A heading phrased as the question people ask.
- A first sentence that answers it and names the subject in full, without "this" or "as mentioned above".
- Details, numbers and conditions only after that answer.

The [BLUF](/dimensions/bluf) dimension describes this principle, and we cover the full approach in [how to write content for AI search](/blog/how-to-write-content-for-ai-search).

### 5. Give facts, numbers and sources

Numbers with units, dates, results of your own tests and links to sources raise the [information density](/dimensions/information-density) of a text. Claude users see citations under the answer, so **a page with specific data has a better chance of becoming a source** that the model quotes directly.

### 6. Describe your business consistently across the web

Part of Claude's knowledge about businesses comes from training, meaning from text collected from many sites. If your About page, business profiles and industry articles describe your offer differently, the model may combine them into an inaccurate picture. Settle on one set of facts about your business and check that your most important profiles across the web state them the same way. Mentions beyond your own domain help too - articles in industry media, interviews, company roundups and customer reviews that repeat the same facts.

> [!REMEMBER]
> Steps 1-3 decide whether Claude can see your site at all. Without crawler access, work on content will not turn into citations.

## What to avoid when optimizing for Claude

**When optimizing for Claude, crawler access mistakes do the most damage.** Four come up most often:

- **Blocking all AI crawlers with one entry**, for example from a ready-made list that also covers Claude-SearchBot and Claude-User.
- **Blocking Anthropic's IP addresses in a firewall** instead of using robots.txt rules, because Anthropic warns that such blocks do not work predictably.
- **Rules only for the main domain**, when your blog or store runs on a subdomain.
- **Relying on an llms.txt file**, because Anthropic does not list it among the ways to control crawler access or search visibility.

## How to check your visibility in Claude

**Monitoring visibility in Claude relies on three sources - server logs, analytics and the answers themselves.** Anthropic does not offer a report for site owners.

1. **Server logs.** Search them for `Claude-SearchBot` and `Claude-User` and check the response codes. 403 and 429 codes for these crawlers mean your firewall is cutting your site off from Claude. Claude-User visits show which pages Claude fetched at users' requests.
2. **Analytics.** You will see visits from Claude links in Google Analytics 4 as referrals from claude.ai. A ready regex for filtering traffic from AI platforms is in [how to track AI visibility](/blog/how-to-track-ai-visibility).
3. **Prompt tests.** Ask Claude 10-20 questions your customers ask, mixing informational questions, comparisons and questions with your brand name, and note whether your page is among the citations and whether your business is described correctly. Answers vary between attempts, so repeat the test every month.

The [CitationOne audit](/how-it-works) does not query Claude, but it checks what decides citations across all models - it compares your text with the top 10 on [10 content quality dimensions plus E-E-A-T](/dimensions), shows missing follow-up questions and gives ready fixes in a before and after format.

## Summary

Claude cites pages its crawlers can fetch and that answer the user's question directly. **The most common reason for missing citations is a block on Claude-SearchBot or Claude-User in robots.txt or in a firewall.** Start by checking those two places and your server logs, confirm that you are in the Google and Brave indexes, and then rebuild your key pages so that every section opens with the answer.

[Check your page with the CitationOne audit](https://app.citationone.com/login) to see how your content compares with the top 10 and what to fix so AI models are more likely to cite it.

## Frequently asked questions

### Does blocking ClaudeBot remove my site from Claude?

Blocking ClaudeBot does not remove your site from Claude's search. According to Anthropic, blocking this crawler only means that your site's future content will not be added to training data. Claude-SearchBot and Claude-User handle search, so their access decides whether Claude cites your pages in its answers.

### Does Claude use Google?

Anthropic does not list Google among its search providers. Its list of web search subprocessors includes Brave Search, Parallel Web Systems and TurboPuffer, and the Claude-SearchBot crawler builds Anthropic's own index. Google still matters indirectly, because Brave's crawler does not fetch pages blocked for Googlebot.

### How can I check whether Claude visits my site?

Server logs show Claude's visits under three user agents, Claude-SearchBot, Claude-User and ClaudeBot, together with the response code for each request. A 200 code means Claude fetched the page, while 403 or 429 means your server or firewall blocked it. You can verify the IP addresses of Anthropic's crawlers in the bots.json file that Anthropic publishes.

### Is ranking in Claude different from ranking in ChatGPT?

The content rules are the same - an answer at the start of each section, facts, sources and a consistent description of your business. The crawlers and the sources of results differ. ChatGPT uses the OAI-SearchBot crawler, while Claude uses Claude-SearchBot and Claude-User along with external search providers such as Brave Search.

## Sources

- Anthropic Help Center, [Does Anthropic crawl data from the web, and how can site owners block the crawler?](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler), accessed 2026-12-04.
- Anthropic Help Center, [Enabling and using web search](https://support.claude.com/en/articles/10684626-enabling-and-using-web-search), accessed 2026-12-04.
- Anthropic Trust Center, [Subprocessors](https://trust.anthropic.com/subprocessors), accessed 2026-12-04.
- Brave Search, [Brave Search crawler](https://search.brave.com/help/brave-search-crawler), accessed 2026-12-04.
- Cloudflare, [Cloudflare just changed how AI crawlers scrape the Internet-at-large](https://www.cloudflare.com/press-releases/2025/cloudflare-just-changed-how-ai-crawlers-scrape-the-internet-at-large/), July 1, 2025, accessed 2026-12-04.
