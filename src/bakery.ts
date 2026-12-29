export const brand = {
  name: 'Sweet Crumbs',
  tagline: 'A little sweetness, beautifully made.',
  city: 'Bengaluru, India',
  address: '[Bakery street address]',
  phone: '[Business phone]',
  whatsapp: '', // Add an international-format business number at launch.
  instagram: '', // Add the bakery’s profile URL at launch.
  hours: [['Tue–Fri', '10 am – 7 pm'], ['Sat–Sun', '9 am – 8 pm'], ['Monday', 'Closed']],
}

export const links = [['Home', 'home'], ['Our Story', 'story'], ['Menu', 'menu'], ['Gallery', 'gallery'], ['Contact', 'contact']] as const
export const categories = ['All', 'Cakes', 'Pastries', 'Cookies', 'Breads'] as const
export type Category = (typeof categories)[number]
export type BakeryImage = { image: string; alt: string; caption?: string }
export type Product = BakeryImage & { name: string; description: string; price: string; category: Exclude<Category, 'All'>; note: string; dietary?: ('Eggless' | 'Contains nuts' | 'Vegetarian')[] }
export const imagePath = (name: string) => `${import.meta.env.BASE_URL}bakery/${name}.webp`

export const products: Product[] = [
  { name: 'Pistachio Rose Cake', description: 'Pistachio sponge, rose cream and toasted nuts.', price: '₹180 / slice', category: 'Cakes', image: 'pistachio', alt: 'A slice of pistachio layer cake topped with rose petals', note: 'Layers of pistachio sponge and lightly scented rose cream, finished with crushed pistachios.', dietary: ['Eggless', 'Contains nuts'] },
  { name: 'Belgian Chocolate Croissant', description: 'Buttery layers wrapped around dark chocolate.', price: '₹150', category: 'Pastries', image: 'chocolate', alt: 'Two chocolate croissants on parchment', note: 'Butter-laminated dough folded around two batons of Belgian dark chocolate.' },
  { name: 'Classic Butter Cookies', description: 'Crumbly, buttery shortbread for chai time.', price: '₹250 / pack', category: 'Cookies', image: 'cookies', alt: 'A stack of fluted butter cookies', note: 'Cultured butter, flour, sugar and a pinch of salt. A simple shortbread for the biscuit tin.', dietary: ['Eggless'] },
  { name: 'Mango Cheesecake', description: 'Silky cheesecake with an Alphonso mango glaze.', price: '₹190 / slice', category: 'Cakes', image: 'mango', alt: 'A slice of mango cheesecake with fresh mango on top', note: 'An eggless seasonal cheesecake set with agar, with ripe mango and a buttery biscuit base.', dietary: ['Eggless', 'Vegetarian'] },
  { name: 'Cinnamon Rolls', description: 'Soft cinnamon swirls with vanilla glaze.', price: '₹140', category: 'Pastries', image: 'cinnamon', alt: 'Cinnamon rolls drizzled with vanilla glaze', note: 'Soft dough rolled with cinnamon and brown sugar, then glazed while still warm.' },
  { name: 'Celebration Cake', description: 'Buttercream-finished cakes, made to order.', price: 'From ₹1,200', category: 'Cakes', image: 'celebration', alt: 'An ivory-frosted celebration cake with a chocolate centre', note: 'Tell us the occasion, serving size and preferred flavours. Ask about an eggless sponge when enquiring.' },
  { name: 'Country Sourdough', description: 'Slow-fermented, with a deeply golden crust.', price: '₹320 / loaf', category: 'Breads', image: 'bread', alt: 'Hand-scored sourdough loaves with golden crusts', note: 'An overnight ferment with just flour, water, salt and our sourdough starter.', dietary: ['Eggless', 'Vegetarian'] },
]

export const gallery: BakeryImage[] = [
  { image: 'piping', alt: 'A baker piping buttercream by hand', caption: '01 / The finishing touch' },
  { image: 'chocolate', alt: 'Chocolate pastries cooling on parchment', caption: '02 / From the oven' },
  { image: 'interior', alt: 'Sunlight across the oak bakery counter', caption: '03 / The bakehouse' },
  { image: 'process', alt: 'A baker shaping dough on a floured workbench', caption: '04 / The daily dough' },
  { image: 'mango', alt: 'Close-up of a glossy mango cheesecake slice', caption: '05 / Mango season' },
]

export const reviews = [
  { quote: 'The pistachio rose cake was just sweet enough. We took an extra slice home for my mum.', name: 'Ananya Rao', context: 'Afternoon cake stop' },
  { quote: 'We asked for an eggless cake for my daughter’s birthday. The chocolate layers were the first thing to go.', name: 'Rohan Mehta', context: 'Birthday cake enquiry' },
  { quote: 'Those butter cookies with evening chai? The box didn’t make it to Sunday.', name: 'Mira Menon', context: 'Weekend bakery visit' },
]
