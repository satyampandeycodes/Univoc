import kojicMain from '../assets/products/kojic-soap-main.webp'
import kojicBox from '../assets/products/kojic-soap-box.webp'
import kojicIngredients from '../assets/products/kojic-soap-ingredients.webp'
import kojicLifestyle from '../assets/products/kojic-soap-lifestyle.webp'

import heartcareMain from '../assets/products/heartcare-syrup-main.webp'
import heartcareBox from '../assets/products/heartcare-syrup-box.webp'
import heartcareIngredients from '../assets/products/heartcare-syrup-ingredients.webp'

import floralMain from '../assets/products/floral-luxe-main.webp'
import floralIngredients from '../assets/products/floral-luxe-ingredients.webp'
import floralLifestyle from '../assets/products/floral-luxe-lifestyle.webp'

import faceWashMain from '../assets/products/rice-face-wash-main.webp'
import faceWashSplash from '../assets/products/rice-face-wash-splash.webp'
import faceWashIngredients from '../assets/products/rice-face-wash-ingredients.webp'
import faceWashStudio from '../assets/products/rice-face-wash-studio.webp'
import faceWashHero from '../assets/products/rice-face-wash-hero.webp'

import moisturizerMain from '../assets/products/gel-moisturizer-main.webp'
import moisturizerOpen from '../assets/products/gel-moisturizer-open.webp'
import moisturizerTexture from '../assets/products/gel-moisturizer-texture.webp'

import serumMain from '../assets/products/rice-serum-main.webp'
import serumPedestal from '../assets/products/rice-serum-pedestal.webp'
import serumDropper from '../assets/products/rice-serum-dropper.webp'

export const HERO_PRODUCT_CUTOUT = faceWashHero

