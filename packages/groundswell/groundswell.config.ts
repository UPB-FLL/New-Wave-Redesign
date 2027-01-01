import { INDUSTRIES } from './industries.js';
import { validateConfig, type GroundswellConfig, type Triple } from './src/config.js';

/**
 * Groundswell's setup file. Every published figure carries its source and
 * edition; everything else is a rule New Wave chose, and says so. Change a
 * number here, not in the code. `validateConfig` checks the file when it is
 * loaded and lists every problem at once.
 *
 * Researched October 21, 2026. Re-check each source when its publisher
 * releases a new edition (LocaliQ updates its benchmarks yearly).
 */

/**
 * Most sources publish one median. The low and high scenarios are a spread
 * around it (New Wave's rule, not a published figure): clicks cost a quarter
 * more and convert a quarter less in the low scenario, and cost 15% less and
 * convert 10% more in the high one.
 */
const cost = (median: number): Triple => [median * 1.25, median, median * 0.85];
const rate = (median: number): Triple => [median * 0.75, median, median * 1.1];
/** Search click-through and conversion rates stay at the median: `search` below discounts them per scenario. */
const flat = (median: number): Triple => [median, median, median];

const LOCALIQ_SEARCH = {
  source: 'LocaliQ and WordStream, Search Advertising Benchmarks for Every Industry (medians, US campaigns, April 2025 to March 2026)',
  url: 'https://localiq.com/blog/search-advertising-benchmarks/',
  as_of: '2026',
};
const LOCALIQ_FACEBOOK = {
  source: 'LocaliQ and WordStream, Facebook Advertising Benchmarks for 2026',
  url: 'https://localiq.com/blog/facebook-advertising-benchmarks/',
  as_of: '2026',
};

