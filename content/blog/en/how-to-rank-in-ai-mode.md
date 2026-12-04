**To rank in Google AI Mode, your page has to be indexed by Google, eligible to be shown with a snippet and not excluded from generative AI features in Search Console. Whether AI Mode cites it depends on how well it answers the subtopics Google splits the question into - in our data, two thirds of AI Mode sources were pages outside the top 10 for the main query.**

Key takeaways:

- AI Mode is a separate, conversational search mode in Google that answers with a longer response and links to its sources.
- Google applies **the same requirements to pages in AI Mode as in AI Overviews** and asks for no special markup or files.
- AI Mode splits a question into subtopics and searches for each of them separately, a technique Google calls query fan-out.
- For the same query, AI Overviews and AI Mode share on average only **23.3% of their source domains**.
- In Polish queries from CitationOne audits, only **32.6% of AI Mode sources** were URLs from the analyzed top 10 for the same query.
- Since June 2026, Search Console has had **a separate generative AI performance report** with clicks and impressions from AI Overviews and AI Mode.

This guide is for SEO specialists, marketers and site owners who want AI Mode to list their pages as sources. The requirements shared by both Google features are covered in more detail in [how to appear in AI Overviews](/blog/how-to-appear-in-ai-overviews), so here we focus on what makes AI Mode different.

## What is Google AI Mode?

**AI Mode is a conversational, AI-powered search mode in Google built on Gemini models**, in which you get a detailed answer with links to sources instead of a list of results, and you can ask follow-up questions. Google describes it as an extension of AI Overviews with more advanced reasoning and new ways to ask, by text, voice or image.

AI Mode is available as a tab on the results page and in the Google app. In October 2025, Google expanded it to more than 35 new languages, so it now works well beyond English-speaking markets.

AI Mode does not always generate an answer. According to Google's help center, **when it has low confidence in the quality of a response, AI Mode shows a set of links** instead of text. For publishers, this means an answer appears only where the model has enough material to build one.

## How AI Mode differs from AI Overviews

**AI Overviews and AI Mode share on average only 23.3% of their source domains for the same query**, even though they use the same Google index and the same rules. The table compares the remaining differences.

| Feature | AI Overviews | AI Mode |
|---|---|---|
| Where it appears | Above regular results | In a separate tab and in the Google app |
| When it appears | Only for some queries | Whenever the user picks the tab |
| Format | Short summary | Longer answer with tables and lists |
| Follow-up questions | None | Conversation that keeps earlier context |
| Query fan-out | Yes | Yes, usually wider for complex questions |
| Page requirements | Index, snippet eligibility, Search Console setting | The same |

The 23.3% figure comes from our earlier analysis of 366 Polish queries from CitationOne audits. The details are in [how to track AI visibility](/blog/how-to-track-ai-visibility).

> [!REMEMBER]
> A citation in AI Overviews does not guarantee a citation in AI Mode. Both features have the same technical requirements, but for the same query they usually cite different sources.

## Where AI Mode gets its sources

AI Mode takes its sources from Google's index, but **it looks for them across many questions at once**. Google calls this query fan-out - the model creates a set of related queries, runs them at the same time and builds the answer from the results. In its documentation, Google gives the example of a question about a lawn full of weeds, where one of the follow-up queries might be "best herbicides for lawns".

How much does this change which pages get picked? We checked with data from CitationOne audits, covering **699 unique Polish queries with an AI Mode answer**, collected from October 28 to November 30, 2026. For every query, we compared AI Mode sources with the top 10 organic results the audit analyzed. The data comes from the Polish market, so treat it as a reference point and not as a figure for US results.

- AI Mode listed **6.7 sources** per answer on average, and answered without links for 61 queries.
- Only **32.6% of sources** were the exact URLs that ranked in the top 10.
- 45.5% of sources came from domains present in the top 10, often from a different page on the same site.
- In 69.7% of queries, at least one source was a page from the top 10.
- In **17.1% of queries**, AI Mode cited no domain from the top 10 at all.

Ranking still matters, but less than in AI Overviews. The chart shows how often the page in a given position was among the AI Mode sources.

<figure data-chart="ai-mode-pozycja"></figure>

The page in position 1 was an AI Mode source for **41.1% of queries**, and the page in position 8 for 15.3%. For comparison, in our AI Overviews analysis, the page in position 1 was cited on 62.0% of results pages. We left positions 9 and 10 off the chart, because the audit analyzed them for only some of the queries.

