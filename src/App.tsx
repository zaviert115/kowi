import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'

type Product = {
  id: ProductId
  name: string
  sub: string
  img: string
  index: string
  tone: string
  bgFrom: string
  bgTo: string
  price: number
}

type ProductId = 'feijoa' | 'kumara' | 'blackcurrant'

const products: Product[] = [
  {
    id: 'feijoa',
    name: 'Feijoa & Toasted Coconut',
    sub: 'A taste of the NZ summer.',
    img: '/images/img-05.png',
    index: '01',
    tone: 'Summer',
    bgFrom: 'from-emerald-50',
    bgTo: 'to-cream-200',
    price: 29,
  },
  {
    id: 'kumara',
    name: 'Kūmara, Mānuka Honey & Toasted Almond',
    sub: 'Earthy, warming, Aotearoa through and through.',
    img: '/images/img-02.png',
    index: '02',
    tone: 'Earth',
    bgFrom: 'from-amber-50',
    bgTo: 'to-cream-200',
    price: 29,
  },
  {
    id: 'blackcurrant',
    name: 'Blackcurrant, Macadamia & Dark Chocolate',
    sub: 'Tart, rich, properly grown-up.',
    img: '/images/img-01.png',
    index: '03',
    tone: 'Grown-up',
    bgFrom: 'from-purple-50',
    bgTo: 'to-cream-200',
    price: 29,
  },
]

type Cart = Partial<Record<ProductId, number>>
const CART_KEY = 'kowhai-cart-v1'

