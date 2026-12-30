# Paws for a Cause - Shop RTPA

Rescued Treasures Pet Adoptions fundraising storefront. Buildless HTML, shared CSS and JavaScript, and local product imagery.

Production is GitHub Pages at shoprtpa.com in rescuedtreasurescats/shopRTPA. Keep CNAME, .nojekyll, and production hosting configuration unchanged. The older Sites publication is a separate private review copy.

The home page features apparel collections, Giving Bean, Grounds & Hounds, TagsforHope, Rada Cutlery, Litter-Robot referrals, and clearly labeled upcoming cookies. The apparel gallery supports text search, collection filters, and garment filters. Existing category URLs and all 24 curated Amazon product links are preserved. The Amazon brand-search link is the URL supplied by Sue on November 30, 2026.

Amazon and other fundraising partners own checkout and display current prices, options, availability, delivery, and returns. No on-site payments, accounts, inventory, or customer data collection. Cookie concept previews remain labeled as concepts. Public rescue links use rescued-treasures.com.

When adding apparel, keep the all-apparel and collection pages in sync, use the exact product URL and its actual image, update the displayed catalog count, and verify the collection and garment filters. Catalog images are cached locally for reliable loading. Current partner prices, shipping rates, referral discounts, and availability are intentionally left to partner checkout.

The Look Who Got a Tomorrow collection includes the regular T-shirt, women’s V-neck (B0HT7FHGZG), Comfort Colors adult sweatshirt (B0HST2MHBH), and pullover hoodie (B0HTPG7CX1). The V-neck, sweatshirt, and hoodie photos are Sue’s supplied screenshots, framed in the page to show the garment without the Amazon controls or price text. The source images remain unmodified.

Verified Tomorrow products are labeled as front-and-back designs. Their badges open the approved back artwork, and the collection shows a back-design preview. Artwork is losslessly encoded from the original RTPA_Tomorrow_Back_Amazon.png in the rescue’s Amazon apparel Drive folder.

The Rescue Classics crossbody bag (B0HTHKMD7B) appears in Accessories and the searchable main catalog. Its black product photo uses Sue’s supplied screenshot, framed without Amazon controls or pricing; the source image remains unmodified. The product card notes the black and beige options shown in the approved listing.

## See’s Candies — retired

At Sue’s direction, the See’s Candies 2026 fundraiser listing was removed from ShopRTPA. The vendor’s store is scheduled to close December 31, 2026; do not renew unless Sue asks. Original listing and image are retained in repository history/assets for potential reuse. Historical analytics remain intact.

## Winter Wonderland 2026 — completed

The holiday basket and Litter-Robot raffles are closed as of December 29, 2026. All public promotions, merchandise-page navigation links, and ticket checkout controls have been removed. The former listing and prize URLs are reserved for reuse but contain no raffle content and redirect visitors to the normal shop. The public raffle manifest records only closed status. Preserve the historical source via repository history and `RAFFLE_MASTER_LIST_2026.md`. The regular Litter-Robot referral, general donation link, and all other shop partners remain unchanged. Do not reopen or publish a raffle without Sue’s explicit instruction.

### Reuse for the next fundraiser

Retain the inactive listing and detail URLs, shared assets, and historical master list. The complete listing, detail, and homepage feature layouts from the 2026 campaign are preserved in Git commit `c60e0384d2d2a6f881e574d30e205e7a368589d1`. Use those layouts as a reference only: replace all prize information, images, dates, payment destinations, ticket pricing, and campaign metadata with approved new information. Test navigation and checkout before publishing; do not restore the old raffle payment links or automatically reactivate the retired campaign.

## Optional shop analytics

The five regular shopping pages load `assets/analytics.js` and `assets/analytics.css`. Raffle listing/detail pages do not load analytics; keep them excluded. The shared analytics module also allows only the regular page paths. Set the public Google Analytics measurement ID and Microsoft Clarity project ID in the two constants at the top of that module.

Regional defaults apply only when there is no valid saved choice and no Global Privacy Control or Do Not Track signal. Only a positively identified United States visit starts optional analytics automatically, without an automatic consent popup. Other or unknown locations remain opt-in. While the country lookup is pending, analytics stay off and the banner stays hidden, so US visitors do not see a transient popup. Where a choice is needed, Accept and Decline remain equally visible with a short, friendly message and Learn more link. The footer's Privacy choices link is always available.

The single country lookup uses `https://api.country.is/` over HTTPS with CORS, `credentials: 'omit'`, `referrerPolicy: 'no-referrer'`, `cache: 'no-store'`, and a 2.5-second timeout. HTTP errors, invalid/missing country codes, CORS/network errors and timeout all fall back to opt-in. There is no alternate-provider fanout and no timezone or language inference. The service necessarily receives the visitor's connection IP address; the website discards any IP returned in the response and keeps only the two-letter country and timestamp in this tab's session storage for up to 15 minutes. Neither is added to custom analytics events. Known explicit choices and browser privacy signals skip the lookup entirely.

