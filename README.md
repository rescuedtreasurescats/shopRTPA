# Paws for a Cause - Shop RTPA

Rescued Treasures Pet Adoptions fundraising storefront. Buildless HTML, shared CSS and JavaScript, and local product imagery.

Production is GitHub Pages at shoprtpa.com in rescuedtreasurescats/shopRTPA. Keep CNAME, .nojekyll, and production hosting configuration unchanged. The older Sites publication is a separate private review copy.

The home page features apparel collections, See’s Candies, Giving Bean, Litter-Robot referrals, the Winter Wonderland raffle, and clearly labeled upcoming cookies. The apparel gallery supports text search, collection filters, and garment filters. Existing category URLs and all 24 curated Amazon product links are preserved. The Amazon brand-search link is the URL supplied by Sue on November 30, 2026.

Amazon and other fundraising partners own checkout and display current prices, options, availability, delivery, and returns. No on-site payments, accounts, inventory, or customer data collection. Cookie concept previews remain labeled as concepts. Public rescue links use rescued-treasures.com.

When adding apparel, keep the all-apparel and collection pages in sync, use the exact product URL and its actual image, update the displayed catalog count, and verify the collection and garment filters. Catalog images are cached locally for reliable loading. Current partner prices, shipping rates, referral discounts, and availability are intentionally left to partner checkout. Raffle details reflect the approved $10 each / 4 for $30 offer and December 20, 2026 drawing.

The Look Who Got a Tomorrow collection includes the regular T-shirt, women’s V-neck (B0HT7FHGZG), Comfort Colors adult sweatshirt (B0HST2MHBH), and pullover hoodie (B0HTPG7CX1). The V-neck, sweatshirt, and hoodie photos are Sue’s supplied screenshots, framed in the page to show the garment without the Amazon controls or price text. The source images remain unmodified.

Verified Tomorrow products are labeled as front-and-back designs. Their badges open the approved back artwork, and the collection shows a back-design preview. Artwork is losslessly encoded from the original RTPA_Tomorrow_Back_Amazon.png in the rescue’s Amazon apparel Drive folder.

The Rescue Classics crossbody bag (B0HTHKMD7B) appears in Accessories and the searchable main catalog. Its black product photo uses Sue’s supplied screenshot, framed without Amazon controls or pricing; the source image remains unmodified. The product card notes the black and beige options shown in the approved listing.

## Winter Wonderland 2026 raffle feature

