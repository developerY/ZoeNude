import { Product, Shade, Pillar, Testimonial, CommunityPost } from '../types';

export const ALL_SHADES: Shade[] = [
  // Fair
  {
    id: 'f-01',
    name: 'Alabaster Silk',
    code: '01',
    hex: '#F7E7D9',
    undertone: 'Neutral',
    spectrum: 'Fair',
    description: 'Porcelain with balanced neutral undertones'
  },
  {
    id: 'f-02',
    name: 'Opal Ivory',
    code: '02',
    hex: '#F3DEC9',
    undertone: 'Cool',
    description: 'Very fair skin with soft rose undertones',
    spectrum: 'Fair'
  },
  {
    id: 'f-03',
    name: 'Bisque Light',
    code: '03',
    hex: '#EBD2BA',
    undertone: 'Warm',
    description: 'Fair complexion with delicate golden warmth',
    spectrum: 'Fair'
  },
  {
    id: 'f-04',
    name: 'Vanilla Dew',
    code: '03.5',
    hex: '#E6CAA9',
    undertone: 'Olive',
    description: 'Fair with subtle golden-olive balance',
    spectrum: 'Fair'
  },

  // Light-Med
  {
    id: 'lm-04',
    name: 'Silk Neutral',
    code: '04',
    hex: '#DDB697',
    undertone: 'Neutral',
    spectrum: 'Light-Med',
    description: 'Balanced beige for light-medium skin tones'
  },
  {
    id: 'lm-05',
    name: 'Warm Beige',
    code: '05',
    hex: '#D2A782',
    undertone: 'Warm',
    spectrum: 'Light-Med',
    description: 'Golden radiant tone for light-medium with peach warmth'
  },
  {
    id: 'lm-06',
    name: 'Nude Cashmere',
    code: '06',
    hex: '#C59A74',
    undertone: 'Neutral',
    spectrum: 'Light-Med',
    description: 'Soft toasted nude with balanced living skin pigments'
  },
  {
    id: 'lm-07',
    name: 'Golden Squalane',
    code: '07',
    hex: '#BA8D65',
    undertone: 'Warm',
    spectrum: 'Light-Med',
    description: 'Medium with rich golden undertones'
  },
  {
    id: 'lm-08',
    name: 'Olive Sand',
    code: '07.5',
    hex: '#B48B60',
    undertone: 'Olive',
    spectrum: 'Light-Med',
    description: 'Light-medium with muted neutral olive depth'
  },

  // Tan
  {
    id: 't-08',
    name: 'Desert Sand',
    code: '08',
    hex: '#AA7B51',
    undertone: 'Warm',
    spectrum: 'Tan',
    description: 'Tan complexion with warm terracotta sunlit tones'
  },
  {
    id: 't-09',
    name: 'Spiced Almond',
    code: '09',
    hex: '#9F6F47',
    undertone: 'Neutral',
    spectrum: 'Tan',
    description: 'Medium tan with neutral golden balance'
  },
  {
    id: 't-10',
    name: 'Caramel Glaze',
    code: '10',
    hex: '#90613A',
    undertone: 'Warm',
    spectrum: 'Tan',
    description: 'Deep tan with rich caramel undertones'
  },
  {
    id: 't-11',
    name: 'Toasted Pecan',
    code: '11',
    hex: '#845330',
    undertone: 'Cool',
    spectrum: 'Tan',
    description: 'Tan with rich red-neutral depth'
  },

  // Deep
  {
    id: 'd-14',
    name: 'Mocha Radiance',
    code: '14',
    hex: '#744626',
    undertone: 'Warm',
    spectrum: 'Deep',
    description: 'Deep tone with golden chestnut warmth'
  },
  {
    id: 'd-16',
    name: 'Espresso Velvet',
    code: '16',
    hex: '#5E351B',
    undertone: 'Neutral',
    spectrum: 'Deep',
    description: 'Rich espresso with balanced neutral undertones'
  },
  {
    id: 'd-18',
    name: 'Cocoa Living',
    code: '18',
    hex: '#4A2714',
    undertone: 'Cool',
    spectrum: 'Deep',
    description: 'Intense rich cocoa with neutral-cool undertones'
  },
  {
    id: 'd-20',
    name: 'Ebony Silk',
    code: '20',
    hex: '#341B0D',
    undertone: 'Neutral',
    spectrum: 'Deep',
    description: 'Deepest neutral obsidian with radiant bio-lipid luster'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'skin-veil-luminous-tint',
    title: 'Skin Veil Luminous Tint',
    subtitle: '94% Bio-Lipid Serum Base Foundation',
    category: 'COMPLEXION VEIL',
    badge: 'OPEN TESTING',
    price: 48,
    rating: 4.9,
    reviewsCount: 482,
    description: 'Weightless serum foundation that melts onto skin with 24 breathable true-skin shades.',
    longDescription: 'Engineered with bio-identical squalane, plant phytosterols, and micro-dispersed mineral pigments, Skin Veil dissolves seamlessly upon contact. Rather than masking skin under heavy titanium polymers, it mimics the living lipid mantle, neutralizing redness and hyperpigmentation while letting natural freckles and expressions breathe through.',
    keyIngredients: ['Organic Botanical Squalane', 'Tri-Ceramide Complex', 'Micro-Dispersed Mineral Oxides', 'Fermented Camellia Seed Oil'],
    benefits: ['Zero cakiness or creasing', 'Undetectable 16-hour breathable wear', 'Refillable frosted glass vial with bamboo pump', 'Dermatologist tested & non-comedogenic'],
    image: '/assets/products/zoe-skin-veil-vial.jpg',
    volume: '30 ml / 1.0 fl oz',
    isBestSeller: true,
    shades: [
      ALL_SHADES[0], // 01
      ALL_SHADES[2], // 03
      ALL_SHADES[4], // 04
      ALL_SHADES[5], // 05
      ALL_SHADES[9], // 08
      ALL_SHADES[14], // 16
      ALL_SHADES[15]  // 18
    ]
  },
  {
    id: 'lip-cashmere-satin-lipstick',
    title: 'Lip Cashmere Satin Lipstick',
    subtitle: 'Ceramide-Infused Conditioning Nude',
    category: 'LIP CARE · SATIN',
    badge: 'OPEN TESTING',
    price: 36,
    rating: 4.8,
    reviewsCount: 312,
    description: 'Ultra-emollient botanical waxes and plant ceramides deliver plush, non-drying nude pigment.',
    longDescription: 'Formulated to honor the natural lip architecture. Infused with cold-pressed moringa butter, meadowfoam seed oil, and skin-softening ceramides. Provides a cushiony, satin-sheen veil of nude colour that enhances lip volume without tackiness or heavy silicone.',
    keyIngredients: ['Moringa Seed Butter', 'Barrier-Repair Ceramide NP', 'Organic Jojoba Esters', 'Vitamin E Acetate'],
    benefits: ['Plumping cushion feel without tingling', 'Never bleeds into fine lines', 'Refillable 100% bamboo resin casing', 'Clean vegan wax matrix'],
    image: '/assets/products/zoe-lip-cashmere-bamboo.jpg',
    volume: '3.8 g / 0.13 oz',
    isBestSeller: true,
    shades: [
      { id: 'lip-01', name: 'Raw Sand', code: 'L-01', hex: '#C2866B', undertone: 'Warm', spectrum: 'Light-Med', description: 'Sun-warmed peachy nude' },
      { id: 'lip-02', name: 'Cashmere Petal', code: 'L-02', hex: '#BA7A71', undertone: 'Cool', spectrum: 'Light-Med', description: 'Soft dusty rose nude' },
      { id: 'lip-03', name: 'Terracotta Whisper', code: 'L-03', hex: '#AA624C', undertone: 'Warm', spectrum: 'Tan', description: 'Earthen burnt ochre nude' },
      { id: 'lip-04', name: 'Sienna Living', code: 'L-04', hex: '#874635', undertone: 'Neutral', spectrum: 'Deep', description: 'Deep spiced chestnut nude' }
    ]
  },
  {
    id: 'radiant-glaze-dew-multi-stick',
    title: 'Radiant Glaze Dew Multi-Stick',
    subtitle: 'Universal Luminous Tint for Cheeks & Lips',
    category: 'CHEEK & LIP',
    badge: 'OPEN TESTING',
    price: 38,
    rating: 5.0,
    reviewsCount: 189,
    description: 'Universal skin glaze infused with cold-pressed moringa oil for effortless lit-from-within flush.',
    longDescription: 'A multi-use balm stick that melts into the cheeks, high points, and lips for a fresh, transparent wash of color. Packed with antioxidant botanicals and luminous pearl reflect that captures ambient light without visible glitter.',
    keyIngredients: ['Cold-Pressed Moringa Oil', 'Kalahari Melon Seed Oil', 'Mica (Ethically Sourced)', 'Rosehip Fruit Extract'],
    benefits: ['One-swipe flush', 'Seamless finger-blend application', 'Non-sticky glass skin sheen', 'Refillable 100% bamboo resin twist-up stick'],
    image: '/assets/products/zoe-radiant-glaze-stick.jpg',
    volume: '7.5 g / 0.26 oz',
    shades: [
      { id: 'glaze-01', name: 'Golden Aura', code: 'G-01', hex: '#D8A07A', undertone: 'Warm', spectrum: 'Fair', description: 'Champagne dewy glaze' },
      { id: 'glaze-02', name: 'Nude Flush', code: 'G-02', hex: '#C47E68', undertone: 'Neutral', spectrum: 'Light-Med', description: 'Living peach-pink blush' },
      { id: 'glaze-03', name: 'Spiced Ember', code: 'G-03', hex: '#9E5440', undertone: 'Warm', spectrum: 'Tan', description: 'Sun-drenched terracotta warmth' }
    ]
  },
  {
    id: 'alabaster-silk-finishing-powder',
    title: 'Alabaster Silk Finishing Powder',
    subtitle: 'Micro-Milled Squalane Diffusing Veil',
    category: 'SETTING ESSENCE',
    badge: 'REFILLABLE · BETA',
    price: 44,
    rating: 4.9,
    reviewsCount: 244,
    description: 'Micro-milled rice starch and squalane blur texture and absorb shine without flattening dimension.',
    longDescription: 'A revolutionary baked finishing powder that dispels the flatness of traditional talc powders. Micro-spherical rice starches gently absorb excess midday sebum while squalane-coated minerals preserve the vital, luminous reflection of fresh skin.',
    keyIngredients: ['Japanese Micro-Rice Starch', 'Plant Squalane Coating', 'Colloidal Oat Flour', 'Silk Amino Complex'],
    benefits: ['Zero flashback or white cast', 'Blurs pores invisibly', 'Does not cling to dry patches', 'Magnetic refillable bamboo & brass compact'],
    image: '/assets/products/zoe-alabaster-silk-powder.jpg',
    volume: '9 g / 0.31 oz',
    shades: [
      { id: 'pow-01', name: 'Translucent Light', code: 'P-01', hex: '#F9F1E6', undertone: 'Neutral', spectrum: 'Fair', description: 'Invisible veil for fair to medium skin' },
      { id: 'pow-02', name: 'Translucent Deep', code: 'P-02', hex: '#B88258', undertone: 'Warm', spectrum: 'Deep', description: 'Rich warmth veil for tan to deep skin' }
    ]
  },
  {
    id: 'bio-lipid-restorative-primer',
    title: 'Bio-Lipid Restorative Primer',
    subtitle: 'Epidermal Smoothing Serum Concentrate',
    category: 'COMPLEXION VEIL',
    badge: 'OPEN TESTING',
    price: 46,
    rating: 4.9,
    reviewsCount: 167,
    description: 'Silicone-free botanical primer that locks in moisture and creates an adhesive skin-identical canvas.',
    longDescription: 'Created as the essential prelude to Skin Veil. Harnessing fermented alpine botanicals and hyaluronic crosspolymers to plump micro-crevices and smooth skin texture without plastic silicones.',
    keyIngredients: ['Hyaluronic Acid Crosspolymer', 'Alpine Willowherb', 'Niacinamide (3%)', 'Snow Mushroom Extract'],
    benefits: ['All-day moisture retention', 'Silicone-free breathability', 'Refillable frosted glass dropper vial', 'Grip without stickiness'],
    image: '/assets/products/zoe-biolipid-primer-serum.jpg',
    volume: '30 ml / 1.0 fl oz',
    shades: [
      { id: 'pri-01', name: 'Luminous Alabaster', code: 'PR-01', hex: '#FDFBF7', undertone: 'Neutral', spectrum: 'Fair', description: 'Universal sheer glow' }
    ]
  },
  {
    id: 'arch-sculpt-brow-pomade',
    title: 'Arch Sculpt Feather Brow',
    subtitle: 'Micro-Fiber Tinted Brow Glaze',
    category: 'EYES & BROWS',
    badge: 'OPEN TESTING',
    price: 32,
    rating: 4.8,
    reviewsCount: 142,
    description: 'Flexible conditioning waxes that tint, groom, and hold hair naturally without stiffness.',
    longDescription: 'Formulated with castor seed oil and organic peptides to nurture brow health while sculpting each hair with undetectable hold and feathery dimension.',
    keyIngredients: ['Organic Castor Oil', 'Peptide Lash/Brow Complex', 'Carnauba Wax', 'Panthenol'],
    benefits: ['Never flakes or turns crunchy', 'Hair-by-hair definition', 'Refillable bamboo tube with precision micro-spoolie', 'Conditioning peptide nourishment'],
    image: '/assets/products/zoe-arch-sculpt-brow.jpg',
    volume: '4.5 ml / 0.15 fl oz',
    shades: [
      { id: 'br-01', name: 'Ash Blonde', code: 'B-01', hex: '#8B7B6B', undertone: 'Cool', spectrum: 'Fair', description: 'Soft cool blonde' },
      { id: 'br-02', name: 'Taupe Brunette', code: 'B-02', hex: '#5A463B', undertone: 'Neutral', spectrum: 'Light-Med', description: 'Universal soft brown' },
      { id: 'br-03', name: 'Deep Espresso', code: 'B-03', hex: '#2F231D', undertone: 'Warm', spectrum: 'Deep', description: 'Rich deep black-brown' }
    ]
  },
  {
    id: 'zoenude-atelier-brush-set',
    title: 'ZoeNude Atelier Brush Set',
    subtitle: '5-Piece Natural Bamboo & Vegan Micro-Fiber Kit',
    category: 'BRUSHES & TOOLS',
    badge: 'OPEN TESTING',
    price: 68,
    rating: 4.9,
    reviewsCount: 128,
    description: 'Five featherlight vegan micro-fiber brushes with natural bamboo handles calibrated for serum tints and silk powders.',
    longDescription: 'Engineered specifically for ZoeNude bio-lipid emulsions and micro-milled rice starch powders. Each precision-turned 100% natural bamboo handle is balanced with a warm brushed brass ferrule and cloud-soft, cruelty-free synthetic fibers that glide across living skin without dragging dry patches or absorbing excess serum pigment.',
    keyIngredients: ['100% Natural Bamboo Handles', 'Brushed Warm Brass Ferrules', 'Ultra-Fine Vegan Micro-Fibers', 'Unbleached Organic Linen Roll'],
    benefits: ['Zero-drag blending calibrated for bio-lipid formulas', 'Includes Complexion, Powder, Cheek, Detail & Dual Brow brushes', '100% cruelty-free synthetic vegan fibers', 'Stored in a washable unbleached linen roll'],
    image: '/assets/products/zoe-atelier-brush-set.jpg',
    volume: '5 Brushes + Linen Roll',
    shades: [
      {
        id: 'brush-01',
        name: 'Natural Bamboo · 5-Piece Set',
        code: 'SET-01',
        hex: '#C8A379',
        undertone: 'Neutral',
        spectrum: 'Light-Med',
        description: 'Complete 5-brush set with precision-turned bamboo handles, warm brushed brass ferrules, and organic linen travel roll'
      }
    ]
  }
];