export const PRODUCTS = [
  {
    id: 'rice-water-face-wash',
    slug: 'rice-water-niacinamide-face-wash',
    name: 'Rice Water & Niacinamide Face Wash',
    shortName: 'Face Wash',
    collection: 'Rice Water Collection',
    category: 'Face Care',
    categorySlug: 'face-care',
    size: '100 ml',
    demoPrice: 349,
    theme: {
      bg: '#DCEEFF',
      accent: '#103B78',
      surface: '#F4F9FF',
    },
    ingredients: ['Rice Water', 'Niacinamide'],
    shortDescription:
      'Everyday facial cleanser formulated with Rice Water and Niacinamide in a 100 ml tube.',
    overview:
      'The Univoc Pharma Rice Water & Niacinamide Face Wash is crafted for daily facial cleansing. Packaged in a convenient 100 ml flip-top tube, it brings together Rice Water and Niacinamide in a gentle, clean skincare formulation.',
    packagingInfo: '100 ml (3.38 fl oz) flip-top tube with outer protective carton.',
    usageNote:
      'Approved product usage directions and precautions are awaiting final company documentation.',
    image: faceWashMain,
    gallery: [
      { src: faceWashMain, alt: 'Rice Water & Niacinamide Face Wash 100 ml tube and box' },
      { src: faceWashSplash, alt: 'Rice Water & Niacinamide Face Wash with water splash' },
      { src: faceWashStudio, alt: 'Rice Water & Niacinamide Face Wash studio presentation' },
      { src: faceWashIngredients, alt: 'Rice Water & Niacinamide Face Wash key ingredient highlight' },
    ],
    featuredOrder: 1,
  },
  {
    id: 'rice-essence-face-serum',
    slug: 'rice-essence-niacinamide-5-face-serum',
    name: 'Rice Essence & Niacinamide 5% Face Serum',
    shortName: 'Face Serum',
    collection: 'Rice Water Collection',
    category: 'Face Care',
    categorySlug: 'face-care',
    size: '30 ml',
    demoPrice: 599,
    theme: {
      bg: '#DCEEFF',
      accent: '#103B78',
      surface: '#F4F9FF',
    },
    ingredients: ['Rice Essence', 'Rice Water', 'Niacinamide'],
    shortDescription:
      'Concentrated 30 ml dropper serum combining Rice Essence with 5% Niacinamide.',
    overview:
      'Presented in a 30 ml glass dropper bottle, the Univoc Pharma Rice Essence & Niacinamide 5% Face Serum pairs Rice Essence and Niacinamide in a lightweight daily facial serum.',
    packagingInfo: '30 ml clear glass dropper bottle with protective retail carton.',
    usageNote:
      'Approved product usage directions and precautions are awaiting final company documentation.',
    image: serumMain,
    gallery: [
      { src: serumMain, alt: 'Rice Essence & Niacinamide 5% Face Serum 30 ml bottle and carton' },
      { src: serumPedestal, alt: 'Rice Essence & Niacinamide 5% Face Serum dual bottle presentation' },
      { src: serumDropper, alt: 'Rice Essence & Niacinamide 5% Face Serum dropper detail' },
    ],
    featuredOrder: 2,
  },
  {
    id: 'brightening-gel-moisturizer',
    slug: 'brightening-gel-moisturizer',
    name: 'Brightening Gel Moisturizer',
    shortName: 'Gel Moisturizer',
    collection: 'Rice Water Collection',
    category: 'Face Care',
    categorySlug: 'face-care',
    size: '50 g',
    theme: {
      bg: '#DCEEFF',
      accent: '#103B78',
      surface: '#F4F9FF',
    },
    demoPrice: 499,
    ingredients: ['Rice Water', 'Niacinamide'],
    shortDescription:
      'Lightweight 50 g gel moisturizer formulated with Rice Water and Niacinamide.',
    overview:
      'Completing the Rice Water facial skincare trio, the Univoc Pharma Brightening Gel Moisturizer is presented in a 50 g wide-mouth jar with a translucent gel-cream texture.',
    packagingInfo: '50 g jar with screw lid and branded outer carton.',
    usageNote:
      'Approved product usage directions and precautions are awaiting final company documentation.',
    image: moisturizerMain,
    gallery: [
      { src: moisturizerMain, alt: 'Brightening Gel Moisturizer 50 g jar and box' },
      { src: moisturizerOpen, alt: 'Brightening Gel Moisturizer open jar showing gel texture' },
      { src: moisturizerTexture, alt: 'Brightening Gel Moisturizer lightweight gel texture view' },
    ],
    featuredOrder: 3,
  },
  {
    id: 'kojic-acid-brightening-soap',
    slug: 'kojic-acid-brightening-soap',
    name: 'Kojic Acid Brightening Soap',
    shortName: 'Kojic Acid Soap',
    collection: 'Personal Care Collection',
    category: 'Body Care',
    categorySlug: 'body-care',
    size: 'Standard Bar',
    demoPrice: 249,
    theme: {
      bg: '#FAF7F2',
      accent: '#C5A047',
      surface: '#FDFBF7',
    },
    ingredients: ['Kojic Acid', 'Vitamin C', 'Retinol', 'Collagen', 'Turmeric'],
    shortDescription:
      'Botanical cleansing bar crafted with Kojic Acid, Vitamin C, Retinol, Collagen, and Turmeric.',
    overview:
      'The Univoc Pharma Kojic Acid Brightening Soap comes housed in a signature navy-and-ivory drawer sleeve box. Its listed packaging formulation brings together Kojic Acid, Vitamin C, Retinol, Collagen, and Turmeric.',
    packagingInfo: 'Embossed soap bar inside signature navy drawer box with ivory-and-gold outer sleeve.',
    usageNote:
      'Approved product usage directions and precautions are awaiting final company documentation.',
    image: kojicMain,
    gallery: [
      { src: kojicMain, alt: 'Kojic Acid Brightening Soap bar in open navy and ivory box' },
      { src: kojicBox, alt: 'Kojic Acid Brightening Soap and closed packaging box' },
      { src: kojicIngredients, alt: 'Kojic Acid Brightening Soap listed ingredients presentation' },
      { src: kojicLifestyle, alt: 'Kojic Acid Brightening Soap editorial lifestyle presentation' },
    ],
    featuredOrder: 4,
  },
  {
    id: 'floral-luxe-body-lotion',
    slug: 'floral-luxe-perfume-body-lotion',
    name: 'Floral Luxe Perfume Body Lotion',
    shortName: 'Floral Luxe Lotion',
    collection: 'Personal Care Collection',
    category: 'Body Care',
    categorySlug: 'body-care',
    size: '300 ml',
    demoPrice: 449,
    theme: {
      bg: '#E8F2FC',
      accent: '#103B78',
      surface: '#F7FAFE',
    },
    ingredients: ['Niacinamide', 'Cocoa Butter', 'Caffeine'],
    shortDescription:
      'Perfumed 300 ml body lotion formulated with Niacinamide, Cocoa Butter, and Caffeine.',
    overview:
      'Packaged in a pastel blue 300 ml pump bottle, the Univoc Pharma Floral Luxe Perfume Body Lotion combines Niacinamide, Cocoa Butter, and Caffeine in a smooth everyday body lotion.',
    packagingInfo: '300 ml matte pastel-blue dispenser bottle with white pump.',
    usageNote:
      'Approved product usage directions and precautions are awaiting final company documentation.',
    image: floralMain,
    gallery: [
      { src: floralMain, alt: 'Floral Luxe Perfume Body Lotion 300 ml pump bottle' },
      { src: floralIngredients, alt: 'Floral Luxe Perfume Body Lotion ingredient overview' },
      { src: floralLifestyle, alt: 'Floral Luxe Perfume Body Lotion application presentation' },
    ],
    featuredOrder: 5,
  },
  {
    id: 'herbal-heartcare-syrup',
    slug: 'premium-herbal-heartcare-syrup',
    name: 'Premium Herbal Heartcare Syrup',
    shortName: 'Herbal Heartcare Syrup',
    collection: 'Wellness Collection',
    category: 'Wellness',
    categorySlug: 'wellness',
    size: '500 ml',
    demoPrice: 699,
    theme: {
      bg: '#EEF3FA',
      accent: '#0D1F3C',
      surface: '#F8FAFD',
    },
    ingredients: ['Botanical Herbal Blend'],
    shortDescription:
      '500 ml herbal wellness formulation presented in a gold-sealed bottle and navy-white carton.',
    overview:
      'The Univoc Pharma Premium Herbal Heartcare Syrup is a 500 ml wellness formulation presented in a sealed bottle with gold cap detailing and a matching navy, white, and gold outer carton.',
    packagingInfo: '500 ml glass-style bottle with gold neck seal and outer protective carton.',
    usageNote:
      'Approved usage instructions, dosage guidance, and precautions are awaiting final company documentation.',
    image: heartcareMain,
    gallery: [
      { src: heartcareMain, alt: 'Premium Herbal Heartcare Syrup 500 ml bottle and box' },
      { src: heartcareBox, alt: 'Premium Herbal Heartcare Syrup 500 ml outer carton' },
      { src: heartcareIngredients, alt: 'Premium Herbal Heartcare Syrup botanical presentation' },
    ],
    featuredOrder: 6,
  },
]

