import { useEffect, useMemo, useState } from 'react'
import './App.css'

type Product = {
  id: string
  name: string
  short: string
  story: string
  ingredients: string[]
  nutrition: { label: string; value: string }[]
  img: string
  accent: string
  pillColor: string
  price: number
}

const products: Product[] = [
  {
    id: 'feijoa',
    name: 'Feijoa & Toasted Coconut',
    short: 'A taste of the NZ summer.',
    story:
      'We grew up on backyard feijoas falling on the lawn in March. This bar bottles that — bright, fragrant, faintly tropical — and grounds it with slow-roasted coconut and macadamia for body.',
    ingredients: [
      'Rolled oats (NZ)',
      'NZ whey protein concentrate',
      'Mānuka honey (UMF 10+)',
      'Freeze-dried feijoa (12%)',
      'Toasted coconut chips',
      'Macadamia (Northland)',
      'Pumpkin seeds',
      'A pinch of sea salt',
    ],
    nutrition: [
      { label: 'Protein', value: '15g' },
      { label: 'Sugar', value: '9g' },
      { label: 'Fibre', value: '4g' },
      { label: 'Energy', value: '245 cal' },
    ],
    img: '/images/img-05.png',
    accent: 'bg-emerald-50 border-emerald-200',
    pillColor: 'bg-emerald-100 text-emerald-900',
    price: 29,
  },
  {
    id: 'kumara',
    name: 'Kūmara, Mānuka Honey & Toasted Almond',
    short: 'Warming, earthy, Aotearoa through and through.',
    story:
      'Roasted kūmara is the secret. It adds natural sweetness without needing syrups, and brings a soft, almost cake-like body to the bar. Mānuka honey binds it, almonds give it the crunch.',
    ingredients: [
      'Rolled oats (NZ)',
      'NZ whey protein concentrate',
      'Roasted kūmara (14%)',
      'Mānuka honey (UMF 10+)',
      'Toasted almonds (Marlborough)',
      'Flaxseed',
      'Cinnamon',
      'A pinch of sea salt',
    ],
    nutrition: [
      { label: 'Protein', value: '15g' },
      { label: 'Sugar', value: '8g' },
      { label: 'Fibre', value: '5g' },
      { label: 'Energy', value: '250 cal' },
    ],
    img: '/images/img-02.png',
    accent: 'bg-amber-50 border-amber-200',
    pillColor: 'bg-amber-100 text-amber-900',
    price: 29,
  },
  {
    id: 'blackcurrant',
    name: 'Blackcurrant, Macadamia & Dark Chocolate',
    short: 'Tart, rich, and grown-up.',
    story:
      'NZ-grown blackcurrants are the unsung hero of our orchards — sharper and more aromatic than what most of the world calls a blackcurrant. We pair them with 70% dark chocolate and creamy macadamia for a bar that drinks coffee, not Powerade.',
    ingredients: [
      'Rolled oats (NZ)',
      'NZ whey protein concentrate',
      'Mānuka honey (UMF 10+)',
      'Freeze-dried blackcurrant (10%)',
      '70% dark chocolate chunks',
      'Macadamia (Northland)',
      'Cocoa nibs',
      'A pinch of sea salt',
    ],
    nutrition: [
      { label: 'Protein', value: '15g' },
      { label: 'Sugar', value: '10g' },
      { label: 'Fibre', value: '5g' },
      { label: 'Energy', value: '260 cal' },
    ],
    img: '/images/img-01.png',
    accent: 'bg-stone-50 border-stone-200',
    pillColor: 'bg-stone-200 text-stone-900',
    price: 29,
  },
]

type Cart = Record<string, number>
const CART_KEY = 'kowhai-cart-v1'

const testimonials = [
  {
    quote:
      '"Finally a bar that doesn\'t taste like wet cardboard at 6am. The feijoa one is genuinely good — it tastes like food, not a supplement."',
    name: 'Anika R.',
    role: 'Trail runner, Tāmaki Makaurau',
  },
  {
    quote:
      '"My kids steal them out of my bag. That\'s the highest endorsement I can give a protein bar."',
    name: 'Tom M.',
    role: 'Dad of three, Ōtepoti',
  },
  {
    quote:
      '"15g of protein, 9g of sugar, no glucose syrup, made down the road from me. I keep a box in my desk drawer."',
    name: 'Sione T.',
    role: 'Software engineer, Pōneke',
  },
]

