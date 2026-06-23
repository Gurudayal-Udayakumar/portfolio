import { useScrollReveal } from '../hooks/useScrollReveal';
import './Hero.css';

// Real code fragments from the actual stack — mixed Liquid, JS, filenames
const BASE_CODE_LINES = [
  '{% if product.available %} {{ product.title }} {% endif %}                  cart-drawer.js   pub.subscribe("cart:open", callback)   const [cart, setCart] = useState([])   GridBanner.liquid   {% schema %}   {{ section.settings.heading }}',
  'useEffect(() => { fetchProducts() }, [])        mongoose.connect(MONGO_URI)   app.use(express.json())   <Order status="pending" />   Order.js   visible_if: "eq"   product.tags contains "featured"',
  '{% for block in section.blocks %}   {{ block.settings.image }}   {% endfor %}            const handleSubmit = async (e) => {   e.preventDefault()   await fetch("/api/orders", { method: "POST" })   }',
  'cart-drawer.js   const updateQuantity = (id, qty) => { publish("cart:update") }               {% if section.settings.show_banner %}   <GridBanner columns={3} />   mongoose.model("Order", orderSchema)',
  '{{ product.price | money }}   pub.subscribe("cart:open")   useEffect(() => { loadCart() }, [])        visible_if   app.use("/api", orderRoutes)   {% schema %}   "name": "Grid Banner"   "tag": "section"',
  'const [cart, setCart] = useState([])   Order.js   {% if product.available %}   product.tags contains "new-arrival"                 const handleSubmit = async () => {}   mongoose.connect(process.env.MONGO_URI)',
  'GridBanner.liquid   {{ section.settings }}   {% for block in section.blocks %}   app.use(express.json())               <Order status="pending" />   cart-drawer.js   pub.subscribe("cart:update")',
  '{% endif %}   visible_if: "eq", "field": "show_overlay"   useEffect(() => { return () => cleanup() }, [])            const router = express.Router()   mongoose.model("Product", productSchema)',
  'pub.subscribe("cart:open", callback)   {{ product.price | money }}   cart-drawer.js   const [cart, setCart] = useState([])                     {% schema %}   GridBanner.liquid   Order.js',
  '{% for block in section.blocks %}   {{ block.type }}   {% endfor %}   app.use("/api", routes)               mongoose.connect(MONGO_URI)   const handleSubmit = async (e) => {}   visible_if',
  'cart-drawer.js   const updateQuantity = (id, qty) => {}   pub.subscribe("cart:update")                  {% if product.available %}   {{ product.title }}   GridBanner.liquid   Order.js',
  'useEffect(() => { fetchOrders() }, [])   mongoose.model("Catering", cateringSchema)   <Order status="confirmed" />                app.use(express.json())   {% schema %}   visible_if: "neq"',
  '{% if section.settings.show_banner %}   {{ section.settings.heading }}   {% endif %}              const [cart, setCart] = useState([])   pub.subscribe("cart:open")   Order.js   cart-drawer.js',
  'GridBanner.liquid   {% for block in section.blocks %}   {{ block.settings.layout }}   {% endfor %}                useEffect(() => { loadProducts() }, [])   mongoose.connect(MONGO_URI)',
  'app.use("/api/orders", orderRoutes)   const handleSubmit = async (e) => { e.preventDefault() }               product.tags contains "bestseller"   visible_if   {% schema %}   cart-drawer.js',
  '{{ product.price | money }}   pub.subscribe("cart:open")   const [cart, setCart] = useState([])              GridBanner.liquid   Order.js   {% if product.available %}   mongoose.model("Order")',
  'cart-drawer.js   useEffect(() => { return () => {} }, [])   app.use(express.json())                {% for block in section.blocks %}   {{ block.settings }}   visible_if   pub.subscribe("cart:update")',
  '{% schema %}   "name": "Grid Banner"   "settings": []   {% endschema %}                const router = express.Router()   mongoose.connect(MONGO_URI)   <Order status="pending" />   Order.js',
  'const [cart, setCart] = useState([])   pub.subscribe("cart:open", callback)   cart-drawer.js              {% if product.available %}   {{ product.title }}   GridBanner.liquid   useEffect(() => {})',
  'app.use("/api", routes)   mongoose.model("Product", schema)   const handleSubmit   {% endif %}               visible_if: "eq"   {{ section.settings }}   Order.js   pub.subscribe("cart:update")',
  '{% for block in section.blocks %}   {{ block.settings.image }}   {% endfor %}            cart-drawer.js   const updateQuantity = (id, qty) => {}   GridBanner.liquid   mongoose.connect(MONGO_URI)',
  'useEffect(() => { fetchProducts() }, [])   <Order status="pending" />   app.use(express.json())                 {% schema %}   visible_if   pub.subscribe("cart:open")   const [cart, setCart]',
  '{{ product.price | money }}   product.tags contains "featured"   cart-drawer.js   Order.js              GridBanner.liquid   {% if section.settings.show_banner %}   mongoose.model("Order")',
  'pub.subscribe("cart:update")   const handleSubmit = async (e) => {}   useEffect(() => {}, [])               {% for block in section.blocks %}   app.use("/api/orders", orderRoutes)   visible_if',
];

// Tile horizontally (4x) to cover ultra-wide monitors, and vertically (4x) to cover very tall viewports
const CODE_LINES = Array(4).fill(
  BASE_CODE_LINES.map(line => `${line}   `.repeat(4))
).flat();

const STATS = [
  { number: '3', label: 'live stores built & customized' },
  { number: '1+ yr', label: 'production Shopify experience' },
  { number: '1', label: 'custom section, 3 deployments' },
];

export default function Hero() {
  const revealRef = useScrollReveal();

  return (
    <section className="hero section-spacing" id="hero">
      {/* Full-bleed code-texture background */}
      <div className="hero__texture" aria-hidden="true">
        <div className="hero__texture-lines">
          {CODE_LINES.map((line, i) => (
            <span
              key={i}
              className="hero__texture-line"
              style={{ '--line-offset': `${(i % 5) * -60}px` }}
            >
              {line}
            </span>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="hero__inner" ref={revealRef}>
          {/* Left column: existing content */}
          <div className="hero__content">
            <h1 className="hero__name reveal">Gurudayal U</h1>
            <p className="hero__title reveal">
              Shopify Developer <span className="accent">&amp;</span> MERN Stack Developer
            </p>
            <p className="hero__statement reveal">
              Customizing live Shopify stores with schema-driven sections and 
              Liquid logic by day — building full-stack MERN applications 
              from scratch by night.
            </p>
            <div className="hero__links reveal">
              <a
                href="https://github.com/Gurudayal-Udayakumar"
                target="_blank"
                rel="noopener noreferrer"
                className="hero__link"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
                GitHub
              </a>
              <span className="hero__link-sep" />
              <a
                href="https://www.linkedin.com/in/gurudayal-u-6a4481264"
                target="_blank"
                rel="noopener noreferrer"
                className="hero__link"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                LinkedIn
              </a>
              <span className="hero__link-sep" />
              <a
                href="mailto:gurudayaluday2003@gmail.com"
                className="hero__link"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                Email
              </a>
              <span className="hero__link-sep" />
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hero__link hero__link--resume"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
                Resume
              </a>
            </div>
          </div>

          {/* Right column: floating stats */}
          <div className="hero__stats reveal">
            {STATS.map(({ number, label }) => (
              <div key={label} className="hero__stat">
                <span className="hero__stat-number">{number}</span>
                <span className="hero__stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
