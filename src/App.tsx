import { useEffect, useMemo, useState } from 'react'
import './App.css'

type Product = {
  id: string
  name: string
  sub: string
  img: string
  accent: string
  price: number
}

const products: Product[] = [
  {
    id: 'feijoa',
    name: 'Feijoa & Toasted Coconut',
    sub: 'A taste of the NZ summer',
    img: '/images/img-05.png',
    accent: 'bg-emerald-50 border-emerald-200',
    price: 29,
  },
  {
    id: 'kumara',
    name: 'Kūmara, Mānuka Honey & Toasted Almond',
    sub: 'Warming, earthy, Aotearoa through and through',
    img: '/images/img-02.png',
    accent: 'bg-amber-50 border-amber-200',
    price: 29,
  },
  {
    id: 'blackcurrant',
    name: 'Blackcurrant, Macadamia & Dark Chocolate',
    sub: 'Tart, rich and grown-up',
    img: '/images/img-01.png',
    accent: 'bg-stone-50 border-stone-200',
    price: 29,
  },
]

type Cart = Record<string, number>

const CART_KEY = 'kowhai-cart-v1'

function App() {
  const [cart, setCart] = useState<Cart>({})
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [confirmation, setConfirmation] = useState<{ ref: string; total: number; email: string } | null>(null)

  useEffect(() => {
    const raw = localStorage.getItem(CART_KEY)
    if (raw) {
      try { setCart(JSON.parse(raw)) } catch { /* ignore */ }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
  }, [cart])

  const addToCart = (id: string) => {
    setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }))
    setCartOpen(true)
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
      <nav className="flex items-center justify-between px-8 py-5 border-b border-stone-200 bg-[#FBF7EE]/90 backdrop-blur sticky top-0 z-20">
        <a href="#top" className="flex items-center">
          <img src="/images/img-03.png" alt="kōwhai" className="h-10 w-auto" />
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600">
          <a href="#products" className="hover:text-emerald-900 transition-colors">Bars</a>
          <a href="#about" className="hover:text-emerald-900 transition-colors">Our Story</a>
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
      <section id="top" className="px-8 py-20 md:py-28">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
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
                href="#about"
                className="border-2 border-emerald-900 text-emerald-900 font-semibold px-7 py-4 rounded-full text-sm hover:bg-emerald-900 hover:text-white transition-colors text-center"
              >
                Why Kōwhai?
              </a>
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
      <section className="bg-emerald-900 py-10 px-8">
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

      {/* Products */}
      <section id="products" className="py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-emerald-700 text-xs font-bold tracking-widest uppercase mb-3">The Range</p>
            <h2 className="text-4xl md:text-5xl font-black text-emerald-950 mb-3">Three flavours.<br />Grown right here.</h2>
            <p className="text-stone-500 text-lg mt-4">Each box: 6 × 60g bars, 360g net.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {products.map((p) => (
              <div key={p.id} className={`border rounded-3xl overflow-hidden ${p.accent} flex flex-col transition-transform hover:-translate-y-1`}>
                <div className="aspect-square bg-white overflow-hidden">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-black text-emerald-950 text-xl mb-2 leading-tight">{p.name}</h3>
                  <p className="text-stone-600 text-sm leading-relaxed mb-5 flex-1">{p.sub}</p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-bold text-emerald-950">${p.price}</span>
                    <span className="text-xs text-stone-500">6 × 60g box</span>
                  </div>
                  <button
                    onClick={() => addToCart(p.id)}
                    className="w-full bg-emerald-900 text-white font-semibold py-3 rounded-full hover:bg-emerald-800 transition-colors text-sm"
                  >
                    {cart[p.id] ? `In cart (${cart[p.id]}) — Add another` : 'Add to Cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center text-stone-500 text-sm">
            Free shipping on orders over $50 · Cancel anytime
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-emerald-950 text-white py-24 px-8">
        <div className="max-w-5xl mx-auto grid md:grid-cols-5 gap-12 items-center">
          <div className="md:col-span-2 flex justify-center">
            <img src="/images/img-04.png" alt="Kōwhai badge" className="w-64 h-64 rounded-full bg-[#FBF7EE] p-4" />
          </div>
          <div className="md:col-span-3">
            <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
              Named for the<br /><span className="text-yellow-400 italic">first sign of spring.</span>
            </h2>
            <p className="text-emerald-100 leading-relaxed mb-4">
              Kōwhai trees flower bright yellow in early spring — a sign things are starting,
              the days are getting longer, and life is moving again. We named our breakfast bars
              after them because that's how a proper breakfast should feel.
            </p>
            <p className="text-emerald-200 leading-relaxed mb-8">
              Every bar is made in New Zealand using whole oats, real fruit, NZ whey, and a bind of
              Mānuka honey instead of glucose syrups. No artificial anything. Compostable wrapper.
              Recyclable carton.
            </p>
            <div className="flex flex-wrap gap-3">
              {['NZ-made', 'No syrups', 'Mānuka-bound', 'Compostable wrapper', 'Whole-food first'].map((tag) => (
                <span key={tag} className="bg-emerald-800/60 border border-emerald-700 text-emerald-100 text-xs font-medium px-3 py-1.5 rounded-full">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stockists */}
      <section id="stockists" className="py-24 px-8 bg-[#F3EDDD]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-emerald-700 text-xs font-bold tracking-widest uppercase mb-3">Where to find us</p>
          <h2 className="text-4xl md:text-5xl font-black text-emerald-950 mb-12">Stocked nationwide.</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['New World', 'Commonsense Organics', 'Farro Fresh', 'kowhaifoods.co.nz'].map((store) => (
              <div key={store} className="bg-white border border-stone-200 rounded-2xl p-5 text-sm font-semibold text-emerald-950 shadow-sm">
                {store}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-emerald-950 text-emerald-300 py-10 px-8 text-center text-sm">
        <img src="/images/img-03.png" alt="kōwhai" className="h-10 w-auto mx-auto mb-3 brightness-0 invert opacity-90" />
        <p>Made in Christchurch, Aotearoa · kia.ora@kowhaifoods.co.nz</p>
        <p className="mt-2 text-emerald-500">© 2026 Kōwhai Foods Ltd. All rights reserved.</p>
      </footer>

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
                        <button onClick={() => addToCart(id)} className="w-6 h-6 rounded-full bg-stone-100 text-emerald-900 font-bold">+</button>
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