const faqs = [
  {
    q: 'How is Kōwhai different from a regular protein bar?',
    a: 'Most bars on the shelf are bound with glucose syrup, brown rice syrup, or palm-derived fats. Ours uses Mānuka honey instead — it works mechanically (it binds the bar) and nutritionally (a slower glycemic response, real antioxidants). Everything else in the bar is something you\'d recognise from a kitchen.',
  },
  {
    q: 'Are these gluten free?',
    a: 'No. We use NZ rolled oats which can be cross-contaminated with wheat at the mill. A certified GF run is on the roadmap once volume justifies a dedicated line.',
  },
  {
    q: 'Why whey instead of plant protein?',
    a: 'NZ whey is one of our genuine global advantages — it\'s grass-fed, low-impact, and tastes neutral. We tried pea-and-rice blends and the bars went chalky. A plant-based version is in development for early 2027.',
  },
  {
    q: 'Is the packaging really compostable?',
    a: 'The single-bar wrapper is home-compostable (NZ\'s TUV OK Home Compost cert) and breaks down in 6–12 months in a working compost. The outer carton is FSC-certified recycled card.',
  },
  {
    q: 'Do you ship to Australia / the rest of the world?',
    a: 'NZ only for now. We\'ll open Australian shipping in spring 2026 once we have a fulfilment partner in Melbourne.',
  },
  {
    q: 'Can I cancel a subscription?',
    a: 'Anytime, from your account page, no questions asked. Skip a month, pause for winter, or stop entirely — your call.',
  },
]

const timeline = [
  { year: '2024', title: 'Kitchen experiments', body: 'First batches made in a Christchurch flat oven. Mostly inedible.' },
  { year: '2025', title: 'First real production run', body: 'Partnered with a small Canterbury food manufacturer. 200 boxes sold in 3 weeks via Instagram.' },
  { year: '2026', title: 'Three flavours, nationwide', body: 'Stockists across the South Island and most North Island independents. Online store live.' },
  { year: '2027', title: 'Across the Tasman', body: 'Planning shipping into Australia and a plant-based bar in the range.' },
]

