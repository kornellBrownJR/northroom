import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  categories,
  products,
  type Category,
  type Product,
} from './data/products'
import { amazonProductUrl } from './lib/amazon'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
}

const PLACEHOLDER =
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="675" viewBox="0 0 900 675"><rect fill="#0c100e" width="900" height="675"/><text x="50%" y="50%" fill="#6f8a76" font-family="Georgia,serif" font-size="28" text-anchor="middle" dominant-baseline="middle">Northroom</text></svg>`,
  )

function ProductImage({
  src,
  alt,
  width,
  height,
  className,
}: {
  src: string
  alt: string
  width: number
  height: number
  className?: string
}) {
  const [failed, setFailed] = useState(false)
  return (
    <img
      className={className}
      src={failed ? PLACEHOLDER : src}
      alt={alt}
      loading="lazy"
      width={width}
      height={height}
      onError={() => setFailed(true)}
    />
  )
}

function App() {
  const [filter, setFilter] = useState<Category>('all')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Product | null>(null)
  const reduceMotion = useReducedMotion()

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter((product) => {
      const inCategory = filter === 'all' || product.category === filter
      if (!inCategory) return false
      if (!q) return true
      return (
        product.name.toLowerCase().includes(q) ||
        product.blurb.toLowerCase().includes(q) ||
        product.category.includes(q)
      )
    })
  }, [filter, query])

  useEffect(() => {
    if (!selected) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [selected])

  const motionProps = reduceMotion
    ? {}
    : {
        initial: 'hidden' as const,
        whileInView: 'show' as const,
        viewport: { once: true, amount: 0.2 },
        variants: fadeUp,
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
      }

  return (
    <div className="site">
      <div className="grain" aria-hidden="true" />

      <header className="hero" id="top">
        <nav className="nav" aria-label="Primary">
          <a className="brand" href="#top">
            North<span>room</span>
          </a>
          <div className="nav-links">
            <a href="#shop">Shop</a>
            <a href="#method">How it works</a>
            <a href="#about">About</a>
            <a className="nav-cta" href="#shop">
              Browse picks
            </a>
          </div>
        </nav>

        <div className="hero-media" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2000&q=80"
            alt=""
            width={2000}
            height={1333}
          />
          <div className="hero-veil" />
        </div>

        <div className="hero-content">
          <motion.h1
            className="hero-brand"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            Northroom
            <span>Chosen things.</span>
          </motion.h1>
          <motion.p
            className="hero-lead"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            A quiet storefront for Amazon finds worth keeping — kitchen, desk,
            and home, edited down to what earns its place.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <a className="btn btn-primary" href="#shop">
              Shop the edit
            </a>
            <a className="btn btn-ghost" href="#method">
              How shopping works
            </a>
          </motion.div>
        </div>
      </header>

      <main>
        <section className="section shop" id="shop" aria-labelledby="shop-title">
          <motion.div className="section-head" {...motionProps}>
            <p className="section-kicker">The edit</p>
            <h2 className="section-title" id="shop-title">
              Twelve picks, no filler
            </h2>
            <p className="section-copy">
              Browse here, buy on Amazon. Every item opens the product page so
              you get current pricing, reviews, and fast shipping.
            </p>
          </motion.div>

          <div className="shop-controls">
            <label className="search">
              <span className="sr-only">Search products</span>
              <input
                type="search"
                placeholder="Search the edit…"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                autoComplete="off"
              />
            </label>

            <div className="filters" role="group" aria-label="Filter by category">
              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  className="filter-chip"
                  aria-pressed={filter === category.id}
                  onClick={() => setFilter(category.id)}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          {visible.length === 0 ? (
            <p className="empty-state" role="status">
              No picks match that search. Try another word or clear the filter.
            </p>
          ) : (
            <div className="product-grid">
              {visible.map((product, index) => (
                <motion.article
                  key={product.id}
                  className="product"
                  {...(reduceMotion
                    ? {}
                    : {
                        initial: { opacity: 0, y: 22 },
                        whileInView: { opacity: 1, y: 0 },
                        viewport: { once: true, amount: 0.15 },
                        transition: {
                          duration: 0.45,
                          delay: Math.min(index * 0.04, 0.28),
                          ease: [0.22, 1, 0.36, 1],
                        },
                      })}
                >
                  <button
                    type="button"
                    className="product-hit"
                    onClick={() => setSelected(product)}
                    aria-label={`Open details for ${product.name}`}
                  >
                    <div className="product-media">
                      <ProductImage
                        src={product.image}
                        alt={product.imageAlt}
                        width={900}
                        height={675}
                      />
                      {product.badge ? (
                        <span className="product-badge">{product.badge}</span>
                      ) : null}
                    </div>
                    <div className="product-body">
                      <h3 className="product-name">{product.name}</h3>
                      <p className="product-blurb">{product.blurb}</p>
                    </div>
                  </button>
                  <div className="product-meta">
                    <span className="product-price">{product.priceLabel}</span>
                    <a
                      className="product-buy"
                      href={amazonProductUrl(product.asin)}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                    >
                      View on Amazon
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </section>

        <section
          className="section method"
          id="method"
          aria-labelledby="method-title"
        >
          <motion.div className="section-head" {...motionProps}>
            <p className="section-kicker">Simple path</p>
            <h2 className="section-title" id="method-title">
              How shopping works
            </h2>
            <p className="section-copy">
              Northroom is editorial — we shortlist, you decide. Checkout,
              payment, and delivery stay with Amazon.
            </p>
          </motion.div>

          <div className="method-grid">
            {[
              {
                n: '01',
                title: 'Find a pick',
                body: 'Search or filter by kitchen, desk, home, or care — each item earns its slot.',
              },
              {
                n: '02',
                title: 'Open on Amazon',
                body: 'One tap takes you to the live listing with current price, stock, and reviews.',
              },
              {
                n: '03',
                title: 'Buy with confidence',
                body: 'Use your Amazon account for Prime shipping, returns, and order tracking.',
              },
            ].map((item) => (
              <motion.div key={item.n} className="method-item" {...motionProps}>
                <span className="method-num">{item.n}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="section earn" id="about" aria-labelledby="about-title">
          <div className="earn-panel">
            <motion.div {...motionProps}>
              <p className="section-kicker">The shop</p>
              <h2 className="section-title" id="about-title">
                Edited for everyday living
              </h2>
              <p className="section-copy">
                We keep the catalog small on purpose. Durable tools, calm
                materials, and pieces that work hard without asking for
                attention — then we send you to Amazon for the purchase.
              </p>
              <ul className="earn-list">
                <li>Independent picks, not an endless marketplace scroll.</li>
                <li>
                  Prices shown here are guides; Amazon always has the live
                  number.
                </li>
                <li>
                  As an Amazon Associate, we may earn from qualifying purchases.
                </li>
              </ul>
            </motion.div>

            <motion.div className="earn-visual" {...motionProps}>
              <ProductImage
                src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80"
                alt="Bright kitchen workspace with tools on the counter"
                width={1200}
                height={800}
              />
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-top">
          <a className="brand" href="#top">
            North<span>room</span>
          </a>
          <p className="disclosure">
            Affiliate disclosure: As an Amazon Associate, Northroom may earn
            from qualifying purchases. Product names, prices, and availability
            are shown for guidance and may change on Amazon. This site is an
            independent editorial storefront and is not affiliated with Amazon
            beyond the Associates program.
          </p>
        </div>
        <div className="footer-meta">
          <span>© {new Date().getFullYear()} Northroom</span>
          <span>Fulfilled by Amazon · Curated here</span>
        </div>
      </footer>

      <AnimatePresence>
        {selected ? (
          <motion.div
            className="drawer-root"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <button
              type="button"
              className="drawer-backdrop"
              aria-label="Close product details"
              onClick={() => setSelected(null)}
            />
            <motion.aside
              className="drawer"
              role="dialog"
              aria-modal="true"
              aria-labelledby="drawer-title"
              initial={reduceMotion ? false : { x: '100%' }}
              animate={{ x: 0 }}
              exit={reduceMotion ? undefined : { x: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                className="drawer-close"
                aria-label="Close product details"
                onClick={() => setSelected(null)}
              >
                Close
              </button>
              <div className="drawer-media">
                <ProductImage
                  src={selected.image}
                  alt={selected.imageAlt}
                  width={900}
                  height={675}
                />
              </div>
              <div className="drawer-body">
                {selected.badge ? (
                  <p className="section-kicker">{selected.badge}</p>
                ) : null}
                <h2 className="drawer-title" id="drawer-title">
                  {selected.name}
                </h2>
                <p className="drawer-copy">{selected.blurb}</p>
                <p className="product-price">{selected.priceLabel} on Amazon</p>
                <div className="drawer-actions">
                  <a
                    className="btn btn-primary"
                    href={amazonProductUrl(selected.asin)}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                  >
                    Buy on Amazon
                  </a>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => setSelected(null)}
                  >
                    Keep browsing
                  </button>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

export default App
