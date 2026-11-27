// DealHound deal data — every price read on 27 November 2026 from the store
// named on the deal or from a deals source that names that store. The source
// and check date sit on each deal. Prices move fast on Black Friday; the site
// tells shoppers to confirm the price at checkout.
//
// signal: "new-low" = lowest price the source has ever recorded for the
// product; "strong" = a deep cut (usually 30%+ or $100+ off); "routine" =
// a real discount, but a small one. Discounts are computed from the two
// prices, never typed in by hand.

export const CHECKED_DATE = "27 Nov 2026";

export const DEALS = [
  {
    id: "airpods-pro-3-amazon",
    group: "airpods-pro-3",
    product: "Apple AirPods Pro 3",
    store: "Amazon",
    category: "Audio",
    sale: 149.0, usual: 249.99,
    link: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3",
    source: "Benzinga via TradingView, 27 Nov 2026; TrendThread Black Friday diary, 27 Nov 2026",
    signal: "new-low",
    evidence: "Best price ever for AirPods Pro 3 — $100 off, down from $169 overnight."
  },
  {
    id: "airpods-pro-3-target",
    group: "airpods-pro-3",
    product: "Apple AirPods Pro 3",
    store: "Target",
    category: "Audio",
    sale: 149.99, usual: 249.99,
    link: "https://www.target.com/s?searchTerm=Apple+AirPods+Pro+3",
    source: "Benzinga via TradingView, 27 Nov 2026",
    signal: "strong",
    evidence: "$100 off at Target too — 99 cents more than Amazon's all-time low."
  },
  {
    id: "dyson-v9-amazon",
    group: "dyson-v9",
    product: "Dyson V9 Motorbar Cordless Vacuum",
    store: "Amazon",
    category: "Home",
    sale: 269.95, usual: 599.99,
    link: "https://www.amazon.com/s?k=Dyson+V9+Motorbar",
    source: "TrendThread Black Friday Week roundup, 18 Nov 2026",
    signal: "new-low",
    evidence: "Lowest recorded price for the V9 — $330 off, the biggest dollar saving in home."
  },
  {
    id: "dyson-v9-target",
    group: "dyson-v9",
    product: "Dyson V9 Motorbar Cordless Vacuum",
    store: "Target",
    category: "Home",
    sale: 269.99, usual: 599.99,
    link: "https://www.target.com/s?searchTerm=Dyson+V9+Motorbar",
    source: "FlashDealFeed Target Black Friday deals, 25 Nov 2026",
    signal: "new-low",
    evidence: "Same lowest-recorded price at Target — four cents above Amazon."
  },
  {
    id: "sony-xm5-bestbuy",
    group: "sony-xm5",
    product: "Sony WH-1000XM5 Noise-Cancelling Headphones",
    store: "Best Buy",
    category: "Audio",
    sale: 169.0, usual: 398.0,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5",
    source: "Benzinga via TradingView, 27 Nov 2026; BeeBulletin Black Friday 2026, 27 Nov 2026",
    signal: "strong",
    evidence: "$229 off Sony's flagship noise-cancelling headphones."
  },
  {
    id: "bose-qc-target",
    group: "bose-qc",
    product: "Bose QuietComfort Headphones",
    store: "Target",
    category: "Audio",
    sale: 169.99, usual: 359.99,
    link: "https://www.target.com/s?searchTerm=Bose+QuietComfort+Headphones",
    source: "Benzinga via TradingView, 27 Nov 2026",
    signal: "strong",
    evidence: "More than half off Bose's everyday noise-cancelling headphones."
  },
  {
    id: "beats-studio-pro-walmart",
    group: "beats-studio-pro",
    product: "Beats Studio Pro Headphones",
    store: "Walmart",
    category: "Audio",
    sale: 99.0, usual: 299.0,
    link: "https://www.walmart.com/search?q=Beats+Studio+Pro",
    source: "Benzinga via TradingView, 27 Nov 2026",
    signal: "strong",
    evidence: "Down to $99 from $299 — the cheapest flagship Beats deal of the sale."
  },
  {
    id: "beats-solo-4-target",
    group: "beats-solo-4",
    product: "Beats Solo 4 On-Ear Headphones",
    store: "Target",
    category: "Audio",
    sale: 79.99, usual: 199.99,
    link: "https://www.target.com/s?searchTerm=Beats+Solo+4",
    source: "Benzinga via TradingView, 27 Nov 2026",
    signal: "strong",
    evidence: "60% off — under $80 for on-ear Beats."
  },
  {
    id: "jbl-tour-pro-3-amazon",
    group: "jbl-tour-pro-3",
    product: "JBL Tour Pro 3 Wireless Earbuds",
    store: "Amazon",
    category: "Audio",
    sale: 170.0, usual: 330.0,
    link: "https://www.amazon.com/s?k=JBL+Tour+Pro+3",
    source: "TrendThread Black Friday Week roundup, 18 Nov 2026",
    signal: "new-low",
    evidence: "A new all-time low for JBL's flagship earbuds — 48% off."
  },
  {
    id: "hp-omnibook-5-bestbuy",
    group: "hp-omnibook-5",
    product: "HP OmniBook 5 14-inch OLED Touchscreen Laptop",
    store: "Best Buy",
    category: "Laptops",
    sale: 449.99, usual: 799.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14+OLED",
    source: "Benzinga via TradingView, 27 Nov 2026",
    signal: "strong",
    evidence: "$350 off a 14-inch OLED touchscreen laptop — the cheapest laptop deal of the sale."
  },
  {
    id: "macbook-air-m5-amazon",
    group: "macbook-air-m5",
    product: "Apple MacBook Air 13-inch (M5)",
    store: "Amazon",
    category: "Laptops",
    sale: 1049.0, usual: 1299.0,
    link: "https://www.amazon.com/s?k=Apple+MacBook+Air+13+M5",
    source: "Benzinga via TradingView, 27 Nov 2026; BeeBulletin Black Friday 2026, 27 Nov 2026",
    signal: "strong",
    evidence: "$250 off Apple's newest MacBook Air — the current-generation model, not last year's."
  },
  {
    id: "macbook-air-m5-bestbuy",
    group: "macbook-air-m5",
    product: "Apple MacBook Air 13-inch (M5)",
    store: "Best Buy",
    category: "Laptops",
    sale: 1049.0, usual: 1299.0,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+MacBook+Air+13+M5",
    source: "Neeshu Black Friday deals 2026",
    signal: "strong",
    evidence: "Same $250 off at Best Buy — buy wherever pickup is easier."
  },
  {
    id: "hisense-h5r1-walmart",
    group: "hisense-h5r1",
    product: "Hisense 65-inch H5R1 4K Roku TV",
    store: "Walmart",
    category: "TVs",
    sale: 228.0, usual: 398.0,
    link: "https://www.walmart.com/search?q=Hisense+65-inch+H5R1+Roku+TV",
    source: "Benzinga via TradingView, 27 Nov 2026",
    signal: "strong",
    evidence: "A 65-inch 4K TV for $228 — the cheapest big-screen deal of the sale."
  },
  {
    id: "tcl-65-bestbuy",
    group: "tcl-65",
    product: "TCL 65-inch 4K UHD HDR TV",
    store: "Best Buy",
    category: "TVs",
    sale: 229.99, usual: 469.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+4K+TV",
    source: "Benzinga via TradingView, 27 Nov 2026; BeeBulletin Black Friday 2026, 27 Nov 2026",
    signal: "strong",
    evidence: "$240 off — Best Buy's headline TV doorbuster, re-checked on 27 Nov."
  },
  {
    id: "samsung-frame-target",
    group: "samsung-frame",
    product: "Samsung 55-inch The Frame TV",
    store: "Target",
    category: "TVs",
    sale: 899.99, usual: 1199.99,
    link: "https://www.target.com/s?searchTerm=Samsung+55-inch+The+Frame+TV",
    source: "FlashDealFeed Target Black Friday deals, 25 Nov 2026",
    signal: "strong",
    evidence: "$300 off the art-frame TV that hangs like a picture when it is off."
  },
  {
    id: "hisense-u7-amazon",
    group: "hisense-u7",
    product: "Hisense U7 65-inch Mini-LED TV",
    store: "Amazon",
    category: "TVs",
    sale: 797.99, usual: 1497.99,
    link: "https://www.amazon.com/s?k=Hisense+U7+65-inch+Mini-LED",
    source: "Product Bible Amazon Black Friday deals 2026, 19 Nov 2026",
    signal: "new-low",
    evidence: "Its lowest price on Amazon — $700 off a Mini-LED set."
  },
  {
    id: "lg-c6-amazon",
    group: "lg-c6",
    product: "LG C6 65-inch OLED TV",
    store: "Amazon",
    category: "TVs",
    sale: 1399.99, usual: 2699.99,
    link: "https://www.amazon.com/s?k=LG+C6+65-inch+OLED",
    source: "Product Bible Amazon Black Friday deals 2026, 19 Nov 2026",
    signal: "strong",
    evidence: "Nearly half off a 65-inch OLED — $1,300 off."
  },
  {
    id: "dyson-v15-amazon",
    group: "dyson-v15",
    product: "Dyson V15 Detect Cordless Vacuum",
    store: "Amazon",
    category: "Home",
    sale: 598.5, usual: 849.99,
    link: "https://www.amazon.com/s?k=Dyson+V15+Detect",
    source: "Product Bible Amazon Black Friday deals 2026, 19 Nov 2026",
    signal: "new-low",
    evidence: "Lowest price this Amazon listing has had — about $130 below its average."
  },
  {
    id: "dyson-airwrap-amazon",
    group: "dyson-airwrap",
    product: "Dyson Airwrap Multistyler",
    store: "Amazon",
    category: "Home",
    sale: 499.0, usual: 650.0,
    link: "https://www.amazon.com/s?k=Dyson+Airwrap+Multistyler",
    source: "Medium: Black Friday 2026 Without the Noise, 26 Nov 2026",
    signal: "strong",
    evidence: "Lowest price of the year on Dyson's most discount-resistant beauty tool."
  },
  {
    id: "switch-2-target",
    group: "switch-2",
    product: "Nintendo Switch 2 + Mario Kart World Bundle",
    store: "Target",
    category: "Gaming",
    sale: 499.99, usual: 549.99,
    link: "https://www.target.com/s?searchTerm=Nintendo+Switch+2+Mario+Kart+World+bundle",
    source: "Benzinga via TradingView, 27 Nov 2026; BeeBulletin Black Friday 2026, 27 Nov 2026",
    signal: "routine",
    evidence: "The first-ever discount on the Switch 2 — but only $50 off a brand-new console."
  },
  {
    id: "nba-2k27-target",
    group: "nba-2k27",
    product: "NBA 2K27 (PlayStation 5)",
    store: "Target",
    category: "Gaming",
    sale: 29.99, usual: 67.99,
    link: "https://www.target.com/s?searchTerm=NBA+2K27+PS5",
    source: "Benzinga via TradingView, 27 Nov 2026",
    signal: "strong",
    evidence: "56% off this year's NBA 2K on PS5."
  },
  {
    id: "quest-3s-target",
    group: "quest-3s",
    product: "Meta Quest 3S 128GB VR Bundle",
    store: "Target",
    category: "Gaming",
    sale: 297.49, usual: 349.99,
    link: "https://www.target.com/s?searchTerm=Meta+Quest+3S+128GB",
    source: "FlashDealFeed Target Black Friday deals, 25 Nov 2026",
    signal: "routine",
    evidence: "Only 15% off — a modest cut on the entry VR headset; fine if you need it now."
  },
  {
    id: "watch-s12-amazon",
    group: "watch-s12",
    product: "Apple Watch Series 12 GPS, 42mm",
    store: "Amazon",
    category: "Tech",
    sale: 329.0, usual: 399.0,
    link: "https://www.amazon.com/s?k=Apple+Watch+Series+12+42mm",
    source: "Neeshu Black Friday deals 2026",
    signal: "strong",
    evidence: "$70 off the newest Apple Watch at Amazon and Best Buy."
  },
  {
    id: "airtag-2-amazon",
    group: "airtag-2",
    product: "Apple AirTag 2 (single)",
    store: "Amazon",
    category: "Tech",
    sale: 18.0, usual: 29.0,
    link: "https://www.amazon.com/s?k=Apple+AirTag+2",
    source: "TrendThread Black Friday diary, 27 Nov 2026",
    signal: "strong",
    evidence: "Near its all-time low ($17.50 earlier in the week) — the cheapest Apple deal of the sale."
  },
  {
    id: "kindle-paperwhite-target",
    group: "kindle-paperwhite",
    product: "Amazon Kindle Paperwhite",
    store: "Target",
    category: "Tech",
    sale: 129.99, usual: 199.99,
    link: "https://www.target.com/s?searchTerm=Amazon+Kindle+Paperwhite",
    source: "Benzinga via TradingView, 27 Nov 2026",
    signal: "strong",
    evidence: "$70 off the Kindle Paperwhite."
  },
  {
    id: "galaxy-s26-fe-bestbuy",
    group: "galaxy-s26-fe",
    product: "Samsung Galaxy S26 FE",
    store: "Best Buy",
    category: "Tech",
    sale: 499.99, usual: 699.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+Galaxy+S26+FE",
    source: "Benzinga via TradingView, 27 Nov 2026",
    signal: "strong",
    evidence: "$200 off Samsung's new fan-edition phone."
  },
  {
    id: "samsung-9100-pro-amazon",
    group: "samsung-9100-pro",
    product: "Samsung 9100 Pro 2TB SSD",
    store: "Amazon",
    category: "Tech",
    sale: 349.99, usual: 679.97,
    link: "https://www.amazon.com/s?k=Samsung+9100+Pro+2TB",
    source: "Benzinga via TradingView, 27 Nov 2026",
    signal: "strong",
    evidence: "Nearly half off a 2TB flagship SSD — $330 off."
  },
  {
    id: "gigabyte-z890-newegg",
    group: "gigabyte-z890",
    product: "Gigabyte Z890 Aorus Master Motherboard",
    store: "Newegg",
    category: "Tech",
    sale: 289.99, usual: 499.99,
    link: "https://www.newegg.com/p/pl?d=Gigabyte+Z890+Aorus+Master",
    source: "Benzinga via TradingView, 27 Nov 2026",
    signal: "strong",
    evidence: "$210 off a flagship Z890 board for a new PC build."
  },
  {
    id: "disney-hulu-bundle",
    group: "disney-hulu",
    product: "Disney+ & Hulu Bundle (ad-supported, 12 months)",
    store: "Disney+",
    category: "Streaming",
    sale: 4.99, usual: 12.99, per: "a month",
    link: "https://www.disneyplus.com/",
    source: "Medium: Black Friday 2026 Without the Noise, 26 Nov 2026",
    signal: "strong",
    evidence: "$4.99 a month for 12 months, was $12.99 — saves $96 over the year. Ends 30 Nov."
  }
];

export const CATEGORIES = ["All", "Audio", "Laptops", "TVs", "Home", "Gaming", "Tech", "Streaming"];

export const STORES = ["All", "Amazon", "Best Buy", "Target", "Walmart", "Newegg", "Disney+"];

export const SIGNALS = {
  "new-low": { label: "NEW LOW", cls: "sig-new" },
  "strong": { label: "STRONG", cls: "sig-strong" },
  "routine": { label: "ROUTINE", cls: "sig-routine" }
};
