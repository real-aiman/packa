import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence, useScroll, useSpring, useInView } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  ArrowUp,
  Star,
  Heart,
  Eye,
  ShoppingBag,
  Leaf,
  Clock,
  ShieldCheck,
  Award,
  Palette,
  Truck,
  Phone,
  Mail,
  MapPin,
  Plus,
  Minus,
  Sparkles,
  Package,
  Box,
  Gem,
  ShoppingCart,
  Shirt,
  Utensils,
  HeartPulse,
  Cpu,
  Store,
  ClipboardList,
  PenTool,
  Layers,
  Factory,
  CheckCircle2,
  Send,
  Wine,
  PlaneTakeoff,
  Loader2,
  AlertCircle,
  Sun,
  Moon,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

/* -------------------------------------------------------------------------- */
/*  GOURMET-KRAFT COLOR SYSTEM — warm, appetizing, artisanal packaging feel   */
/*  Espresso   #1F130B   — headings, footer, dark surfaces                    */
/*  Cocoa-700  #5A331A   — deep brown, borders on dark                        */
/*  Toffee-500 #A8461F   — primary brand (rich caramel)                       */
/*  Honey-Gold #E0A430   — secondary accent (warm amber)                      */
/*  Paprika    #C1341A   — CTA / shipping-label accent (punchy burnt orange)  */
/*  Olive-Sage #3F6B3F   — checkmarks / eco cues                              */
/*  Cream-50   #FBF2DF   — page background (warm buttery cream)               */
/*  Cream-100  #F4E1BE   — section background (toasted cream)                 */
/*  Toffee-200 #E3C594   — borders                                            */
/*  Text-Mute  #7C6440   — muted text                                         */
/*  Text-Soft  #3B2A18   — body text                                          */
/* -------------------------------------------------------------------------- */

/* -------------------------------------------------------------------------- */
/*  TOAST NOTIFICATION SYSTEM — global feedback for cart / newsletter etc.    */
/* -------------------------------------------------------------------------- */

/* -------------------------------------------------------------------------- */
/*  THEME (LIGHT / DARK) — persisted preference, respects system setting      */
/* -------------------------------------------------------------------------- */

const ThemeContext = React.createContext({ theme: "light", toggleTheme: () => {} });

function useTheme() {
  return React.useContext(ThemeContext);
}

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "light";
    const saved = window.localStorage.getItem("vertex-theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("vertex-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
  );
}

const ToastContext = React.createContext(() => {});

function useToast() {
  return React.useContext(ToastContext);
}

