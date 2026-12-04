**Ranking in Gemini means your website and brand appear in the Gemini app's answers and in its "Sources" panel. To rank in Gemini, your page has to be in Google's index, because Google grounds some Gemini answers in Google Search results. On top of that comes your decision about the Google-Extended token, which controls how your content is used in Gemini and in model training, and content with specific answers the model can cite with a source.**

Key takeaways:

- Google states that **some Gemini responses are grounded in Google Search results**, so Google's index is the foundation of visibility.
- The **Google-Extended** token in robots.txt controls model training and the use of your content in Google AI products outside Search.
- Google-Extended **does not affect Google Search**, including AI Overviews and AI Mode, which a separate Search Console setting controls.
- Gemini shows sources in its "Sources" panel, but **not every answer includes links**.
- Visibility in the Gemini app **does not show up in Search Console reports**, so you check it with prompt tests.

This guide is for SEO specialists, marketers and site owners who want the Gemini app to recommend their business and link to their content. AI features in Google Search itself are covered separately in [how to appear in AI Overviews](/blog/how-to-appear-in-ai-overviews) and [how to rank in Google AI Mode](/blog/how-to-rank-in-ai-mode).

## Where Gemini gets its information

**Gemini answers in two ways - from knowledge stored in the model during training, or from Google Search results fetched at the moment of the question.** In the Gemini Apps Privacy Hub, Google states plainly that some responses are grounded in search results. This second mode is called grounding (basing an answer on current sources).

Gemini relies on training knowledge for general questions whose answer does not change. Search results help with questions about current data, prices, products and specific businesses. **Your page can therefore reach Gemini in two ways** - as part of the training data or as a source in an answer grounded in search.

Only the second way gives you a link, because only then does Gemini pick your page as a cited source. It then shows a "Sources" button under the answer or links within the text, and clicking it opens a panel with the list of pages. According to Google's help center, not every answer has sources, and a link to a page appears whenever Gemini quotes at length from it.

> [!REMEMBER]
> A link to your page in Gemini appears in answers grounded in search results. Without Google's index, your page can reach Gemini only as anonymous training knowledge.

## Gemini vs AI Mode and AI Overviews

The Gemini app, AI Mode and AI Overviews all use Gemini models and Google's index, but **for a site owner they are three separate places with different settings and different measurement**. Most of the confusion concerns what Google-Extended blocks.

| Feature | Gemini app | AI Overviews and AI Mode |
|---|---|---|
| Where it runs | gemini.google.com and the Gemini app | Google Search |
| Source of information | Training knowledge and search results | Google's index through query fan-out |
| Links to pages | Only in some answers, in the "Sources" panel | With almost every answer |
| Site owner setting | Google-Extended token in robots.txt | "Search generative AI" setting in Search Console |
| Measurement | Prompt tests and traffic in GA4 | AI features report in Search Console |

According to Google's documentation, Google-Extended controls two things, the training of future models and grounding in Google's generative AI products **outside Search**. Google adds that the token does not affect a site's inclusion in Search or its ranking, and that the Search Console control decides about AI Overviews and AI Mode.

<figure><img src="/blog/en/gemini-google-extended.svg" alt="Diagram of two Google settings. Google-Extended in robots.txt controls Google AI model training and answers in AI products outside Search, such as Gemini, and does not affect Google results, AI Overviews or AI Mode. The Search generative AI setting in Search Console controls AI Overviews, AI Mode and AI features in Discover, and does not affect regular results or model training." width="640" height="440" loading="lazy" decoding="async"><figcaption>The Gemini app and AI features in Search are controlled by two different settings. Source: Google Search Central documentation and Search Console Help.</figcaption></figure>

"So why do people say not to block Google-Extended if I want to be in AI Overviews?"

Because until recently these scopes were described together. Today, blocking Google-Extended leaves your site in AI Overviews and AI Mode and limits the use of your content in AI products outside Search, such as the Gemini app. Google also notes that models may still link to domains that have blocked Google-Extended.

## 6 steps to rank in Gemini

Steps 1-2 decide whether Gemini can use your site at all, and steps 3-6 raise the chance that it picks your page as a source or describes your business correctly.

### 1. Make sure you are in Google's index

**Gemini grounds some of its answers in Google Search results**, so a page outside the index cannot become a source in them. Check the indexing status of your key pages in Search Console, especially pages about your offer, pricing and company. For questions about prices, offers and specific businesses, Gemini usually relies on search results and not on training knowledge.

### 2. Make a deliberate decision about Google-Extended

**Google-Extended decides whether Google may use your content for model training and for answers in AI products outside Search, such as the Gemini app**, and it has no effect on Google Search. Check whether your robots.txt file has an entry for this token, because such entries are sometimes left by a plugin, a theme or a hosting provider without the site owner knowing. The two choices have these effects:

- **Not blocking** leaves your content available for model training and for answers in Google AI products, including the Gemini app.
- **Blocking** turns off both uses, but does not remove your site from Search, AI Overviews or AI Mode.

Google-Extended has no crawler of its own. Google explains that Googlebot and other Google crawlers record a page's setting for this token when they fetch it. That is why **you will not see Google-Extended visits in your server logs**, and there is nothing to unblock in your firewall.

### 3. Write specific answers to customer questions

**Gemini picks sources that answer the question directly.** Open every section with a 1-2 sentence answer, then add numbers, conditions and examples. A page on "how much does a heat pump installation cost" with price ranges and the factors they depend on has a better chance of being cited than a general description of the service. The [BLUF](/dimensions/bluf) dimension describes this principle.

### 4. Cover follow-up questions