function App() {
  const [cart, setCart] = useState<Cart>({})
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [confirmation, setConfirmation] = useState<{ ref: string; total: number; email: string } | null>(null)
  const [activeProduct, setActiveProduct] = useState<Product | null>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  useEffect(() => {
    const raw = localStorage.getItem(CART_KEY)
    if (raw) {
      try { setCart(JSON.parse(raw)) } catch { /* ignore */ }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
  }, [cart])

  const addToCart = (id: string, openDrawer = true) => {
    setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }))
    if (openDrawer) setCartOpen(true)
  }
  const removeOne = (id: string) =>
    setCart((c) => {
      const n = (c[id] ?? 0) - 1
      const next = { ...c }
      if (n <= 0) delete next[id]
      else next[id] = n
      return next
    })
  const clearItem = (id: string) =>
    setCart((c) => {
      const next = { ...c }
      delete next[id]
      return next
    })

  const itemCount = useMemo(() => Object.values(cart).reduce((a, b) => a + b, 0), [cart])
  const subtotal = useMemo(
    () =>
      Object.entries(cart).reduce((sum, [id, qty]) => {
        const p = products.find((x) => x.id === id)
        return sum + (p ? p.price * qty : 0)
      }, 0),
    [cart]
  )
  const shipping = subtotal === 0 ? 0 : subtotal >= 50 ? 0 : 7
  const total = subtotal + shipping

  return (
    <div className="min-h-screen bg-[#FBF7EE] text-stone-900">

      {/* Nav */}
      <nav className="flex items-center justify-between px-6 md:px-8 py-5 border-b border-stone-200 bg-[#FBF7EE]/90 backdrop-blur sticky top-0 z-20">
        <a href="#top" className="flex items-center">
          <img src="/images/img-03.png" alt="kōwhai" className="h-9 md:h-10 w-auto" />
        </a>
        <div className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600">
          <a href="#products" className="hover:text-emerald-900 transition-colors">Bars</a>
          <a href="#story" className="hover:text-emerald-900 transition-colors">Our Story</a>
          <a href="#subscribe" className="hover:text-emerald-900 transition-colors">Subscribe</a>
          <a href="#faq" className="hover:text-emerald-900 transition-colors">FAQ</a>
          <a href="#stockists" className="hover:text-emerald-900 transition-colors">Stockists</a>
        </div>
        <button
          onClick={() => setCartOpen(true)}
          className="relative bg-emerald-900 text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-emerald-800 transition-colors"
        >
          Cart
          {itemCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-yellow-400 text-emerald-950 text-xs font-black w-6 h-6 rounded-full flex items-center justify-center">
              {itemCount}
            </span>
          )}
        </button>
      </nav>

      {/* Hero */}
      <section id="top" className="px-6 md:px-8 py-16 md:py-28">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-12 items-center">
          <div>
            <div className="inline-block bg-yellow-400/80 text-emerald-900 text-xs font-bold px-3 py-1 rounded-full mb-6 tracking-widest uppercase">
              Made in Aotearoa
            </div>
            <h1 className="text-5xl md:text-6xl font-black leading-[1.05] mb-6 text-emerald-950">
              Breakfast,<br />
              <span className="italic text-emerald-800">done properly.</span>
            </h1>
            <p className="text-stone-600 text-lg max-w-md mb-8 leading-relaxed">
              Whole-food breakfast bars bound with Mānuka honey. 15g protein, 9g sugar,
              and absolutely no syrups. Just real food, ready when you are.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#products"
                className="bg-emerald-900 text-white font-bold px-7 py-4 rounded-full text-sm hover:bg-emerald-800 transition-colors text-center"
              >
                Shop the Range
              </a>
              <a
                href="#story"
                className="border-2 border-emerald-900 text-emerald-900 font-semibold px-7 py-4 rounded-full text-sm hover:bg-emerald-900 hover:text-white transition-colors text-center"
              >
                Why Kōwhai?
              </a>
            </div>
            <div className="mt-8 flex items-center gap-4 text-xs text-stone-500">
              <span className="flex items-center gap-1"><span className="text-emerald-700">★★★★★</span> 4.9 / 5</span>
              <span>·</span>
              <span>1,200+ boxes shipped</span>
              <span>·</span>
              <span>Free NZ shipping over $50</span>
            </div>
          </div>
          <div>
            <img
              src="/images/img-06.png"
              alt="Kōwhai bars with feijoa and almonds"
              className="rounded-3xl shadow-2xl w-full"
            />
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="bg-emerald-900 py-10 px-6 md:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { stat: '15g', label: 'Protein per bar' },
            { stat: '9g', label: 'Sugar — from honey + fruit' },
            { stat: '60g', label: 'Whole-food bar' },
            { stat: '100%', label: 'NZ-made' },
          ].map((item) => (
            <div key={item.label}>
              <div className="text-3xl md:text-4xl font-black text-yellow-400">{item.stat}</div>
              <div className="text-emerald-200 text-xs md:text-sm font-medium mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Why we're different — comparison */}
      <section className="py-20 px-6 md:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-emerald-700 text-xs font-bold tracking-widest uppercase mb-3">Why Kōwhai</p>
            <h2 className="text-4xl md:text-5xl font-black text-emerald-950">Read the back of the wrapper.</h2>
            <p className="text-stone-500 mt-4 max-w-xl mx-auto">
              We ditched the things you'd skip past in the ingredients list and kept what your nan
              would recognise.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-stone-200 rounded-3xl p-8">
              <p className="text-xs font-bold tracking-widest uppercase text-emerald-700 mb-4">Kōwhai bar</p>
              <ul className="space-y-3 text-stone-700 text-sm">
                {[
                  'Bound with Mānuka honey',
                  'NZ-grown oats and whey',
                  'Real fruit (10–14% by weight)',
                  'No glucose or rice syrups',
                  'No palm oil',
                  'No artificial colours, flavours, or preservatives',
                  'Compostable wrapper',
                ].map((line) => (
                  <li key={line} className="flex gap-2"><span className="text-emerald-700">✓</span>{line}</li>
                ))}
              </ul>
            </div>
            <div className="bg-stone-100 border border-stone-200 rounded-3xl p-8">
              <p className="text-xs font-bold tracking-widest uppercase text-stone-500 mb-4">Typical supermarket bar</p>
              <ul className="space-y-3 text-stone-500 text-sm">
                {[
                  'Glucose syrup is often ingredient #1',
                  'Palm or palm-derived fats',
                  '"Fruit flavouring" rather than fruit',
                  'Soy protein isolate',
                  'Brown sugar or invert sugar',
                  'Artificial colours and preservatives',
                  'Mixed plastic wrapper',
                ].map((line) => (
                  <li key={line} className="flex gap-2"><span className="text-stone-400">×</span>{line}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-20 px-6 md:px-8 bg-[#F3EDDD]/60">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-emerald-700 text-xs font-bold tracking-widest uppercase mb-3">The Range</p>
            <h2 className="text-4xl md:text-5xl font-black text-emerald-950 mb-3">Three flavours.<br />Grown right here.</h2>
            <p className="text-stone-500 text-lg mt-4">Each box: 6 × 60g bars, 360g net.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {products.map((p) => (
              <div key={p.id} className={`border rounded-3xl overflow-hidden ${p.accent} flex flex-col transition-transform hover:-translate-y-1`}>
                <button
                  onClick={() => setActiveProduct(p)}
                  className="aspect-square bg-white overflow-hidden cursor-zoom-in"
                >
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
                </button>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-black text-emerald-950 text-xl mb-2 leading-tight">{p.name}</h3>
                  <p className="text-stone-600 text-sm leading-relaxed mb-4 flex-1">{p.short}</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {p.nutrition.map((n) => (
                      <span key={n.label} className={`text-xs font-semibold px-2 py-1 rounded-full ${p.pillColor}`}>
                        {n.value} {n.label.toLowerCase()}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-bold text-emerald-950 text-lg">${p.price}</span>
                    <span className="text-xs text-stone-500">6 × 60g box</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setActiveProduct(p)}
                      className="border-2 border-emerald-900 text-emerald-900 font-semibold py-3 rounded-full hover:bg-emerald-900 hover:text-white transition-colors text-xs"
                    >
                      Details
                    </button>
                    <button
                      onClick={() => addToCart(p.id)}
                      className="bg-emerald-900 text-white font-semibold py-3 rounded-full hover:bg-emerald-800 transition-colors text-xs"
                    >
                      {cart[p.id] ? `In cart (${cart[p.id]})` : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center text-stone-500 text-sm">
            Free shipping on orders over $50 · Cancel a subscription anytime
          </div>
        </div>
      </section>

      {/* Our story */}
      <section id="story" className="bg-emerald-950 text-white py-24 px-6 md:px-8">
        <div className="max-w-5xl mx-auto grid md:grid-cols-5 gap-12 items-center mb-20">
          <div className="md:col-span-2 flex justify-center">
            <img src="/images/img-04.png" alt="Kōwhai badge" className="w-64 h-64 rounded-full bg-[#FBF7EE] p-4" />
          </div>
          <div className="md:col-span-3">
            <p className="text-yellow-400 text-xs font-bold tracking-widest uppercase mb-3">Our story</p>
            <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
              Named for the<br /><span className="text-yellow-400 italic">first sign of spring.</span>
            </h2>
            <p className="text-emerald-100 leading-relaxed mb-4">
              Kōwhai trees flower bright yellow in early spring — a sign things are starting,
              the days are getting longer, and life is moving again. We named our breakfast bars
              after them because that's how a proper breakfast should feel.
            </p>
            <p className="text-emerald-200 leading-relaxed mb-6">
              Kōwhai started in a flat kitchen in Christchurch in 2024 — a frustrated runner,
              a chef mate, and a feijoa tree dropping fruit no-one could eat fast enough. Three
              years later we ship boxes from a small bakery in Hornby across the country.
            </p>
            <div className="flex flex-wrap gap-3">
              {['NZ-made', 'No syrups', 'Mānuka-bound', 'Compostable wrapper', 'Whole-food first', 'B-Corp pending'].map((tag) => (
                <span key={tag} className="bg-emerald-800/60 border border-emerald-700 text-emerald-100 text-xs font-medium px-3 py-1.5 rounded-full">{tag}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-4 gap-6">
            {timeline.map((t) => (
              <div key={t.year} className="border-l-2 border-yellow-400 pl-4">
                <p className="text-yellow-400 text-2xl font-black">{t.year}</p>
                <p className="font-bold text-white mt-1">{t.title}</p>
                <p className="text-emerald-200 text-sm mt-1 leading-relaxed">{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 md:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-emerald-700 text-xs font-bold tracking-widest uppercase mb-3">Quietly loved</p>
            <h2 className="text-4xl md:text-5xl font-black text-emerald-950">What people say.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white border border-stone-200 rounded-3xl p-7 shadow-sm">
                <p className="text-yellow-500 text-sm mb-3">★★★★★</p>
                <p className="text-stone-700 leading-relaxed text-sm mb-5">{t.quote}</p>
                <p className="font-bold text-emerald-950 text-sm">{t.name}</p>
                <p className="text-stone-500 text-xs">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscription */}
      <section id="subscribe" className="py-20 px-6 md:px-8 bg-[#F3EDDD]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-emerald-700 text-xs font-bold tracking-widest uppercase mb-3">Subscribe & save</p>
            <h2 className="text-4xl md:text-5xl font-black text-emerald-950">One less thing to think about.</h2>
            <p className="text-stone-500 mt-4 max-w-xl mx-auto">
              Pick how often, pick your flavours, change your mind anytime.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Weekly', desc: '1 box delivered every week', save: '10% off', price: '$26.10', sub: 'per box' },
              { name: 'Fortnightly', desc: '1 box every two weeks', save: '12% off', price: '$25.50', sub: 'per box', popular: true },
              { name: 'Monthly', desc: '2 boxes every month', save: '15% off', price: '$24.65', sub: 'per box' },
            ].map((tier) => (
              <div
                key={tier.name}
                className={`bg-white rounded-3xl p-8 border-2 ${tier.popular ? 'border-emerald-900 shadow-xl' : 'border-stone-200'} relative`}
              >
                {tier.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-emerald-950 text-xs font-black px-3 py-1 rounded-full">
                    Most popular
                  </span>
                )}
                <h3 className="text-2xl font-black text-emerald-950">{tier.name}</h3>
                <p className="text-stone-500 text-sm mt-1">{tier.desc}</p>
                <p className="text-emerald-700 text-xs font-bold uppercase tracking-widest mt-4">{tier.save}</p>
                <p className="text-4xl font-black text-emerald-950 mt-2">{tier.price}</p>
                <p className="text-stone-500 text-xs">{tier.sub}</p>
                <button className="w-full mt-6 bg-emerald-900 text-white font-semibold py-3 rounded-full hover:bg-emerald-800 transition-colors text-sm">
                  Start {tier.name.toLowerCase()}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section className="py-20 px-6 md:px-8 bg-emerald-900 text-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-yellow-400 text-xs font-bold tracking-widest uppercase mb-3">Footprint</p>
            <h2 className="text-4xl md:text-5xl font-black">The packaging breaks down.<br />So does our overhead.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Compostable wrapper',
                body: 'TUV-certified home compostable. Breaks down in 6–12 months in a working compost bin.',
              },
              {
                title: 'Local supply chain',
                body: 'Oats from Mid-Canterbury, whey from Waikato, almonds from Marlborough, kūmara from Northland. We don\'t move ingredients further than we need to.',
              },
              {
                title: 'Carbon-measured',
                body: 'Audited by a third party in late 2025. Currently 0.31 kg CO₂e per bar — half the category average. The number\'s on every box.',
              },
            ].map((card) => (
              <div key={card.title} className="bg-emerald-800/60 border border-emerald-700 rounded-3xl p-6">
                <h3 className="font-bold text-yellow-400 mb-2">{card.title}</h3>
                <p className="text-emerald-100 text-sm leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-6 md:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-emerald-700 text-xs font-bold tracking-widest uppercase mb-3">Frequently asked</p>
            <h2 className="text-4xl md:text-5xl font-black text-emerald-950">The honest answers.</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div key={f.q} className="bg-white border border-stone-200 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex justify-between items-center text-left px-6 py-5 text-emerald-950 font-semibold hover:bg-stone-50 transition-colors"
                >
                  <span>{f.q}</span>
                  <span className="text-2xl leading-none text-emerald-700 flex-shrink-0 ml-4">{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6 text-stone-600 leading-relaxed text-sm">{f.a}</div>
                )}
              </div>
            ))}
          </div>
          <p className="text-center text-stone-500 text-sm mt-8">
            Got something else? Drop us a line at <a href="mailto:kia.ora@kowhaifoods.co.nz" className="text-emerald-800 font-semibold underline">kia.ora@kowhaifoods.co.nz</a>.
          </p>
        </div>
      </section>

      {/* Stockists */}
      <section id="stockists" className="py-20 px-6 md:px-8 bg-[#F3EDDD]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-emerald-700 text-xs font-bold tracking-widest uppercase mb-3">Where to find us</p>
          <h2 className="text-4xl md:text-5xl font-black text-emerald-950 mb-3">Stocked nationwide.</h2>
          <p className="text-stone-500 mb-12">Selected supermarkets and independents across Aotearoa.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'New World', 'Commonsense Organics', 'Farro Fresh', 'Huckleberry',
              'Moore Wilson\'s', 'Pak\'nSave (select)', 'The Fresh Collective', 'kowhaifoods.co.nz',
            ].map((store) => (
              <div key={store} className="bg-white border border-stone-200 rounded-2xl p-5 text-sm font-semibold text-emerald-950 shadow-sm">
                {store}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="bg-yellow-400 py-16 px-6 md:px-8 text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-emerald-950 mb-4">Get 10% off your first box.</h2>
          <p className="text-emerald-900 mb-7">Drop your email — we’ll send a code and a once-a-month note on new flavours.</p>
          <form
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            onSubmit={(e) => {
              e.preventDefault()
              const data = new FormData(e.currentTarget)
              alert(`Thanks — we'll send a code to ${data.get('email')}.`)
              e.currentTarget.reset()
            }}
          >
            <input
              required
              name="email"
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-5 py-3 rounded-full border-2 border-emerald-950 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-800 bg-white"
            />
            <button className="bg-emerald-950 text-white font-bold px-6 py-3 rounded-full text-sm hover:bg-emerald-800 transition-colors whitespace-nowrap">
              Get my code
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-emerald-950 text-emerald-300 py-12 px-6 md:px-8">
        <div className="max-w-5xl mx-auto grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <img src="/images/img-03.png" alt="kōwhai" className="h-10 w-auto mb-3 brightness-0 invert opacity-90" />
            <p className="text-sm text-emerald-200 leading-relaxed max-w-xs">
              Whole-food breakfast bars from Christchurch, Aotearoa.
              Bound with Mānuka, never with syrup.
            </p>
          </div>
          <div>
            <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-3">Shop</p>
            <ul className="space-y-2 text-sm">
              <li><a href="#products" className="hover:text-yellow-400 transition-colors">The Bars</a></li>
              <li><a href="#subscribe" className="hover:text-yellow-400 transition-colors">Subscribe</a></li>
              <li><a href="#stockists" className="hover:text-yellow-400 transition-colors">Stockists</a></li>
            </ul>
          </div>
          <div>
            <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-3">Company</p>
            <ul className="space-y-2 text-sm">
              <li><a href="#story" className="hover:text-yellow-400 transition-colors">Our Story</a></li>
              <li><a href="#faq" className="hover:text-yellow-400 transition-colors">FAQ</a></li>
              <li><a href="mailto:kia.ora@kowhaifoods.co.nz" className="hover:text-yellow-400 transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-5xl mx-auto mt-10 pt-6 border-t border-emerald-800 text-xs text-emerald-500 flex flex-col md:flex-row justify-between gap-2">
          <p>© 2026 Kōwhai Foods Ltd. Made in Christchurch, Aotearoa.</p>
          <p>kia.ora@kowhaifoods.co.nz · NZBN 9429000000000</p>
        </div>
      </footer>

      {/* Product detail modal */}
      {activeProduct && (
        <div className="fixed inset-0 z-30 flex items-center justify-center p-4 bg-black/60" onClick={() => setActiveProduct(null)}>
          <div
            className="bg-[#FBF7EE] rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid md:grid-cols-2">
              <div className="bg-white">
                <img src={activeProduct.img} alt={activeProduct.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-8">
                <button
                  onClick={() => setActiveProduct(null)}
                  className="float-right text-stone-400 hover:text-emerald-900 text-2xl leading-none"
                >×</button>
                <h3 className="text-3xl font-black text-emerald-950 leading-tight mb-3">{activeProduct.name}</h3>
                <p className="text-stone-600 leading-relaxed mb-6">{activeProduct.story}</p>

                <div className="grid grid-cols-4 gap-2 mb-6">
                  {activeProduct.nutrition.map((n) => (
                    <div key={n.label} className="bg-white border border-stone-200 rounded-xl p-3 text-center">
                      <p className="text-lg font-black text-emerald-900">{n.value}</p>
                      <p className="text-xs text-stone-500">{n.label}</p>
                    </div>
                  ))}
                </div>

                <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-2">Ingredients</p>
                <ul className="text-sm text-stone-700 leading-relaxed mb-6 grid grid-cols-2 gap-x-4 gap-y-1">
                  {activeProduct.ingredients.map((i) => (
                    <li key={i}>· {i}</li>
                  ))}
                </ul>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-black text-emerald-950">${activeProduct.price}</span>
                  <span className="text-xs text-stone-500">6 × 60g box · 360g net</span>
                </div>
                <button
                  onClick={() => { addToCart(activeProduct.id, false); setActiveProduct(null); setCartOpen(true) }}
                  className="w-full bg-emerald-900 text-white font-bold py-4 rounded-full hover:bg-emerald-800 transition-colors"
                >
                  Add to Cart — ${activeProduct.price}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-30 flex">
          <div className="flex-1 bg-black/40" onClick={() => setCartOpen(false)} />
          <aside className="w-full max-w-md bg-[#FBF7EE] h-full flex flex-col shadow-2xl">
            <div className="p-6 border-b border-stone-200 flex items-center justify-between">
              <h3 className="text-xl font-black text-emerald-950">Your cart</h3>
              <button onClick={() => setCartOpen(false)} className="text-stone-500 hover:text-emerald-900 text-2xl leading-none">×</button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {itemCount === 0 && (
                <p className="text-stone-500 text-center py-12">Your cart is empty. Pick a flavour.</p>
              )}
              {Object.entries(cart).map(([id, qty]) => {
                const p = products.find((x) => x.id === id)!
                return (
                  <div key={id} className="flex gap-3 items-center bg-white rounded-2xl p-3 border border-stone-200">
                    <img src={p.img} alt={p.name} className="w-16 h-16 object-cover rounded-xl" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-emerald-950 text-sm leading-tight">{p.name}</p>
                      <p className="text-xs text-stone-500 mt-0.5">${p.price} × {qty} = ${p.price * qty}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <div className="flex items-center gap-2">
                        <button onClick={() => removeOne(id)} className="w-6 h-6 rounded-full bg-stone-100 text-emerald-900 font-bold">−</button>
                        <span className="text-sm w-5 text-center">{qty}</span>
                        <button onClick={() => addToCart(id, false)} className="w-6 h-6 rounded-full bg-stone-100 text-emerald-900 font-bold">+</button>
                      </div>
                      <button onClick={() => clearItem(id)} className="text-xs text-stone-400 hover:text-red-600">remove</button>
                    </div>
                  </div>
                )
              })}
            </div>
            {itemCount > 0 && (
              <div className="p-6 border-t border-stone-200 space-y-3">
                <div className="flex justify-between text-sm text-stone-600">
                  <span>Subtotal</span><span>${subtotal}</span>
                </div>
                <div className="flex justify-between text-sm text-stone-600">
                  <span>Shipping {subtotal >= 50 && <span className="text-emerald-700 text-xs">(free)</span>}</span>
                  <span>${shipping}</span>
                </div>
                <div className="flex justify-between font-bold text-emerald-950 pt-2 border-t border-stone-200">
                  <span>Total</span><span>${total}</span>
                </div>
                <button
                  onClick={() => { setCartOpen(false); setCheckoutOpen(true) }}
                  className="w-full bg-emerald-900 text-white font-bold py-3 rounded-full hover:bg-emerald-800 transition-colors"
                >
                  Checkout
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* Checkout modal */}
      {checkoutOpen && (
        <div className="fixed inset-0 z-30 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-[#FBF7EE] rounded-3xl w-full max-w-lg shadow-2xl">
            <div className="p-6 border-b border-stone-200 flex items-center justify-between">
              <h3 className="text-xl font-black text-emerald-950">Checkout</h3>
              <button onClick={() => setCheckoutOpen(false)} className="text-stone-500 hover:text-emerald-900 text-2xl leading-none">×</button>
            </div>
            <form
              className="p-6 space-y-4"
              onSubmit={(e) => {
                e.preventDefault()
                const data = new FormData(e.currentTarget)
                const ref = 'KW-' + Math.random().toString(36).slice(2, 8).toUpperCase()
                setConfirmation({ ref, total, email: String(data.get('email') ?? '') })
                setCart({})
                setCheckoutOpen(false)
              }}
            >
              <div className="grid grid-cols-2 gap-3">
                <input required name="firstName" placeholder="First name" className="px-4 py-3 rounded-xl border border-stone-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700" />
                <input required name="lastName" placeholder="Last name" className="px-4 py-3 rounded-xl border border-stone-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700" />
              </div>
              <input required name="email" type="email" placeholder="Email" className="w-full px-4 py-3 rounded-xl border border-stone-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700" />
              <input required name="address" placeholder="Street address" className="w-full px-4 py-3 rounded-xl border border-stone-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700" />
              <div className="grid grid-cols-2 gap-3">
                <input required name="city" placeholder="City" className="px-4 py-3 rounded-xl border border-stone-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700" />
                <input required name="postcode" placeholder="Postcode" className="px-4 py-3 rounded-xl border border-stone-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700" />
              </div>
              <input required name="card" placeholder="Card number (demo — any digits)" inputMode="numeric" className="w-full px-4 py-3 rounded-xl border border-stone-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700" />
              <div className="flex justify-between font-bold text-emerald-950 pt-3 border-t border-stone-200">
                <span>Total</span><span>${total}</span>
              </div>
              <button type="submit" className="w-full bg-emerald-900 text-white font-bold py-3 rounded-full hover:bg-emerald-800 transition-colors">
                Place Order — ${total}
              </button>
              <p className="text-xs text-stone-400 text-center">Demo storefront. No real payment is taken.</p>
            </form>
          </div>
        </div>
      )}

      {/* Confirmation modal */}
      {confirmation && (
        <div className="fixed inset-0 z-30 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-[#FBF7EE] rounded-3xl w-full max-w-md shadow-2xl p-8 text-center">
            <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">✓</div>
            <h3 className="text-2xl font-black text-emerald-950 mb-2">Kia ora — order placed.</h3>
            <p className="text-stone-600 mb-4">
              We've sent a confirmation to <span className="font-semibold text-emerald-900">{confirmation.email}</span>.
            </p>
            <p className="text-sm text-stone-500 mb-6">
              Order ref: <span className="font-mono text-emerald-900">{confirmation.ref}</span> · Total: <span className="font-bold">${confirmation.total}</span>
            </p>
            <button
              onClick={() => setConfirmation(null)}
              className="bg-emerald-900 text-white font-bold px-6 py-3 rounded-full hover:bg-emerald-800 transition-colors"
            >
              Keep Shopping
            </button>
          </div>
        </div>
      )}

    </div>
  )
}

export default App
