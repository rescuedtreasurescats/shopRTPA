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