The home page has one compact, clickable Winter Wonderland promo. The full prize gallery lives ONLY on raffles.html, with published Books (#1, two winners), Tea (#2), Aveda (#3, Sterling Salon), and Meowy Christmas Stocking (#4) baskets plus the Whisker-donated Litter-Robot 4 grand prize. Sue requested this size correction so the raffle does not crowd out the merchandise. assets/raffles-2026.json stores the approved source details and Facebook permalinks. The basket payment button is CA5LPAJRUANE6 ($5/1 or $20/5); the separate robot button is DLGXZF5BW45ZN ($10/1 or $30/4). Basket drawings are December 20 at 2 p.m. Eastern; robot at 3 p.m. The public posts supplied by Sue are authoritative.

When Sue posts a new basket, add its published name, number, source permalink, approved photo, payment note, sponsor, and short description to the manifest and to the full gallery in the marked WINTER-WONDERLAND-2026 block on raffles.html. Keep index.html as a compact promo linking to raffles.html; NEVER insert basket cards or the full gallery into the homepage. Add its name/link to the running master list. Publish only raffles Sue has approved for the website; their Facebook posts may still be scheduled. Preserve the shared basket dialog and exact phone-number requirement. The manifest is documentation for ongoing edits; HTML is rendered statically and does not fetch the JSON.

Online PayPal buttons close at midnight Eastern after December 18. In-person availability is shown until the relevant drawing, then a thank-you message. All raffle promotions, dialogs, and navigation links are automatically removed from the DOM on December 20, 2026 at 5 p.m. Eastern (22:00 UTC), including the homepage promo, prize page gallery, and open/background tabs on return. The direct raffles.html URL then shows an ended message with a link back to the shop. A pre-paint date check hides them before the shared script runs. The separately scheduled cleanup removes the seasonal source after the event; retain all regular merchandise and the year-round Litter-Robot referral.

Master list source links:
- Basket 1: https://www.facebook.com/groups/147953258572717/permalink/30062073933400588
- Basket 2: https://www.facebook.com/groups/147953258572717/permalink/30067345389540109
- Basket 3: https://www.facebook.com/groups/147953258572717/permalink/30085593834381931
- Grand prize: https://www.facebook.com/groups/147953258572717/permalink/29765998199674831

## Full raffle posts on ShopRTPA

Each gallery photo and Full details & photos link opens an on-site post: raffle-books.html, raffle-tea.html, raffle-aveda.html, and raffle-litter-robot.html. The gallery layout and compact homepage promo are unchanged. Each post reproduces the approved published Facebook body text captured December 3, with local copies of the posted photos (including both book baskets). Facebook UI, comments, reactions, and login prompts are excluded. Truncated display URLs are expanded to the already-approved PayPal payment links. No Facebook account is needed to read or buy tickets.

The manifest stores each prize's detailsPage, photos, postText, sourceCapturedOn, and original Facebook ID. For future raffles, author the complete approved post once, save it in postText, create the matching on-site detail page, and use that same copy for any later Facebook post. Only publish raffles Sue has approved for the website. Keep the homepage promo compact and the gallery card style unchanged; point photo and Full details links to the new detailsPage. Preserve the separate basket/robot payment URLs and note requirements. Online checkout links close after December 18 and all on-site raffle posts expire December 20 at 5 p.m. Eastern, showing an ended message at their direct URLs. Add both on-site and original Facebook links to the running master list.

The website uses direct existing PayPal checkout links; it does not take payments or collect buyer information itself. The Facebook discovery check remains paused while Facebook requires sign-in.

Basket #4, Meowy Christmas Stocking, was published December 3, 2026: https://www.facebook.com/groups/147953258572717/permalink/30085785851029396 . Its complete approved text and locally cached posted photo are on raffle-stocking.html, with BASKET 4 + name + phone number required in the PayPal note. Use the standard basket payment button and prices. The original compact homepage promo is unchanged.

## Lottery raffles (#6 and #7)

Basket 6 is A Little Tree, a Lot of Luck (lottery tree), and Basket 7 is A Wreath of Good Fortune (lottery wreath). Both use the approved revised Winter Wonderland photographs, full approved copy, standard $5/1 or $20/5 basket pricing, and their own basket-number payment notes. Their on-site posts are raffle-lottery-tree.html and raffle-lottery-wreath.html. Facebook posts were scheduled when Sue authorized these website pages; add source permalinks after publication. Preserve the approved copy without teaser sentences that reveal the next raffle. Do not suggest dividing one ticket purchase across multiple raffles; purchases apply to the named raffle. Keep the compact homepage promo unchanged.

## Mani, Pedi & Me Time (#8)

Basket 8 uses Sue’s approved Winter Wonderland photograph of the clear pampering tote, the complete scheduled Facebook copy, standard $5/1 or $20/5 basket pricing, and BASKET 8 + name + phone number in PayPal. Its full on-site post is raffle-mani-pedi.html. The image is the exact selected photo, saved without visual changes. The Facebook post is scheduled; add its permalink after publication. The manifest, compact gallery card, and running master list include Basket 8. The new post inherits the existing online-sales deadline and December 20 seasonal expiry.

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


## Basket 9 - Local Treasures

Local Treasures is the final basket raffle before the grand prize. Sue posted its approved graphic and complete copy on Facebook on December 6, 2026, and authorized publication. Its on-site page is raffle-local-treasures.html. Use BASKET 9 - LOCAL TREASURES plus name and phone in PayPal, with standard $5/1 or $20/5 basket pricing. The source graphic is copied without visual changes. Preserve the three confirmed experiences (Casa Larga, Rochester By Water, Memorial Art Gallery) and the custom Christmas keepsake box; the gallery-pass quantity is unspecified. No gift-certificate expiration wording is in the approved promotional copy. The homepage stays compact, and the gallery now announces that all nine baskets are available. The standard raffle sales cutoff and seasonal removal behavior still apply. Add the original Facebook permalink when supplied.

## Grounds & Hounds Coffee Co.

Grounds & Hounds was activated through RTPA’s existing Impact account on December 11, 2026. The homepage vendor card sits beside Giving Bean and opens the verified affiliate link `https://grounds-and-hounds-coffee-co.sjv.io/2R43Kg`. Qualifying purchases earn a 10% commission. Keep both the card and details-dialog shopping links attributed to RTPA; the general vendor homepage alone does not contain RTPA’s referral attribution. The shoprtpa.com website channel is verified with the Impact meta tag in the homepage head.

Use the real local Alpha Blend product photo and official Grounds & Hounds logo. Sources: `https://groundsandhoundscoffee.com/cdn/shop/files/AlphaBlend-WB-12oz-Website-TastingNotes-2026Bag-1000x1000_600x.jpg?v=1775820689` and `https://groundsandhoundscoffee.com/cdn/shop/files/gh-logo-blue_410x.png?v=1674581307`. The product image and logo are copied without visual changes. Grounds & Hounds handles checkout, availability, prices, shipping, and order support. The listing uses the existing optional analytics policy for vendor views, details, and clicks.
