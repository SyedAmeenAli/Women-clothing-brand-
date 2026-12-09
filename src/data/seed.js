// SAMPLE / DEMONSTRATION CONTENT — fictional products, prices and stock.
export const COLOURS = {
  'Wine Maroon': '#43171D', 'Emerald Green': '#1F3B30', 'Ivory Gold': '#E3D3B8', 'Dusty Blush': '#E4C9C2',
  'Champagne': '#DCCDBA', 'Muted Olive': '#777664', 'Lilac': '#B9A3C2', 'Rose': '#B68B87',
}
export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
export const CATEGORIES = [
  { slug: 'lehengas', name: 'Lehengas', blurb: 'Volume, velvet and hand-worked borders — silhouettes made to move.', motif: 'lehenga', palette: 'wine' },
  { slug: 'sarees', name: 'Sarees', blurb: 'Drapes in tulle, organza and silk, finished with quiet embellishment.', motif: 'saree', palette: 'champagne' },
  { slug: 'suit-sets', name: 'Suit Sets', blurb: 'Tailored kurta sets for the day that turns into evening.', motif: 'suit', palette: 'olive' },
  { slug: 'kurtas', name: 'Kurtas', blurb: 'Everyday elegance with aari and chikankari detail.', motif: 'suit', palette: 'blush' },
  { slug: 'co-ord-sets', name: 'Co-ord Sets', blurb: 'Contemporary separates in heirloom fabrics.', motif: 'coord', palette: 'ivory' },
  { slug: 'festive', name: 'Festive', blurb: 'The festive edit — jewel tones and light-catching handwork.', motif: 'lehenga', palette: 'emerald' },
  { slug: 'bridal', name: 'Bridal', blurb: 'Statement pieces for the days that matter most.', motif: 'lehenga', palette: 'wine' },
  { slug: 'new-in', name: 'New In', blurb: 'Just landed.', motif: 'saree', palette: 'blush' },
]
const v = (colours, stock) => colours.map((c, i) => ({ colour: c, sizes: Object.fromEntries(SIZES.map((s, j) => [s, stock[(i + j) % stock.length]])) }))
export const SEED_PRODUCTS = [
  { id: 'p1', slug: 'zardozi-velvet-lehenga', title: 'Zardozi Velvet Lehenga', category: 'lehengas', collections: ['festive', 'bridal', 'new-in'], price: 16990, mrp: 21990, sku: 'BQ-LH-001', palette: 'wine', motif: 'lehenga', bestseller: true, isNew: true, hidden: false, has360: true,
    desc: 'A velvet lehenga with scattered zardozi florals, a cut-work border and a sheer embroidered dupatta.', fabric: 'Velvet skirt, net dupatta, silk-blend lining.', care: 'Dry clean only. Store folded in muslin.', variants: v(['Wine Maroon', 'Emerald Green', 'Ivory Gold'], [4, 6, 2, 0, 5]) },
  { id: 'p2', slug: 'champagne-embellished-saree', title: 'Champagne Embellished Saree', category: 'sarees', collections: ['new-in'], price: 8990, mrp: 11990, sku: 'BQ-SR-023', palette: 'champagne', motif: 'saree', bestseller: true, isNew: true, hidden: false,
    desc: 'Feather-light tulle saree with tonal sequin scatter and a pearl-edged pallu.', fabric: 'Tulle with sequin and pearl handwork.', care: 'Dry clean only.', variants: v(['Champagne', 'Dusty Blush'], [3, 5, 8, 0]) },
  { id: 'p3', slug: 'wine-embroidered-suit-set', title: 'Wine Embroidered Suit Set', category: 'suit-sets', collections: ['festive'], price: 7490, mrp: 9490, sku: 'BQ-SS-014', palette: 'wine', motif: 'suit', bestseller: false, isNew: true, hidden: false,
    desc: 'A straight kurta with tonal thread embroidery, matched trousers and a dupatta.', fabric: 'Chanderi silk blend.', care: 'Dry clean recommended.', variants: v(['Wine Maroon', 'Lilac', 'Muted Olive'], [6, 4, 7, 2]) },
  { id: 'p4', slug: 'ivory-pearl-co-ord', title: 'Ivory Pearl Co-ord Set', category: 'co-ord-sets', collections: ['new-in'], price: 9490, mrp: 9490, sku: 'BQ-CD-008', palette: 'ivory', motif: 'coord', bestseller: false, isNew: true, hidden: false,
    desc: 'A cropped jacket and wide-leg trouser set with pearl-scatter embroidery.', fabric: 'Crepe with hand-set pearls.', care: 'Dry clean only.', variants: v(['Ivory Gold', 'Dusty Blush'], [0, 0, 3, 4]) },
  { id: 'p5', slug: 'emerald-festive-lehenga', title: 'Emerald Festive Lehenga', category: 'lehengas', collections: ['festive'], price: 18990, mrp: 23990, sku: 'BQ-LH-032', palette: 'emerald', motif: 'lehenga', bestseller: true, isNew: false, hidden: false,
    desc: 'Deep emerald raw-silk lehenga with an open-back blouse and gold-toned thread borders.', fabric: 'Raw silk, net dupatta.', care: 'Dry clean only.', variants: v(['Emerald Green', 'Wine Maroon'], [2, 3, 4, 1, 0]) },
  { id: 'p6', slug: 'aari-work-kurta-set', title: 'Aari Work Kurta Set', category: 'kurtas', collections: [], price: 6990, mrp: 8490, sku: 'BQ-KS-011', palette: 'blush', motif: 'suit', bestseller: false, isNew: false, hidden: false,
    desc: 'Aari-work yoke kurta with straight pants and a soft organza dupatta.', fabric: 'Cotton-silk.', care: 'Gentle hand wash or dry clean.', variants: v(['Dusty Blush', 'Champagne', 'Muted Olive'], [8, 5, 3, 6]) },
  { id: 'p7', slug: 'rose-tulle-saree', title: 'Rose Tulle Saree', category: 'sarees', collections: ['festive'], price: 10490, mrp: 12990, sku: 'BQ-SR-031', palette: 'blush', motif: 'saree', bestseller: false, isNew: true, hidden: false,
    desc: 'Rose-toned tulle saree with a hand-finished scalloped border.', fabric: 'Tulle.', care: 'Dry clean only.', variants: v(['Rose', 'Champagne'], [4, 2, 5]) },
  { id: 'p8', slug: 'olive-chikankari-suit-set', title: 'Olive Chikankari Suit Set', category: 'suit-sets', collections: [], price: 8290, mrp: 8290, sku: 'BQ-SS-019', palette: 'olive', motif: 'suit', bestseller: true, isNew: false, hidden: false,
    desc: 'Chikankari-inspired kurta set in muted olive with a mul dupatta.', fabric: 'Georgette with thread embroidery.', care: 'Dry clean only.', variants: v(['Muted Olive', 'Ivory Gold'], [5, 6, 3, 2]) },
  { id: 'p9', slug: 'bridal-oxblood-lehenga', title: 'Oxblood Bridal Lehenga', category: 'bridal', collections: ['bridal'], price: 38990, mrp: 46990, sku: 'BQ-BR-002', palette: 'wine', motif: 'lehenga', bestseller: false, isNew: true, hidden: false,
    desc: 'Heavily worked bridal lehenga with a cathedral border and matching veil.', fabric: 'Velvet and tulle.', care: 'Dry clean only.', variants: v(['Wine Maroon'], [1, 2, 1, 0, 1]) },
  { id: 'p10', slug: 'champagne-co-ord-set', title: 'Champagne Sequin Co-ord', category: 'co-ord-sets', collections: ['festive'], price: 11490, mrp: 13490, sku: 'BQ-CD-012', palette: 'champagne', motif: 'coord', bestseller: true, isNew: false, hidden: false,
    desc: 'Sequin-scatter bralette, skirt and longline jacket.', fabric: 'Organza with sequin work.', care: 'Dry clean only.', variants: v(['Champagne', 'Ivory Gold'], [3, 4, 2, 1]) },
]
export const COUPONS = [{ code: 'WELCOME10', pct: 10, note: 'Sample coupon — 10% off' }, { code: 'FESTIVE500', flat: 500, note: 'Sample coupon — ₹500 off' }]
export const FREE_SHIP = 4999