In a conversation with Gemini, people ask about details, so one question about a service turns into several questions about cost, conditions and alternatives. Collect questions from "People also ask", related searches and your customers, and answer them in separate sections. The [fan-out and AIO coverage](/dimensions/query-fan-out) dimension measures how many subtopics your text covers.

### 5. Describe your business consistently across the web

Some of Gemini's knowledge about businesses comes from training, meaning from text collected from many sites. **In my view, this is the most underrated step**, because a model remembers what is repeated across many sources. If your About page, Google Business Profile, industry directories and articles about you give different service names, years in business or locations, Gemini may combine them into an inaccurate description.

So settle on one set of facts about your business - name, offer, location, founding year, people and differentiators. Then check that your most important profiles across the web describe you the same way. Mentions beyond your own domain help too - articles in industry media, interviews, company roundups and customer reviews where the same facts appear in a different context. The [knowledge graph](/dimensions/knowledge-graph-eav) dimension measures the consistency of facts on the page itself.

### 6. Keep the data people ask about up to date

Gemini sends questions about prices, availability, dates and new products to search more often, because training knowledge goes stale quickly. **A current date and current numbers on the page** raise the chance that your page, and not a year-old roundup, ends up in the answer. We cover how to refresh older content in [how to update old blog posts](/blog/how-to-update-old-blog-posts).

> [!REMEMBER]
> Google-Extended controls training and answers in Google AI products outside Search. Blocking it does not remove your site from Google or from AI Overviews and AI Mode.

## What to avoid when optimizing for Gemini

**When optimizing for Gemini, skip advice that Google's documentation does not support.** Four tips come up most often:

- **An llms.txt file** - Google says its search engine does not use such files and says nothing about a role in the Gemini app itself.
- **Special schema markup "for Gemini"** - Google says structured data is not required for generative AI features, although standard schema.org types such as Organization still help Google connect your site to your business.
- **Blocking Googlebot or GoogleOther to control Gemini** - blocking Googlebot removes your site from Search, while Google-Extended is the token meant for Gemini.
- **Artificial mentions and mass-produced pages aimed at AI prompts** - according to Google, they do not improve visibility, and mass-produced pages can violate spam policies.

## How to check your visibility in Gemini

**Visibility in the Gemini app takes regular prompt tests, because no Google tool reports it.** The generative AI performance report in Search Console covers AI Overviews and AI Mode, and Google notes that it does not include data from the Gemini app.

You can run the test in four steps:

1. List 10-20 questions customers ask before buying, including questions with and without your business name.
2. Ask them in Gemini in a new conversation, ideally without history or personalization.
3. For each answer, open the "Sources" panel and note whether your page is there, and check whether the text mentions your business name and describes it correctly.
4. Repeat the test every month and compare the results, keeping in mind that answers vary between attempts.

You will see traffic from Gemini links in Google Analytics 4 as referrals from gemini.google.com. A ready regex for filtering traffic from all AI platforms is in [how to track AI visibility](/blog/how-to-track-ai-visibility).

The [CitationOne audit](/how-it-works) does not query the Gemini app, but it checks what Gemini's search relies on - the Google top 10, AI Overviews and AI Mode for your keyword. It also compares your text with competitors on [10 content quality dimensions plus E-E-A-T](/dimensions) and shows which follow-up questions are missing.

> [!REMEMBER]
> Search Console does not show data from the Gemini app. You measure visibility there with regular prompt tests and referrals from gemini.google.com in GA4.

## Summary

Gemini uses training knowledge and Google Search results, and only the second path gives your page a link. **The foundation of visibility in Gemini is Google's index, a deliberate decision about Google-Extended and content that answers customer questions directly.** Start by checking your robots.txt, then align the facts about your business and run your first prompt test in the Gemini app.

[Check your page with the CitationOne audit](https://app.citationone.com/login) to see how it compares with the Google top 10 and whether AI Overviews and AI Mode cite it.

## Frequently asked questions

### Is Gemini SEO different from traditional SEO?

Gemini SEO builds on traditional SEO, because some Gemini answers are grounded in Google Search results. It adds two things classic SEO does not cover, the decision about the Google-Extended token in robots.txt and a consistent description of your business across the web, which the model learns from during training. This part of the work is usually called GEO (generative engine optimization).

### Does blocking Google-Extended remove my site from Gemini?

Blocking Google-Extended limits the use of your content for model training and for answers in Google AI products outside Search. Google notes, however, that models may still link to domains with such a block. The block has no effect on Search, AI Overviews or AI Mode.

### Where does Gemini get information about businesses?

Gemini gets information about businesses from knowledge collected while training the model and from Google Search results fetched at the time of the question. For questions about current data, prices and offers, it turns to search more often. That is why both Google's index and a consistent description of your business across many sources matter.

### Does Search Console show traffic from Gemini?

Search Console does not show traffic from the Gemini app. The generative AI performance report covers only AI Overviews and AI Mode in Search. You will see visits from Gemini links in Google Analytics 4 as referrals from gemini.google.com, and you check your presence in answers with prompt tests.

## Sources

- Google Search Central, [Overview of the Google-Extended token](https://developers.google.com/crawling/docs/google-extended), accessed 2026-12-04.
- Google Search Central, [Optimizing your website for generative AI features on Google Search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), accessed 2026-12-04.
- Gemini Apps Help, [Gemini Apps Privacy Hub](https://support.google.com/gemini/answer/13594961), accessed 2026-12-04.
- Gemini Apps Help, [View related sources from Gemini Apps](https://support.google.com/gemini/answer/14143489), accessed 2026-12-04.
- Search Console Help, [Generative AI performance report (Search)](https://support.google.com/webmasters/answer/16984139), accessed 2026-12-04.
- Search Console Help, [Search generative AI control](https://support.google.com/webmasters/answer/16908024), accessed 2026-12-04.
