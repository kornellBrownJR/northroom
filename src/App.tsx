import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { categories, products, type Category } from './data/products'
import { amazonProductUrl } from './lib/amazon'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
}

function App() {
  const [filter, setFilter] = useState<Category>('all')
  const reduceMotion = useReducedMotion()

  const visible = useMemo(
    () =>
      filter === 'all'
        ? products
        : products.filter((product) => product.category === filter),
    [filter],
  )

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
                <div className="product-media">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    loading="lazy"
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
                </div>
              </motion.article>
            ))}
          </div>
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
                body: 'Filter the edit by kitchen, desk, home, or care — each item earns its slot.',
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
                <li>Prices shown here are guides; Amazon always has the live number.</li>
                <li>As an Amazon Associate, we may earn from qualifying purchases.</li>
              </ul>
            </motion.div>

            <motion.div className="earn-visual" {...motionProps}>
              <img
                src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80"
                alt="Bright kitchen workspace with tools on the counter"
                width={1200}
                height={800}
                loading="lazy"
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
    </div>
  )
}

export default App
