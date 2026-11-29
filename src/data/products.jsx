export const categories = [
  'Electronics',
  'Fashion',
  'Beauty',
  'Home and kitchen',
  'Travel'
];

export const products = [
  {
    id: 1,
    title: 'Boat Rockerz 113, 40H Battery, Dual Pair, Fast Charge, ENx Tech, Stream Ad Free Music via App Support, Magnetic Buds, Bluetooth Neckband, Wireless with Mic in Ear Earphones (Active Black)',
    category: 'Electronics',
    image: '/images/wireless-earphones-main.png',
    gallery: ['/images/wireless-earphones-main.png', '/images/wireless-earphones-gallery1.png', '/images/gallery2.png'],
    price: 999,
    originalPrice: 1999,
    discount: 50,
    rating: 4.5,
    stock: 12,
    reviews: 271,
    details: [
      '40 Hrs Playback & ASAP Charge: Sing along to the latest beats with 40 hours of massive playtime. Resume your watchlist with 10 hours of playtime boost after 10 minutes of charging thanks to ASAP charge.',
      'Dual Pairing: Keep your earphones connected to two devices simultaneously and toggle seamlessly between them with dual pairing.',
      'ENx Technology: Enjoy noise-free calls on the go with ENx tech in these earphones. Call your contacts while waiting in the airport lounge or travelling and converse without pesky background noise.'
    ]
  },
  {
    id: 2,
    title: 'OnePlus Nord Buds 3r TWS Earbuds up to 54 Hours Playback, 2-mic Clear Calls, 3D Spatial Audio, AI Translation, 12.4mm Drivers, Dual-Device Connectivity, 47ms Low Latency - Aura Blue',
    category: 'Electronics',
    image: '/images/oneplus-earbuds.png',
    gallery: ['/images/oneplus-earbuds.png', '/images/gallery3.png', '/images/gallery4.png'],
    price: 1900,
    originalPrice: 2000,
    discount: 5,
    rating: 4.7,
    stock: 15,
    reviews: 198,
    details: [
      '[Our longest battery ever, up to 54 hrs Music Playback]: A full charge Nord Buds 3r gives upto 54 hours of music playback. 10 minutes of fast charging gives 8 hours of music.',
      '[Titanium-coated Drivers]: The Nord buds 3r comes with 12.4 mm Titanium-coated Drivers to enjoy deeper bass and powerful beats resulting in crystal - clear details in every note. It has fixed spatial audio specifically for OnePlus smartphone users.',
      'ENx Technology: [2-mic AI Call Noise Cancellation]: - Powered by AI call noise cancellation algorithm and anti-wind design, our call noise cancellation system excels at preserving human voice clarity while effectively suppressing high-frequency dynamic noise and wind interference in phone calls.'
    ]
    
  },
  {
    id: 3,
    title: 'pTron Bassbuds Astra in-Ear TWS Earbuds w/Stereo Sound, 34Hrs Playtime, Stereo Calls, Custom EQ, Mobile App, BTv5.3 Headphones, Touch Control, Voice Assistant, Type C Charging & IPX4 (Lilac)',
    category: 'Electronics',
    image: '/images/pTron.png',
    gallery: ['/images/pTron.png','/images/gallery5.png','/images/gallery6.png'],
    price: 500,
    originalPrice: 1250,
    discount: 60,
    rating: 4.4,
    stock: 23,
    reviews: 143,
    details: [
      'TWS Earbuds with 13mm Dynamic Driver to produce Immersive Stereo Sound | Smart Touch Controls & 34 Hours of Non-stop Playtime with the Charging Case',
      'Lightweight Wireless Earbuds with Ergo-Fit Design | Built-in HD Mic for Clear Call Quality | In-Ear Design Blocks External Noises Providing Passive Noise Cancellation',
      'Control Music/Call thru Touch Sensors | IPX4 Water/Sweatproof Earbuds | Instant Access to Devices Voice Assistant'
    ]

  },
  {
    id: 4,
    title: 'KLOSIA Womens Rayon Printed Anarkali Kurta and Pant with Dupatta Set',
    category: 'Fashion',
    image: '/images/kurtaset1.png',
    gallery: ['/images/kurtaset1.png', '/images/gallery7.png', '/images/gallery8.png'],
    sizes: [
      { label: 'S' },
      { label: 'M'},
      { label: 'L' },
      { label: 'XL' },

    ],
    price: 899,
    originalPrice: 2999,
    discount: 70,
    rating: 4.3,
    stock: 30,
    reviews: 217,
    details: [
      'Fit Type: Anarkali Kurta; Anarkali Kurta set for women: Anarkali Kurta Pant and printed Dupatta Set',
      'Product Material :- Viscose | Colour :- Teal Blue | Pattern :- Printed | Dupatta :- Chanderi Cotton |',
      'Style :- Anarkali Kurta | Sleeve Length :- 3/4 Sleeve | Bottom :- Pant Includes a coordinated A-line kurta, ankle-length pants, and a stunning printed dupatta, offering a complete traditional look with minimal styling effort.'
    ]
  },
  {
    id: 5,
    title: 'T-Shirt for Men Zip Neck Texture Self Design Cotton Blend Mens Tshirts',
    category: 'Fashion',
    image: '/images/men-tshirt1.png',
    gallery: ['/images/men-tshirt1.png', '/images/gallery9.png', '/images/gallery10.png'],
    sizes: [
      { label: 'S' },
      { label: 'M' },
      { label: 'L' },
      { label: 'XL' }
    ],
    price: 349,
    originalPrice: 1000,
    discount: 65,
    rating: 4.2,
    stock: 6,
    reviews: 98,
    details: [
      'Fit: Regular Fit',
      'Smart Casual: Pair with dark wash denim and leather sneakers.',
      'Distinct Texture & Self Design: The fabric features a refined Texture and subtle Self Design pattern, giving it a sophisticated look that stands out from a basic tee.'
    ]
  },
  {
    id: 6,
    title: 'Shining Diva Fashion Latest Stylish Multilayer Gold Plated Bangle Bracelet for Women and Girls (rr14669b) Set of 6',
    category: 'Fashion',
    image: '/images/bangle1.png',
    gallery: ['/images/bangle1.png', '/images/gallery11.png', '/images/gallery12.png'],
    price: 299,
    originalPrice: 1499,
    discount: 80,
    rating: 4.7,
    stock: 16,
    reviews: 156,
    details: [
      'Set of 6 Latest Stylish Design Bracelets',
      'Gold Plated for high durability',
      'Suitable for Casual, Party or Daily Wear'
    ]
  },
  {
    id: 7,
    title: 'Sugathari Womens Elegant High Neck Bow Detail Tank Top Chic Sleeveless Ribbed Blouse in Beige Summer Casual & Stylish Fashion Top',
    category: 'Fashion',
    image: '/images/top1.png',
    gallery: ['/images/top1.png', '/images/gallery13.png', '/images/gallery14.png'],
    sizes: [
      { label: 'S' },
      { label: 'M'},
      { label: 'L' },
      { label: 'XL' }
    ],
    price: 399,
    originalPrice: 1499,
    discount: 73,
    rating: 4.1,
    stock: 27,
    reviews: 84,
    details: [
      'womens tops, tops for women, ladies tops, womens tops, women shirt, blouses for women, blouse women, tank tops for women, womens tank top',
      'DESIGN FEATURES: Elegant high neck tank top with a sophisticated bow detail and textured ribbed pattern, creating a chic and feminine silhouette',
      'FABRIC TEXTURE: Premium ribbed material offers comfortable stretch and a luxurious feel while maintaining shape throughout wear'
    ]
  },
  {
    id: 8,
    title: 'Lymio Cargo for Men Cotton Cargo Pant Drawstring Waist Pant',
    category: 'Fashion',
    image: '/images/mencargo1.png',
    gallery: ['/images/mencargo1.png', '/images/gallery15.png', '/images/gallery16.png'],
    sizes: [
      { label: 'S'},
      { label: 'M'},
      { label: 'L' },
      { label: 'XL' }
    ],
    price: 899,
    originalPrice: 2999,
    discount: 70,
    rating: 4.5,
    stock: 18,
    reviews: 211,
    details: [
      'Men Cargo || Men Cargo Pants || Men Cargo Pants Cotton || Cargos for Men',
      'Style:Jogger Style',
      'Fit Type:Loose'
    ]
  },
  {
    id: 9,
    title: 'Shasmi Girl & Womens Solid Color V-Neck A-Line Maxi Dress for Women New Year Party Outfit Waist Cinched Puff Sleeve Western Elegant Casual Wear',
    category: 'Fashion',
    image: '/images/dress1.png',
    gallery: ['/images/dress1.png', '/images/gallery17.png', '/images/gallery18.png'],
    sizes: [
      { label: 'S'},
      { label: 'M'},
      { label: 'L' },
      { label: 'XL' }
    ],
    price: 699,
    originalPrice: 1999,
    discount: 65,
    rating: 4.4,
    stock: 9,
    reviews: 66,
    details: [
      'western dress for women stylish | midi dress for women | pleated dress for girls | v neck button down dress | office wear dresses for women | brunch outfit | trendy dresses 2025 | dresses with sleeves for women | casual western dress',
      'ELEGANT DESIGN: V-neck maxi dress featuring puff sleeves and cinched waist detail, crafted in a flattering A-line silhouette that extends to mid-calf length',
      'PREMIUM FABRIC: Made from a luxurious blend of 95% Polyester and 5% Spandex, offering comfortable stretch and excellent drape for all-day wear'
    ]
  },
  {
    id: 10,
    title: 'DEELMO Mens Stylish Cotton Blend Casual Shirt || Full Sleeve Button-Down Shirt with Dual Flap Pockets || Comfortable Breathable Fabric || Perfect for Casual Office and Outing Wear',
    category: 'Fashion',
    image: '/images/menshirt1.png',
    gallery: ['/images/menshirt1.png', '/images/gallery19.png', '/images/gallery20.png'],
    sizes: [
      { label: 'S' },
      { label: 'M'},
      { label: 'L' },
      { label: 'XL' }
    ],
    price: 498,
    originalPrice: 2599,
    discount: 81,
    rating: 4.6,
    stock: 14,
    reviews: 189,
    details: [
      'Crafted from premium cotton blend fabric for soft touch and all-day comfort || ensures durability with a modern casual appeal suitable for every season',
      'Designed with full sleeves and button cuffs || allows you to roll up easily for a relaxed look or keep buttoned for a neat formal appearance',
      'Features two front flap pockets with secure buttons || adds functional utility and enhances the shirts classic urban style'
    ]
  },
  {
    id: 11,
    title: 'Pigeon Healthifry Digital Air Fryer, 360° High Speed Air Circulation Technology 1200 W with Non-Stick 4.2 L Basket',
    category: 'Home and kitchen',
    image: '/images/Airfryer1.png',
    gallery: ['/images/Airfryer1.png', '/images/gallery21.png', '/images/gallery22.png'],
    price: 3599,
    originalPrice: 5999,
    discount: 40,
    rating: 4.7,
    stock: 7,
    reviews: 304,
    details: [
      'Only Air Fryer with Appointment Function used to make fried foods such as meat, pastries, and potato chips.',
      'AIR FRYER CAPACITY: 4.2 litre capacity is enough to enjoy your favorite French fries, samosas, and nuggets without having to worry',
      'HEALTHIER FRIED FOOD: Pigeon Healthifry Digital Air Fryer is a tool that is used to cook food with 85% less oil which means with only one spoon of oil, you can cook your favorite food items. 360° HIGH SPEED AIR CIRCULARION TECHNOLOGY: Air fryers work by circulating hot air around a food item to create the same crispiness as traditional fried foods.'
    ]
  },
  {
    id: 12,
    title: 'SOLARA Cold Press Juicer for Home With Automatic Fruit Cutting, Masticating Juicer Machine (10% More Juice), All-in-One Cold-Press Juicers, Slow Juicer for Fruits & Vegetables, Black',
    category: 'Home and kitchen',
    image: '/images/juicer1.png',
    gallery: ['/images/juicer1.png', '/images/gallery23.png', '/images/gallery24.png'],
    price: 7999,
    originalPrice: 12999,
    discount: 38,
    rating: 4.7,
    stock: 45,
    reviews: 412,
    details: [
      'Powerful 200W Copper Motor (Low-Speed Juicing) : Experience quiet yet powerful performance with our robust AC copper motor. This cold press juicer for home operates at a low speed to extract maximum juice while preserving nutrients, enzymes, and freshness. Ideal as a slow juicer and vegetable juicer machine for home, it delivers results with minimal oxidation.',
      'Enhanced Juice Yield with Masticating Technology : SOLARAs advanced slow juicer cold pressed system delivers up to 10% more juice than conventional juicers. As a high-efficiency juicer for home, it produces less waste, more nutrition, and richer flavor making it the perfect cold press juicer for home use.',
      'Built-In Safety with TOPSET Locking Mechanism : Your safety comes first with this slow juicer’s smart TOPSET locking mechanism. It operates only when properly assembled, ensuring safe, worry-free usage every time making it an excellent choice for families looking for a juicer for home or a reliable vegetable juicer machine for home.'
    ] 
  },
  {
    id: 13,
    title: 'CELLO Glaze Glass Set of 6 Pcs 180ml, Transparent | Freezer & Fridge Safe, Leadfree Dishwasher Safe Toughened Crystal Clear Glasses Set For Drinking Water Juice Milk Cocktail Mocktail Coldrinks & Soda',
    category: 'Home and kitchen',
    image: '/images/glass1.png',
    gallery: ['/images/glass1.png', '/images/gallery25.png', '/images/gallery26.png'],   
    price: 229,
    originalPrice: 299,
    discount: 23,
    rating: 4.4,
    stock: 32,
    reviews: 187,
    details: [
      'Experience superior quality with this Cello Glaze Glass Set of 6 Pieces, made from premium toughened, lead-free glass that ensures long-lasting durability while maintaining a crystal-clear finish that enhances the visual appeal of every beverage you serve.',
      'Designed for maximum versatility, these glasses are perfect for serving a wide range of drinks including water, juice, milk, cocktails, mocktails, soda, and other cold beverages, making them an ideal addition to your kitchen, home bar, or restaurant setup.',
      'Built for convenience and everyday use, the glasses are completely freezer and fridge safe, allowing you to chill your drinks directly without worrying about cracks or damage, ensuring a refreshing experience every time.'
    ]
  },
  {
    id: 14,
    title: 'ExclusiveLane Sage Serenity Hand Glazed Porcelain Tea Cups Set of 6 with Saucer Cappuccino Coffee Cups Chai Tea Cup (Porcelain, 280 ML, Microwave Safe, Dishwasher Safe)',
    category: 'Home and kitchen',
    image: '/images/teacups1.png',
    gallery: ['/images/teacups1.png', '/images/gallery27.png', '/images/gallery28.png'],
    price: 2999,
    originalPrice: 5999,
    discount: 50,
    rating: 4.3,
    stock: 21,
    reviews: 74,
    details: [
      'Each coffee mug is handcrafted and hand-glazed by skilled Indian artisans, with a glossy finish that captures the calming sage green hue.',
      'Inspired by the natural color of the sage plant, this sleek and elegant set embodies understated peace and serenity',
      'Each cup measures (13.5 × 10.4 × 6.2) cm and (14.8 * 14.8 * 2.4) cm, with a 280 ML capacity ideal for daily tea, coffee, or milk-an elegant addition to your tableware.'
    ]
  },
  {
    id: 15,
    title: 'MILTON Comet 1000 Stainless Steel Water Bottle 1000 ml, Single Walled, ISI Certified I Leak Proof Lid, Rust Proof I For School, Office, Gym I Black',
    category: 'Home and kitchen',
    image: '/images/bottle1.png',
    gallery: ['/images/bottle1.png', '/images/gallery29.png', '/images/gallery30.png'],
    price: 279,
    originalPrice: 439,
    discount: 36,
    rating: 4.7,
    stock: 20,
    reviews: 258,
    details: [
      '50 YEARS OF INDIAN INNOVATION : Milton Water Bottle 1 litre features a sleek, single-walled design for everyday convenience.',
      'SAY GOODBYE TO "OOPS" MOMENTS : Our steel water bottle 1 ltr has leak proof design that keeps your bag dry, whether you are on the move.',
      'ISI CERTIFIED – Rigorously tested for durability and corrosion resistance, ensuring premium quality backed by a 1-year warranty.'
    ]
  },
  {
    id: 16,
    title: 'Zandu Copper Bottle (950ml): 100% Pure BPA-Free Water Bottle | Copper-Infused Water | Leak Proof | Office Use | Boosts Immunity | Supports Digestive & Liver Health | Ayurveda Inspired',
    category: 'Home and kitchen',
    image: '/images/bottle2.png',
    gallery: ['/images/bottle2.png', '/images/gallery31.png', '/images/gallery32.png'],
    price: 899,
    originalPrice: 1124,
    discount: 20,
    rating: 4.5,
    stock: 25,
    reviews: 144,
    details: [
      'Made From Pure Copper: Zandu copper range is made from 100% pure copper without any adulteration. It is BPA free, eco-friendly and non-toxic.',
      'Supports Digestion & Liver Health: Water Stored in copper bottle (Tamra Jal) helps in balancing kapha, pitta & vata dosha & is useful in management of digestive & liver health.',
      'Helps Boost Immunity: Bacteria can enter your body through multiple sources. While not all are harmful, some can be detrimental. Consuming copper water helps protect your body from such bacterial ailments, thereby boosting your immunity.'
    ]
  },
  {
    id: 17,
    title: 'ATTRO Ultra Pro 2 Motivational 2-Liter BPA-Free Water Bottle with Leak-Proof Flip-Top Cap, Nylon Strap and Stylish Mint Green Color for Daily Hydration',
    category: 'Home and kitchen',
    image: '/images/bottle3.png',
    gallery: ['/images/bottle3.png', '/images/gallery33.png', '/images/gallery34.png'],
    price: 218,
    originalPrice: 299,
    discount: 27,
    rating: 3.9,
    stock: 13,
    reviews: 101,
    details: [
      'LARGE 2-LITER CAPACITY: This water bottle can hold up to 2 liters of your favorite beverages, ensuring you stay hydrated throughout the day without frequent refills. Ideal for home, office, or gym use. Its a versatile addition to your daily essentials.',
      'BPA-FREE MATERIAL: Crafted from high-quality, BPA-free plastic, this bottle guarantees that your water is free from harmful chemicals. Safe for both adults and children, it promotes a healthier lifestyle.',
      'DURABLE AND STURDY: Designed to withstand daily wear and tear, this bottles robust construction ensures long-lasting use. Perfect for active lifestyles and various activities like hiking, cycling, or working out.'
    ]
  },
  {
    id: 18,
    title: 'Cello Puro Steel-X Benz 900 PU Insulated Water Bottle 900 ml, Green | BPA Free, Leakproof, ISI Certified |Hot & Cold Bottle for Gym, Office, College, Travel, Camping, Indoor & Outdoor Sports & Yoga',
    category: 'Home and kitchen',
    image: '/images/bottle4.png',
    gallery: ['/images/bottle4.png', '/images/gallery35.png', '/images/gallery36.png'],
    price: 390,
    originalPrice: 600,
    discount: 35,
    rating: 4.1,
    stock: 35,
    reviews: 87,
    details: [
      'No Heat Retention: Inner steel for storing cold beverages and keeping them cold for a few hours only, Please note that this bottle does not have heat retention capability and is not suitable to retain temperature of hot beverages',
      'Leak Proof: The bottle has a wide cap sealed with a food safe silicone ring and is completely leak proof when laid on its side or even shaken.',
      'Food safe and Odourless: Made with food grade inner steel the bottle is 100% non toxic and safe to store beverages while retaining flavour and being odourless'
    ]
  },
  {
    id: 19,
    title: 'Apple iPhone 17 Pro Display with Promotion up to 120Hz, A19 Pro Chip, Breakthrough Battery Life, Pro Fusion Camera System with Center Stage Front Camera; Cosmic Orange',
    category: 'Electronics',
    image: '/images/iphone1.png',
    gallery: ['/images/iphone1.png', '/images/gallery37.png', '/images/gallery38.png'],
    sizes: [
      { label: '128 GB', price: 141000, originalPrice: 145900, discount: 3 },
      { label: '256 GB', price: 160000, originalPrice: 165000, discount: 3 },
      { label: '512 GB', price: 180000, originalPrice: 185900, discount: 3 }
    ],
    price: 141000,
    originalPrice: 145900,
    discount: 3,
    rating: 4.6,
    stock: 29,
    reviews: 132,
    details: [
      'UNIBODY DESIGN. FOR EXCEPTIONAL POWER — Heat-forged aluminium unibody enclosure for the most powerful iPhone ever made.',
      'DURABLE CERAMIC SHIELD. FRONT AND BACK — Ceramic Shield protects the back of iPhone 17 Pro Max, making it 4x more resistant to cracks. And the new Ceramic Shield 2 on the front has 3x better scratch resistance.',
      'THE ULTIMATE PRO CAMERA SYSTEM — With all 48MP rear cameras and 8x optical-quality zoom — the longest zoom ever on an iPhone. It’s the equivalent of 8 pro lenses in your pocket.'
    ]
  },
  {
    id: 20,
    title: 'iPhone 16 Plus 5G Mobile Phone with Camera Control, A18 Chip and a Big Boost in Battery Life. Works with AirPods; Pink',
    category: 'Electronics',
    image: '/images/iphone2.png',
    gallery: ['/images/iphone2.png', '/images/gallery39.png', '/images/gallery40.png'],
    sizes: [
      { label: '128 GB', price: 80000, originalPrice: 89900, discount: 10 },
      { label: '256 GB', price: 90000, originalPrice: 100000, discount: 10 },
      { label: '512 GB', price: 100000, originalPrice: 112000, discount: 10 }
    ],
    price: 80000,
    originalPrice: 89900,
    discount: 10,
    rating: 4.5,
    stock: 17,
    reviews: 119,
    details: [
      'BUILT FOR APPLE INTELLIGENCE — Apple Intelligence is the personal intelligence system that helps you write, express yourself and get things done effortlessly. With groundbreaking privacy protections, it gives you peace of mind that no one else can access your data — not even Apple.',
      'TAKE TOTAL CAMERA CONTROL — Camera Control gives you an easier way to quickly access camera tools, like zoom or depth of field, so you can take the perfect shot in record time.',
      'GET FURTHER AND CLOSER — The improved Ultra Wide camera with autofocus lets you take incredibly detailed macro photos and videos. Use the 48MP Fusion camera for stunning high-resolution images, and zoom in with the 2x optical-quality Telephoto.'
    ]
  },
  {
    id: 21,
    title: 'Apple iPhone 17 Pro Max Display with Promotion, A19 Pro Chip, Best Battery Life in Any iPhone Ever, Pro Fusion Camera System, Center Stage Front Camera; Silver',
    category: 'Electronics',
    image: '/images/iphone3.png',
    gallery: ['/images/iphone3.png', '/images/gallery41.png', '/images/gallery42.png'],
    sizes: [
      { label: '128 GB', price: 170000, originalPrice: 175600, discount: 3},
      { label: '256 GB', price: 189000, originalPrice: 195500,  discount: 3},
      { label: '512 GB', price: 210000, originalPrice: 217000, discount:  3}
    ],
    price: 170000,
    originalPrice: 175600,
    discount: 3,
    rating: 4.8,
    stock: 15,
    reviews: 500,
    details: [
      'UNIBODY DESIGN. FOR EXCEPTIONAL POWER — Heat-forged aluminium unibody enclosure for the most powerful iPhone ever made.',
      'DURABLE CERAMIC SHIELD. FRONT AND BACK — Ceramic Shield protects the back of iPhone 17 Pro Max, making it 4x more resistant to cracks. And the new Ceramic Shield 2 on the front has 3x better scratch resistance.',
      'THE ULTIMATE PRO CAMERA SYSTEM — With all 48MP rear cameras and 8x optical-quality zoom — the longest zoom ever on an iPhone. It’s the equivalent of 8 pro lenses in your pocket.'
    ]
  },
  {
    id: 22,
    title: 'Apple iPhone Air Thinnest iPhone Ever, 16.63 cm (6.5″) Display with Promotion up to 120Hz, Powerful A19 Pro Chip, Center Stage Front Camera, All-Day Battery Life; Light Gold',
    category: 'Electronics',
    image: '/images/iphone4.png',
    gallery: ['/images/iphone4.png', '/images/gallery43.png', '/images/gallery44.png'],
    sizes: [
      { label: '128 GB', price: 91000, originalPrice: 96500, discount: 5 },
      { label: '256 GB', price: 100000, originalPrice: 112000, discount: 9 },
      { label: '512 GB', price: 115000, originalPrice: 121000, discount: 4 },
    ],
    price: 91000,
    originalPrice: 96500,
    discount: 5,
    rating: 4.8,
    stock: 25,
    reviews: 275,
    details: [
      'SUPER THIN. STRIKINGLY LIGHT — The thinnest iPhone ever, with the power of a pro chip inside. At 5.6 mm, iPhone Air is so impossibly thin and light that it nearly disappears in your hand.',
      'MORE DURABLE THAN ANY PREVIOUS IPHONE — Ultralight titanium frame. Ceramic Shield protects the back of iPhone Air, making it 4x more resistant to cracks. And the new Ceramic Shield 2 on the front has 3x better scratch resistance.',
      '18MP CENTER STAGE FRONT CAMERA — Flexible ways to frame your shot. Smarter group selfies, Dual Capture video for simultaneous front and rear recording, and more.'
    ]
  },
  {
    id: 23,
    title: 'Apple iPhone 15 Blue',
    category: 'Electronics',
    image: '/images/iphone5.png',
    gallery: ['/images/iphone5.png', '/images/gallery45.png', '/images/gallery46.png'],
    sizes: [
      { label: '128 GB', price: 62000, originalPrice: 65500, discount: 5},
      { label: '256 GB', price: 80000, originalPrice: 85500, discount: 5 },
      { label: '512 GB', price: 93000, originalPrice: 97900, discount: 5},
    ],
    price: 62000,
    originalPrice: 65500,
    discount: 5,
    rating: 4.3,
    stock: 40,
    reviews: 91,
    details: [
      'DYNAMIC ISLAND COMES TO IPHONE 15 — Dynamic Island bubbles up alerts and Live Activities — so you don’t miss them while you’re doing something else. You can see who’s calling, track your next ride, check your flight status, and so much more.',
      'INNOVATIVE DESIGN — iPhone 15 features a durable color-infused glass and aluminum design. It’s splash, water, and dust resistant. The Ceramic Shield front is tougher than any smartphone glass. And the 6.1" Super Retina XDR display is up to 2x brighter in the sun compared to iPhone 14.',
      '48MP MAIN CAMERA WITH 2X TELEPHOTO — The 48MP Main camera shoots in super-high resolution. So it’s easier than ever to take standout photos with amazing detail. The 2x optical-quality Telephoto lets you frame the perfect close-up.'
    ]
  },
  {
    id: 24,
    title: 'Samsung Galaxy S26 5G (Cobalt Violet) AI Phone, Photo Assist, Creative Studio, 50MP Camera with ProVisual Engine, Powerful Customized Processor and 4300mAh Battery',
    category: 'Electronics',
    image: '/images/samsung1.png',
    gallery: ['/images/samsung1.png', '/images/gallery47.png', '/images/gallery48.png'],
    sizes: [
      { label: '128 GB', price: 90000, originalPrice: 95000, discount: 5 },
      { label: '256 GB', price: 102000, originalPrice: 107900, discount: 5 },
      { label: '512 GB', price: 114000, originalPrice: 120000, discount: 5 },
    ],
    price: 90000,
    originalPrice: 95000,
    discount: 5,
    rating: 4.8,
    stock: 22,
    reviews: 148,
    details: [
      'Meet the new Galaxy S26 - Powered by the all new Galaxy AI and the most advanced Galaxy fundamentals, Galaxy S26 naturally adapts to you: learning your patterns, anticipating your needs, and connecting your world seamlessly. With Now Nudge, it intelligently offers real time suggestions with helpful shortcuts.',
      'Slim, Refined Design - Along with slim design, the new ambient island camera design unifies lenses into a single, polished feature offering a premium effortlessness for a refined, next-level look. And, with Armor Aluminum and Corning Gorilla Glass Victus 2, this Galaxy is designed for lasting strength. Experience sharper display quality and lifelike visuals with improved ProScaler.',
      'Powerful Camera System - Powered by ProVisual Engine, the advanced 50MP Camera elevates every shot with smarter detail, riches color and clarity. Capture bright, detailed videos even at night with advanced AP and enhanced noise reduction solution. Now, easily edit your photos with Photo Assist or create personalized stickers from photos in a simple tap with Creative Studio, get the best end to end Camera experience.'
    ]
  },
  {
    id: 25,
    title: 'Samsung Galaxy S26 Ultra 5G (White) with Built-in Privacy Display, AI Phone, Photo Assist, Creative Studio, 200MP Camera, 5000mAh Battery and Snapdragon 8 Elite Gen 5',
    category: 'Electronics',
    image: '/images/samsung2.png',
    gallery: ['/images/samsung2.png', '/images/gallery49.png', '/images/gallery50.png'],
    sizes: [
      { label: '128 GB', price: 95999, originalPrice: 99999, discount: 4 },
      { label: '256 GB', price: 119999, originalPrice: 124999, discount: 4 },
      { label: '512 GB', price: 143999, originalPrice: 149999, discount: 4 },
    ],
    price: 95999,
    originalPrice: 99999,
    discount: 4,
    rating: 4.7,
    stock: 13,
    reviews: 132,
    details: [
      'Built-in Privacy Display - Say hi to worlds first Privacy Display on mobile. With this new layer of privacy, one can customize its screen with multiple viewability settings to ensure your everyday moments remain truly yours. Experience complete control with defense grade Knox security, on device protection and enjoy fast, reliable and secure payment anywhere with Samsung Wallet.',
      'Agentic AI Experience - Enjoy the pinnacle of mobile AI innovation with the easiest and effortless AI phone built to simplify everyday interactions and inspire confidence as the all-new Galaxy AI becomes truly intuitive and adaptive. The new Now Nudge intelligently reduces the steps and offers real-time suggestions. Find exactly what you are looking in just one quick search with Finder feature on Home screen. Add to it, the new One UI 8.5 personalizes your Galaxy in just a tap.',
      '200MP High Resolution Camera - Capture bright, detailed videos even at night with the brightest camera system and enhanced noise reduction solution. Now, easily edit your photos with Photo Assist or create personalized stickers from photos in a simple tap with Creative Studio, get the best end to end Camera experience.'
    ]
  },
  {
    id: 26,
    title: 'Samsung Galaxy M06 5G Mobile (Sage Green, 6GB RAM, 128GB Storage) | MediaTek Dimensity 6300 | AnTuTu 623K+ | 12 5G Bands | 25W Fast Charging | 4 Gen OS Upgrades | 50MP Camera | Without Charger',
    category: 'Electronics',
    image: '/images/samsung3.png',
    gallery: ['/images/samsung3.png', '/images/gallery51.png', '/images/gallery52.png'],
    sizes: [
      { label: '128 GB' },
    ],
    price: 19000,
    originalPrice: 20000,
    discount: 5,
    rating: 3.9,
    stock: 20,
    reviews: 121,
    details: [
      'Monster processor - Segment Leading MediaTek Dimensity 6300, AnTuTu score 623K+, Latest Android 15 Operating System having One UI 7.0 platform, 2.4GHz, 2GHz Clock Speed with Octa-Core Processor, Upto 6GB of RAM',
      'Monster 5G experience - Complete 5G experience with 12 5G Bands (among the highest in the segment), All Network Support, Faster Download and Upload Speed on your mobile.',
      'Monster design, camera and display - Refreshing design with new Linear camera deco, Slimmer with just 8.0 mm thickness, 50MP (F1.8) Main Wide Angle Camera + 2MP Depth Camera, 8MP (F2.0) Selfie Camera, Video Maximum Resolution of FHD (1920 x 1080) at 30fps.'
    ]
  },
  {
    id: 27,
    title: 'OnePlus Nord CE6 Lite | Hyper Black | Segment Fastest Dimensity 7400 Apex Processor | 7000mAh Battery | Segments Highest 144Hz Refresh Rate | 50MP Main Camera, 4K Video Recording',
    category: 'Electronics',
    image: 'public/images/oneplus1.png',
    gallery: ['/images/oneplus1.png', '/images/gallery53.png', '/images/gallery54.png'],
    sizes: [
      { label: '128 GB', price: 22000, originalPrice: 22999, discount: 3 },
      { label: '256 GB', price: 32000, originalPrice: 32999, discount: 3 },
    ],
    price: 22000,
    originalPrice: 22999,
    discount: 3,
    rating: 4.4,
    stock: 10,
    reviews: 64,
    details: [
      'Segments fastest phone with 1.03Mn+ AnTuTu score: MediaTek Dimensity 7400 Apex Processor with enhanced performance, an advanced power-efficient chip, delivering smoother multitasking, faster app launches, and a lag-free everyday experience.',
      'Massive 7000mAh Battery: More Power, Less Charging. Power that lasts up to 2 days with a massive 7000mAh battery, backed by 45W SUPERVOOC fast charging for quick top-ups. Enjoy up to 81.7 hours of music playback, 26.2 hours of YouTube streaming, and 11.7 hours of video calls on a full charge. Even a quick 10-minute charge gives you up to 7.5 hours of calls, 2.2 hours of YouTube, and 1.4 hours of gaming.',
      'Segments highest FPS for gaming: Experience the segment’s highest FPS for gaming with up to 144 FPS support for ultra-smooth, responsive gameplay and up to 90 FPS for top-rated shooters. Stay ahead with faster reactions and seamless performance. Plus, a category-leading 5,300 mm² VC cooling system and 5G++ network to keep your intense gaming cool and smooth, ensuring stable performance so you can play longer and win more.'
    ]
  },
  {
    id: 28,
    title: 'Amazon Echo Dot (5th Gen) | Smart speaker with vibrant sound, Motion Detection, Temperature Sensor, Alexa and Bluetooth| Black',
    category: 'Electronics',
    image: '/images/alexa.png',
    gallery: ['/images/alexa.png', '/images/gallery55.png', '/images/gallery56.png'],   
    price: 5499,
    originalPrice: 6499,
    discount: 15,
    rating: 4.1,
    stock: 6,
    reviews: 78,
    details: [
      '5th (Latest) Generation Echo Dot with Alexa-The best sounding Echo Dot yet! With deeper bass and clearer vocals than all previous generations.',
      'Just ask Alexa to play music from Amazon Music, Spotify, Jio Saavn, Apple Music.(some apps may require subscription)',
      'Voice control Alexa compatible smart appliances like lights, ACs, TVs, geysers. Extend the experience to non-smart appliances using smart plugs (to be purchased separately)'
    ]
  },
  {
    id: 29,
    title: 'Tang Mango Instant Drink Mix, 750 g',
    category: 'Home and kitchen',
    image: '/images/tang1.png',
    gallery: ['/images/tang1.png', '/images/gallery57.png', '/images/gallery58.png'],
    price: 280,
    originalPrice: 349,
    discount: 19,
    rating: 4.7,
    stock: 14,
    reviews: 210,
    details: [
      'Beat this summer with the easy-to-prepare and refreshing taste of Tang.',
      'Add 2 tbsp of Tang powder to 1 glass (200 ml) of cold water. No added sugar is required. Tastes best when served cold.',
      'Buy Now/Order Now…. Tang - Drinks Break for Kids.'
    ]
  },
  {
    id: 30,
    title: 'Coca-Cola Diet Soft Drink, 300Ml - Cola',
    category: 'Home and kitchen',
    image: '/images/coke1.png',
    gallery: ['/images/coke1.png', '/images/gallery59.png', '/images/gallery60.png'],
    price: 40,
    originalPrice: 50,
    discount: 20,
    rating: 4.5,
    stock: 11,
    reviews: 75,
    details: [
      'Brand-	Coca-Cola',
      'Diet Type-	Vegan',
      'Speciality- suitable for vegeterians'
    ]
  },
  {
    id: 31,
    title: 'OnePlus Pad 4, Snapdragon® 8 Elite Gen 5 Platform, 33.53cm 13.2" 3.4K Screen, 144Hz Adaptive, 8 Speakers, AI Powered, PC-Level Productivity, 13,380 mAh Battery, 8GB + 256GB, WiFi,Dune Glow',
    category: 'Electronics',
    image: '/images/onepluspad4.png',
    gallery: ['/images/onepluspad4.png', '/images/gallery61.png', '/images/gallery62.png'],
    sizes: [
      { label: '128 GB', price: 46000, originalPrice: 47999, discount: 4 },
      { label: '256 GB', price: 57599, originalPrice: 59999, discount: 4 },
      { label: '512 GB', price: 72959, originalPrice: 75999, discount: 4 },
    ],
    price: 46000,
    originalPrice: 47999,
    discount: 4,
    rating: 4.5,
    stock: 30,
    reviews: 108,
    details: [
      '[Snapdragon 8 Elite Gen 5 | The World’s Fastest Mobile System-on-a-chip] : Extreme performance with high efficiency | 3nm flagship chip with 3rd-gen Oryon CPU and next-gen Adreno GPU | 20% faster CPU, 23% faster GPU with lower power consumption | 4,186,268 AnTuTu score',
      '[Cryo-Velocity Cooling System | 40,760 mm² Cooling Area] : Keeps performance stable during heavy use while staying cool to hold | Vapor chamber + multi-layer graphite cooling, 17% larger cooling area vs previous gen',
      '[AI Smart Antenna Design | Industry-first Hybrid Design] : Enjoy exceptional signal strength and uninterrupted connectivity across spaces | Magnetic loop + cavity antenna system with real-time signal switching for strongest connectivity | Up to 96% faster uploads, 120% faster downloads, 43% faster streaming, 50% faster gaming| *This feature is only supported in Wi-Fi 5G environments; Wi-Fi 2.4G is not supported.'
    ]
  },
  {
    id: 32,
    title: 'Lenovo Tab| 10.1 Inch Display| Wi-Fi Only| Metal Body| Dual Speakers with Dolby Atmos| Android 14| Color: Polar Blue',
    category: 'Electronics',
    image: '/images/lenovotab.png',
    gallery: ['/images/lenovotab.png', '/images/gallery63.png', '/images/gallery64.png'],
    sizes: [
      { label: '64 GB', price: 19000, originalPrice: 22000, discount: 12 },
      { label: '128 GB', price: 30800, originalPrice: 35000, discount: 12 },
    ],
    price: 19000,
    originalPrice: 22000,
    discount: 12,
    rating: 4.5,
    stock: 35,
    reviews: 55,
     details: [
      'Your Everyday Companion, Morning to Night: From the first news update in the morning to the last video call at night, the Lenovo Tab keeps up with your entire day — its dependable 4GB RAM ensures smooth multitasking across apps, while the dual Dolby Atmos speakers deliver clear, crisp audio for every conversation, show, and song that matters to you.',
      'Everyday Viewing Made Better – The 10.1-inch WUXGA IPS display delivers crisp detail and wide viewing angles, making it ideal for online classes, browsing, streaming, and multitasking. With 400 nits brightness and vivid 72% NTSC colors, your content stays clear and vibrant throughout the day.',
      'Efficient Performance for Daily Tasks – The MediaTek Helio G85 processor combines performance and efficiency to handle everyday apps, video streaming, browsing, and light gaming with ease. Paired with Wi-Fi 5 and Bluetooth 5.3, it ensures reliable connectivity for work, study, and entertainment.'
    ]
  },
  {
    id: 33,
    title: 'Samsung Galaxy Tab A11+ [Smartchoice], 27.82 cm (11 inch) Display,90Hz Refresh Rate, AI with Google Gemini, Dolby Atmos, Quad Speakers, Wi-Fi Tablet, Gray',
    category: 'Electronics',
    image: '/images/galaxytab.png',
    gallery: ['/images/galaxytab.png', '/images/gallery65.png', '/images/gallery66.png'],
    sizes: [
      { label: '128 GB', price: 37000, originalPrice: 42000, discount: 11 },
      { label: '256 GB', price: 47000, originalPrice: 53000, discount: 11 },
    ],
    price: 37000,
    originalPrice: 42000,
    discount: 11,
    rating: 4.1,
    stock: 15,
    reviews: 100,
    details: [
      'POWERFUL PERFORMANCE FOR MULTI-TASKING: 4nm Processor with 18% higher performance than previous model',
      'LEAD WITH AI : Experience Google Gemini and Circle to Search on your tab',
      'ENTERTAINMENT POWERHOUSE: 90Hz Display and Quad speaker with Dolby Atmos'
    ]
  },
  {
    id: 34,
    title: 'Apple iPad 11″: A16 chip, 27.69 cm (11″) Model, Liquid Retina Display, 128GB, Wi-Fi 6, 12MP Front/12MP Back Camera, Touch ID, All-Day Battery Life — Pink',
    category: 'Electronics',
    image: '/images/ipadnew.png',
    gallery: ['/images/ipadnew.png', '/images/gallery67.png', '/images/gallery68.png'],
    sizes: [
      { label: '128 GB', price: 48399, originalPrice: 49900, discount: 3 },
      { label: '256 GB', price: 58099, originalPrice: 59900, discount: 3 },
      { label: '512 GB', price: 79399, originalPrice: 81900, discount: 3 },
    ],
    price: 48399,
    originalPrice: 49900,
    discount: 3,
    rating: 4.2,
    stock: 22,
    reviews: 600,
    details: [
      'WHY IPAD — The 11″ iPad is now more capable than ever with the superfast A16 chip, a stunning Liquid Retina display, advanced cameras, fast Wi-Fi and 5G, USB-C connector and four gorgeous colours. iPad delivers a powerful way to create, stay connected and get things done.',
      'PERFORMANCE AND STORAGE — The superfast A16 chip delivers a boost in performance for your favourite activities. And with all-day battery life, iPad is perfect for playing immersive games and editing photos and videos. Storage starts at 128GB and goes up to 512GB.',
      '27.69 CM (11″) LIQUID RETINA DISPLAY — The gorgeous Liquid Retina display is an amazing way to watch movies or draw your next masterpiece. True Tone adjusts the display to the colour temperature of the room to make viewing comfortable in any light.'
    ]
  },
  {
    id: 35,
    title: 'Apple iPad mini (A17 Pro): Apple Intelligence, 21.08 cm (8.3″) Liquid Retina Display, Wi-Fi 6E, 12MP Front/12MP Back Camera, Touch ID, All-Day Battery Life — Blue',
    category: 'Electronics',
    image: '/images/ipadmini.png',
    gallery: ['/images/ipadmini.png', '/images/gallery69.png', '/images/gallery70.png'],
    sizes: [
      { label: '128 GB', price: 65899, originalPrice: 70900, discount: 7 },
      { label: '256 GB', price: 79799, originalPrice: 85900, discount: 7 },
      { label: '512 GB', price: 91000, originalPrice: 97900, discount: 7 },
    ],
    price: 65899,
    originalPrice: 70900,
    discount: 7,
    rating: 4.1,
    stock: 19,
    reviews: 650,
     details: [
      'APPLE PENCIL AND SMART FOLIO — Apple Pencil Pro transforms iPad mini into an immersive drawing canvas and the world’s best note‑taking device. Apple Pencil (USB-C) is also compatible with iPad mini. To protect your iPad mini and easily prop it up, you can use the slim Smart Folio covers, available in four colours.',
      'ADVANCED CAMERAS — iPad mini features a 12MP Ultra Wide front camera that supports Centre Stage for videoconferencing and selfies. The 12MP Wide back camera with True Tone flash is perfect for document scanning and capturing photos and 4K videos.',
      'UNLOCK WITH TOUCH ID — Touch ID is built into the top button, so you can use your fingerprint to unlock your iPad and sign in to apps.'
    ]
  },
  {
    id: 36,
    title: 'Apple iPad Pro [13″] (M5): Ultra Retina XDR Display, 12MP Front Camera / 12MP Back Camera, LiDAR Scanner, Wi-Fi 7 with Apple N1, Face ID, All-Day Battery Life — Space Black',
    category: 'Electronics',
    image: '/images/ipadpro.png',
    gallery: ['/images/ipadpro.png', '/images/gallery71.png', '/images/gallery72.png'],
    description: 'Supportive memory foam pillow for restful sleep and neck comfort.',
    sizes: [
      { label: '128 GB', price: 95000, originalPrice: 100000, discount: 5 },
      { label: '256 GB', price: 113899, originalPrice: 119900, discount: 5},
      { label: '512 GB', price: 125399, originalPrice: 132000, discount: 5},
    ],
    price: 95000,
    originalPrice: 100000,
    discount: 5,
    rating: 4.9,
    stock: 23,
    reviews: 400,
    details: [
      'WHY IPAD PRO — iPad Pro with the Apple M5 chip delivers extraordinary performance for effortless productivity on a stunning display. Take on pro workflows with Neural Accelerators for AI and a redesigned iPadOS with game-changing capabilities.',
      'PERFORMANCE AND STORAGE — iPad Pro with M5 brings next-generation speed and the power of on-device AI to all your tasks.Featuring up to 2TB of storage, 16GB of unified memory and Neural Accelerators for next-level AI performance.',
      'IPADOS — Run pro apps and get more done with iPadOS 26 with Liquid Glass design and game-changing capabilities. With an intuitive and flexible windowing system, you can control, organise and manage your workflows like never before.'
    ]
  },
  {
    id: 37,
    title: 'Dervin Fashionable Retro Oval Sunglasses for Women & Men | Trendy, Stylish & Classic 90s-Inspired Design | UV400 Protection & Durable Metal Frame',
    category: 'Fashion',
    image: '/images/sunglasses.png',
    gallery: ['/images/sunglasses.png', '/images/gallery73.png', '/images/gallery74.png'],
    price: 399,
    originalPrice: 1999,
    discount: 80,
    rating: 4.5,
    stock: 11,
    reviews: 100,
    details: [
      'UV Protection: UV400 lenses provide 100% protection from harmful UVA & UVB rays, helping reduce eye strain and protect vision in bright sunlight.',
      'Lens Property: Tinted lenses with glare-reducing coating for clear and comfortable vision in outdoor conditions.',
      'Frame Material/Construction: Durable metal frame with high-quality construction for long-lasting performance and a premium finish.'
    ]
  },
  {
    id: 38,
    title: 'Womens Korean Style 3/4 Sleeve Oversized Button Down|| Workwear Top Shirt for Office & Casual Wear Women Shirt || Shirt for Woman || Top for Women (L-98-101)',
    category: 'Fashion',
    image: '/images/womenshirt.png',
    gallery: ['/images/womenshirt.png', '/images/gallery75.png', '/images/gallery76.png'],
    sizes: [
      { label: 'S' },
      { label: 'M' },
      { label: 'L' },
      { label: 'XL' }
    ],
    price: 599,
    originalPrice: 1999,
    discount: 70,
    rating: 4.5,
    stock: 31,
    reviews: 150,
    details: [
      'Made From Soft And Lightweight Rayon For All-Day Comfort.',
      'Features Unique Patterns For A Stylish Western Wear Look.',
      'Handcrafted Detail: Each piece is meticulously hand-dyed, showcasing the skill and artistry of traditional craftsmanship'
    ]
  },
  {
    id: 39,
    title: 'SHIENZY Women Korean Style Night Suit | Round Neck Short Sleeve Cute Printed Cotton Pajama Set for Girls & Women | Soft Nightwear, Loungewear, Sleepwear for Women | Full Pyjama Set | Co-ord Set',
    category: 'Fashion',
    image: '/images/womennightsuit1.png',
    gallery: ['/images/womennightsuit1.png', '/images/gallery77.png', '/images/gallery78.png'],
    sizes: [
      { label: 'S' },
      { label: 'M' },
      { label: 'L' },
      { label: 'XL' }
    ],
    price: 649,
    originalPrice: 2599,
    discount: 75,
    rating: 4.5,
    stock: 22,
    reviews: 450,
    details: [
      'Trendy Korean Style Nightwear for Women & Girls – Stylish two-piece night suit inspired by Korean fashion trends, featuring cute prints and modern designs that give a youthful, elegant, and chic look. Perfect for women and girls who love fashionable, comfortable, sleepwear and loungewear.',
      'Premium Soft Cotton Fabric for All-Night Comfort – Made from breathable, skin-friendly cotton that feels soft against the skin. Lightweight and comfortable, this nightwear ensures cool, relaxed, and cozy sleep every night, making it perfect for year-round use.',
      'Complete Two-Piece Pajama Set with Relaxed Fit – Includes a comfortable top and matching elastic-waist pajama designed for free movement and a flattering fit. Ideal for sleeping, lounging at home, relaxing indoors, or casual wear, providing ultimate comfort without compromising style.'
    ]
  },
  {
    id: 40,
    title: 'Nermosa High-Waist Korean Trousers with Wide Baggy Fit | Trendy GenZ Streetwear Pants | Trousers | Women Trousers |',
    category: 'Fashion',
    image: '/images/womentrousers.png',
    gallery: ['/images/womentrousers.png', '/images/gallery79.png', '/images/gallery80.png'],
    sizes: [
      { label: 'S' },
      { label: 'M' },
      { label: 'L' },
      { label: 'XL' }
    ],
    price: 1299,
    originalPrice: 1999,
    discount: 35,
    rating: 4.0,
    stock: 12,
    reviews: 300,
    details: [
      'Korean Inspired Trend – Stay ahead of the fashion game with these high-waist wide-leg trousers, inspired by trending Korean streetwear styles.',
      'Ultimate Gen Z Vibes – Perfect for Instagram-worthy looks, college wear, airport outfits & daily casual slay fits.',
      'Wide-Leg Comfort – Loose, breathable design gives you maximum comfort with a chic oversized aesthetic loved by Gen Z.'
    ]
  },
  {
    id: 41,
    title: 'Bella Vita Luxury | Perfume Gift Set for Women 4x20ml | Gifts for Woman | Perfume for Woman | Date, Senorita, Glam, Rose Long Lasting EDP | Floral & Fruity Premium Fragrance',
    category: 'Beauty',
    image: '/images/bellavita.png',
    gallery: ['/images/bellavita.png', '/images/gallery81.png', '/images/gallery82.png'],
    price: 599,
    originalPrice: 999,
    discount: 40,
    rating: 4.2,
    stock: 24,
    reviews: 500,
    details: [
      'LUXURY IN A COMPACT SET: Enjoy Date Woman, Glam, Rose, and Senorita in miniatures, offering luxury without the full-size commitment.',
      'CONVENIENCE ON-THE-GO: Fits in your handbag, perfect for refreshing your scent anytime, anywhere, just like countless satisfied customers.',
      'PERFECT FOR ANY OCCASION: A versatile set with scents for all moods, ideal for gifting or self-indulgence.'
    ]
  },
  {
    id: 42,
    title: 'NIVEA Pearl and Beauty 50ml Deo Underarm Roll On | With Pearl Extracts & Avocado Oil | 72 H Long Lasting Floral Scent | 0% Alcohol and Dermat Approved | For Women',
    category: 'Beauty',
    image: '/images/deo1.png',
    gallery: ['/images/deo1.png', '/images/gallery83.png', '/images/gallery84.png'],
    price: 125,
    originalPrice: 250,
    discount: 50,
    rating: 4.2,
    stock: 30,
    reviews: 150,
    details: [
      'It contains precious pearl extracts that give a mild, soothing fragrance and keep you fresh all day long.All skin types',
      'It contains anti-microbial agents that help keep bacteria away thus giving long lasting odour control',
      'Its gentle formula with zero alcohol helps in taking care of the delicate underarm skin'
    ]
  },
  {
    id: 43,
    title: 'Kimirica Luxury Gift Set For Men & Women Love Story Little Heart Hamper | Luxury Bath & Body Care Gift Set For All Ocassions | Perfect Birthday & Anniversary Premium Gift Pack of 3',
    category: 'Beauty',
    image: '/images/giftset.png',
    gallery: ['/images/giftset.png', '/images/gallery85.png', '/images/gallery86.png'],
    price: 759,
    originalPrice: 949,
    discount: 20,
    rating: 4.5,
    stock: 22,
    reviews: 450,
    details: [
      'REASONS TO LOVE:The Perfect Valentine’s Gift |Inspired by little things you do in love|Beautifully packed in a charming heart-shaped box with a ribbon |Convenient & travel-friendly little luxuries',
      'Top Notes: Night Blooming Jasmine & Bergamot|Middle Notes: Blood Orange & Lily|Base Notes: Gardenia & Eucalyptus',
      'Ingrdients: Aloe Vera Leaf Extract| Ginkgo Biloba Leaf Extract|Shea Butter & Jojoba|White Tea Leaf Extract|Natural Vitamin E'
    ]
  },
  {
    id: 44,
    title: 'NYASSA Premium Bath and Body Treats Wooden Gift Set for Women & Men | Luxury Bath And Body Care Set To Pamper Your Loved Ones | Perfect for Every Occasion | Pack of 7',
    category: 'Beauty',
    image: '/images/bath and body.png',
    gallery: ['/images/bath and body.png', '/images/gallery87.png', '/images/gallery88.png'],
    price: 989,
    originalPrice: 1099,
    discount: 10,
    rating: 4.2,
    stock: 20,
    reviews: 400,
    details: [
      'Complete Luxury Spa Experience: Includes 7 premium bath & body essentials—moisturizer, scrubs, soaps, face wash & lip balm—for head-to-toe care at home.',
      'Thoughtfully Curated Gift Set: Features handpicked Nyassa favorites like Temple Mogra moisturizer & Sandalwood soaps for a relaxing, pampering treat.',
      'Perfect for All Occasions: Ideal gift for birthdays, anniversaries, weddings, festivals & holidays—ready-to-gift wooden box for men & women alike.'
    ]
  },
  {
    id: 45,
    title: 'Swiss Beauty Pure Lustre Lipstick | High Shine Finish | Smooth Glide | With Olive Oil & Vitamin E | Hydrating | Shade- Mad Maroon, 3.8gm',
    category: 'Beauty',
    image: '/images/lipstick1.png',
    gallery: ['/images/lipstick1.png', '/images/gallery89.png', '/images/gallery90.png'],
    price: 359,
    originalPrice: 399,
    discount: 10,
    rating: 4.3,
    stock: 16,
    reviews: 200,
    details: [
      'Lustrous Shine: Rich in pigment, our Pure Lustre Lipstick delivers vibrant colour in just one swipe while leaving your lips with a dreamy sheen',
      'Smooth Glide: Its creamy formula glides on effortlessly for easy and even application',
      'Intense Hydration: The lightweight formula on this one keeps your lips moisturised and provides lasting hydration and comfort'
    ]
  },
  {
    id: 46,
    title: 'YADAVA Facial Ice Mold Set with Jade Roller & Gua Sha Tool, Reusable Silicone Ice Face Mold for Skin Care, Cooling Face Massage Beauty Kit for Puffiness Relief, Facial Spa & Skincare Routine for Women',
    category: 'Beauty',
    image: '/images/ice mold.png',
    gallery: ['/images/ice mold.png', '/images/gallery91.png', '/images/gallery92.png'],
    price: 499,
    originalPrice: 599,
    discount: 15,
    rating: 4.4,
    stock: 18,
    reviews: 155,
    details: [
      '3-IN-1 SKINCARE SET – Includes facial ice mold, jade roller, and gua sha tool for a complete cooling and massage skincare routine at home.',
      'PREMIUM QUALITY MATERIAL – Made with durable, skin-friendly materials designed for long-lasting use and easy cleaning after every session.',
      'MULTIPURPOSE BEAUTY TOOL – Perfect for facial massage, skincare prep, morning depuffing, spa routines, and relaxing self-care treatments.'
    ]
  },
  {
    id: 47,
    title: 'Apple 2026 MacBook Neo 13″ Laptop with A18 Pro chip: Built for AI and Apple Intelligence, Liquid Retina Display, 8GB Unified Memory, 256GB SSD Storage, 1080p FaceTime HD Camera; Silver',
    category: 'Electronics',
    image: '/images/macbook.png',
    gallery: ['/images/macbook.png', '/images/gallery93.png', '/images/gallery94.png'],
    sizes: [
      { label: '256 GB' },
    ],
    price: 65700,
    originalPrice: 69900,
    discount: 6,
    rating: 4.8,
    stock: 39,
    reviews: 108,
    details: [
      'HELLO, MACBOOK NEO — Ready for whatever your day brings, MacBook Neo flies through everyday tasks and apps. Choose from four stunning colours in a durable aluminium design. With a brilliant 33.02 cm (13″) Liquid Retina display, the A18 Pro chip built for AI and Apple Intelligence, and up to 16 hours of battery life, it’s an amazing Mac at a surprising price.',
      'THE MOST COLOURFUL MACBOOK LINE-UP EVER — Choose from Silver, Blush, Citrus or Indigo — each with a colour-coordinated keyboard to complete the look. And with a durable aluminium design, MacBook Neo is built to go wherever you go.',
      'UP TO 16 HOURS OF BATTERY LIFE — With all-day battery life, MacBook Neo is equipped to go the distance for everyday users and students — from early-morning classes to late-night study sessions.'
    ]
  },
  {
    id: 48,
    title: 'Ghar Soaps Sandalwood & Saffron Magic Soaps For Bath (100 Gms Pack Of 1) | Paraben Free | Chandan & Kesar Bath Soap | Handmade Soaps For Glowing | Skin Brightening Soap For Men & Women',
    category: 'Beauty',
    image: '/images/gharsoap.png',
    gallery: ['/images/gharsoap.png', '/images/gallery95.png', '/images/gallery96.png'],
    price: 193,
    originalPrice: 199,
    discount: 3,
    rating: 4.0,
    stock: 5,
    reviews: 65,
    details: [
      'De-tanning properties: With Saffron, this soap helps in reducing tan, and maintains a brighter skin.',
      'Skin Brightness: This soap makes the skin brighter from within and keeps the natural glow sealed.',
      'Tradition Infusion: Ghar Soaps is a pioneer in ethical skincare that promises to deliver community and purity in every product. Our products are 100% free from Parabens, Sulfates, and any harmful chemicals.'
    ]
  },
  {
    id: 49,
    title: '20pc Essential Makeup Sponge Kit Set - Soft-Touch Makeup Sponges for Cream & Liquid - Aesthetic Bow Spa Set & Wristbands - Under-Eye Precision Puffs & Blender Cleaner - Complete Beauty Organizer Kit for Girls & Women (Coffee Edition)',
    category: 'Beauty',
    image: '/images/makeupsponge.png',
    gallery: ['/images/makeupsponge.png', '/images/gallery97.png', '/images/gallery98.png'],
    price: 359,
    originalPrice: 1999,
    discount: 82,
    rating: 4.3,
    stock: 12,
    reviews: 55,
    details: [
      'ALL-IN-ONE KIT: Master your entire beauty routine with a single set that includes 8 versatile blenders (4 large, 4 mini), 8 precision powder puffs (4 triangle, 4 finger), and essential spa accessories for the ultimate professional makeup station.',
      'PERFECT GIFT: Packaged with a dream-like aesthetic, this 20-piece kit is the ideal birthday or holiday gift for makeup lovers and teens who crave that viral "Clean Girl" look and organized vanity vibes.',
      'FLAWLESS BLENDING: Achieve a streak-free, airbrushed finish with our latex-free, high-density sponges that expand when wet to provide a soft-focus "Cloud Skin" effect while minimizing product waste.'
    ]
  },
  {
    id: 50,
    title: 'NIVEA Nourishing Body Milk 600ml Body Lotion with Hyaluronic Acid | 72Hr Hydration | Deep Moisture Care for Very Dry Skin | Enriched with Almond Oil | Smooth, Radiant & Healthy Looking Skin Care',
    category: 'Beauty',
    image: '/images/bodylotion.png',
    gallery: ['/images/bodylotion.png', '/images/gallery99.png', '/images/gallery100.png'],
    price: 349,
    originalPrice: 448,
    discount: 22,
    rating: 4.1,
    stock: 40,
    reviews: 249,
    details: [
      'Long Lasting moisturisation: The Nivea Deep Moisture Serum formula gives you moisturised skin for up to 48 hours.',
      'Natural Ingredients: Almond oil and vitamin E nourish & repair the skin from deep within.',
      'Ideal for daily use: Apply daily for intensive moisture care & to reduce roughness of dry skin.'
    ]
  },
  {
    id: 51,
    title: 'Parachute Advansed Soft Touch Body Lotion for Women & Men, All Skin types, 400ml | Pure Coconut Milk & Honey, 100% Natural, 72h Moisturisation',
    category: 'Beauty',
    image: '/images/bodylotion2.png',
    gallery: ['/images/bodylotion2.png', '/images/gallery101.png', '/images/gallery102.png'],
    price: 165,
    originalPrice: 425,
    discount: 61,
    rating: 4.3,
    stock: 3,
    reviews: 100,
    details: [
      'Soft Touch Body Lotion works on All Skin Types. Leaves the skin smooth and silky',
      'Enriched with pure Coconut Milk, Honey & 100% Natural moisturisers for body Powered with unique formula that helps keep the skin hydrated for 72 hours',
      'Non-sticky fast absorbing formula with unique moisture lock technology that prevents moisture loss'
    ]
  },
  {
    id: 52,
    title: 'Vaseline Cocoa Glow Serum In Lotion, 400 ml | 100% Pure Cocoa & Shea Butter for Glowing & Soft Skin',
    category: 'Beauty',
    image: '/images/glowserum.png',
    gallery: ['/images/glowserum.png', '/images/gallery103.png', '/images/gallery104.png'],
    price: 197,
    originalPrice: 565,
    discount: 65,
    rating: 4.1,
    stock: 55,
    reviews: 180,
    details: [
      'Glowing Soft Skin All Day Long: Specialized Formulation to Restore Glow to Dull Dry Skin.',
      '48 hours Moisturisation: For Soft, Smooth Skin',
      'Ingredients: 100% Pure Cocoa and Shea Butter for Revealing Skins Natural Glow'
    ]
  },
  {
    id: 53,
    title: 'LAKMÉ Powerplay Priming Matte Lipstick, Smooth Matte Finish, Lightweight Lipstick, Smudgeproof, Lasts 16hrs, Hydrates Lips, Red Velvet, 3.6g',
    category: 'Beauty',
    image: '/images/lakme.png',
    gallery: ['/images/lakme.png', '/images/gallery105.png', '/images/gallery106.png'],
    price: 214,
    originalPrice: 650,
    discount: 67,
    rating: 4.5,
    stock: 33,
    reviews: 77,
    details: [
      '14-hour intense matte for an unstoppable you',
      'With 2X primer for a long-lasting|| smooth matte finish',
      'Comfortable on lips with an intense color payoff'
    ]
  },
  {
    id: 54,
    title: 'DEELMO Mens Cotton Blend Solid Regular Fit Full Sleeve Short Kurta | Mens Trendy Short Kurta',
    category: 'Fashion',
    image: '/images/menkurta.png',
    gallery: ['/images/menkurta.png', '/images/gallery107.png', '/images/gallery108.png'],
    price: 419,
    originalPrice: 1499,
    discount: 72,
    rating: 4.2,
    stock: 17,
    reviews: 90,
    details: [
      'FABRIC : Soft & Breathable Cotton Blend Fabric || Wrinkle-Resistant Cotton Blend || Durable & Lightweight Material || Easy-Care Washable Blend',
      'PATTERN : Elegant Minimal Pattern Detailing || Solid Design For Men || FIT TYPE : Tailored Slim Fit Design || Comfortable Regular Fit || Relaxed Casual Fit || Smart Structured Fit for Sharp Look',
      'NECK TYPE : Elegant Mandarin Collar || Traditional Round Neck with Placket || Stylish Stand Collar Design || Classic V-Cut Neckline'
    ]
  },
 {
    id: 55,
    title: 'Lymio Shirt for Men| Mens Shirt Abstract Printed Button Down – Slim Fit Casual Wear | Short Sleeve & Breathable | Trendy Beach',
    category: 'Beauty',
    image: '/images/shirtmen.png',
    gallery: ['/images/shirtmen.png', '/images/gallery109.png', '/images/gallery110.png'],
    price: 879,
    originalPrice: 1999,
    discount: 56,
    rating: 4.5,
    stock: 12,
    reviews: 166,
    details: [
      'Shirt for Men|| Regular Fit Shirt for Men|| Men Stylish Shirt',
      'Style:Casual',
      'Neckline:Collar'
    ]
  },
 {
    id: 56,
    title: 'PONDS Light Cream Moisturiser with Cera-Hyamino for 5X Dryness Repair for Ultimate Soft, Smooth Skin|Lightweight, for all skin types, 200ml',
    category: 'Beauty',
    image: '/images/ponds.png',
    gallery: ['/images/ponds.png', '/images/gallery111.png', '/images/gallery112.png'],
    price: 2199,
    originalPrice: 3299,
    discount: 33,
    rating: 4.5,
    stock: 30,
    reviews: 108,
    details: [
      '5X Dryness Repair',
      'Instant Skin Softening & Smoothing',
      'Cera-Hyamino - a triple combo of pro-Ceramides, micro-Hyaluronic, and GAP Aminos.'
    ]
  },
  {
    id: 57,
    title: 'HP Smartchoice OmniBook 5 OLED (Previously Pavilion), Snapdragon X Processor (16GB LPDDR5x, 512GB SSD) 2K, 14 /35.6cm, Win11, M365(1yr)* Office24, Silver, 1.35kg, he0014QU, Next-Gen AI Laptop',
    category: 'Electronics',
    image: '/images/hplaptop.png',
    gallery: ['/images/hplaptop.png', '/images/gallery113.png', '/images/gallery114.png'],
    price: 76949,
    originalPrice: 80999,
    discount: 5,
    rating: 4.5,
    stock: 42,
    reviews: 160,
    details: [
      '【Snapdragon X Plus Processor for Performance on the Move】 Stay productive wherever you go with the Snapdragon X processor offering 8 cores, 8 threads, and 12 MB L3 cache for responsive multitasking, and up to 47 TOPS of NPU power.',
      '【Qualcomm Adreno Graphics for Enhanced Everyday Visuals】 Enjoy smooth UI transitions, vibrant media playback, and responsive everyday visuals with the Adreno integrated GPU designed for energy-efficient mobile performance.',
      '【Smarter AI Experience with HP AI Companion】 Get more done with local AI features that personalize your experience, optimize performance, and streamline tasks powered by the on-device NPU and HP AI Companion.'
    ]
  },
  {
    id: 58,
    title: 'SNITCH Rubik Laptop Cabin Size Off White Polycarbonate Hard Travel Suitcase - Trolley Bag Small & Luggage with 8 Wheels, Premium Lock, Laptop Compartment & Free Shoe Bag',
    category: 'Travel',
    image: '/images/travel1.png',
    gallery: ['/images/travel1.png', '/images/gallery115.png', '/images/gallery116.png'],
    price: 2799,
    originalPrice: 4999,
    discount: 44,
    rating: 4.7,
    stock: 7,
    reviews: 500,
    details: [
      'PREMIUM DURABILITY: Expertly crafted from impact-resistant Polycarbonate, ensuring exceptional resilience. This luggage trolley is remarkably lightweight, impervious to temperature extremes, and highly crack-resistant to protect your expensive gear.',
      'AIRLINE APPROVED: This trolley bag small is the perfect carry-on size for 2-3 day weekend trips or short business runs. Features a crucial multi-stage telescopic trolley handle and scratch-resistant coverings.',
      'SILENT-RUN PRO WHEELS & SECURE: The 8 silent-run spinner wheels provide effortless 360-degree smooth handling on any terrain. Equipped with an upgraded premium combination lock to ensure your belongings remain perfectly safe.'
    ]
  },
  {
    id: 59,
    title: 'SNITCH Layer 3Pc Set Blue Polypropylene Hard Travel Suitcase - Suitcase for Travel Set of 3 & Luggage with 8 Wheels, Premium Lock, Wet & Dry Pouch & Free Shoe Bag',
    category: 'Travel',
    image: '/images/travel2.png',
    gallery: ['/images/travel2.png', '/images/gallery117.png', '/images/gallery118.png'],
    price: 5299,
    originalPrice: 13999,
    discount: 62,
    rating: 4.8,
    stock: 11,
    reviews: 600,
    details: [
      'PREMIUM DURABILITY: Expertly crafted from high-grade recycled Polypropylene, ensuring exceptional resilience. This luggage trolley is remarkably lightweight, highly crack-resistant, and bends under pressure to prevent cracks during transit.',
      'COMPLETE 3-PIECE SET: Includes Cabin, Medium, and Large for total travel freedom. These trolley bags for travel feature a crucial multi-stage telescopic trolley handle and scratch-resistant coverings for the whole family.',
      'SILENT-RUN PRO WHEELS & SECURE: The 8 silent-run spinner wheels provide effortless 360-degree smooth handling on any terrain. Equipped with an upgraded premium combination lock to ensure your belongings remain perfectly safe.'
    ]
  },
  {
    id: 60,
    title: 'Billebon Premium Neck Pillow for Travelling Airplane Travel Pillow Comfortable Head Rest Neck Holder Pillow (Grey)',
    category: 'Travel',
    image: '/images/travel3.png',
    gallery: ['/images/travel3.png', '/images/gallery119.png', '/images/gallery120.png'],
    price: 139,
    originalPrice: 999,
    discount: 86,
    rating: 4.2,
    stock: 10,
    reviews: 90,
    details: [
      'Great for Traveling - Our neck pillows are great for hikers and travelers. The portable nature of our traveling neck pillows makes them easy to carry in different situations and environments. Whether at the office or camping, we want you to stay comfortable.',
      'Relieves Stress - When you’re fast asleep on a bus or in a car, chances are, your head will be moving around which can cause a lot of pressure on your neck. Our neck pillow will keep your neck and head in a good position so that pressure can be mitigated.',
      'Fastens Well on Your Neck - When you’re traveling or on bumpy rides, having a neck pillow that can easily fasten to your neck means that it won’t fall off.'
    ]
  },
   {
    id: 61,
    title: 'SaleOn 8.3x5 Inch Tech Pouch Organizer with 1 Year Warranty – Portable Storage Organizer for USB Cable, Charger, Earphone, Power Bank, Hard Disk & Digital Gadgets, Travel Mobile Bag',
    category: 'Travel',
    image: '/images/travel4.png',
    gallery: ['/images/travel4.png', '/images/gallery121.png', '/images/gallery122.png'],
    price: 449,
    originalPrice: 899,
    discount: 50,
    rating: 4.4,
    stock: 19,
    reviews: 150,
    details: [
      'Compact & Portable Travel Organizer Pouch Please Note - Inside material and color may slightly vary from the image. The SaleOn Portable Travel Organizer Bag is compact (8.3" x 5" x 2.6"), lightweight, and easy to carry in backpacks, handbags, or laptop bags. Perfect travel accessory for men, students, and professionals — works great as a gadget pouch, laptop accessories bag, or medicine pouch for travel.',
      ' Waterproof & Durable Build for Electronics Made from premium waterproof Oxford fabric with soft sponge padding to protect your electronics, gadgets, and accessories from splashes, scratches, and bumps. Ideal for storing charger pouch, power bank case, hard disk cover, pendrive case, or other travel accessories for men. A must-have tech gadget bag for students and travellers.',
      'Double-Layer Storage Design & Reliable Quality Dual compartments with mesh pockets organize charging accessories, USB cables, laptop chargers, mobile accessories, SD cards, and gadgets under 500. Strong stitching and water-resistant build make it a durable travel organiser and electronics organizer bag — perfect for utility pouch, bag organizer, and portable tech accessories storage.'
    ]
  },
   {
    id: 62,
    title: 'Oblivion Toothbrush Holder 4 Pc - Plastic Anti-Bacterial Travel Protectors for Oral Care - Portable Brush Holder for Bathroom Wall, Trip & Travel - Multicolor Toothbrush Case Box & Cover Container Set',
    category: 'Travel',
    image: '/images/travel5.png',
    gallery: ['/images/travel5.png', '/images/gallery123.png', '/images/gallery124.png'],
    price: 159,
    originalPrice: 399,
    discount: 60,
    rating: 4.1,
    stock: 12,
    reviews: 200,
    details: [
      'ANTI-BACTERIAL PROTECTION: Keep your toothbrush hygienic and protected with these 4 anti-bacterial plastic covers. Designed to shield bristles from germs, dirt, and dust — whether you’re at home, traveling, or at work.',
      'PORTABLE & TRAVEL-FRIENDLY: Perfect for trips, vacations, business travel, school, or camping. These lightweight, compact toothbrush cases fit easily into toiletry bags, backpacks, or purses.',
      'VERSATILE BATHROOM HOLDER: More than just travel essentials — these covers can be used at home to keep toothbrushes tidy & hygienic. Suitable for bathroom walls, travel kits, or drawers, ensuring your toothbrush stays fresh & bacteria-free every day.'
    ]
  },
  {
    id: 63,
    title: 'Disposable Paper Soap Tube, Mixed Fragrance Paper Soap Sheets, Flower Design, Compact and Portable, Gentle on All Skin Types, Dissolves Easily, Hygienic and Travel-Friendly',
    category: 'Travel',
    image: '/images/travel6.png',
    gallery: ['/images/travel6.png', '/images/gallery125.png', '/images/gallery126.png'],
    price: 119,
    originalPrice: 199,
    discount: 40,
    rating: 4.2,
    stock: 23,
    reviews: 99,
    details: [
      '[𝐃𝐈𝐒𝐏𝐎𝐒𝐀𝐁𝐋𝐄 & 𝐏𝐎𝐑𝐓𝐀𝐁𝐋𝐄 𝐒𝐎𝐀𝐏 𝐒𝐇𝐄𝐄𝐓𝐒]: Multibrites disposable paper soap sheets are lightweight and compact, ensuring you can maintain hygiene effortlessly while traveling, camping, or at work.',
      '[𝐌𝐈𝐗𝐄𝐃 𝐅𝐑𝐀𝐆𝐑𝐀𝐍𝐂𝐄𝐒]: Infused with a blend of refreshing and delightful scents, these soap sheets leave your hands delicately scented after every wash, enhancing your hygiene experience.',
      '[𝐒𝐀𝐅𝐄 𝐅𝐎𝐑 𝐀𝐋𝐋 𝐒𝐊𝐈𝐍 𝐓𝐘𝐏𝐄𝐒]: Designed to be gentle and suitable for all skin types, including sensitive skin, these paper soap sheets provide effective cleaning without causing dryness or irritation.'
    ]
  },
  {
    id: 64,
    title: 'Fridge Storage Containers for Vegetables 1200 ml (Pack of 6) | Refrigerator Organiser Boxes | Freezer Safe, BPA Free Plastic Fridge Containers | Kitchen Storage Box for Vegetables & Fruits',
    category: 'Home and kitchen',
    image: '/images/kitchen1.png',
    gallery: ['/images/kitchen1.png', '/images/gallery127.png', '/images/gallery128.png'],
    price: 299,
    originalPrice: 599,
    discount: 50,
    rating: 4.3,
    stock: 25,
    reviews: 100,
    details: [
      'Multipurpose Storage Solution Ideal storage box for kitchen to organize food, snacks, vegetables, and groceries efficiently. Perfect refrigerator storage containers for daily use.',
      'BPA Free Food Grade Material Made from premium BPA-free plastic, 100% safe for refrigerator & freezer use. Strong, unbreakable, and long-lasting fridge organiser storage boxes.',
      'Space-Saving Stackable Design Perfect stackable shape maximises fridge space. Keeps refrigerator neat, clean & well organised. Best fridge container set for small & large families.'
    ]
  },
  {
    id: 65,
    title: 'Scotch-Brite Twin Bucket Spin Mop with Easy Wring & Rinse System, 360° Adjustable Handle, High Absorbency Microfiber for Deep Cleaning on All Floor Types, 1 Extra Refill (Green)',
    category: 'Home and kitchen',
    image: '/images/mop.png',
    gallery: ['/images/mop.png', '/images/gallery129.png', '/images/gallery130.png'],
    price: 1559,
    originalPrice: 2999,
    discount: 48,
    rating: 4.4,
    stock: 11,
    reviews: 350,
    details: [
      'Twin Bucket Spin Mop for easy wringing and rinsing',
      'Microfibre technology helps lift and trap dirt with unique easy clean surface for superior clean',
      'Dual refill ensures usage depending on cleaning occasion and frequency and ensures that it lasts longer'
    ]
  },
  {
    id: 66,
    title: 'Qlect Portable Blender Electric Juicers Fruit Mixers USB Rechargeable Smoothie Mini Personal Juicer 6 Blades 3Gears With 1500 Mah Rechargeable Battery-Smoothie Blender',
    category: 'Home and kitchen',
    image: '/images/juicer.png',
    gallery: ['/images/juicer.png', '/images/gallery131.png', '/images/gallery132.png'],
    price: 1059,
    originalPrice: 1999,
    discount: 47,
    rating: 4.3,
    stock: 22,
    reviews: 400,
    details: [
      '【Portable Blender with Extra Lid】 -This hand blender for kitchen has the design of 1500mah rechargeable battery, and removable base.Compact design and perfect size for a personal blender without taking up much space, lightweight for on-the-go, work, travelling and gym use.This electric blender can best act as small juicer for fruits or mini juicer for fruits.',
      '【Powerful and 6 Blades Mixer Grinder or Vegetable Juicer Machine 】-The powerful Mini blender for shakes and smoothies is not only equipped with a 22,000 rpm speed 45W motor, but also built in 16pcs ultra-sharp 304 stainless steel blades, convenient for making quick breakfast smoothies and meal replacements, particulaly healthy smoothies and personal juicing.',
      '【Large Capacity and Self Cleaning Juice Maker 】-This blender for smoothies has large capacity of 500ml. Add 80% water, double click to clean automatically.The included cleaning brush is used for fine clean, no need to worry about not cleaning properly.This electric juicer for fruits is also known as portable juicer blender, juice machine, juicer machine electric all fruits or juice maker machine for fruits.'
    ]
  },
];

