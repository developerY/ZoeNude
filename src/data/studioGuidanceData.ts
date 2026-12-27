export type SkinConcernCategory =
  | 'Redness & Rosacea'
  | 'Hyperpigmentation'
  | 'Deep Tone Radiance'
  | 'Mature & Texture';

export type GuideImageKey =
  | 'redness'
  | 'hyperpigmentation'
  | 'deepRadiance'
  | 'matureTexture';

export interface SkinConcernGuide {
  id: string;
  number: string;
  category: SkinConcernCategory;
  title: string;
  concern: string;
  shadeCode: string;
  shadeName: string;
  undertone: string;
  challenge: string;
  howProductHelps: string;
  keyBenefit: string;
  routine: string[];
  imageKey: GuideImageKey;
  imageAlt: string;
  imageCaption: string;
  accentTheme: 'blush' | 'peach' | 'lavender' | 'sage';
}

export interface StudioPracticalBenefit {
  id: string;
  number: string;
  label: string;
  title: string;
  description: string;
  productFocus: string;
  skinNeed: string;
  accentTheme: 'blush' | 'lavender' | 'sage';
}

export const SKIN_CONCERN_GUIDES: SkinConcernGuide[] = [
  {
    id: 'guide-redness',
    number: '01',
    category: 'Redness & Rosacea',
    title: 'Calming Surface Redness Without Heavy Masking',
    concern: 'Reactive Capillary Flushing & Rosacea-Prone Skin',
    shadeCode: '02',
    shadeName: 'Opal Ivory',
    undertone: 'Cool Rose',
    challenge:
      'Conventional full-coverage foundations rely on opaque titanium dioxide and drying polymers that trap heat, aggravate reactive capillaries, and separate into patchy areas within hours.',
    howProductHelps:
      'ZoeNude Skin Veil suspends micro-dispersed mineral oxides in a 94% bio-lipid plant squalane base. One sheer layer optically softens visible surface flushing while keeping reactive skin cool, calm, and breathable—with zero heavy mask.',
    keyBenefit:
      'Breathable optical redness diffusion with zero cyclic silicones or chalky titanium buildup',
    routine: [
      'Bio-Lipid Restorative Primer — cushions reactive barrier before pigment',
      'Skin Veil Luminous Tint in Shade 02 Opal Ivory (1–1.5 pumps)',
      'Radiant Glaze Dew Multi-Stick in Golden Aura tapped gently on cheekbones',
    ],
    imageKey: 'redness',
    imageAlt:
      'ZoeNude frosted glass bamboo serum bottle beside a sheer cool-rose Opal Ivory bio-lipid tint swatch and clear plant squalane droplets on pale blush stone',
    imageCaption:
      'Shade 02 Opal Ivory · Bio-lipid squalane suspension calibrated for reactive skin',
    accentTheme: 'blush',
  },
  {
    id: 'guide-hyperpigmentation',
    number: '02',
    category: 'Hyperpigmentation',
    title: 'Harmonizing Uneven Tone & Melasma Naturally',
    concern: 'Post-Sun Melasma, Dark Spots & Uneven Tone',
    shadeCode: '03',
    shadeName: 'Bisque Light',
    undertone: 'Warm Golden',
    challenge:
      'Thick opaque concealers formulated to erase hyperpigmentation flatten facial contours, appear cakey in direct daylight, and create harsh edges where uneven pigment meets clear skin.',
    howProductHelps:
      'Skin Veil layers in ultra-thin, skin-temperature bio-lipid veils. Tapping a sheer second pass solely over darker areas softens tonal contrast smoothly while allowing natural freckles and authentic skin dimension to remain visible.',
    keyBenefit:
      'Targeted sheer-to-medium tonal balance that preserves natural freckles and living daylight reflection',
    routine: [
      'Bio-Lipid Restorative Primer — creates a smooth, silicone-free adhesive canvas',
      'Skin Veil Luminous Tint in Shade 03 Bisque Light (sheer veil + targeted tap)',
      'Alabaster Silk Finishing Powder — micro-milled rice starch soft-focus diffusion',
    ],
    imageKey: 'hyperpigmentation',
    imageAlt:
      'ZoeNude frosted glass serum tint vial and open natural bamboo powder compact beside translucent overlapping ribbons of warm golden Bisque Light tint in morning sunlight',
    imageCaption:
      'Shade 03 Bisque Light · Sheer buildable ribbons paired with bamboo diffusing compact',
    accentTheme: 'peach',
  },
  {
    id: 'guide-deep-radiance',
    number: '03',
    category: 'Deep Tone Radiance',
    title: 'True Undertone Depth With Zero Ash or White Cast',
    concern: 'Ashiness, Grey Cast & Oxidization on Deep Complexions',
    shadeCode: '18',
    shadeName: 'Cocoa Living',
    undertone: 'Cool Cocoa',
    challenge:
      'Many mainstream complexion formulas dilute shades with white titanium fillers, leaving rich deep skin tones looking muted, chalky, or grey-cast under daylight and camera flash.',
    howProductHelps:
      'ZoeNude minimizes chalky white fillers in favor of micro-ground iron oxides suspended in clear botanical squalane. Deep shades honor rich melanin depth with pure bio-lipid luminescence that stays true without oxidizing.',
    keyBenefit:
      'Pure micro-ground iron oxide clarity engineered for zero white cast or grey midday shift',
    routine: [
      'Skin Veil Luminous Tint in Shade 18 Cocoa Living (fingertip-warmed melt)',
      'Lip Cashmere Satin Lipstick in Sienna Living — ceramide-rich deep nude cushion',
      'Arch Sculpt Feather Brow in Deep Espresso — peptide-conditioned flexible hold',
    ],
    imageKey: 'deepRadiance',
    imageAlt:
      'ZoeNude frosted glass deep complexion bottle and natural bamboo satin lipstick tube beside a rich luminous deep cocoa-espresso fluid swatch on pearl marble',
    imageCaption:
      'Shade 18 Cocoa Living · Rich micro-ground iron oxide clarity with pure bio-lipid luster',
    accentTheme: 'lavender',
  },
  {
    id: 'guide-mature-texture',
    number: '04',
    category: 'Mature & Texture',
    title: 'Flexible Hydration That Moves With Expression Lines',
    concern: 'Dehydration, Fine Expression Lines & Dry-Patch Clinging',
    shadeCode: '06',
    shadeName: 'Nude Cashmere',
    undertone: 'Neutral Balanced',
    challenge:
      'Volatile silicones and heavy matte powders pull moisture out of dry or mature skin, leaving rigid pigment behind that settles into smile lines and highlights dry surface texture.',
    howProductHelps:
      'Paired with our Bio-Lipid Restorative Primer, Skin Veil blends plant squalane with a tri-ceramide complex that stays elastic on the skin—flexing effortlessly with every expression without cracking, drying, or settling.',
    keyBenefit:
      'Elastic tri-ceramide and plant squalane suspension that moves cleanly with expression lines',
    routine: [
      'Bio-Lipid Restorative Primer — hyaluronic & alpine botanical hydration base',
      'Skin Veil Luminous Tint in Shade 06 Nude Cashmere (light fingertip press)',
      'Lip Cashmere Satin Lipstick in Cashmere Petal — non-bleeding moringa balm cushion',
    ],
    imageKey: 'matureTexture',
    imageAlt:
      'ZoeNude frosted glass bamboo dropper primer bottle beside silky neutral Nude Cashmere serum emulsion ripples infused with clear botanical ceramide droplets on pearl ceramic',
    imageCaption:
      'Shade 06 Nude Cashmere · Cushiony bio-lipid hydration built for supple, crease-free movement',
    accentTheme: 'sage',
  },
];