export const GROUNDSWELL_CONFIG: GroundswellConfig = validateConfig({
  version: 1,

  // New Wave's internal cost of a team hour, set by the owner on October 21, 2026. Every non-ad change's cost is
  // its hours at this rate, so changes are ranked by return on the team's time as well as on ad spend.
  team: { hourly_cost: 75, basis: 'New Wave’s internal cost of a team hour (set by the owner, October 21, 2026).' },

  // New Wave's estimates of team time per change ([low case, medium, high case]: the low case takes longest).
  // Edit them to match how long the team really takes; every ranking moves with them.
  effort: {
    search_campaign: { hours: [8, 6, 4], monthly_hours: [4, 3, 2], basis: 'Build one search campaign, then manage it weekly.' },
    social_campaign: { hours: [6, 4, 3], monthly_hours: [3, 2, 1], basis: 'Build one social test with its creative, then manage it.' },
    service_page_seo: { hours: [12, 8, 6], basis: 'Write or rework one page for one set of searches, with its links.' },
    merge_pages: { hours: [10, 6, 4], basis: 'Merge pages that compete for the same search, with redirects.' },
    entry_layers: { hours: [3, 2, 1], basis: 'Combine the age and cookie steps; move any promotion off the entry.' },
    best_of_pitch: { hours: [8, 6, 4], basis: 'Pitch the city guides and lists that name rivals.' },
    profile_posts: { hours: [1, 1, 1], monthly_hours: [4, 3, 2], basis: 'A Google Business Profile post every week.' },
    review_requests: { hours: [3, 2, 1], monthly_hours: [2, 1, 1], basis: 'Review cards and a follow-up after visits or events.' },
    listing_fixes: { hours: [2, 1, 1], basis: 'Correct a broken or out-of-date listing.' },
    site_fix: { hours: [4, 3, 2], basis: 'One small website fix: page titles, structured data, tracking tags, or a booking link.' },
    social_posts: { hours: [2, 1, 1], monthly_hours: [6, 4, 3], basis: 'Plan and post to one social account every week.' },
  },

  impact: {
    organic_ctr: {
      source: 'Advanced Web Ranking, Google Organic CTR by Position: 2026 Study (unbranded searches, all devices, US, July 2026)',
      url: 'https://www.advancedwebranking.com/seo/organic-ctr',
      as_of: '2026',
      by_position: [0.1938, 0.0964, 0.0602, 0.0388, 0.0268, 0.0186, 0.0137, 0.011, 0.0094, 0.0081],
    },
    local_pack_ctr: {
      source: 'First Page Sage, Google Click-Through Rates by Ranking Position in 2026 (local pack; an agency panel, positions 1 to 3 only)',
      url: 'https://firstpagesage.com/reports/google-click-through-rates-ctrs-by-ranking-position/',
      as_of: '2026',
      by_position: [0.148, 0.126, 0.119],
    },
    // New Wave's rule: an SEO change shows nothing for two months, then builds to full effect by month six.
    seo_ramp: [0, 0, 0.25, 0.5, 0.75],
    seo_target: {
      positions: [10, 6, 4],
      basis: 'New Wave’s estimate of where one dedicated page reaches by month six: tenth, sixth or fourth place.',
    },
  },

  incrementality: {
    source: 'Chan, Kumar, Ma and Koehler (Google, 2012), 390 search-ad pause studies',
    as_of: '2012',
    ranks_first: 0.5,
    ranks_2_to_4: 0.82,
    ranks_5_plus: 0.96,
  },

  platforms: {
    google_search: {
      id: 'google_search',
      label: 'Google Search',
      buying: 'search',
      benchmarks: { ...LOCALIQ_SEARCH, cpc: cost(5.42), ctr: flat(0.0664), cvr: flat(0.0818) },
      by_industry: {
        'Restaurants & Food': { ...LOCALIQ_SEARCH, cpc: cost(2.05), ctr: flat(0.0683), cvr: flat(0.0805) },
        'Home & Home Improvement': { ...LOCALIQ_SEARCH, cpc: cost(8.33), ctr: flat(0.0647), cvr: flat(0.0805) },
        'Business Services': { ...LOCALIQ_SEARCH, cpc: cost(5.87), ctr: flat(0.061), cvr: flat(0.0485) },
        'Animals & Pets': { ...LOCALIQ_SEARCH, cpc: cost(4.06), ctr: flat(0.0749), cvr: flat(0.1622) },
      },
      template: {
        source: 'Google Ads Help, About responsive search ads; Display URL paths',
        url: 'https://support.google.com/google-ads/answer/7684791',
        as_of: '2026',
        format: 'Responsive search ad',
        fields: {
          headlines: { max_chars: 30, min_count: 3, max_count: 15 },
          descriptions: { max_chars: 90, min_count: 2, max_count: 4 },
          path1: { max_chars: 15, min_count: 0 },
          path2: { max_chars: 15, min_count: 0 },
        },
      },
      restricted_categories: {
        alcohol: {
          rule: 'Google allows alcohol ads in the US if they do not target or mainly appeal to people under the drinking age, or encourage excessive drinking.',
          blocks_self_serve: false,
          source: 'Google Ads policy: Alcohol',
          url: 'https://support.google.com/adspolicy/answer/6012382',
        },
      },
    },

    meta: {
      id: 'meta',
      label: 'Meta (Facebook and Instagram)',
      buying: 'social',
      benchmarks: {
        ...LOCALIQ_FACEBOOK,
        cpc: cost(0.6),
        ctr: rate(0.0193),
        cvr: rate(0.0854),
        cpl: cost(27.39),
        note: 'cost per click and click-through from traffic campaigns; leads at the lead-campaign cost per lead',
      },
      by_industry: {
        'Restaurants & Food': {
          ...LOCALIQ_FACEBOOK,
          cpc: cost(0.45),
          ctr: rate(0.0268),
          cvr: rate(0.0854),
          cpl: cost(27.39),
          note: 'restaurant traffic-campaign cost per click and click-through; the 2026 edition publishes no restaurant lead figures, so leads use the all-industry cost per lead',
        },
        'Home & Home Improvement': {
          ...LOCALIQ_FACEBOOK,
          cpc: cost(0.63),
          ctr: rate(0.0176),
          cvr: rate(0.0532),
          cpl: cost(42.95),
          note: 'traffic cost per click and click-through; leads at the lead-campaign cost per lead',
        },
        'Business Services': {
          ...LOCALIQ_FACEBOOK,
          cpc: cost(0.7),
          ctr: rate(0.0164),
          cvr: rate(0.0854),
          cpl: cost(27.39),
          note: 'traffic cost per click and click-through; no Business Services lead figures, so leads use the all-industry cost per lead',
        },
        'Animals & Pets': {
          ...LOCALIQ_FACEBOOK,
          cpc: cost(0.51),
          ctr: rate(0.0185),
          cvr: rate(0.0854),
          cpl: cost(27.39),
          note: 'traffic cost per click and click-through; the 2026 edition publishes no Animals & Pets lead figures, so leads use the all-industry cost per lead',
        },
      },
      template: {
        source: 'Meta Ads Guide: Facebook Feed and Instagram Feed image ads (recommended lengths)',
        url: 'https://www.facebook.com/business/ads-guide/update/image/instagram-feed',
        as_of: '2026',
        format: 'Feed image ad',
        fields: {
          primary_text: { max_chars: 125, note: 'Instagram Feed recommendation; Facebook Feed recommends 50 to 150' },
          headline: { max_chars: 27, note: 'Facebook Feed recommendation (Instagram allows 40)' },
          description: { max_chars: 25, min_count: 0 },
        },
      },
      test_budget: {
        min_monthly: 150,
        share_of_search_spend: 0.5,
        basis: 'New Wave’s smallest useful test, about $5 a day, or half the angle’s search spend if larger (a setup-file rule, not a Meta requirement).',
      },
      restricted_categories: {
        alcohol: {
          rule: 'Meta requires alcohol ads in the US to target people 21 or older.',
          blocks_self_serve: false,
          source: 'Meta Advertising Standards: Alcohol',
          url: 'https://transparency.meta.com/policies/ad-standards/restricted-goods-services/alcohol/',
        },
      },
    },

    reddit: {
      id: 'reddit',
      label: 'Reddit',
      buying: 'social',
      benchmarks: null,
      benchmarks_missing:
        'No credible published Reddit cost per click or click-through rate was found in October 2026 (WordStream gives only a $0.50 to $15 cost per thousand views), so Reddit spend is not modeled.',
      template: {
        source: 'Reddit Ads Help: Reddit Ad Unit Specifications',
        url: 'https://business.reddithelp.com/en/categories/campaign-setup/reddit-ad-unit-specifications',
        as_of: '2026',
        format: 'Promoted post',
        fields: {
          headline: { max_chars: 300, note: '100 on mobile in the conversation placement' },
          body: { max_chars: 40000, min_count: 0 },
        },
      },
      test_budget: {
        min_monthly: 150,
        share_of_search_spend: 0.5,
        basis: 'About $5 a day, the minimum third-party guides report for Reddit (not confirmed on Reddit’s own help pages).',
      },
      restricted_categories: {
        alcohol: {
          rule: 'Reddit runs alcohol ads only through its managed sales team, which asks for a commitment of $10,000 or more a quarter, so a self-serve test is not possible.',
          blocks_self_serve: true,
          source: 'Reddit Ads Help: About Reddit’s ad review process; How to purchase Reddit Ads',
          url: 'https://business.reddithelp.com/s/article/How-to-purchase-Reddit-Ads',
        },
      },
    },

    tiktok: {
      id: 'tiktok',
      label: 'TikTok',
      buying: 'social',
      benchmarks: {
        source: 'Lebesgue, TikTok Ads Benchmarks for CTR, CR, and CPM (2026 update; ecommerce campaigns)',
        url: 'https://lebesgue.io/tiktok-ads/tiktok-ads-benchmarks-for-ctr-cr-and-cpm',
        as_of: '2026',
        // $4.80 per thousand views at a 0.61% click-through rate is about $0.79 a click.
        cpc: cost(4.8 / (1000 * 0.0061)),
        ctr: rate(0.0061),
        cvr: rate(0.0192),
        note: 'cost per click derived from the report’s cost per thousand views ($4.80) and click-through rate (0.61%)',
      },
      template: {
        source: 'TikTok Ads Manager Help: Auction In-Feed Ads; TopView specifications',
        url: 'https://ads.tiktok.com/help/article/tiktok-auction-in-feed-ads',
        as_of: '2026',
        format: 'In-feed ad',
        fields: {
          ad_text: { max_chars: 100 },
          display_name: { max_chars: 20 },
        },
      },
      test_budget: {
        min_monthly: 620,
        share_of_search_spend: 0.5,
        basis: 'TikTok’s minimum: an ad group’s daily budget must be more than $20, about $620 for a 31-day month.',
      },
      restricted_categories: {
        alcohol: {
          rule: 'In the US, TikTok alcohol ads must be shown only to people 25 and older, land on an age-gated page, and run through a TikTok sales representative, so a self-serve test is not possible.',
          blocks_self_serve: true,
          source: 'TikTok Ads policy: Alcohol, market-specific requirements',
          url: 'https://ads.tiktok.com/help/article/alcohol-market-specific-requirements',
        },
      },
    },

    linkedin: {
      id: 'linkedin',
      label: 'LinkedIn',
      buying: 'social',
      benchmarks: {
        source: 'ZenABM, LinkedIn Ads Benchmarks: Real Data from 211 B2B Companies (US medians; a vendor dataset)',
        url: 'https://zenabm.com/blog/linkedin-ads-benchmarks-2026',
        as_of: '2026',
        cpc: cost(8.99),
        ctr: rate(0.0052),
        cvr: null,
        note: 'no conversion rate is published, so LinkedIn rows show cost and clicks only',
      },
      template: {
        source: 'LinkedIn Help: Single image ads advertising specifications',
        url: 'https://www.linkedin.com/help/lms/answer/a426534',
        as_of: '2026',
        format: 'Single image ad',
        fields: {
          intro_text: { max_chars: 150, note: 'to avoid truncation; the maximum is 3,000' },
          headline: { max_chars: 70, note: 'to avoid truncation; the maximum is 200' },
          description: { max_chars: 100, min_count: 0 },
        },
      },
      test_budget: {
        min_monthly: 300,
        share_of_search_spend: 0.5,
        basis: 'LinkedIn’s minimum daily budget of $10, about $300 a month.',
      },
    },
  },

  industries: INDUSTRIES,

  search: {
    // New Wave's rules for a new, modest account (as in the audit's ROI method).
    impression_share: [0.5, 0.65, 0.75],
    ctr_factor: [0.8, 1, 1.1],
    cvr_factor: [0.6, 0.8, 1],
    ramp: [0.5, 0.75],
  },

  tiers: {
    cpc: [1, 3],
    clicks: [20, 100],
    roi_strong: 1,
  },

  min_angle_searches: 100,

  // New Wave's rule: a row the published benchmarks say loses money is still worth a small, stop-lossed test when a
  // competitor is on record advertising on that platform (the Meta Ad Library, the Ads Transparency Center, Ahrefs
  // paid pages). Rivals paying for the channel is evidence the benchmarks do not carry; the test measures the real
  // cost per lead before anything larger is decided.
  rival_ads_test: {
    enabled: true,
    basis: 'A competitor advertising on the platform (public ad libraries and Ahrefs paid pages) is evidence the published benchmarks do not carry, so the row is tested with a stop-loss rather than skipped (New Wave’s rule, October 30, 2026).',
  },

  // New Wave's rule, stricter than Google's current policy: TikTok bans absolute claims about a region or brand
  // ("Misleading and false content"), and the FTC expects any objective claim to be substantiated.
  unsupported_claims: ['best', '#1', 'number one', 'no. 1', 'top-rated', 'top rated', 'guaranteed', 'cheapest', 'world-class'],

  // Review, re-interpret, re-run (src/verify.ts): a later read must agree with an earlier one within the tolerance;
  // after max_rounds, or when the reviewer drops more than max_review_drops of the write-up, a person decides.
  // New Wave's rules.
  verification: {
    tolerance: 0.1,
    max_rounds: 3,
    max_review_drops: 0.25,
  },

  // The competitor benchmark (src/benchmark/): the business against its top two competitors.
  benchmark: {
    // Each account costs ScrapeCreators credits, Ahrefs units and render time, so the cap lives here, not in the admin screen.
    accounts: 3,
    pricing_pages_per_account: 10,
    entry_product_max: 600,
    // Working bands, not a published benchmark: replace them with a cited report when one is chosen.
    engagement_bands: {
      source: 'New Wave’s working bands for small accounts (an assumption, not a published benchmark)',
      as_of: '2026',
      very_low_below: 0.001,
      low_below: 0.003,
      normal_below: 0.01,
    },
    press_domains: [
      'cnn.com', 'vogue.com', 'healthline.com', 'webmd.com', 'businessinsider.com', 'huffpost.com', 'msn.com', 'nytimes.com',
      'forbes.com', 'shape.com', 'womenshealthmag.com', 'menshealth.com', 'mindbodygreen.com', 'wellandgood.com', 'usatoday.com',
      'washingtonpost.com', 'wsj.com', 'bloomberg.com', 'cnbc.com', 'nbcnews.com', 'cbsnews.com', 'abcnews.go.com', 'foxnews.com',
      'npr.org', 'today.com', 'people.com', 'yahoo.com', 'apnews.com', 'reuters.com', 'theguardian.com', 'bbc.com', 'inc.com',
      'entrepreneur.com', 'fastcompany.com', 'eater.com', 'timeout.com', 'thrillist.com', 'bonappetit.com', 'foodandwine.com',
    ],
    platform_hosts: ['blogspot.com', 'wordpress.com', 'squarespace.com', 'amazonaws.com', 'wixsite.com', 'medium.com', 'tumblr.com', 'weebly.com'],
    do_not_copy: [
      'Claims the business cannot prove (best, number one, guaranteed results).',
      'Non-refundable high-ticket offers sold to cold traffic.',
      'Disparaging a competitor or another profession.',
    ],
  },

  // The ad sets (src/adsets.ts): Meta and Google structures built from the plan's rows. New Wave's rules, not a platform's.
  adsets: {
    engagement_share: [0.15, 0.2, 0.25],
    engagement_basis:
      'New Wave’s rule: at the medium budget, about a fifth of the plan’s monthly spend (never less than Meta’s smallest useful test) puts the business’s best posts in front of the people the leads sets retarget. Not a published benchmark.',
    rankings_positions: [4, 20],
    rankings_min_searches: 30,
    keywords_per_group: 12,
    default_negatives: ['jobs', 'job', 'careers', 'career', 'salary', 'hiring', 'diy', 'how to', 'youtube', 'reddit'],
    negatives_basis: 'New Wave’s starting list for a local business’s search campaign; the plan adds the business’s own.',
    carousel: { max_slides: 8, caption_max_chars: 2200, source: 'Instagram Help Center: captions (2,200 characters); slides are New Wave’s rule', as_of: '2026' },
    budget_multipliers: [0.5, 1, 2],
    budget_basis:
      'New Wave’s rule: the low budget is half the plan’s base-case spend and the high budget double it, each priced at the base case’s cost per click and conversion; search spend stops at the clicks the area’s searches can supply.',
    channel_multipliers: [1, 2, 4],
    channel_basis: 'New Wave’s rule: a Reddit or TikTok set without a priced plan row starts at the platform’s smallest useful test, then twice and four times it.',
    proof: {
      min_rating: 4.5,
      min_reviews: 50,
      basis: 'New Wave’s rule: an ad states the business’s rating only at 4.5 or more on 50 or more reviews, with the platform named; review text is never quoted in an ad (the reviewers’ words are theirs).',
    },
    actuals: {
      min_clicks: 50,
      min_leads: 5,
      basis:
        'New Wave’s rule: past 50 clicks the account’s own cost per click replaces the published one, and past 5 leads Meta’s own cost per lead does. A Google Ads conversion is whatever the account counts, so the published conversion rate stays.',
    },
  },
});