export const INGREDIENTS_SPOTLIGHT = [
  {
    id: 'rice-water',
    name: 'Rice Water',
    role: 'Face Care Foundation',
    summary:
      'A classic skincare ingredient featured across the Univoc Pharma facial care trio for gentle daily cleansing and hydration.',
    productIds: ['rice-water-face-wash', 'brightening-gel-moisturizer', 'rice-essence-face-serum'],
    tone: '#DCEEFF',
  },
  {
    id: 'niacinamide',
    name: 'Niacinamide',
    role: 'Face & Body Care',
    summary:
      'Widely used in modern skincare and body care formulations, appearing on packaging across our Face Wash, Face Serum, Gel Moisturizer, and Body Lotion.',
    productIds: [
      'rice-water-face-wash',
      'rice-essence-face-serum',
      'brightening-gel-moisturizer',
      'floral-luxe-body-lotion',
    ],
    tone: '#E6F1FC',
  },
  {
    id: 'kojic-acid',
    name: 'Kojic Acid',
    role: 'Body Cleansing',
    summary:
      'Featured in our Kojic Acid Brightening Soap alongside complementary botanical and skincare ingredients.',
    productIds: ['kojic-acid-brightening-soap'],
    tone: '#FAF7F2',
  },
  {
    id: 'vitamin-c',
    name: 'Vitamin C',
    role: 'Antioxidant Care',
    summary:
      'Included on the packaging of the Kojic Acid Brightening Soap as part of its multi-ingredient personal care blend.',
    productIds: ['kojic-acid-brightening-soap'],
    tone: '#FDF8EC',
  },
  {
    id: 'turmeric',
    name: 'Turmeric',
    role: 'Botanical Tradition',
    summary:
      'A time-honored botanical ingredient listed on the Univoc Pharma Kojic Acid Brightening Soap packaging.',
    productIds: ['kojic-acid-brightening-soap'],
    tone: '#FAF4E4',
  },
  {
    id: 'cocoa-butter',
    name: 'Cocoa Butter',
    role: 'Rich Body Moisture',
    summary:
      'Listed on the Floral Luxe Perfume Body Lotion bottle to support a smooth, comforting daily body care experience.',
    productIds: ['floral-luxe-body-lotion'],
    tone: '#EEF5FC',
  },
]

export function getProductBySlug(slug) {
  return PRODUCTS.find((p) => p.slug === slug)
}

export function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id)
}