function App() {
  const [cart, setCart] = useState<Cart>({})
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [confirmation, setConfirmation] = useState<{ ref: string; total: number; email: string } | null>(null)
  const [pulse, setPulse] = useState(false)
  const pulseTimer = useRef<number | undefined>(undefined)

  // Load cart
  useEffect(() => {
    const raw = localStorage.getItem(CART_KEY)
    if (raw) {
      try {
        setCart(JSON.parse(raw))
      } catch {
        /* ignore */
      }
    }
  }, [])

  // Persist cart
  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
  }, [cart])

  // Body scroll lock when overlay is open
  useEffect(() => {
    const anyOpen = cartOpen || checkoutOpen || !!confirmation
    document.body.style.overflow = anyOpen ? 'hidden' : ''
  }, [cartOpen, checkoutOpen, confirmation])

  // Esc closes any open layer
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (confirmation) setConfirmation(null)
      else if (checkoutOpen) setCheckoutOpen(false)
      else if (cartOpen) setCartOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [cartOpen, checkoutOpen, confirmation])

  // Reveal-on-scroll
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const addToCart = (id: ProductId) => {
    setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }))
    setCartOpen(true)
    setPulse(false)
    window.clearTimeout(pulseTimer.current)
    requestAnimationFrame(() => setPulse(true))
    pulseTimer.current = window.setTimeout(() => setPulse(false), 1500)
  }
  const removeOne = (id: ProductId) =>
    setCart((c) => {
      const n = (c[id] ?? 0) - 1
      const next = { ...c }
      if (n <= 0) delete next[id]
      else next[id] = n
      return next
    })
  const clearItem = (id: ProductId) =>
    setCart((c) => {
      const next = { ...c }
      delete next[id]
      return next
    })

  const itemCount = useMemo(() => Object.values(cart).reduce<number>((a, b) => a + (b ?? 0), 0), [cart])
  const subtotal = useMemo(
    () =>
      Object.entries(cart).reduce((sum, [id, qty]) => {
        const p = products.find((x) => x.id === id)
        return sum + (p ? p.price * (qty ?? 0) : 0)
      }, 0),
    [cart]
  )
  const shipping = subtotal === 0 ? 0 : subtotal >= 50 ? 0 : 7
  const total = subtotal + shipping
  const freeShip = subtotal >= 50
  const shipRemaining = Math.max(0, 50 - subtotal)
  const shipPct = Math.min(100, (subtotal / 50) * 100)

  return (
    <div className="min-h-screen bg-cream text-stone-900">

      {/* Nav */}
      <nav className="sticky top-0 z-30 backdrop-blur-md bg-cream/85 border-b border-stone-900/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between py-4">
          <a href="#top" className="flex items-center gap-2">
            <img src="/images/img-03.png" alt="kōwhai" className="h-10 md:h-11 w-auto wordmark-blend -ml-2" />
          </a>
          <div className="hidden md:flex items-center gap-10 text-[13px] font-medium text-forest-900/75">
            <a href="#products" className="hover:text-forest-900 transition-colors">The Bars</a>
            <a href="#story" className="hover:text-forest-900 transition-colors">Our Story</a>
            <a href="#stockists" className="hover:text-forest-900 transition-colors">Stockists</a>
            <a href="#contact" className="hover:text-forest-900 transition-colors">Contact</a>
          </div>
          <button
            onClick={() => setCartOpen(true)}
            className="relative inline-flex items-center gap-2 bg-forest-900 text-cream text-[13px] font-semibold px-5 py-2.5 rounded-full hover:bg-forest-800 transition-colors"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2l1.5 4M18 2l-1.5 4M3 6h18l-2 12H5L3 6z" />
              <path d="M9 11v4M15 11v4" />
            </svg>
            <span>Cart</span>
            {itemCount > 0 && (
              <span className={`absolute -top-2 -right-2 bg-kowhai-400 text-forest-950 text-[11px] font-bold w-6 h-6 rounded-full flex items-center justify-center ring-2 ring-cream ${pulse ? 'pulse' : ''}`}>
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden grain">
        <svg aria-hidden="true" className="absolute -left-12 -bottom-14 w-72 md:w-96 opacity-[0.10] text-forest-900 pointer-events-none" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M30 10 Q45 70 70 95" />
          <path d="M40 30 Q60 35 75 55" />
          <ellipse cx="60" cy="100" rx="10" ry="22" transform="rotate(20 60 100)" />
          <ellipse cx="80" cy="115" rx="10" ry="22" transform="rotate(15 80 115)" />
          <ellipse cx="100" cy="125" rx="10" ry="22" transform="rotate(8 100 125)" />
        </svg>

        <div className="max-w-7xl mx-auto px-6 md:px-10 pt-14 md:pt-20 pb-24 md:pb-32 relative">
          <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-end">
            <div className="md:col-span-7 reveal">
              <div className="flex items-center gap-3 mb-8">
                <span className="block w-10 h-px bg-forest-900/40" />
                <span className="text-[11px] font-semibold tracking-micro uppercase text-forest-900/70">Whole food · Made in Aotearoa</span>
              </div>
              <h1 className="font-display text-[3.4rem] leading-[0.95] md:text-[6.4rem] md:leading-[0.92] text-forest-900 font-medium">
                Breakfast,<br />
                <span className="ink-underline font-display italic font-medium text-forest-800">
                  done properly.
                  <svg viewBox="0 0 220 18" preserveAspectRatio="none">
                    <path d="M2 12 C 40 4, 90 16, 140 8 S 210 4, 218 10" stroke="#E8B73A" strokeWidth="3" fill="none" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>
              <p className="mt-10 max-w-lg text-[17px] leading-[1.65] text-stone-700">
                Whole-food breakfast bars, bound with Mānuka honey instead of syrups.
                Fifteen grams of real protein. Nine grams of sugar, mostly from the fruit.
                A proper start to the day, made in Christchurch.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a href="#products" className="group inline-flex items-center gap-3 bg-forest-900 text-cream font-medium px-7 py-4 rounded-full text-[14px] hover:bg-forest-800 transition-colors">
                  Shop the range
                  <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </a>
                <a href="#story" className="inline-flex items-center gap-2 text-forest-900 font-medium text-[14px] px-2 py-4 underline-offset-[6px] hover:underline decoration-kowhai-500 decoration-2">
                  Why Kōwhai?
                </a>
              </div>
              <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 text-[12px] tracking-wide text-stone-600">
                {['Mānuka-bound', 'No glucose syrups', 'NZ whey, NZ oats', 'Compostable wrap'].map((t) => (
                  <div key={t} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-forest-900" /> {t}
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-5 reveal" style={{ transitionDelay: '100ms' }}>
              <div className="relative">
                <div
                  className="aspect-[4/5] rounded-[28px] overflow-hidden bg-cream-200 shadow-[0_25px_60px_-25px_rgba(15,38,24,0.35)] hero-crop"
                  role="img"
                  aria-label="Kōwhai bar with fresh feijoa, almonds, and Mānuka honey"
                />
                <div className="absolute -left-6 -bottom-6 md:-left-10 md:-bottom-10 w-28 h-28 md:w-36 md:h-36 rounded-full bg-cream shadow-lg flex flex-col items-center justify-center text-center p-3 ring-1 ring-forest-900/10 -rotate-[8deg]">
                  <span className="font-display italic text-forest-900 text-[14px] md:text-[15px] leading-tight">Whole-food</span>
                  <span className="font-display italic text-forest-900 text-[14px] md:text-[15px] leading-tight">first.</span>
                  <span className="mt-2 w-6 h-px bg-kowhai-500" />
                  <span className="mt-2 text-[9px] tracking-micro font-semibold text-forest-900/70">EST. AOTEAROA</span>
                </div>
                <div className="hidden md:flex absolute -right-6 top-10 bg-forest-900 text-cream rounded-2xl px-4 py-3 shadow-xl items-center gap-3 rotate-[3deg]">
                  <span className="font-display text-2xl text-kowhai-400 leading-none">15g</span>
                  <div className="text-[10px] leading-tight tracking-wide">
                    PROTEIN<br />per bar
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Marquee */}
        <div className="relative bg-cream-200 border-y border-stone-900/10 overflow-hidden">
          <div className="flex marquee-track whitespace-nowrap py-4 text-forest-900/80 font-display italic text-[18px] md:text-[20px]">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-12 pr-12" aria-hidden={dup === 1}>
                <span>Breakfast, done properly.</span>
                <span className="text-kowhai-500">✿</span>
                <span>Bound with Mānuka honey.</span>
                <span className="text-kowhai-500">✿</span>
                <span>Six bars to a box.</span>
                <span className="text-kowhai-500">✿</span>
                <span>Made in Christchurch.</span>
                <span className="text-kowhai-500">✿</span>
                <span>Nine grams of sugar — mostly fruit.</span>
                <span className="text-kowhai-500">✿</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="relative py-24 md:py-32 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
            <div className="reveal">
              <div className="flex items-center gap-3 mb-5">
                <span className="block w-8 h-px bg-forest-900/40" />
                <span className="text-[11px] font-semibold tracking-micro uppercase text-forest-900/70">The Range</span>
              </div>
              <h2 className="font-display text-5xl md:text-6xl text-forest-900 font-medium leading-[0.98]">
                Three flavours.<br />
                <span className="font-display italic">Grown right here.</span>
              </h2>
            </div>
            <p className="reveal md:max-w-xs text-stone-600 text-[15px] leading-relaxed">
              Each box holds six 60-gram bars. Three-sixty grams of breakfast,
              sealed in a wrapper that goes in the compost.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-7">
            {products.map((p, i) => (
              <article
                key={p.id}
                className="product-card group reveal relative bg-cream-100 rounded-[24px] overflow-hidden border border-stone-900/5 hover:shadow-[0_30px_60px_-30px_rgba(15,38,24,0.4)]"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className={`relative aspect-[4/5] overflow-hidden bg-gradient-to-b ${p.bgFrom} ${p.bgTo}`}>
                  <img
                    src={p.img}
                    alt={`${p.name} box`}
                    className="pack-img pack-zoom absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-cream/90 backdrop-blur-sm rounded-full px-3 py-1 text-[10px] font-semibold tracking-micro uppercase text-forest-900 whitespace-nowrap">
                    {p.index} · {p.tone}
                  </div>
                </div>
                <div className="p-7 pt-6 flex flex-col">
                  <h3 className="font-display text-[26px] leading-[1.05] text-forest-900 font-medium mb-2">{p.name}</h3>
                  <p className="font-display italic text-stone-600 text-[15px] leading-snug mb-6">{p.sub}</p>
                  <div className="flex items-center justify-between pt-5 border-t border-stone-900/10">
                    <div>
                      <div className="font-display text-2xl text-forest-900">${p.price}</div>
                      <div className="text-[11px] text-stone-500 tracking-wide">6 × 60g · 360g net</div>
                    </div>
                    <button
                      onClick={() => addToCart(p.id)}
                      className="group/btn inline-flex items-center gap-2 bg-forest-900 text-cream text-[13px] font-medium px-5 py-3 rounded-full hover:bg-forest-800 transition-colors"
                    >
                      <span>{cart[p.id] ? `In cart (${cart[p.id]})` : 'Add'}</span>
                      <span className="inline-block transition-transform group-hover/btn:translate-x-0.5">+</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-10 text-center text-[13px] text-stone-500 tracking-wide">
            Free shipping over $50 · Subscribe and save 10% · Cancel anytime
          </p>
        </div>
      </section>

      {/* Promise band */}
      <section className="relative bg-forest-950 text-cream py-20 md:py-24 px-6 md:px-10 grain grain-dark">
        <div className="max-w-6xl mx-auto">
          <p className="text-[11px] tracking-micro uppercase text-kowhai-400 font-semibold mb-10 text-center">Our promise</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-6 text-center">
            {[
              { stat: '15g', label: 'Protein per bar' },
              { stat: '9g', label: 'Sugar · from fruit + honey' },
              { stat: '6×', label: '60g bars per box' },
              { stat: '0', label: 'Glucose syrups, ever' },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display text-5xl md:text-6xl text-kowhai-400 font-medium">{s.stat}</div>
                <div className="mt-2 text-cream/70 text-[12px] tracking-wide uppercase">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section id="story" className="relative py-24 md:py-32 px-6 md:px-10 bg-cream-100 grain grain-light">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 md:gap-16 items-center">
          <div className="md:col-span-5 reveal">
            <div className="relative">
              <div className="aspect-square rounded-full overflow-hidden bg-cream ring-1 ring-stone-900/10">
                <img src="/images/img-04.png" alt="Kōwhai mountain badge" className="w-full h-full object-cover" />
              </div>
              <svg viewBox="0 0 200 200" className="absolute -top-4 -right-4 w-28 h-28 md:w-32 md:h-32 text-forest-900/70" style={{ animation: 'spin 40s linear infinite' }}>
                <defs>
                  <path id="circ" d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0" />
                </defs>
                <text fontFamily="Inter" fontSize="11" fontWeight="600" letterSpacing="3" fill="currentColor">
                  <textPath href="#circ" startOffset="0">MADE IN AOTEAROA · BREAKFAST DONE PROPERLY · </textPath>
                </text>
              </svg>
            </div>
          </div>
          <div className="md:col-span-7 reveal" style={{ transitionDelay: '100ms' }}>
            <div className="flex items-center gap-3 mb-5">
              <span className="block w-8 h-px bg-forest-900/40" />
              <span className="text-[11px] font-semibold tracking-micro uppercase text-forest-900/70">Our story</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl text-forest-900 font-medium leading-[1.02]">
              Named for the first<br />
              <span className="font-display italic">sign of spring.</span>
            </h2>
            <p className="mt-7 text-stone-700 text-[16.5px] leading-[1.7] max-w-prose">
              Kōwhai trees flower bright yellow in early spring — a sign things are starting,
              the days are getting longer, life is moving again. We named our bars after them
              because that's how a proper breakfast should feel.
            </p>
            <p className="mt-5 text-stone-700 text-[16.5px] leading-[1.7] max-w-prose">
              Every bar is made in Aotearoa with whole oats, real fruit, NZ whey, and a bind
              of Mānuka honey instead of glucose syrups. No artificial anything. A wrapper
              that breaks down. A carton that recycles.
            </p>
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl">
              {[
                { k: 'Oats', v: 'Canterbury Plains' },
                { k: 'Whey', v: 'Taranaki' },
                { k: 'Honey', v: 'Marlborough' },
                { k: 'Fruit', v: 'Bay of Plenty' },
              ].map((s) => (
                <div key={s.k} className="text-[12px]">
                  <div className="font-display italic text-forest-900 text-base mb-1">{s.k}</div>
                  <div className="text-stone-500">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stockists */}
      <section id="stockists" className="py-24 md:py-32 px-6 md:px-10 bg-cream-200">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14 reveal">
            <div className="flex items-center justify-center gap-3 mb-5">
              <span className="block w-8 h-px bg-forest-900/40" />
              <span className="text-[11px] font-semibold tracking-micro uppercase text-forest-900/70">Where to find us</span>
              <span className="block w-8 h-px bg-forest-900/40" />
            </div>
            <h2 className="font-display text-4xl md:text-5xl text-forest-900 font-medium leading-tight">
              Stocked nationwide.
            </h2>
            <p className="mt-4 text-stone-600 max-w-md mx-auto text-[15px]">
              On shelves at the good ones — and a doorstep away if you'd rather we send a box straight to you.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 reveal">
            {[
              { name: 'New World', region: 'North & South Island' },
              { name: 'Commonsense Organics', region: 'Wellington area' },
              { name: 'Farro Fresh', region: 'Auckland' },
            ].map((s) => (
              <div key={s.name} className="bg-cream rounded-2xl border border-stone-900/10 p-6 text-center hover:border-forest-900/30 transition-colors">
                <div className="font-display text-xl text-forest-900 leading-tight">{s.name}</div>
                <div className="text-[11px] tracking-wide uppercase text-stone-500 mt-1">{s.region}</div>
              </div>
            ))}
            <a href="#contact" className="bg-forest-900 text-cream rounded-2xl p-6 text-center hover:bg-forest-800 transition-colors group block">
              <div className="font-display italic text-xl leading-tight">kowhaifoods.co.nz</div>
              <div className="text-[11px] tracking-wide uppercase text-kowhai-400 mt-1 inline-flex items-center gap-1">
                Order direct <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section id="contact" className="bg-forest-900 text-cream py-20 md:py-24 px-6 md:px-10 deckle-bottom">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-5xl leading-tight font-medium">
            A proper breakfast,<br />
            <span className="font-display italic text-kowhai-400">delivered to your door.</span>
          </h2>
          <p className="mt-5 text-cream/75 max-w-md mx-auto text-[15px]">
            Subscribe and we'll send you a box every four weeks. Skip, pause, change flavours — whenever.
          </p>
          <form
            className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            onSubmit={(e) => {
              e.preventDefault()
              alert("Thanks — we'll be in touch.")
            }}
          >
            <input
              type="email"
              required
              placeholder="your@email.co.nz"
              className="flex-1 px-5 py-4 rounded-full bg-forest-800 border border-forest-700 text-cream placeholder:text-cream/40 focus:outline-none focus:ring-2 focus:ring-kowhai-400 text-[14px]"
            />
            <button type="submit" className="bg-kowhai-400 text-forest-950 font-semibold text-[14px] px-7 py-4 rounded-full hover:bg-kowhai-500 transition-colors">
              Keep me posted
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-forest-950 text-cream/70 pt-16 pb-10 px-6 md:px-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10 text-[13px]">
          <div className="md:col-span-2">
            <div className="font-display text-cream text-4xl tracking-tight">
              <span className="italic">kōwhai</span>
              <span className="text-kowhai-400">.</span>
            </div>
            <p className="mt-5 max-w-sm text-cream/60 leading-relaxed">
              Whole-food breakfast bars made in Christchurch, Aotearoa. Bound with Mānuka honey.
              Wrapped in something that goes in the compost.
            </p>
          </div>
          <div>
            <div className="text-cream font-semibold tracking-wide text-[12px] uppercase mb-3">Shop</div>
            <ul className="space-y-2">
              <li><a href="#products" className="hover:text-cream transition-colors">All bars</a></li>
              <li><a href="#products" className="hover:text-cream transition-colors">Subscribe</a></li>
              <li><a href="#stockists" className="hover:text-cream transition-colors">Find a stockist</a></li>
            </ul>
          </div>
          <div>
            <div className="text-cream font-semibold tracking-wide text-[12px] uppercase mb-3">Kōwhai</div>
            <ul className="space-y-2">
              <li><a href="#story" className="hover:text-cream transition-colors">Our story</a></li>
              <li><a href="#contact" className="hover:text-cream transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-cream transition-colors">Wholesale</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-14 pt-6 border-t border-cream/10 flex flex-col md:flex-row md:justify-between gap-3 text-[12px] text-cream/40">
          <div>© 2026 Kōwhai Foods Ltd · Made in Christchurch, Aotearoa</div>
          <div>kia.ora@kowhaifoods.co.nz</div>
        </div>
      </footer>

      {/* Cart drawer */}
      <div
        className={`overlay fixed inset-0 z-40 bg-forest-950/40 ${cartOpen ? 'open' : ''}`}
        onClick={() => setCartOpen(false)}
      />
      <aside className={`drawer fixed top-0 right-0 z-50 h-full w-full max-w-md bg-cream shadow-[0_0_60px_rgba(0,0,0,0.2)] flex flex-col ${cartOpen ? 'open' : ''}`}>
        <div className="px-6 py-5 border-b border-stone-900/10 flex items-center justify-between">
          <div>
            <div className="text-[10px] tracking-micro uppercase text-forest-900/60 font-semibold">Your basket</div>
            <h3 className="font-display text-2xl text-forest-900 leading-tight">A proper start.</h3>
          </div>
          <button onClick={() => setCartOpen(false)} className="w-9 h-9 rounded-full hover:bg-stone-900/5 flex items-center justify-center text-stone-500 hover:text-forest-900 text-2xl leading-none">×</button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3">
          {itemCount === 0 ? (
            <p className="text-stone-500 text-center py-16 font-display italic">
              Your basket is empty.<br />Pick a flavour →
            </p>
          ) : (
            Object.entries(cart).map(([id, qty]) => {
              const p = products.find((x) => x.id === (id as ProductId))
              if (!p || !qty) return null
              return (
                <div key={id} className="flex gap-3 items-center bg-cream-100 rounded-2xl p-3 border border-stone-900/5">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-cream-200 flex-shrink-0">
                    <img src={p.img} alt={p.name} className="w-full h-full object-cover pack-zoom" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-forest-900 text-[15px] leading-tight">{p.name}</p>
                    <p className="text-[12px] text-stone-500 mt-1">${p.price} × {qty} = ${p.price * qty}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => removeOne(p.id)} className="w-7 h-7 rounded-full bg-cream border border-stone-900/10 text-forest-900 hover:bg-cream-200 transition-colors">−</button>
                      <span className="text-[13px] w-5 text-center font-semibold">{qty}</span>
                      <button onClick={() => addToCart(p.id)} className="w-7 h-7 rounded-full bg-cream border border-stone-900/10 text-forest-900 hover:bg-cream-200 transition-colors">+</button>
                    </div>
                    <button onClick={() => clearItem(p.id)} className="text-[11px] text-stone-400 hover:text-red-700 transition-colors">remove</button>
                  </div>
                </div>
              )
            })
          )}
        </div>
        {itemCount > 0 && (
          <div className="px-6 py-5 border-t border-stone-900/10 bg-cream-100 space-y-3">
            <div className="flex justify-between text-sm text-stone-600">
              <span>Subtotal</span><span>${subtotal}</span>
            </div>
            <div className="flex justify-between text-sm text-stone-600">
              <span>Shipping {freeShip && <span className="text-forest-700 text-[11px] font-semibold ml-1">free</span>}</span>
              <span>${shipping}</span>
            </div>
            <div className="text-[11px] text-stone-500">
              <div className="flex justify-between mb-1.5">
                <span>{freeShip ? '🌿 You qualify for free shipping.' : `Add $${shipRemaining} more for free shipping`}</span>
              </div>
              <div className="h-1 bg-stone-200 rounded-full overflow-hidden">
                <div className="h-full bg-kowhai-500 transition-all" style={{ width: `${shipPct}%` }} />
              </div>
            </div>
            <div className="flex justify-between font-display text-2xl text-forest-900 pt-3 border-t border-stone-900/10">
              <span>Total</span><span>${total}</span>
            </div>
            <button
              onClick={() => { setCartOpen(false); setCheckoutOpen(true) }}
              className="w-full bg-forest-900 text-cream font-semibold py-4 rounded-full hover:bg-forest-800 transition-colors text-[14px]"
            >
              Checkout →
            </button>
          </div>
        )}
      </aside>

      {/* Checkout */}
      <div
        className={`overlay fixed inset-0 z-50 bg-forest-950/55 flex items-center justify-center p-4 ${checkoutOpen ? 'open' : ''}`}
        onClick={(e) => { if (e.target === e.currentTarget) setCheckoutOpen(false) }}
      >
        <div className={`modal bg-cream rounded-3xl w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto ${checkoutOpen ? 'open' : ''}`}>
          <div className="px-7 py-5 border-b border-stone-900/10 flex items-center justify-between sticky top-0 bg-cream rounded-t-3xl">
            <div>
              <div className="text-[10px] tracking-micro uppercase text-forest-900/60 font-semibold">Checkout</div>
              <h3 className="font-display text-2xl text-forest-900 leading-tight">Almost there.</h3>
            </div>
            <button onClick={() => setCheckoutOpen(false)} className="w-9 h-9 rounded-full hover:bg-stone-900/5 flex items-center justify-center text-stone-500 hover:text-forest-900 text-2xl leading-none">×</button>
          </div>
          <form
            className="px-7 py-6 space-y-3"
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
              <input required name="firstName" placeholder="First name" className="px-4 py-3 rounded-xl border border-stone-300 bg-white text-[14px] focus:outline-none focus:ring-2 focus:ring-forest-700" />
              <input required name="lastName" placeholder="Last name" className="px-4 py-3 rounded-xl border border-stone-300 bg-white text-[14px] focus:outline-none focus:ring-2 focus:ring-forest-700" />
            </div>
            <input required name="email" type="email" placeholder="Email" className="w-full px-4 py-3 rounded-xl border border-stone-300 bg-white text-[14px] focus:outline-none focus:ring-2 focus:ring-forest-700" />
            <input required name="address" placeholder="Street address" className="w-full px-4 py-3 rounded-xl border border-stone-300 bg-white text-[14px] focus:outline-none focus:ring-2 focus:ring-forest-700" />
            <div className="grid grid-cols-2 gap-3">
              <input required name="city" placeholder="City" className="px-4 py-3 rounded-xl border border-stone-300 bg-white text-[14px] focus:outline-none focus:ring-2 focus:ring-forest-700" />
              <input required name="postcode" placeholder="Postcode" className="px-4 py-3 rounded-xl border border-stone-300 bg-white text-[14px] focus:outline-none focus:ring-2 focus:ring-forest-700" />
            </div>
            <input required name="card" placeholder="Card number (demo — any digits)" inputMode="numeric" className="w-full px-4 py-3 rounded-xl border border-stone-300 bg-white text-[14px] focus:outline-none focus:ring-2 focus:ring-forest-700" />
            <div className="flex justify-between font-display text-2xl text-forest-900 pt-4 border-t border-stone-900/10 mt-2">
              <span>Total</span><span>${total}</span>
            </div>
            <button type="submit" className="w-full bg-forest-900 text-cream font-semibold py-4 rounded-full hover:bg-forest-800 transition-colors text-[14px]">
              Place order
            </button>
            <p className="text-[11px] text-stone-400 text-center">Demo storefront. No real payment is taken.</p>
          </form>
        </div>
      </div>

      {/* Confirmation */}
      <div
        className={`overlay fixed inset-0 z-50 bg-forest-950/55 flex items-center justify-center p-4 ${confirmation ? 'open' : ''}`}
        onClick={(e) => { if (e.target === e.currentTarget) setConfirmation(null) }}
      >
        <div className={`modal bg-cream rounded-3xl w-full max-w-md shadow-2xl p-9 text-center ${confirmation ? 'open' : ''}`}>
          <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-kowhai-400 flex items-center justify-center">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0F2618" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12l5 5L20 7" />
            </svg>
          </div>
          <h3 className="font-display text-3xl text-forest-900 leading-tight">
            Kia ora —<br /><span className="italic">order placed.</span>
          </h3>
          <p className="mt-4 text-stone-600 text-[14px]">
            We've sent a confirmation to <span className="font-semibold text-forest-900">{confirmation?.email}</span>.
          </p>
          <p className="mt-2 text-[13px] text-stone-500">
            Order ref <span className="font-mono text-forest-900">{confirmation?.ref}</span> · Total <span className="font-semibold text-forest-900">${confirmation?.total}</span>
          </p>
          <button
            onClick={() => setConfirmation(null)}
            className="mt-7 bg-forest-900 text-cream font-semibold px-6 py-3 rounded-full hover:bg-forest-800 transition-colors text-[14px]"
          >
            Keep shopping
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
