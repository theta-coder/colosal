import { Product, FAQCategory } from './types';

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Printed Lawn 3-Piece Suit — Summer Bloom',
    category: 'Women',
    subCategory: 'Lawn Suits',
    price: 2999,
    originalPrice: 3799,
    image: 'https://picsum.photos/seed/bloom/600/800',
    images: [
      'https://picsum.photos/seed/bloom/600/800',
      'https://picsum.photos/seed/bloom1/600/800',
      'https://picsum.photos/seed/bloom2/600/800',
      'https://picsum.photos/seed/bloom3/600/800'
    ],
    rating: 4.8,
    reviewsCount: 124,
    description: 'A beautifully printed lawn 3-piece suit featuring a digital print shirt, embroidered dupatta, and dyed trouser. Perfect for casual daywear and family gatherings. Crafted with premium high-density thread count for ultimate breathability.',
    colors: ['Sage Green', 'Dusty Rose', 'Sky Blue', 'Lemon Yellow'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    badge: 'New',
    fabric: 'Lawn',
    inStock: true
  },
  {
    id: 'p2',
    name: "Men's Linen Kurta",
    category: 'Men',
    subCategory: 'Kurtas',
    price: 2499,
    originalPrice: 2999,
    image: 'https://picsum.photos/seed/menkurta/600/800',
    images: [
      'https://picsum.photos/seed/menkurta/600/800',
      'https://picsum.photos/seed/menkurta1/600/800',
      'https://picsum.photos/seed/menkurta2/600/800'
    ],
    rating: 4.7,
    reviewsCount: 86,
    description: 'Style meets comfort in our signature Men\'s Linen Kurta. Made of premium breathable linen-cotton blend. Features fine stitching, classic band collar, and elegant embroidered details around the placket.',
    colors: ['White', 'Navy Blue', 'Silver Gray', 'Olive Green'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Best Seller',
    fabric: 'Linen',
    inStock: true
  },
  {
    id: 'p3',
    name: 'Girls Summer Frock',
    category: 'Kids',
    subCategory: 'Dresses',
    price: 1499,
    originalPrice: 1999,
    image: 'https://picsum.photos/seed/girlfrock/600/800',
    images: [
      'https://picsum.photos/seed/girlfrock/600/800',
      'https://picsum.photos/seed/girlfrock1/600/800'
    ],
    rating: 4.9,
    reviewsCount: 52,
    description: 'An adorable pink summer frock featuring custom floral prints, an elegant ribbon sash, and a ultra-soft inner lining to keep your child comfortable in the summer heat.',
    colors: ['Pink', 'Sky Blue', 'Peach'],
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y', '10-11Y'],
    badge: 'Sale',
    fabric: 'Cotton',
    inStock: true
  },
  {
    id: 'p4',
    name: "Boys Cargo Shorts",
    category: 'Kids',
    subCategory: 'Bottoms',
    price: 1299,
    image: 'https://picsum.photos/seed/cargoshorts/600/800',
    images: ['https://picsum.photos/seed/cargoshorts/600/800'],
    rating: 4.5,
    reviewsCount: 31,
    description: 'Rugged and durable cargo shorts for boys. Features 6 functional pockets, adjustable partial elastic waist, and double-stitched seams for rough-and-tumble active play.',
    colors: ['Khaki', 'Olive', 'Navy'],
    sizes: ['4-5Y', '6-7Y', '8-9Y', '10-11Y', '12-13Y'],
    fabric: 'Cotton Canvas',
    inStock: true
  },
  {
    id: 'p5',
    name: "Women's Wrap Dress",
    category: 'Women',
    subCategory: 'Dresses',
    price: 2899,
    originalPrice: 3499,
    image: 'https://picsum.photos/seed/wrapdress/600/800',
    images: ['https://picsum.photos/seed/wrapdress/600/800'],
    rating: 4.6,
    reviewsCount: 74,
    description: 'Flattering mock-front wrap dress made in breathable viscose-linen blend. Adjustable waist tie and charming ruffled hem make it perfect for both office and casual dinners.',
    colors: ['Navy Blue', 'Maroon', 'Taupe'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'Linen',
    badge: 'New',
    inStock: true
  },
  {
    id: 'p6',
    name: "Men's Polo Shirt",
    category: 'Men',
    subCategory: 'T-Shirts',
    price: 1799,
    image: 'https://picsum.photos/seed/poloshirt/600/800',
    images: ['https://picsum.photos/seed/poloshirt/600/800'],
    rating: 4.4,
    reviewsCount: 95,
    description: 'Premium Pique knit cotton polo shirt. Pre-shrunk, deep dye process prevents fading. Contrast collar lining adds a modern pop of styling.',
    colors: ['Navy', 'Charcoal', 'White', 'Mustard'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    fabric: 'Cotton',
    inStock: true
  },
  {
    id: 'p7',
    name: 'Unstitched Lawn 3-Piece',
    category: 'Unstitched',
    subCategory: 'Lawn Suits',
    price: 2199,
    originalPrice: 2799,
    image: 'https://picsum.photos/seed/unstitched/600/800',
    images: ['https://picsum.photos/seed/unstitched/600/800'],
    rating: 4.8,
    reviewsCount: 168,
    description: 'Unstitched 3-piece collection. Digital printed Lawn shirt (3 meters), chiffon printed dupatta (2.5 meters), and solid dyed cotton trousers (2.25 meters). Easy to customize to your exact styling preferences.',
    colors: ['Maroon Gold', 'Olive Ochre', 'Ocean Teal'],
    sizes: ['Standard'],
    badge: 'Sale',
    fabric: 'Lawn',
    inStock: true
  },
  {
    id: 'p8',
    name: "Men's Chino Pants",
    category: 'Men',
    subCategory: 'Bottoms',
    price: 2699,
    image: 'https://picsum.photos/seed/chinopants/600/800',
    images: ['https://picsum.photos/seed/chinopants/600/800'],
    rating: 4.6,
    reviewsCount: 42,
    description: 'Flat-front stretch cotton chino pants. Classic straight-fit tailored block. Soft enzyme wash finish for that comfortable, broken-in feel from day one.',
    colors: ['Khaki', 'Stone Gray', 'Black', 'Olive'],
    sizes: ['30', '32', '34', '36', '38'],
    fabric: 'Cotton',
    inStock: true
  },
  // Best Sellers (Sourced in separate sections)
  {
    id: 'p9',
    name: 'Classic White Kameez',
    category: 'Men',
    subCategory: 'Kurtas',
    price: 1999,
    image: 'https://picsum.photos/seed/whitekameez/600/800',
    images: ['https://picsum.photos/seed/whitekameez/600/800'],
    rating: 4.9,
    reviewsCount: 210,
    description: 'An timeless wardrobe staple. Made of premium soft-finish Egyptian cotton lawn. Breathable, crisp fabric with impeccable tailoring, formal cuffs, and double-needle seams.',
    colors: ['White', 'Off-White'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Best Seller',
    fabric: 'Cotton',
    inStock: true
  },
  {
    id: 'p10',
    name: 'Embroidered Dupatta',
    category: 'Women',
    subCategory: 'Dupattas',
    price: 899,
    image: 'https://picsum.photos/seed/dupatta/600/800',
    images: ['https://picsum.photos/seed/dupatta/600/800'],
    rating: 4.7,
    reviewsCount: 145,
    description: 'Elevate any simple kurta with this lightweight, semi-sheer chiffon dupatta featuring meticulous floral borders and a fine zari lace finish.',
    colors: ['Gold', 'Black', 'Crimson', 'Emerald'],
    sizes: ['Once Size'],
    badge: 'Best Seller',
    fabric: 'Chiffon',
    inStock: true
  },
  {
    id: 'p11',
    name: "Men's Slim Fit Jeans",
    category: 'Men',
    subCategory: 'Bottoms',
    price: 3499,
    image: 'https://picsum.photos/seed/menjeans/600/800',
    images: ['https://picsum.photos/seed/menjeans/600/800'],
    rating: 4.6,
    reviewsCount: 110,
    description: 'Fitted perfectly without being restrictive. Premium indigo-dyed stretch denim with antique brass hardwares and classic 5-pocket utility.',
    colors: ['Dark Indigo', 'Light Wash', 'Jet Black'],
    sizes: ['30', '32', '34', '36', '38'],
    fabric: 'Denim',
    inStock: true
  },
  {
    id: 'p12',
    name: 'Summer Capri Pants',
    category: 'Women',
    subCategory: 'Trousers',
    price: 1699,
    image: 'https://picsum.photos/seed/capripants/600/800',
    images: ['https://picsum.photos/seed/capripants/600/800'],
    rating: 4.5,
    reviewsCount: 72,
    description: 'Relaxed cropped capri pants. Double pockets, comfortable wide elastic waistband, made with custom moisture-wicking organic cotton blend.',
    colors: ['Ivory White', 'Beige', 'Black'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'Cotton',
    inStock: true
  },
  {
    id: 'p13',
    name: 'Printed Kurta Set',
    category: 'Women',
    subCategory: 'Kurtis',
    price: 4199,
    image: 'https://picsum.photos/seed/kurtaset/600/800',
    images: ['https://picsum.photos/seed/kurtaset/600/800'],
    rating: 4.8,
    reviewsCount: 88,
    description: 'A premium printed digital lawn kurta paired perfectly with corresponding tapered cigarette pants. Features classic neckline mirror borders.',
    colors: ['Sunset Mustard', 'Ocean Teal', 'Peach Fuzz'],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Best Seller',
    fabric: 'Lawn',
    inStock: true
  },
  {
    id: 'p14',
    name: 'Kids Tracksuit',
    category: 'Kids',
    subCategory: 'Co-ords',
    price: 2099,
    image: 'https://picsum.photos/seed/kidtrack/600/800',
    images: ['https://picsum.photos/seed/kidtrack/600/800'],
    rating: 4.7,
    reviewsCount: 39,
    description: 'Super cozy matching sweatshirt and French Terry jogger set for active kids. High flexibility fibers, gentle on skin and designed for active lifestyles.',
    colors: ['Heather Gray', 'Navy Blue', 'Forest Green'],
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y', '10-11Y'],
    fabric: 'Cotton Knit',
    inStock: true
  },
  {
    id: 'p15',
    name: 'Floral Maxi Dress',
    category: 'Women',
    subCategory: 'Dresses',
    price: 3299,
    image: 'https://picsum.photos/seed/maxidress/600/800',
    images: ['https://picsum.photos/seed/maxidress/600/800'],
    rating: 4.9,
    reviewsCount: 194,
    description: 'Turn heads in our gorgeous botanical-theme summer maxi dress. Tiered skirt styling with gathered bishop sleeves and custom neck tasseling detail.',
    colors: ['Sage Flower', 'Crimson Bloom', 'Black Rose'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    badge: 'Best Seller',
    fabric: 'Chiffon',
    inStock: true
  },
  {
    id: 'p16',
    name: "Men's Waistcoat",
    category: 'Men',
    subCategory: 'Kurtas',
    price: 2799,
    image: 'https://picsum.photos/seed/menwaistcoat/600/800',
    images: ['https://picsum.photos/seed/menwaistcoat/600/800'],
    rating: 4.8,
    reviewsCount: 103,
    description: 'Perfect companion for Shalwar Kameez ensembles. Tailored from structurally sound jamawar and blended raw silk. Features brass metal buttons.',
    colors: ['Jet Black', 'Plum Royal', 'Warm Golden'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    fabric: 'Silk-Blend',
    inStock: true
  }
];

export const teamMembers = [
  {
    name: 'Ali Raza',
    role: 'Co-Founder & Creative Director',
    bio: 'Ali leads design, ensuring every collection tells a story and honors traditional silhouettes with a contemporary flair.',
    image: 'https://picsum.photos/seed/aliraza/400/400'
  },
  {
    name: 'Sara Malik',
    role: 'Co-Founder & Operations Head',
    bio: 'Sara makes sure your order reaches you on time, every time, managing our stitching units and DHL/TCS distribution pipelines.',
    image: 'https://picsum.photos/seed/saramalik/400/400'
  },
  {
    name: 'Hamza Iqbal',
    role: 'Head of Customer Experience',
    bio: 'Hamza and his team are always here when you need help, running a robust chat, phone, and standard ticketing framework.',
    image: 'https://picsum.photos/seed/hamzaiqbal/400/400'
  }
];

export const milestones = [
  { year: '2019', desc: 'Founded in Lahore with a 3-stitching machine unit' },
  { year: '2020', desc: 'Crossed 1,000 orders and launched full digital store' },
  { year: '2022', desc: 'Launched Kids Collection and opened Flagship Store' },
  { year: '2024', desc: '50,000+ Happy Customers & country-wide courier integration' }
];

export const values = [
  {
    title: 'Quality First',
    desc: 'We use only tested, breathable fabrics. Every single line of stitching is audited prior to warehouse boxing.'
  },
  {
    title: 'Made Locally',
    desc: 'Proudly designed and manufactured in Lahore, Pakistan. Supporting local artisans, weavers, and wage-fair tailors.'
  },
  {
    title: 'Customer First',
    desc: '7-day easy returns with self-pickup option, responsive digital assistants, and sizing charts built for real Pakistani body profiles.'
  },
  {
    title: 'Sustainable Choices',
    desc: 'We are moving towards plastic-free packaging, recyclable outer bags, and zero-fabric waste initiatives in our cutting houses.'
  }
];

export const faqCategories: FAQCategory[] = [
  {
    title: 'Orders & Delivery',
    key: 'orders',
    items: [
      {
        question: 'How long does delivery take?',
        answer: 'Standard Delivery takes 3–5 working days nationwide. Express Delivery within Lahore, Islamabad, or Karachi takes 1–2 working days. Remote regions (e.g. Gilgit Baltistan or inner Balochistan) may take up to 7 days.'
      },
      {
        question: 'How can I track my order?',
        answer: 'Visit the "Order Tracking" tab inside our footer or dashboard sidebars. Simply enter your Order ID (e.g. VLR-2024-008472) and either Email or Phone associated at checkout to view real-time shipping logs.'
      },
      {
        question: 'Can I change my order after placing it?',
        answer: 'Orders can be modified or cancelled within 2 hours of placement. Contact support@velour.pk or call +92 300 1234567 immediately to adjust sizing or address details before shipping dispatch.'
      },
      {
        question: 'Do you deliver outside Pakistan?',
        answer: 'Currently we only deliver within Pakistan. However, international shipping capabilities (partnered with DHL Global) are slated to launch on our website in Q3 2026. Follow us on social media for updates!'
      },
      {
        question: 'What if my order is delayed?',
        answer: 'Drop an email to support@velour.pk or reach out on WhatsApp at +92 300 1234567. We maintain deep integrations with TCS Courier and Leopard, so we can prioritize and release stalled parcels within 12 hours.'
      }
    ]
  },
  {
    title: 'Returns & Exchanges',
    key: 'returns',
    items: [
      {
        question: 'What is your return policy?',
        answer: 'We provide an easy, no-questions-asked 7-day return policy. The garments must be returned completely unworn, unwashed, with all original brand tags, labels, and packaging elements intact.'
      },
      {
        question: 'How do I initiate a return?',
        answer: 'Send an email to support@velour.pk stating your Order number and list the items you wish to return. Once approved, our courier partner TCS will automatically execute a return package pickup from your address within 48 hours for free!'
      },
      {
        question: 'How long does a refund take?',
        answer: 'Refunds are executed promptly within 5–7 working days after the returned item passes quality checks at our Lahore fulfillment hub. Refunds are wired directly to your designated bank account, JazzCash, or EasyPaisa.'
      },
      {
        question: 'Can I exchange a size?',
        answer: 'Yes! Sizing exchanges are completely free of charge within 7 days. If the requested replacement size is in stock, we will dispatch it on the next working day. If it is sold out, we will issue store credit.'
      },
      {
        question: 'What items cannot be returned?',
        answer: 'Items bought from our end-of-season clearance Sale section, custom stitch-altered products, and items with severe damage or missing tags cannot be accepted for return or refund.'
      }
    ]
  },
  {
    title: 'Products & Sizing',
    key: 'products',
    items: [
      {
        question: 'How do I know which size fits me best?',
        answer: 'We maintain highly accurate, flat-lay size tables on our Size Guide page. Use a soft measuring tape and match chest, waist, and length metrics. If you fall between sizes, we recommend sizing up for a relaxed fit.'
      },
      {
        question: 'What is the quality of lawn you use?',
        answer: 'VELOUR uses 100% premium combed lawn with high-density wrap-weft threads. It is digitally printed to preserve bright colors and is pre-softened so it doesn\'t stiffness or shrink when washed.'
      },
      {
        question: 'Do the colors bleed when washed?',
        answer: 'No! VELOUR garments are processed with high-temperature color lock-ins. To be safe, we always recommend washing dark and light items separately in cold water on gentle cycle.'
      },
      {
        question: 'Do you offer custom stitching on unstitched items?',
        answer: 'Currently we do not offer online custom tailoring. All unstitched suits are delivered as standard materials with unstitched borders, lace bundles, and trousers so you can get them stitched by your preferred tailor.'
      },
      {
        question: 'Are there catalog catalogs available?',
        answer: 'Yes! On every product detail page, catalog elements, detailed measurements, embroidery motifs, and fabric care instructions are cataloged under interactive tabs.'
      }
    ]
  },
  {
    title: 'Payments',
    key: 'payments',
    items: [
      {
        question: 'What payment methods do you accept?',
        answer: 'We provide massive payment flexibility: Cash on Delivery (COD) across Pakistan, mobile wallets (JazzCash, EasyPaisa), or Direct Bank Transfers.'
      },
      {
        question: 'Is Cash on Delivery available everywhere?',
        answer: 'COD is supported across 1,200+ cities and postal zones serviced by TCS and Leopard. Extremely remote rural zones may require advance direct bank wire.'
      },
      {
        question: 'Is my payment information secure?',
        answer: 'Absolutly. We do not store, view, or process financial credentials on our servers. All digital wallet transitions are tokenized and processed via certified secure bank APIs.'
      },
      {
        question: 'Are there any hidden taxes or duties?',
        answer: 'The price you see on the screen is final. Sales taxes (Gillette, Punjab Revenue Board, or Sindh POS integrations) are pre-calculated and factored into the display price.'
      },
      {
        question: 'Can I get a tax receipt for my business?',
        answer: 'Yes. After ordering, you can log in, navigate to Your Orders section in the user dashboard, and click "Download PDF Invoice" to generate a breakdown with local tax indicators.'
      }
    ]
  }
];