The existing `shoprtpa.analytics.choice.v1` key and accepted/declined values are preserved. Only an actual Accept or Decline action writes that preference, valid for 180 days; automatic US eligibility never becomes a saved acceptance. A delayed country response cannot override a subsequent choice or privacy signal. Existing declines, cross-tab changes, cleared storage and expired choices are respected. If privacy preferences cannot be written and read back, the page falls back to opt-in without a country lookup: neither regional defaults nor an old stored acceptance may start analytics. A fresh Accept can enable this page only. A failed Decline save is also carried in merged history state across withdrawal’s refresh and saved to localStorage when it becomes available. This prevents automatic tracking from restarting when all WebStorage is unavailable. GPC and DNT override even a prior acceptance. Withdrawing while analytics are active disables Google Analytics, revokes both providers' storage consent, clears their first-party cookies, and reloads active pages to unload all provider listeners.

For an automatic US visit, GA4 receives `analytics_storage: granted` as its regional **default**, without an invented consent-update. Keep the Clarity project's **Cookies setting OFF**: regional US visits load Clarity with both `analytics_Storage` and `ad_Storage` denied, allowing cookie-free measurement. Only an explicit Accept grants Clarity analytics storage and sends an explicit Google consent update. Advertising storage, ad user data, ad personalization and Google signals stay disabled in every mode. No on-site payment or purchase/revenue events are claimed.

Keep GA4 enhanced outbound-click, site-search, form-interaction and browser-history page-view measurement off: the module records only explicit whitelisted interactions and never sends apparel search text. GA4 page locations omit queries/fragments, GA4 referrers omit paths/queries, and only ordinary `utm_source`, `utm_medium` and `utm_campaign` labels are used for campaign attribution. Clarity masks search inputs and records its own page URL for heatmaps/replays. Regular page views, devices, acquisition and Clarity heatmaps/replays complement the events below.

| Event | Meaning |
| --- | --- |
| `section_view` | A section heading was at least 40% visible for 700 ms. |
| `vendor_view` | A vendor heading was visible for the same dwell period. |
| `vendor_details` | Opened a vendor information dialog. |
| `vendor_click` | Followed a named partner's shopping/referral link, including dialog links. |
| `apparel_view` | A visible product image passed the dwell period; hidden filtered products are excluded. |
| `apparel_click` | Followed an Amazon product or catalog link. |
| `apparel_details` | Opened the Tomorrow back-art preview. |
| `collection_click` | Followed an apparel collection link. |
| `collection_filter` | Selected a catalog collection filter. |
| `garment_filter` | Changed the garment filter. |
| `donation_click` | Clicked the exact general-donation PayPal button `5B9DBQVHYKR76`. |

Impressions are deduplicated per page load. Register event-scoped custom dimensions for `page_group`, `site_area`, `vendor_name`, `product_id` (Amazon ASIN), `collection_name`, `garment_style`, and `link_position`. Outbound events also supply `link_domain`. No names, email addresses, entered search text, buyer details, order values or ticket purchases are added to these events. Never classify all PayPal links as donations; the basket and robot checkout IDs are distinct and excluded.

The permanent general Donate announcement links on every page use `https://www.paypal.com/donate/?hosted_button_id=5B9DBQVHYKR76`. Keep that URL separate from all raffle checkout URLs.


## Grounds & Hounds Coffee Co.

Grounds & Hounds was activated through RTPA’s existing Impact account on December 11, 2026. The homepage vendor card sits beside Giving Bean and opens the verified affiliate link `https://grounds-and-hounds-coffee-co.sjv.io/2R43Kg`. Qualifying purchases earn a 10% commission. Keep both the card and details-dialog shopping links attributed to RTPA; the general vendor homepage alone does not contain RTPA’s referral attribution. The shoprtpa.com website channel is verified with the Impact meta tag in the homepage head.

Use the real local Alpha Blend product photo and official Grounds & Hounds logo. Sources: `https://groundsandhoundscoffee.com/cdn/shop/files/AlphaBlend-WB-12oz-Website-TastingNotes-2026Bag-1000x1000_600x.jpg?v=1775820689` and `https://groundsandhoundscoffee.com/cdn/shop/files/gh-logo-blue_410x.png?v=1674581307`. The product image and logo are copied without visual changes. Grounds & Hounds handles checkout, availability, prices, shipping, and order support. The listing uses the existing optional analytics policy for vendor views, details, and clicks.