export const PILLARS: Pillar[] = [
  {
    number: '01',
    tag: 'CORE PHILOSOPHY',
    badge: 'FOUNDING ETHOS',
    title: 'Beautifully You. Naturally Free.',
    description: 'Cosmetics should never make someone feel that their natural self isn\'t enough. They should make you feel even more comfortable, confident, and free to be yourself.',
    extendedStory: 'The foundational ethos of Zoe Nude Cosmetics. Cosmetics should never make someone feel that their natural self isn\'t enough. They should make someone feel even more comfortable, confident, and free to be themselves. Confidence begins in your own skin: enhance your beauty, never hide it.',
    image: '/assets/products/zoe-skin-veil-vial.jpg'
  },
  {
    number: '02',
    tag: 'AUTHENTIC RADIANCE',
    badge: 'CUSTOMER-FIRST',
    title: 'Nothing to Hide. Everything to Love.',
    description: 'Enhance your beauty. Never hide it. Beauty that feels like you—celebrating every natural nuance, contour, and expression.',
    extendedStory: 'Your beauty. Your way. Reveal your natural beauty. Simply you. Naturally beautiful. Let your natural beauty shine. Be beautiful. Be authentic. Be you.',
    image: '/assets/products/zoe-lip-cashmere-bamboo.jpg'
  },
  {
    number: '03',
    tag: 'SKIN FREEDOM',
    title: 'Feel Free & Comfortable in Your Own Skin.',
    description: 'Feel free. Feel beautiful. Feel like you. Featherweight second-skin wear formulated with bio-lipids that move in harmony with your natural lipid barrier.',
    extendedStory: 'Love your skin. Embrace your beauty. Confidence begins in your own skin. Beautifully you. Naturally free. When you are comfortable in your own skin, your genuine radiance commands the room.',
    image: '/assets/products/zoe-biolipid-primer-serum.jpg'
  },
  {
    number: '04',
    tag: 'UNAPOLOGETIC CONFIDENCE',
    title: 'Less Hiding. More Shining.',
    description: 'Beauty begins with being yourself. Beauty, without pretending. Uncover confidence and embrace effortless, unmasked grace.',
    extendedStory: 'Be comfortable. Be confident. Be beautiful. Your skin. Your beauty. Your freedom. Own your beauty. Own your confidence. Celebrate the beauty of being you. Feel good in the skin you\'re in.',
    image: '/assets/products/zoe-radiant-glaze-stick.jpg'
  },
  {
    number: '05',
    tag: 'CELEBRATE LIFE',
    title: 'Celebrate Your Natural Beauty.',
    description: 'Beauty without boundaries. Naturally beautiful. Unapologetically you. The freedom to be completely you.',
    extendedStory: 'Rooted in the ancient Greek Zoe (\'vital living force\'). Cosmetics designed for moving, dancing, sweating, hugging, and living fully. Beauty without boundaries. Simply beautiful. Completely you.',
    image: '/assets/products/zoe-alabaster-silk-powder.jpg',
    isDarkCard: true
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'elena',
    name: 'Elena Rostova',
    role: 'Architect · Wears Shade 03 Bisque',
    shadeWorn: 'Shade 03 Bisque',
    quote: '"I spent twenty years trying to cover my hyperpigmentation. ZoeNude taught me to harmonize it. My friends keep asking what facialist I go to—not what makeup I wear."',
    rating: 5,
    avatar: '/assets/products/zoe-skin-veil-vial.jpg',
    skinType: 'Combination / Sensitive'
  },
  {
    id: 'soraia',
    name: 'Soraia Sterling',
    role: 'Fashion Editor · Wears Shade 18 Cocoa',
    shadeWorn: 'Shade 18 Cocoa',
    quote: '"The Lip Cashmere in \'Raw Sand\' is the holy grail. It doesn\'t bleed, never clings to dry patches, and makes my lips look naturally fuller without aggressive gloss."',
    rating: 5,
    avatar: '/assets/products/zoe-lip-cashmere-bamboo.jpg',
    skinType: 'Normal / Dry'
  },
  {
    id: 'dr-camille',
    name: 'Dr. Camille Chen',
    role: 'Dermatologist · Wears Shade 08 Sand',
    shadeWorn: 'Shade 08 Sand',
    quote: '"I was skeptical of online shade matching, but the Trio Sample card nailed it on day one. The finish stays dewy through a 12-hour surgical shift."',
    rating: 5,
    avatar: '/assets/products/zoe-biolipid-primer-serum.jpg',
    skinType: 'Barrier Compromised'
  }
];

export const COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'c-01',
    title: 'Morning Ritual with Skin Veil',
    author: 'ZoeNude Lab',
    image: '/assets/products/zoe-skin-veil-vial.jpg',
    tag: 'Beauty, Without the Evidence',
    likes: 0
  },
  {
    id: 'c-02',
    title: '94% Bio-Lipid Essence',
    author: 'ZoeNude Lab',
    image: '/assets/products/zoe-biolipid-primer-serum.jpg',
    tag: 'Atelier Staples',
    likes: 0
  },
  {
    id: 'c-03',
    title: 'Radiant Glaze Dew Multi-Stick Study',
    author: 'ZoeNude Lab',
    image: '/assets/products/zoe-radiant-glaze-stick.jpg',
    tag: 'ZoeNude Glow',
    likes: 0
  },
  {
    id: 'c-04',
    title: 'Lip Cashmere Bamboo Vessel Study',
    author: 'ZoeNude Lab',
    image: '/assets/products/zoe-lip-cashmere-bamboo.jpg',
    tag: 'Lip Cashmere In Raw Sand',
    likes: 0
  }
];