export const heroSlides = [
  { 
    title: 'Fast & Secure Digital Payments',
    description: 'Shop your favorite products with one-click checkout, encrypted payments, and instant order confirmation. Trusted security meets effortless shopping so customers buy faster.',
    image: '/images/slide1.png',
    category: 'Smart Shopping',
    cta: 'Shop Now'
  },
  { 
    title: 'Bold Styles, Bright Vibes',
    description: 'Refresh your wardrobe with trend-forward pieces and statement accessories. Our fashion collection is designed to help you stand out with confidence every season.',
    image: '/images/slide2.jpg',
    category: 'Fashion',
    cta: 'Explore Now'
  },
  { 
    title: 'Power Meets Performance',
    description: 'Discover premium laptops, smart devices, and productivity tools built for creators, professionals, and gamers. Experience next-level performance in every purchase.',
    image: '/images/slide3.jpg',
    category: 'Electronics',
    cta: 'Shop Tech'
  }
];

export const deals = [
  { title: 'Up to 45% off on electronics', detail: 'Top-rated gadgets and accessories curated daily.' },
  { title: 'Fresh arrivals in fashion', detail: 'New-season styles with premium quality and comfort.' },
  { title: 'Home essentials under budget', detail: 'Practical picks for kitchens, bedrooms, and workspaces.' }
];