In my view, this is the most important takeaway from the data. **Two thirds of AI Mode sources are pages that do not rank in the top 10 for the main query**, so they most likely enter the answer through follow-up queries. Keep in mind that this is a correlation from a single sample - the queries come from our users' audits, so they reflect their industries, and the top 10 covers only pages with content the audit could fetch.

## 6 steps to rank in AI Mode

Ranking in AI Mode takes two things, Google's access to your page and content that answers the subtopics of a question. Steps 1-2 check whether Google can use your page in AI Mode at all (index, snippet and the Search Console setting). Steps 3-6 raise the chance that AI Mode picks it as a source for one of the follow-up queries, through subtopic coverage, answers to complex questions, sections that open with the answer and rankings for follow-up queries.

### 1. Check indexing and snippet eligibility

**For AI Mode to use a page, it has to be indexed by Google and eligible to be shown with a snippet.** Check the indexing status of your key pages in Search Console and review your code for the `nosnippet`, `data-nosnippet` and `max-snippet` directives. They limit what Google can show from a page, including in AI features.

### 2. Do not exclude your site in the "Search generative AI" setting

Search Console has a "Search generative AI" item in Settings that **covers AI Overviews, AI Mode and AI features in Discover**. Your site is included by default. If you exclude it, it loses impressions and traffic from these features, usually within 1-2 days, with no effect on regular results.

In Search, this setting replaces Google-Extended. According to Google's documentation, Google-Extended does not affect Search, and the Search Console control decides whether your content is used in AI Overviews and AI Mode.

### 3. Map the subtopics AI Mode asks about

**Query fan-out means your page can enter an answer to a question nobody typed in directly.** Before you write or rebuild a page, collect the subtopics around your keyword. Good sources of subtopics are:

- The "People also ask" box and related searches in Google.
- The follow-up questions AI Mode suggests under its answer.
- Headings and tables from AI Mode's answer to your query.
- Customer questions from support, sales and forums.

Take the query "heat pump for an old house". The follow-up questions include whether it works with cast iron radiators, the heating cost for a 1,300 sq ft house, whether the house needs insulation first and what rebates are available. A page that answers each of them in a separate section gets several chances to be cited instead of one. The [fan-out and AIO coverage](/dimensions/query-fan-out) dimension measures how many subtopics your text covers.

### 4. Answer complex and comparison questions

**Comparison tables, selection criteria and "it depends" answers with specific thresholds** give AI Mode ready material for questions with several conditions. People ask AI Mode longer questions than they type into regular search, often with several conditions at once ("which city bike under $1,000 for a rider who is 6 ft 3 in"), and a table of frame sizes and prices answers such a question better than a paragraph about each bike.

For an online store, this means category descriptions with selection criteria and a specification table, and product pages with complete data - dimensions, materials, variants, availability and delivery time. On a blog, it means comparisons of options with numbers instead of general descriptions of each option's benefits.

### 5. Open every section with the answer

**AI Mode builds its answer from passages of many pages**, so each section has to make sense without the rest of the article. Start every H2 section with a 1-2 sentence answer, then add the details. Numbers with units, dates and sources raise the [information density](/dimensions/information-density) of a text. We cover this principle in [how to write content for AI search](/blog/how-to-write-content-for-ai-search).

### 6. Work on rankings for follow-up queries too

Ranking for the main query raises the chance of a citation, as the chart above shows. But since most AI Mode sources come from outside the top 10 for the main query, **also check how your pages rank for the most important follow-up questions**. A page in position 3 for "heat pump running cost 1,300 sq ft" can enter the answer about heat pumps for old houses, even if it does not rank for the main query at all.

The same applies to pages outside your domain. Reviews, comparisons and community discussions that rank for follow-up queries can bring your brand into an AI Mode answer, so genuine mentions on such pages are worth tracking alongside your own rankings.

> [!REMEMBER]
> In AI Mode, subtopic coverage is what counts. A page that answers several follow-up questions gets several chances to be cited, even if it is not in the top 10 for the main query.

## What you do not need to do

Google explicitly lists things that are not needed to appear in generative AI features:

- Creating llms.txt or other "AI files", because according to Google they neither help nor hurt visibility.
- Adding special schema.org markup for AI, because structured data is not required.
- Breaking content into tiny chunks, because Google sees no need for it.
- Rewriting content "for AI" and building artificial mentions.

"If the requirements are the same as for AI Overviews, why a separate guide?"