function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = "success") => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  };

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div className="fixed top-20 sm:top-24 right-4 z-[200] flex flex-col gap-2 items-end pointer-events-none">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 40, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className={`pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-xl border text-sm font-semibold max-w-xs ${
                t.type === "error"
                  ? "bg-white border-red-200 text-red-600"
                  : "bg-[#1F130B] border-[#2E1B0E] text-white"
              }`}
            >
              {t.type === "error" ? (
                <AlertCircle size={16} className="shrink-0" />
              ) : (
                <CheckCircle2 size={16} className="text-[#7FBF63] shrink-0" />
              )}
              <span>{t.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

/* -------------------------------------------------------------------------- */
/*  QUOTE (CART) CONTEXT — shared "Add to Quote" state across the site        */
/* -------------------------------------------------------------------------- */

const QuoteContext = React.createContext({ items: [], addItem: () => {} });

function useQuote() {
  return React.useContext(QuoteContext);
}

function QuoteProvider({ children }) {
  const [items, setItems] = useState([]);
  const showToast = useToast();

  const addItem = (product) => {
    setItems((prev) => [...prev, { ...product, quoteId: Date.now() + Math.random() }]);
    showToast(`${product.name} added to your quote`, "success");
  };

  return (
    <QuoteContext.Provider value={{ items, addItem, count: items.length }}>
      {children}
    </QuoteContext.Provider>
  );
}

/* -------------------------------------------------------------------------- */
/*  CUSTOM SOCIAL ICONS                                                        */
/* -------------------------------------------------------------------------- */

const FacebookIcon = ({ size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M13.5 21v-7.5h2.5l.4-3H13.5V8.4c0-.87.24-1.46 1.49-1.46H16.5V4.34C16.2 4.3 15.19 4.2 14.02 4.2c-2.44 0-4.11 1.49-4.11 4.22V10.5H7.4v3h2.51V21h3.59Z" />
  </svg>
);

const InstagramIcon = ({ size = 16, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);

const LinkedinIcon = ({ size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M6.94 8.5H3.56V20.5H6.94V8.5ZM5.25 3.5A1.97 1.97 0 1 0 5.25 7.44A1.97 1.97 0 0 0 5.25 3.5ZM20.44 20.5H17.06V14.62C17.06 13.22 17.04 11.42 15.11 11.42C13.15 11.42 12.85 12.94 12.85 14.52V20.5H9.47V8.5H12.72V10.02H12.77C13.23 9.16 14.34 8.25 16 8.25C19.42 8.25 20.44 10.46 20.44 13.63V20.5Z" />
  </svg>
);

const TwitterIcon = ({ size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.9 3H21.6L15.6 9.9L22.7 21H17.2L12.9 14.9L7.9 21H5.2L11.6 13.6L4.8 3H10.4L14.3 8.6L18.9 3ZM17.9 19.3H19.4L9.6 4.6H8L17.9 19.3Z" />
  </svg>
);

const SOCIAL_LINKS = [
  { Icon: FacebookIcon, label: "Facebook" },
  { Icon: InstagramIcon, label: "Instagram" },
  { Icon: LinkedinIcon, label: "LinkedIn" },
  { Icon: TwitterIcon, label: "Twitter / X" },
];

/* -------------------------------------------------------------------------- */
/*  DATA — reworked around crate / overnight / bottle packaging language      */
/* -------------------------------------------------------------------------- */

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products", mega: true },
  { label: "Industries", href: "#industries" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

const MEGA_MENU = [
  { icon: Package, title: "Export Crates", desc: "Freight-grade wooden & corrugated crates" },
  { icon: PlaneTakeoff, title: "Overnight Mailers", desc: "Next-day boxes, drop-tested" },
  { icon: Wine, title: "Bottle & Wine Boxes", desc: "Cell dividers, shock-safe transit" },
  { icon: Gem, title: "Luxury Rigid Boxes", desc: "Magnetic-close premium boxes" },
];

const BRANDS = [
  "Nordholm", "Aurelia", "Kensington", "Vantablack", "Meridian", "Solstice", "Cascade", "Ironwood",
];

const CATEGORIES = [
  {
    title: "Export Crates",
    desc: "Heavy-duty wooden and corrugated crates engineered for international freight.",
    icon: Package,
    img: "https://images.unsplash.com/photo-1647966520051-d4975b0fac7a?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Overnight Mailers",
    desc: "Next-day mailer boxes that survive the belt without slowing the line.",
    icon: PlaneTakeoff,
    img: "https://images.unsplash.com/photo-1618381297523-e6c0ab13a5b2?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Bottle & Wine Boxes",
    desc: "Cushioned cell dividers built to keep glass whole from dock to doorstep.",
    icon: Wine,
    img: "https://images.unsplash.com/photo-1643089766281-0cadd4fc87a7?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Luxury Rigid Boxes",
    desc: "Magnetic closures, foil stamping, and couture-level finishing.",
    icon: Gem,
    img: "https://images.unsplash.com/photo-1566733015703-b89a6389ff18?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Cosmetics",
    desc: "Elevated unboxing for skincare, fragrance, and beauty lines.",
    icon: Sparkles,
    img: "https://images.unsplash.com/photo-1636740599648-ae84f705fc2e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Retail Displays",
    desc: "Shelf-ready packaging designed to convert browsers into buyers.",
    icon: Store,
    img: "https://images.unsplash.com/photo-1624137527136-66e631bdaa0e?q=80&w=1200&auto=format&fit=crop",
  },
];

const PRODUCT_TABS = ["All", "New Arrivals", "Best Seller", "Top Rated"];

const PRODUCTS = [
  { name: "Export Crate — Heavy Duty", price: 96, rating: 4.9, reviews: 128, tag: "Best Seller", img: "https://images.unsplash.com/photo-1647966520051-d4975b0fac7a?q=80&w=800&auto=format&fit=crop" },
  { name: "Overnight Mailer Box", price: 32, rating: 4.8, reviews: 241, tag: "New Arrivals", img: "https://images.unsplash.com/photo-1618381297523-e6c0ab13a5b2?q=80&w=800&auto=format&fit=crop" },
  { name: "Bottle Shipper — 6 Pack", price: 54, rating: 4.9, reviews: 87, tag: "Top Rated", img: "https://images.unsplash.com/photo-1643089766281-0cadd4fc87a7?q=80&w=800&auto=format&fit=crop" },
  { name: "Luxury Magnetic Box", price: 89, rating: 5.0, reviews: 61, tag: "New Arrivals", img: "https://images.unsplash.com/photo-1566733015703-b89a6389ff18?q=80&w=800&auto=format&fit=crop" },
  { name: "Cosmetic Fold Carton", price: 35, rating: 4.7, reviews: 210, tag: "Top Rated", img: "https://images.unsplash.com/photo-1636740599648-ae84f705fc2e?q=80&w=800&auto=format&fit=crop" },
  { name: "Corrugated Shipper", price: 28, rating: 4.6, reviews: 302, tag: "Best Seller", img: "https://images.unsplash.com/photo-1609143739217-01b60dad1c67?q=80&w=800&auto=format&fit=crop" },
  { name: "Retail Display Box", price: 52, rating: 4.7, reviews: 143, tag: "Best Seller", img: "https://images.unsplash.com/photo-1624137527136-66e631bdaa0e?q=80&w=800&auto=format&fit=crop" },
  { name: "Two-Piece Rigid Box", price: 74, rating: 4.8, reviews: 87, tag: "Top Rated", img: "https://images.unsplash.com/photo-1631438414076-16e1c4fb438d?q=80&w=800&auto=format&fit=crop" },
];

const FEATURES = [
  { icon: Award, title: "25+ Years Experience", desc: "Trusted by brands across the globe since day one." },
  { icon: ShieldCheck, title: "Drop-Tested Builds", desc: "Every crate and box passes multi-point transit testing." },
  { icon: Palette, title: "Custom Solutions", desc: "Fully tailored dielines, finishes, and structures." },
  { icon: Sparkles, title: "Pantone Color Matching", desc: "Exact brand colors, every single print run." },
  { icon: Clock, title: "Overnight Turnaround", desc: "Rush production timelines built around your launch." },
  { icon: Leaf, title: "Eco Friendly Materials", desc: "Recyclable, FSC-certified stock as standard." },
];

const STATS = [
  { value: 25, suffix: "+", label: "Years in Business" },
  { value: 4200, suffix: "+", label: "Brands Served" },
  { value: 98, suffix: "%", label: "On-Time Delivery" },
  { value: 12, suffix: "M+", label: "Boxes & Crates Produced" },
];

const PROCESS = [
  { icon: ClipboardList, title: "Consultation", desc: "We map your goals, volume, and budget." },
  { icon: PenTool, title: "Design", desc: "Structural dielines and brand-true visuals." },
  { icon: Layers, title: "Prototype", desc: "Physical samples before mass production." },
  { icon: Factory, title: "Production", desc: "Precision manufacturing at scale." },
  { icon: CheckCircle2, title: "Quality Check", desc: "Multi-point inspection on every batch." },
  { icon: Truck, title: "Delivery", desc: "Tracked shipping straight to your door." },
];

const INDUSTRIES = [
  { icon: Utensils, title: "Food & Beverage" },
  { icon: Sparkles, title: "Cosmetics" },
  { icon: Cpu, title: "Electronics" },
  { icon: Shirt, title: "Apparel" },
  { icon: Store, title: "Retail" },
  { icon: HeartPulse, title: "Healthcare" },
  { icon: Gem, title: "Luxury Goods" },
  { icon: ShoppingCart, title: "E-commerce" },
];

const TESTIMONIALS = [
  { name: "Sarah Whitfield", company: "Founder, Aurelia Skincare", quote: "Vertex turned our packaging into the first thing customers talk about. The unboxing feels like a gift every time.", rating: 5 },
  { name: "Daniel Cho", company: "Ops Lead, Nordholm Foods", quote: "Consistent quality across every single run, and their turnaround kept our launch on schedule.", rating: 5 },
  { name: "Priya Nandakumar", company: "Brand Director, Kensington & Co.", quote: "The team treated our dieline like it was their own brand. Genuinely collaborative from day one.", rating: 5 },
  { name: "Marcus Ade", company: "Founder, Ironwood Supply", quote: "We switched from three vendors to just Vertex. Fewer headaches, better boxes, better pricing.", rating: 4 },
];

const FAQS = [
  { q: "What is your minimum order quantity?", a: "Most custom boxes start at 250 units, though select mailer and kraft styles are available from as few as 100 units for growing brands." },
  { q: "How long does production take?", a: "Standard production runs 10–15 business days after proof approval. Rush production is available for select styles in as little as 5 business days." },
  { q: "Can I get a physical sample before ordering?", a: "Yes. We produce a physical prototype for every custom project so you can check fit, print, and finish before we move to mass production." },
  { q: "Do you offer eco-friendly materials?", a: "All of our core substrates are recyclable and FSC-certified, and we offer soy-based inks and plastic-free finishes on request." },
  { q: "Do you ship internationally?", a: "We ship worldwide through vetted freight partners, with door-to-door tracking on every order." },
];

/* -------------------------------------------------------------------------- */
/*  SMALL HELPERS                                                              */
/* -------------------------------------------------------------------------- */

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

function Reveal({ children, className = "", delay = 0, once = true }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount: 0.2 }}
      custom={delay}
      variants={fadeUp}
    >
      {children}
    </motion.div>
  );
}

function Counter({ to, suffix = "", duration = 1.8 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.floor(eased * to));
      if (progress < 1) requestAnimationFrame(step);
      else setVal(to);
    };
    requestAnimationFrame(step);
  }, [inView, to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

function Stars({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < Math.round(rating) ? "fill-amber-500 text-amber-500" : "fill-[#E3C594] dark:fill-[#3C2C18] text-[#E3C594] dark:text-[#3C2C18]"}
        />
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  NAVBAR — responsive: shorter bar + tighter logo + hamburger on phones     */
/* -------------------------------------------------------------------------- */

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [productsOpenMobile, setProductsOpenMobile] = useState(false);
  const { count } = useQuote();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock body scroll while the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-[#FBF2DF]/70 dark:bg-[#140D07]/70 backdrop-blur-xl border-b border-white/50 dark:border-white/10 shadow-[0_1px_0_0_rgba(36,26,18,0.06)]" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 sm:gap-2.5 shrink-0 min-w-0">
          <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-[#1F130B] to-[#A8461F] flex items-center justify-center shrink-0">
            <Box size={16} className="text-white sm:hidden" strokeWidth={2.2} />
            <Box size={18} className="text-white hidden sm:block" strokeWidth={2.2} />
          </span>
          <span className="flex flex-col leading-none min-w-0">
            <span className="font-bold text-[16px] sm:text-[19px] tracking-tight text-[#1F130B] dark:text-[#F7E9D2] truncate">Vertex</span>
            <span className="hidden min-[380px]:block text-[9px] sm:text-[10px] tracking-wide text-[#A6631E] dark:text-[#E8A94E] truncate">Custom Packaging</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <div
              key={link.label}
              className="relative"
              onMouseEnter={() => link.mega && setMega(true)}
              onMouseLeave={() => link.mega && setMega(false)}
            >
              <a
                href={link.href}
                className="group flex items-center gap-1 px-4 py-2.5 text-[14.5px] font-medium text-[#3B2A18] dark:text-[#E8D6B8] hover:text-[#1F130B] dark:hover:text-[#F7E9D2] transition-colors"
              >
                {link.label}
                {link.mega && <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />}
                <span className="absolute left-4 right-4 -bottom-0.5 h-[2px] bg-[#C1341A] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 rounded-full" />
              </a>

              <AnimatePresence>
                {link.mega && mega && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[92vw] max-w-[560px] rounded-2xl bg-[#FFF9EE]/90 dark:bg-[#241A10]/90 backdrop-blur-2xl shadow-2xl shadow-[#1F130B]/10 border border-white/60 dark:border-white/10 p-4 grid grid-cols-2 gap-2"
                  >
                    {MEGA_MENU.map((item) => (
                      <a
                        key={item.title}
                        href="#products"
                        className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#F4E1BE]/70 dark:hover:bg-[#1C130A]/70 transition-colors"
                      >
                        <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#A8461F]/15 to-[#E0A430]/15 flex items-center justify-center shrink-0">
                          <item.icon size={18} className="text-[#A8461F]" />
                        </span>
                        <span>
                          <span className="block text-sm font-semibold text-[#1F130B] dark:text-[#F7E9D2]">{item.title}</span>
                          <span className="block text-xs text-[#A6631E] dark:text-[#E8A94E] mt-0.5">{item.desc}</span>
                        </span>
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="w-10 h-10 rounded-full bg-[#F4E1BE] dark:bg-[#1C130A] text-[#1F130B] dark:text-[#F7E9D2] flex items-center justify-center hover:bg-[#E3C594] dark:hover:bg-[#241A10] transition-colors"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
                transition={{ duration: 0.25 }}
                className="flex items-center justify-center"
              >
                {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
              </motion.span>
            </AnimatePresence>
          </button>
          <a
            href="#contact"
            className="relative overflow-hidden inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1F130B] text-white text-[14px] font-semibold shadow-lg shadow-[#1F130B]/15 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
          >
            Request a Quote
            <ArrowRight size={15} />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 min-w-[20px] h-5 px-1 rounded-full bg-[#C1341A] text-[11px] font-bold flex items-center justify-center border-2 border-[#FBF2DF] dark:border-[#140D07]">
                {count}
              </span>
            )}
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-[#F4E1BE] dark:bg-[#1C130A] text-[#1F130B] dark:text-[#F7E9D2] shrink-0"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="relative w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-[#F4E1BE] dark:bg-[#1C130A] text-[#1F130B] dark:text-[#F7E9D2] shrink-0"
            aria-label="Open menu"
          >
            <Menu size={18} className="sm:hidden" />
            <Menu size={20} className="hidden sm:block" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#C1341A] text-white text-[9px] font-bold flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#1F130B]/40 backdrop-blur-sm z-40"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 h-full w-[85%] max-w-xs sm:max-w-sm bg-[#FFF9EE] dark:bg-[#241A10] z-50 shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between px-5 sm:px-6 h-16 sm:h-20 border-b border-[#E3C594] dark:border-[#3C2C18] shrink-0">
                <span className="font-bold text-lg text-[#1F130B] dark:text-[#F7E9D2]">Vertex</span>
                <button
                  onClick={() => setOpen(false)}
                  className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-[#F4E1BE] dark:bg-[#1C130A]"
                  aria-label="Close menu"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 sm:py-6 flex flex-col gap-1">
                {NAV_LINKS.map((link) =>
                  link.mega ? (
                    <div key={link.label}>
                      <button
                        onClick={() => setProductsOpenMobile((v) => !v)}
                        className="w-full flex items-center justify-between py-3.5 text-[16px] font-medium text-[#2E1F12] dark:text-[#F0E2C8] border-b border-[#E3C594] dark:border-[#3C2C18]"
                      >
                        {link.label}
                        <ChevronDown
                          size={16}
                          className={`transition-transform ${productsOpenMobile ? "rotate-180" : ""}`}
                        />
                      </button>
                      <AnimatePresence>
                        {productsOpenMobile && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            {MEGA_MENU.map((item) => (
                              <a
                                key={item.title}
                                href="#products"
                                onClick={() => setOpen(false)}
                                className="flex items-center gap-3 py-3 pl-2"
                              >
                                <item.icon size={16} className="text-[#A8461F] shrink-0" />
                                <span className="text-sm text-[#3B2A18] dark:text-[#E8D6B8]">{item.title}</span>
                              </a>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="py-3.5 text-[16px] font-medium text-[#2E1F12] dark:text-[#F0E2C8] border-b border-[#E3C594] dark:border-[#3C2C18]"
                    >
                      {link.label}
                    </a>
                  )
                )}
              </div>
              <div className="p-5 sm:p-6 border-t border-[#E3C594] dark:border-[#3C2C18] shrink-0">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-[#1F130B] text-white font-semibold"
                >
                  Request a Quote <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

/* -------------------------------------------------------------------------- */
/*  HERO — Three.js crate scene + glassmorphic info cards                     */
/* -------------------------------------------------------------------------- */

function Hero() {
  return (
    <section
      id="home"
      className="relative pt-24 pb-16 sm:pt-40 sm:pb-28 overflow-hidden bg-gradient-to-b from-[#FBF2DF] dark:from-[#140D07] to-[#EFD9AC] dark:to-[#23180D]"
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-[280px] h-[280px] sm:w-[420px] sm:h-[420px] rounded-full bg-[#A8461F]/10 blur-3xl" />
        <div className="absolute top-1/2 -left-24 w-[240px] h-[240px] sm:w-[380px] sm:h-[380px] rounded-full bg-[#E0A430]/15 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-14 lg:gap-10 items-center">
        <div>
          <Reveal className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/50 dark:bg-black/30 backdrop-blur-md border border-white/70 dark:border-white/10 shadow-sm mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3F6B3F]" />
            <span className="text-xs font-semibold tracking-wide text-[#3B2A18] dark:text-[#E8D6B8] uppercase">
              Crate to Doorstep Packaging
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="text-[36px] leading-[1.1] sm:text-[54px] sm:leading-[1.06] lg:text-[62px] font-extrabold tracking-tight text-[#1F130B] dark:text-[#F7E9D2]">
              Packaging Built
              <br />
              For the{" "}
              <span className="bg-gradient-to-r from-[#A8461F] to-[#C1341A] bg-clip-text text-transparent">
                Whole Journey
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 text-[15px] sm:text-[18px] text-[#7C6440] dark:text-[#B79C74] max-w-lg leading-relaxed">
              From export crates to overnight mailers and bottle-safe shippers — engineered
              to protect, promote, and deliver your products with precision.
            </p>
          </Reveal>

          <Reveal delay={0.24} className="mt-9 flex flex-col sm:flex-row gap-3.5">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#1F130B] text-white font-semibold text-[15px] shadow-lg shadow-[#1F130B]/15 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300"
            >
              Get a Quote <ArrowRight size={17} />
            </a>
            <a
              href="#products"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white/50 dark:bg-black/30 backdrop-blur-md border border-white/70 dark:border-white/10 text-[#1F130B] dark:text-[#F7E9D2] font-semibold text-[15px] hover:border-[#E0A430] hover:-translate-y-0.5 transition-all duration-300"
            >
              Explore Products
            </a>
          </Reveal>

          <Reveal delay={0.32} className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            {["Drop-Tested", "Overnight Turnaround", "Eco Friendly"].map((t) => (
              <span key={t} className="flex items-center gap-2 text-sm text-[#3B2A18] dark:text-[#E8D6B8] font-medium">
                <CheckCircle2 size={16} className="text-[#3F6B3F]" /> {t}
              </span>
            ))}
          </Reveal>
        </div>

        <div className="relative mt-8 lg:mt-0 h-[380px] sm:h-[460px] lg:h-[520px]">
          {/* soft ground shadow — pulses opposite the crate's float for a grounded feel */}
          <motion.div
            animate={{ scaleX: [1, 0.85, 1], opacity: [0.35, 0.22, 0.35] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 top-[62%] -translate-x-1/2 w-[70%] h-14 sm:h-20 rounded-[100%] bg-[#1F130B] dark:bg-black blur-2xl"
          />

          {/* small mailer box, floating lower-left, gentle rotation */}
          <motion.div
            initial={{ opacity: 0, y: 20, rotate: -8 }}
            animate={{ opacity: 1, y: [0, -10, 0], rotate: [-8, -4, -8] }}
            transition={{
              opacity: { duration: 0.7, delay: 0.3 },
              y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.3 },
              rotate: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.3 },
            }}
            className="absolute left-0 bottom-6 sm:bottom-10 w-[34%] sm:w-[30%] z-20"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl shadow-[#1F130B]/30 border-4 border-[#FFF9EE] dark:border-[#241A10] rotate-[-6deg]">
              <img
                src="https://images.unsplash.com/photo-1618381297523-e6c0ab13a5b2?q=80&w=600&auto=format&fit=crop"
                alt="Overnight mailer box"
                loading="lazy"
                className="w-full aspect-square object-cover"
              />
            </div>
          </motion.div>

          {/* main export crate photo — the hero centerpiece, floating with soft shadow */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: [0, -16, 0] }}
            transition={{
              opacity: { duration: 0.8 },
              y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute left-1/2 top-2 -translate-x-1/2 w-[72%] sm:w-[64%] z-10"
          >
            <div className="relative rounded-[24px] sm:rounded-[28px] overflow-hidden shadow-2xl shadow-[#1F130B]/25 border-4 border-[#FFF9EE] dark:border-[#241A10]">
              <img
                src="https://images.unsplash.com/photo-1647966520051-d4975b0fac7a?q=80&w=1000&auto=format&fit=crop"
                alt="Export-grade wooden shipping crate"
                loading="lazy"
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F130B]/25 to-transparent" />
            </div>
          </motion.div>

          {/* luxury rigid box, floating upper-right, slow counter-rotation */}
          <motion.div
            initial={{ opacity: 0, y: -20, rotate: 6 }}
            animate={{ opacity: 1, y: [0, 12, 0], rotate: [6, 10, 6] }}
            transition={{
              opacity: { duration: 0.7, delay: 0.5 },
              y: { duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
              rotate: { duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
            }}
            className="absolute right-0 top-0 w-[30%] sm:w-[26%] z-20 hidden xs:block"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl shadow-[#1F130B]/30 border-4 border-[#FFF9EE] dark:border-[#241A10] rotate-[5deg]">
              <img
                src="https://images.unsplash.com/photo-1566733015703-b89a6389ff18?q=80&w=600&auto=format&fit=crop"
                alt="Luxury magnetic-close box"
                loading="lazy"
                className="w-full aspect-square object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-0 bottom-0 sm:-left-4 z-30 bg-white/50 dark:bg-black/30 backdrop-blur-xl rounded-2xl shadow-xl border border-white/60 dark:border-white/10 px-4 py-3 sm:px-5 sm:py-4 flex items-center gap-3"
          >
            <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#3F6B3F]/15 flex items-center justify-center shrink-0">
              <Truck size={20} className="text-[#3F6B3F]" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#1F130B] dark:text-[#F7E9D2]">Overnight Delivery</p>
              <p className="text-xs text-[#A6631E] dark:text-[#E8A94E]">Next business day</p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute right-0 top-1/2 -translate-y-1/2 sm:-right-4 z-30 bg-white/50 dark:bg-black/30 backdrop-blur-xl rounded-2xl shadow-xl border border-white/60 dark:border-white/10 px-4 py-3 sm:px-5 sm:py-4 flex items-center gap-3 hidden sm:flex"
          >
            <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#A8461F]/15 flex items-center justify-center shrink-0">
              <Award size={20} className="text-[#A8461F]" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#1F130B] dark:text-[#F7E9D2]">4,200+ Brands</p>
              <p className="text-xs text-[#A6631E] dark:text-[#E8A94E]">Trust Vertex</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  BRANDS MARQUEE                                                             */
/* -------------------------------------------------------------------------- */

function BrandsMarquee() {
  const loop = [...BRANDS, ...BRANDS];
  return (
    <section className="py-14 bg-[#FFF9EE] dark:bg-[#241A10] border-y border-[#E3C594] dark:border-[#3C2C18]">
      <Reveal className="text-center mb-8">
        <p className="text-sm font-semibold tracking-widest uppercase text-[#B08A52] dark:text-[#8A7350]">
          Trusted by leading brands
        </p>
      </Reveal>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <motion.div
          className="flex gap-16 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        >
          {loop.map((brand, i) => (
            <span
              key={i}
              className="text-2xl font-bold text-[#DABE86] dark:text-[#5A4A32] hover:text-[#1F130B] dark:hover:text-[#F7E9D2] transition-colors duration-300 shrink-0 tracking-tight"
            >
              {brand}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  CATEGORIES                                                                 */
/* -------------------------------------------------------------------------- */

function Categories() {
  return (
    <section id="categories" className="py-24 sm:py-28 bg-[#EFD9AC] dark:bg-[#23180D]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold tracking-widest uppercase text-[#A8461F]">Solutions</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1F130B] dark:text-[#F7E9D2]">
            Our Packaging Solutions
          </h2>
          <p className="mt-4 text-[#7C6440] dark:text-[#B79C74] text-[15px] sm:text-[16px]">
            Explore a wide range of custom packaging solutions built for every industry.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, i) => (
            <Reveal key={cat.title} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-3xl overflow-hidden bg-white/50 dark:bg-black/30 backdrop-blur-md border border-white/70 dark:border-white/10 shadow-sm hover:shadow-2xl hover:shadow-[#1F130B]/10 transition-shadow duration-500"
              >
                <div className="relative h-48 sm:h-52 overflow-hidden">
                  <img
                    src={cat.img}
                    alt={cat.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1F130B]/50 to-transparent" />
                  <span className="absolute top-4 left-4 w-11 h-11 rounded-xl bg-white/70 dark:bg-black/30 backdrop-blur-md flex items-center justify-center">
                    <cat.icon size={20} className="text-[#A8461F]" />
                  </span>
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="text-lg font-bold text-[#1F130B] dark:text-[#F7E9D2]">{cat.title}</h3>
                  <p className="mt-2 text-sm text-[#7C6440] dark:text-[#B79C74] leading-relaxed">{cat.desc}</p>
                  <a
                    href="#contact"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#A8461F]"
                  >
                    Learn more
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  PRODUCTS                                                                   */
/* -------------------------------------------------------------------------- */

function ProductCard({ p, i }) {
  const { addItem } = useQuote();
  const [added, setAdded] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const handleAdd = () => {
    addItem(p);
    setAdded(true);
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setAdded(false), 1800);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35, delay: i * 0.05 }}
      whileHover={{ y: -6 }}
      className="group rounded-2xl bg-white/60 dark:bg-black/25 backdrop-blur-md border border-white/70 dark:border-white/10 shadow-sm hover:shadow-xl hover:shadow-[#1F130B]/10 overflow-hidden transition-shadow duration-500"
    >
      <div className="relative aspect-square overflow-hidden bg-[#F4E1BE] dark:bg-[#1C130A]">
        <img
          src={p.img}
          alt={p.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <button
          type="button"
          aria-label="Add to wishlist"
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/80 dark:bg-black/35 backdrop-blur-md flex items-center justify-center shadow-sm hover:text-red-500 transition-colors"
        >
          <Heart size={16} />
        </button>
        <div className="absolute inset-x-0 bottom-0 p-3 hidden sm:flex justify-center translate-y-14 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button type="button" className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white dark:bg-[#241A10] text-xs font-semibold text-[#1F130B] dark:text-[#F7E9D2] shadow-lg">
            <Eye size={14} /> Quick View
          </button>
        </div>
      </div>
      <div className="p-4 sm:p-5">
        <p className="text-[14px] sm:text-[15px] font-bold text-[#1F130B] dark:text-[#F7E9D2] truncate">{p.name}</p>
        <div className="mt-1.5 flex items-center gap-1.5">
          <Stars rating={p.rating} />
          <span className="text-xs text-[#B08A52] dark:text-[#8A7350]">({p.reviews})</span>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-extrabold text-[#1F130B] dark:text-[#F7E9D2]">${p.price.toFixed(2)}</span>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          disabled={added}
          className={`mt-3 w-full flex items-center justify-center gap-1.5 py-2.5 rounded-full text-xs font-semibold transition-colors duration-300 ${
            added
              ? "bg-[#3F6B3F] text-white cursor-default"
              : "bg-[#F4E1BE] dark:bg-[#1C130A] text-[#1F130B] dark:text-[#F7E9D2] group-hover:bg-[#1F130B] group-hover:text-white"
          }`}
        >
          {added ? (
            <>
              <CheckCircle2 size={14} /> Added
            </>
          ) : (
            <>
              <ShoppingBag size={14} /> Add to Quote
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
}

function Products() {
  const [tab, setTab] = useState("All");
  const filtered = useMemo(
    () => (tab === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.tag === tab)),
    [tab]
  );

  return (
    <section id="products" className="py-24 sm:py-28 bg-[#FFF9EE] dark:bg-[#241A10]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold tracking-widest uppercase text-[#A8461F]">Catalog</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1F130B] dark:text-[#F7E9D2]">
            Our Trending Products
          </h2>
        </Reveal>

        <Reveal className="flex justify-center mb-12">
          <div className="inline-flex flex-wrap justify-center gap-1 p-1.5 rounded-full bg-[#F4E1BE] dark:bg-[#1C130A]">
            {PRODUCT_TABS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  tab === t ? "bg-white dark:bg-[#241A10] text-[#1F130B] dark:text-[#F7E9D2] shadow-sm" : "text-[#A6631E] dark:text-[#E8A94E] hover:text-[#3B2A18] dark:hover:text-[#E8D6B8]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <ProductCard key={p.name} p={p} i={i} />
            ))}
          </AnimatePresence>
        </div>

        <Reveal className="flex justify-center mt-14">
          <a
            href="#contact"
            className="px-8 py-4 rounded-full bg-[#1F130B] text-white font-semibold text-sm hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300"
          >
            View All Products
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  FEATURES STRIP                                                             */
/* -------------------------------------------------------------------------- */

function FeaturesStrip() {
  return (
    <section className="py-16 bg-[#EFD9AC] dark:bg-[#23180D] border-y border-[#E3C594] dark:border-[#3C2C18]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
        {FEATURES.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.05} className="flex flex-col items-center text-center gap-3">
            <span className="w-14 h-14 rounded-2xl bg-white/60 dark:bg-black/25 backdrop-blur-md border border-white/70 dark:border-white/10 shadow-sm flex items-center justify-center">
              <f.icon size={22} className="text-[#A8461F]" />
            </span>
            <p className="text-sm font-bold text-[#1F130B] dark:text-[#F7E9D2] leading-snug">{f.title}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  WHY VERTEX                                                                 */
/* -------------------------------------------------------------------------- */

function WhyVertex() {
  return (
    <section id="about" className="py-24 sm:py-28 bg-[#FFF9EE] dark:bg-[#241A10]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <Reveal>
          <div className="relative rounded-[24px] sm:rounded-[28px] overflow-hidden shadow-xl aspect-[4/3] border border-white/60 dark:border-white/10">
            <img
              src="https://images.unsplash.com/photo-1568447280412-b3f8f2bdbbb6?q=80&w=1200&auto=format&fit=crop"
              alt="Vertex packaging facility"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="text-xs font-bold tracking-widest uppercase text-[#A8461F]">About Vertex</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1F130B] dark:text-[#F7E9D2]">
              Why Choose Vertex?
            </h2>
            <p className="mt-4 text-[#7C6440] dark:text-[#B79C74] text-[15px] sm:text-[16px] leading-relaxed max-w-lg">
              With state-of-the-art printing technology and skilled craftsmanship, we deliver
              packaging that represents your brand exactly the way it deserves.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-7 grid sm:grid-cols-2 gap-3.5">
            {["Advanced Printing Technology", "Strict Quality Control", "Competitive Pricing", "Timely Delivery"].map(
              (item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#3F6B3F]/15 flex items-center justify-center shrink-0">
                    <CheckCircle2 size={14} className="text-[#3F6B3F]" />
                  </span>
                  <span className="text-sm font-medium text-[#3B2A18] dark:text-[#E8D6B8]">{item}</span>
                </div>
              )
            )}
          </Reveal>

          <Reveal delay={0.16} className="mt-9 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#1F130B] dark:text-[#F7E9D2]">
                  <Counter to={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-xs text-[#A6631E] dark:text-[#E8A94E] leading-snug">{s.label}</p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.22} className="mt-9">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1F130B] text-white font-semibold text-sm hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300"
            >
              Learn More About Us <ArrowRight size={15} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  PROCESS                                                                    */
/* -------------------------------------------------------------------------- */

function Process() {
  return (
    <section id="process" className="py-24 sm:py-28 bg-[#EFD9AC] dark:bg-[#23180D]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest uppercase text-[#A8461F]">How it works</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1F130B] dark:text-[#F7E9D2]">Our Process</h2>
        </Reveal>

        <div className="relative grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-12 gap-x-6">
          <div className="hidden lg:block absolute top-8 left-[8%] right-[8%] h-[2px] bg-gradient-to-r from-[#A8461F]/0 via-[#A8461F]/30 to-[#A8461F]/0" />
          {PROCESS.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.08} className="relative flex flex-col items-center text-center">
              <span className="relative z-10 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/70 dark:bg-black/30 backdrop-blur-md shadow-md border border-white/70 dark:border-white/10 flex items-center justify-center mb-4">
                <step.icon size={22} className="text-[#A8461F]" />
                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#1F130B] text-white text-[11px] font-bold flex items-center justify-center">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </span>
              <p className="text-[14px] sm:text-[15px] font-bold text-[#1F130B] dark:text-[#F7E9D2]">{step.title}</p>
              <p className="mt-1.5 text-xs text-[#A6631E] dark:text-[#E8A94E] max-w-[160px] leading-relaxed">{step.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  INDUSTRIES                                                                 */
/* -------------------------------------------------------------------------- */

function Industries() {
  return (
    <section id="industries" className="py-24 sm:py-28 bg-[#FFF9EE] dark:bg-[#241A10]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold tracking-widest uppercase text-[#A8461F]">Who we serve</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1F130B] dark:text-[#F7E9D2]">
            Industries We Serve
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {INDUSTRIES.map((ind, i) => (
            <Reveal key={ind.title} delay={i * 0.05}>
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                className="flex flex-col items-center text-center gap-3.5 p-5 sm:p-7 rounded-2xl bg-[#EFD9AC]/70 dark:bg-[#23180D]/70 backdrop-blur-sm hover:bg-white/80 dark:hover:bg-black/35 hover:shadow-xl hover:shadow-[#1F130B]/10 border border-transparent hover:border-white/70 dark:hover:border-white/10 transition-all duration-300"
              >
                <span className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#A8461F]/15 to-[#E0A430]/15 flex items-center justify-center">
                  <ind.icon size={24} className="text-[#A8461F]" />
                </span>
                <p className="text-sm font-bold text-[#1F130B] dark:text-[#F7E9D2]">{ind.title}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  DEAL BANNER                                                                */
/* -------------------------------------------------------------------------- */

function DealBanner() {
  return (
    <section className="py-24 sm:py-28 px-5 sm:px-8">
      <Reveal className="max-w-7xl mx-auto">
        <div className="relative rounded-[24px] sm:rounded-[32px] overflow-hidden bg-gradient-to-br from-[#1F130B] via-[#2E1B0E] to-[#A8461F] px-6 py-12 sm:px-16 sm:py-20 grid lg:grid-cols-2 gap-10 items-center">
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#C1341A]/20 blur-3xl" />
          <div className="relative">
            <span className="text-xs font-bold tracking-widest uppercase text-[#E5B458]">Deal of the Week</span>
            <h2 className="mt-4 text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Premium Packaging at Best Prices
            </h2>
            <p className="mt-4 text-[#E8D6B0] max-w-md text-[15px] leading-relaxed">
              Get high-quality custom boxes and crates at unbeatable prices — this week only.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#1F130B] font-semibold text-sm hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300"
            >
              Get This Deal <ArrowRight size={15} />
            </a>
          </div>
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] hidden lg:block border border-white/20 dark:border-white/10">
            <img
              src="https://images.unsplash.com/photo-1700165644892-3dd6b67b25bc?q=80&w=1000&auto=format&fit=crop"
              alt="Deal of the week packaging"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  TESTIMONIALS                                                               */
/* -------------------------------------------------------------------------- */

function Testimonials() {
  return (
    <section className="py-24 sm:py-28 bg-[#EFD9AC] dark:bg-[#23180D]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold tracking-widest uppercase text-[#A8461F]">Testimonials</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1F130B] dark:text-[#F7E9D2]">
            What Our Clients Say
          </h2>
        </Reveal>

        <Reveal>
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={24}
            slidesPerView={1}
            loop
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            navigation={{ nextEl: ".test-next", prevEl: ".test-prev" }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1100: { slidesPerView: 3 },
            }}
            className="!pb-14"
          >
            {TESTIMONIALS.map((t) => (
              <SwiperSlide key={t.name}>
                <div className="h-full rounded-3xl bg-white/60 dark:bg-black/25 backdrop-blur-md border border-white/70 dark:border-white/10 shadow-sm p-8 flex flex-col">
                  <Stars rating={t.rating} />
                  <p className="mt-4 text-[15px] text-[#3B2A18] dark:text-[#E8D6B8] leading-relaxed flex-1">"{t.quote}"</p>
                  <div className="mt-6 flex items-center gap-3">
                    <span className="w-11 h-11 rounded-full bg-gradient-to-br from-[#A8461F] to-[#E0A430] flex items-center justify-center text-white font-bold text-sm">
                      {t.name.charAt(0)}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#1F130B] dark:text-[#F7E9D2]">{t.name}</p>
                      <p className="text-xs text-[#A6631E] dark:text-[#E8A94E]">{t.company}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="flex justify-center gap-3 -mt-4">
            <button type="button" className="test-prev w-10 h-10 rounded-full bg-white/70 dark:bg-black/30 backdrop-blur-md border border-white/70 dark:border-white/10 flex items-center justify-center hover:bg-[#1F130B] hover:text-white transition-colors">
              <ChevronLeft size={18} />
            </button>
            <button type="button" className="test-next w-10 h-10 rounded-full bg-white/70 dark:bg-black/30 backdrop-blur-md border border-white/70 dark:border-white/10 flex items-center justify-center hover:bg-[#1F130B] hover:text-white transition-colors">
              <ChevronRight size={18} />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  FAQ                                                                        */
/* -------------------------------------------------------------------------- */

function FAQItem({ item, isOpen, onClick }) {
  return (
    <div className="border-b border-[#E3C594] dark:border-[#3C2C18] py-2">
      <button type="button" onClick={onClick} className="w-full flex items-center justify-between gap-4 py-4 text-left">
        <span className="text-[15px] sm:text-base font-semibold text-[#1F130B] dark:text-[#F7E9D2]">{item.q}</span>
        <span
          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ${
            isOpen ? "bg-[#1F130B] text-white" : "bg-[#F4E1BE] dark:bg-[#1C130A] text-[#A6631E] dark:text-[#E8A94E]"
          }`}
        >
          {isOpen ? <Minus size={15} /> : <Plus size={15} />}
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-sm text-[#7C6440] dark:text-[#B79C74] leading-relaxed pr-10">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);
  return (
    <section className="py-24 sm:py-28 bg-[#FFF9EE] dark:bg-[#241A10]">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center mb-14">
          <span className="text-xs font-bold tracking-widest uppercase text-[#A8461F]">FAQ</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1F130B] dark:text-[#F7E9D2]">
            Frequently Asked Questions
          </h2>
        </Reveal>
        <Reveal>
          {FAQS.map((item, i) => (
            <FAQItem
              key={item.q}
              item={item}
              isOpen={openIdx === i}
              onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
            />
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  NEWSLETTER                                                                 */
/* -------------------------------------------------------------------------- */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");
  const showToast = useToast();
  const resetRef = useRef(null);

  useEffect(() => () => clearTimeout(resetRef.current), []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmed = email.trim();

    if (!trimmed) {
      setStatus("error");
      setError("Please enter your email address.");
      return;
    }

    if (!EMAIL_RE.test(trimmed)) {
      setStatus("error");
      setError("That email doesn't look right, please double-check it.");
      return;
    }

    setStatus("loading");
    setError("");

    // simulate a network call so the button gives real feedback
    setTimeout(() => {
      setStatus("success");
      showToast("You're subscribed! Welcome to Vertex.", "success");
      setEmail("");
      resetRef.current = setTimeout(() => setStatus("idle"), 2500);
    }, 700);
  };

  return (
    <section className="py-20 bg-[#EFD9AC] dark:bg-[#23180D]">
      <Reveal className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="rounded-[24px] sm:rounded-[28px] bg-white/60 dark:bg-black/25 backdrop-blur-md border border-white/70 dark:border-white/10 shadow-sm px-6 py-9 sm:px-12 sm:py-14 flex flex-col lg:flex-row items-start lg:items-center gap-6 justify-between">
          <div className="flex items-center gap-4 text-center lg:text-left flex-col sm:flex-row">
            <span className="w-14 h-14 rounded-2xl bg-[#A8461F]/15 flex items-center justify-center shrink-0">
              <Mail size={22} className="text-[#A8461F]" />
            </span>
            <div>
              <h3 className="text-xl font-bold text-[#1F130B] dark:text-[#F7E9D2]">Subscribe to our newsletter</h3>
              <p className="text-sm text-[#7C6440] dark:text-[#B79C74] mt-1">Get updates on new products and special offers.</p>
            </div>
          </div>

          <div className="w-full lg:w-auto">
            <form onSubmit={handleSubmit} noValidate className="w-full lg:w-auto flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                placeholder="Enter your email"
                aria-invalid={status === "error"}
                className={`w-full sm:w-72 px-5 py-3.5 rounded-full border bg-white/70 dark:bg-black/30 text-sm focus:outline-none focus:ring-2 transition-all ${
                  status === "error"
                    ? "border-red-300 focus:ring-red-200 focus:border-red-400"
                    : "border-[#E3C594] dark:border-[#3C2C18] focus:ring-[#A8461F]/30 focus:border-[#A8461F]"
                }`}
              />
              <motion.button
                whileTap={{ scale: 0.96 }}
                type="submit"
                disabled={status === "loading" || status === "success"}
                className={`px-7 py-3.5 rounded-full font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
                  status === "success"
                    ? "bg-[#3F6B3F] text-white"
                    : "bg-[#1F130B] text-white hover:shadow-lg"
                } disabled:opacity-80`}
              >
                {status === "loading" && <Loader2 size={15} className="animate-spin" />}
                {status === "success" && <CheckCircle2 size={15} />}
                {status === "idle" || status === "error" ? (
                  <>
                    Subscribe <Send size={15} />
                  </>
                ) : status === "loading" ? (
                  "Subscribing..."
                ) : (
                  "Subscribed"
                )}
              </motion.button>
            </form>
            {status === "error" && (
              <p className="mt-2 text-xs font-medium text-red-500 flex items-center gap-1.5">
                <AlertCircle size={13} /> {error}
              </p>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  FOOTER                                                                     */
/* -------------------------------------------------------------------------- */

function Footer() {
  return (
    <footer id="contact" className="bg-[#1F130B] text-[#D2BB8C] pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#A8461F] to-[#E0A430] flex items-center justify-center">
              <Box size={18} className="text-white" />
            </span>
            <span className="font-bold text-lg text-white">Vertex</span>
          </div>
          <p className="mt-4 text-sm text-[#BFA478] leading-relaxed max-w-xs">
            We produce high-quality custom packaging solutions that help your brand stand out,
            from first prototype to final delivery.
          </p>
          <div className="mt-6 flex gap-3">
            {SOCIAL_LINKS.map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#C1341A] hover:text-white transition-colors duration-300"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wide">Quick Links</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {["Home", "About Us", "Products", "Industries", "Facility", "Contact"].map((l) => (
              <li key={l}>
                <a href="#" className="hover:text-white transition-colors">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wide">Products</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {["Export Crates", "Overnight Mailers", "Bottle & Wine Boxes", "Cosmetic Packaging", "Retail Displays", "Rigid Boxes"].map(
              (l) => (
                <li key={l}>
                  <a href="#products" className="hover:text-white transition-colors">
                    {l}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wide">Contact Us</h4>
          <ul className="mt-5 space-y-3.5 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin size={16} className="text-[#E0A430] mt-0.5 shrink-0" />
              <span>Vertex House, 144 Upper Mall Scheme, Lahore 54000, Pakistan</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={16} className="text-[#E0A430] shrink-0" />
              <span>+92 42 3587 8584</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={16} className="text-[#E0A430] shrink-0" />
              <span>info@vertexpack.co</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock size={16} className="text-[#E0A430] shrink-0" />
              <span>Mon – Sat: 9:00 AM – 6:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A38A5C]">
        <p>© {new Date().getFullYear()} Vertex. All Rights Reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms &amp; Conditions</a>
        </div>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */
/*  SCROLL PROGRESS + BACK TO TOP + PRELOADER                                  */
/* -------------------------------------------------------------------------- */

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-1 origin-left bg-gradient-to-r from-[#A8461F] to-[#C1341A] z-[60]"
    />
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-5 right-4 sm:bottom-8 sm:right-8 z-50 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#1F130B] text-white shadow-xl flex items-center justify-center hover:-translate-y-1 transition-transform duration-300"
        >
          <ArrowUp size={18} className="sm:hidden" />
          <ArrowUp size={20} className="hidden sm:block" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

function Preloader() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] bg-[#FBF2DF] dark:bg-[#140D07] flex items-center justify-center"
        >
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1F130B] to-[#A8461F] flex items-center justify-center"
          >
            <Box size={22} className="text-white" />
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* -------------------------------------------------------------------------- */
/*  APP                                                                        */
/* -------------------------------------------------------------------------- */

function AppContent() {
  return (
    <div className="font-[Inter,system-ui,sans-serif] antialiased text-[#1F130B] dark:text-[#F7E9D2] bg-[#FBF2DF] dark:bg-[#140D07] overflow-x-hidden scroll-smooth transition-colors duration-300">
      <Preloader />
      <ScrollProgressBar />
      <Navbar />
      <main>
        <Hero />
        <BrandsMarquee />
        <Categories />
        <Products />
        <FeaturesStrip />
        <WhyVertex />
        <Process />
        <Industries />
        <DealBanner />
        <Testimonials />
        <FAQ />
        <Newsletter />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <QuoteProvider>
          <AppContent />
        </QuoteProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}