export const STUDIO_PRACTICAL_BENEFITS: StudioPracticalBenefit[] = [
  {
    id: 'benefit-barrier-prep',
    number: '01',
    label: 'Barrier-First Preparation',
    title: 'Smooths Dryness Before Pigment Touches Skin',
    description:
      'By pairing hyaluronic crosspolymers, niacinamide, and fermented botanical lipids, our silicone-free primer replenishes parched areas so tint glides evenly instead of catching on surface flakes.',
    productFocus: 'Bio-Lipid Restorative Primer',
    skinNeed: 'Dry, Reactive & Barrier-Stressed Skin',
    accentTheme: 'blush',
  },
  {
    id: 'benefit-daylight-harmony',
    number: '02',
    label: 'Daylight-Honest Layering',
    title: 'Evens Contrast While Keeping Real Skin Visible',
    description:
      'Rather than blanketing the entire face in uniform opacity, sheer squalane-suspended pigments let you apply warmth only where tone looks uneven—keeping natural freckles and radiance intact.',
    productFocus: 'Skin Veil Luminous Tint',
    skinNeed: 'Uneven Tone, Redness & Hyperpigmentation',
    accentTheme: 'lavender',
  },
  {
    id: 'benefit-open-testing',
    number: '03',
    label: 'Zero-Guesswork Shade Testing',
    title: 'Evaluate Adjacent Shades in Your Own Natural Light',
    description:
      'Because skin undertones shift between morning window light and indoor lighting, our 3-shade Home Swatch Trio lets you test your primary match beside lighter and deeper sister tones before committing.',
    productFocus: 'Atelier Home Swatch Trio',
    skinNeed: 'All 4 Complexion Depths & Undertones',
    accentTheme: 'sage',
  },
];
