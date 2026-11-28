// Cyber Monday deal sheet. Same order as the video: mainstream Amazon first, creator gear, AI tools, crypto last.
// Monday morning: recheck every price (Amazon drops new deals at midnight and 8am PT), then update `checked`.
// Each deal: [name, price now, was (or ''), tag, why, link, ends].
// `amz('search words')` builds an Amazon search link with the referral tag. Other links go straight to the brand.
export const TAG = 'actionceo-20';
export const amz = (q: string) => `https://www.amazon.com/s?k=${encodeURIComponent(q).replace(/%20/g, '+')}&tag=${TAG}`;
export const checked = 'Nov 27, 2026';
export const saleEnds = 'Nov 30, 2026';
export const allDealsUrl = `https://www.amazon.com/cybermonday?tag=${TAG}`;

type Deal = [string, string, string, string, string, string, string];
const N = 'Nov 30';

export const sections: { id: string; part: string; title: string; sub: string; deals: Deal[] }[] = [
  { id: 'under-50', part: 'Part 1, Amazon', title: 'Under $50', sub: 'Stocking stuffers and cheap upgrades. Easy impulse buys.', deals: [
    ['Apple AirTag (2nd gen)', '$18.00', '$29.00', 'Buy', 'Cheapest way into Find My. Get the 4-pack if it drops too.', amz('Apple AirTag 2nd generation'), N],
    ['Fire TV Stick 4K Plus', '57% off', '', 'Check', 'Big discount on Amazon devices. Check the dollar price on Amazon.', amz('Fire TV Stick 4K Plus'), N],
    ['Blink Outdoor 4 + Video Doorbell bundle', '$27.00', '', 'Buy', 'Camera plus doorbell for the price of a lunch. Watch the cloud subscription.', amz('Blink Outdoor 4 Video Doorbell bundle'), N],
    ['Life360 Tile tracker (2-pack)', '$26.99', '$44.99', 'If you need it', 'Works on Android and iPhone, unlike AirTag.', amz('Life360 Tile Bluetooth tracker 2 pack'), N],
    ['Stanley Quencher H2.0 40 oz', '$22.50', '$45.00', 'Buy', 'Half off the gift everyone asks for.', amz('Stanley Quencher H2.0 40 oz'), N],
    ['Ring Solar Pathlight', '$24.00', '$34.00', 'If you need it', 'Easy yard upgrade. Pairs with a Ring bridge.', amz('Ring Solar Pathlight'), N],
    ['Anker Nano 45W/65W USB-C charger', '$16.00', '$26.00', 'If you need it', 'Small fast charger. Check if a cable is included.', amz('Anker Nano Charger 65W USB-C'), N],
  ] },
  { id: 'headphones', part: 'Part 1, Amazon', title: 'Headphones and wearables', sub: 'The headline deals. Apple is cheaper on Amazon than at Apple.', deals: [
    ['AirPods Pro 3', '$149.00', '$249.00', 'Buy', 'Best headline deal of the sale. Earlier this month it was $179.', amz('AirPods Pro 3'), N],
    ['Bose QuietComfort headphones', '$167.00', '$359.00', 'Check', '53% off at 1 store, $199 at another. The cheap AirPods Max alternative.', amz('Bose QuietComfort headphones'), N],
    ['Samsung Galaxy Buds 4 Pro', '$169.99', '$249.99', 'If you need it', 'The Android pick over AirPods.', amz('Samsung Galaxy Buds 4 Pro'), N],
    ['Apple Watch SE 3 40mm', '$179.00', '$249.00', 'Buy', 'Cheapest Apple Watch worth buying.', amz('Apple Watch SE 3 40mm'), N],
    ['JBL Charge 6 speaker', '$139.95', '$199.95', 'If you need it', 'Waterproof, loud, doubles as a power bank.', amz('JBL Charge 6'), N],
    ['Beats Solo 4', '50% off', '', 'Check', 'On-ear, good for the gym. Check the dollar price on Amazon.', amz('Beats Solo 4'), N],
    ['Ray-Ban Meta AI glasses (Gen 2)', '25% off', '', 'Check', 'AI glasses with a camera.', amz('Ray-Ban Meta Gen 2 smart glasses'), N],
  ] },
  { id: 'tvs-gaming', part: 'Part 1, Amazon', title: 'TVs and gaming', sub: 'The big-ticket items. A bigger screen does not mean a better picture.', deals: [
    ['Nintendo Switch 2 + Mario Kart World bundle', '$499.00', '', 'Buy', 'Includes 3 months of Switch Online. Saves $87 vs buying separately.', amz('Nintendo Switch 2 Mario Kart World bundle'), N],
    ['LG B6 65" OLED', '$899.00', '$1,999.00', 'Buy', 'Best OLED value on Amazon. More than half off.', amz('LG B6 65 inch OLED TV'), N],
    ['Roku 65" Pro Series OLED', '$799.00', '$1,199.00', 'If you need it', 'Cheapest 65" OLED on the list.', amz('Roku 65 inch Pro Series OLED TV'), N],
    ['Samsung The Frame 65" (2025)', '$897.96', '$1,497.99', 'Maybe', 'Looks like art on the wall. You pay for the look, not the picture.', amz('Samsung The Frame 65 inch 2025'), N],
    ['Hisense 65" U6 Pro Mini LED', '$529.00', '$1,099.00', 'If you need it', 'Bright and cheap. Check the year and refresh rate.', amz('Hisense 65 inch U6 Pro Mini LED'), N],
    ['TCL 65" QM64L Mini LED', '$499.00', '$649.00', 'Budget pick', 'The under-$500 65" pick.', amz('TCL 65 inch QM64L Mini LED'), N],
  ] },
  { id: 'laptops', part: 'Part 1, Amazon', title: 'Laptops, tablets and Kindles', sub: 'Work machines and gifts.', deals: [
    ['MacBook Air M5 13" 16GB 512GB', '$999.00', '$1,299.00', 'Buy', 'Best all-round Mac for work and light editing.', amz('MacBook Air M5 13 inch 16GB 512GB'), N],
    ['iPad (A16) 128GB', '$379.00', '$449.00', 'If you need it', 'Good basic tablet. Budget for a case.', amz('iPad A16 128GB'), N],
    ['iPad mini (A17 Pro)', '$499.00', '$599.00', 'Maybe', 'Pay for the small size only if you want it.', amz('iPad mini A17 Pro'), N],
    ['Kindle Paperwhite 16GB', '$129.99', '$199.99', 'Buy', 'The Kindle most people should get.', amz('Kindle Paperwhite 16GB'), N],
    ['Kindle Colorsoft 16GB', '$169.00', '$289.00', 'If you need it', 'Color screen for comics and magazines.', amz('Kindle Colorsoft 16GB'), N],
  ] },
  { id: 'home', part: 'Part 1, Amazon', title: 'Home and kitchen', sub: 'Practical stuff. Check filters and refills before you buy.', deals: [
    ['Shark Navigator Lift-Away (NV356E)', '$119.99', '$199.99', 'Buy', 'The reliable corded upright, 40% off.', amz('Shark Navigator Lift-Away NV356E'), N],
    ['Cuisinart 4 qt glass basket air fryer', '$83.99', '$139.95', 'If you need it', 'Glass basket, so you can see the food cook.', amz('Cuisinart glass basket air fryer 4 qt'), N],
    ['Keurig K-Duo Hot and Iced', '41% off', '', 'Check', 'Single cup and full pot in 1. Check the dollar price on Amazon.', amz('Keurig K-Duo Hot and Iced coffee maker'), N],
    ['Ember Mug 3', '$89.99', '$129.95', 'Maybe', 'Keeps coffee hot. A desk gift for the person who has everything.', amz('Ember Mug 3'), N],
    ['Roborock Qrevo 2 Pro', '$450.00', '$800.00', 'Check', 'Self-cleaning robot vacuum and mop. This was the Black Friday price, so check it on Amazon.', amz('Roborock Qrevo 2 Pro'), N],
  ] },
  { id: 'creator-gear', part: 'Part 2, creator gear', title: 'Creator gear', sub: 'What I would actually use to shoot. DJI holiday prices on Amazon run through Cyber Monday.', deals: [
    ['DJI Osmo Pocket 3 Creator Combo', '$466.00', '$629.00', 'Buy', 'Comes with the wireless mic. Best walk-and-talk camera for the money.', amz('DJI Osmo Pocket 3 Creator Combo'), N],
    ['DJI Osmo Action 4 Standard Combo', '$179.00', '$299.00', 'If you need it', '40% off. Older model, still a great action cam.', amz('DJI Osmo Action 4 Standard Combo'), N],
    ['Insta360 Mic Pro', '$279.00', '$329.00', 'Maybe', 'Wireless mic kit. Compare it against the DJI mics.', amz('Insta360 Mic Pro'), N],
    ['DJI RS 4 Mini gimbal', '$259.00', '$369.00', 'Maybe', 'For mirrorless cameras. Skip it if you shoot on a phone.', amz('DJI RS 4 Mini gimbal'), N],
  ] },
  { id: 'ai-tools', part: 'Part 3, AI tools', title: 'AI tools on sale', sub: 'Real discounts on tools creators use. Most are first year only, then full price.', deals: [
    ['Suno Pro annual', '$67.20/yr', '$96/yr', 'Buy', 'Extra 30% off annual plans. What I use for the music in my videos.', 'https://suno.com/', N],
    ['ElevenLabs Creator annual', '$99 first year', '$220', 'Buy', '55% off Creator and Pro annual. Voice cloning and dubbing.', 'https://elevenlabs.io/pricing', 'Dec 1'],
    ['Adobe Firefly Pro', '$9.99/mo', '$19.99/mo', 'If you need it', '6 months at half price, first-time subscribers only.', 'https://www.adobe.com/products/firefly/plans.html', 'Dec 6'],
    ['Microsoft 365 Personal with Copilot', '$69.99 first year', '$99.99', 'Maybe', '30% off. Not available if you already had a 365 trial.', 'https://www.microsoft.com/microsoft-365/buy/compare-all-microsoft-365-products', 'Varies, check at checkout'],
  ] },
  { id: 'crypto', part: 'Part 4, crypto', title: 'Protect your crypto', sub: 'Self-custody gear and trading tools. Buy wallets from the maker, never a reseller.', deals: [
    ['Trezor Safe 3, 5 and 7', 'Up to 40% off', '', 'Buy', 'Safe 3 is 33% off, Safe 5 is 38% off, Safe 7 is 28% off, bundles up to 43%. Runs the longest.', 'https://trezor.io/holiday-deals', 'Jan 5, 2027'],
    ['Ledger Nano Gen5, Flex, Stax', 'Free BTC', '', 'Check', '$50 in BTC with Nano Gen5, $70 with Flex, $80 with Stax. Nano X and Nano S Plus are left out.', 'https://shop.ledger.com/', 'Nov 29 or 30, check the terms'],
    ['Tangem wallet', 'Extra 10% off', '', 'If you need it', 'Code BOOST10. Card-style wallet, no cable.', 'https://tangem.com/en/discount-list', N],
    ['TradingView annual plans', 'Up to 80% off', '', 'Check', '80% only on Ultimate. Plus 1 free month.', 'https://www.tradingview.com/black-friday/', 'Dec 1, check the page timer'],
  ] },
];

export const noDeal: [string, string][] = [
  ['ChatGPT', 'No discount. Monthly plans only.'],
  ['Claude', 'No sale. The annual Pro plan ($200 a year vs $240 paying monthly) is the only saving, all year.'],
  ['Perplexity', 'No discount. Bonus credits only.'],
  ['Apple Store', 'No price cuts. Apple gives a gift card with eligible products through Nov 30 instead. Amazon\'s cash discount beats it on AirPods Pro 3: $100 off vs a $50 gift card.'],
];