Because technical requirements only get you into the pool of sources. AI Mode searches more widely than AI Overviews, so pages that answer follow-up and comparison questions win over pages that only target the main query. Planning content for AI Mode starts with a list of subtopics.

## How to check your visibility in AI Mode

**Since June 2026, Search Console has had a generative AI performance report** for Search. It shows clicks, impressions and CTR from AI Overviews and AI Mode, by page, country, date and device. The report combines both features in one dataset and does not include the Gemini app. If your site has too few impressions in AI features, the report does not appear, and Google does not give the exact threshold.

The Insights report in Search Console also shows impression share, the percentage of AI answers for a group of queries that included a link to your site. Google reports it in 20% bands and only for groups with at least 100 impressions.

Search Console will not tell you, though, for which query AI Mode chose a competitor or why. You can check that in AI Mode by hand, in a window without search history, keeping in mind that the answer can change between searches. Measurement methods for every AI platform are covered in [how to track AI visibility](/blog/how-to-track-ai-visibility).

The [CitationOne audit](/how-it-works) shows AI Mode's answer for your keyword, together with the list of sources and whether your page is among them. It also compares your text with the top 10 on [10 content quality dimensions plus E-E-A-T](/dimensions) and points out the follow-up questions you are missing.

> [!REMEMBER]
> The AI features report in Search Console shows traffic from AI Overviews and AI Mode combined. To see who gets cited for a specific query, you have to check the AI Mode answer itself.

## Summary

AI Mode picks pages from Google's index that answer the subtopics of a split question. **The technical requirements are the same as for AI Overviews, but the sources differ, and two thirds of them come from outside the top 10 for the main query.** Start by checking indexing and the Search Console setting, then list the follow-up questions for your most important keywords and add answers to them.

[Check your page with the CitationOne audit](https://app.citationone.com/login) to see who AI Mode cites for your keyword and which subtopics your content is missing.

## Frequently asked questions

### How do I turn on AI Mode in Google?

You turn on AI Mode by selecting the "AI Mode" tab on the Google results page or in the Google app on Android and iOS. It is available in English and, since October 2025, in more than 35 additional languages. If you do not see the tab, sign in to your Google account and update the app.

### How do I rank high in AI search?

To rank high in AI search, make your pages crawlable and indexed, open every section with a direct answer and cover the follow-up questions around your topic. In Google's AI Mode and AI Overviews, check the "Search generative AI" setting in Search Console. For ChatGPT and Claude, also allow their search crawlers in robots.txt and in your firewall.

### Does Google-Extended block AI Mode?

Google-Extended does not block AI Mode. According to Google's documentation, this robots.txt token controls model training and the use of content in AI products outside Search, and it has no effect on AI Overviews or AI Mode. Whether your content appears in AI features in Search is decided by the "Search generative AI" setting in Search Console.

### Does structured data help in AI Mode?

Structured data is not required to appear in AI Mode. Google states that there is no special schema.org markup for generative AI features. Structured data is still useful for rich results, and its content has to match what is visible on the page.

### Does AI Mode take traffic away from websites?

AI Mode changes how traffic is distributed, because some users get their answer without clicking, while links go to a wider range of pages. You can see the effect on your own site in the generative AI performance report in Search Console, which shows clicks and impressions from AI Overviews and AI Mode.

## Sources

- Google Search Central, [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features), accessed 2026-12-04.
- Google Search Central, [Optimizing your website for generative AI features on Google Search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), accessed 2026-12-04.
- Google Search Central, [Overview of the Google-Extended token](https://developers.google.com/crawling/docs/google-extended), accessed 2026-12-04.
- Google Search Central Blog, [Introducing Search Generative AI performance reports in Search Console](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports), accessed 2026-12-04.
- Search Console Help, [Generative AI performance report (Search)](https://support.google.com/webmasters/answer/16984139), accessed 2026-12-04.
- Search Console Help, [Search generative AI control](https://support.google.com/webmasters/answer/16908024), accessed 2026-12-04.
- Google Search Help, [Get AI-powered responses with AI Mode in Google Search](https://support.google.com/websearch/answer/16011537), accessed 2026-12-04.
- Google Poland blog, [Wyszukiwarka Google: wprowadzamy Tryb AI w Polsce](https://blog.google/intl/pl-pl/nowosci-produktowe/wyszukiwarka-google-wprowadzamy-tryb-ai-w-polsce/), accessed 2026-12-04.
- CitationOne, analysis of 699 Polish queries with an AI Mode answer from CitationOne audits, 2026-10-28 to 2026-11-30.
