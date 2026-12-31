import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Moon, Sun } from "lucide-react";

import logoAsset from "@/assets/sparkwave-logo.png.asset.json";
import priyankaShot from "@/assets/websites/priyanka.jpg.asset.json";
import dragonflyShot from "@/assets/websites/greendragonfly.jpg.asset.json";
import sarthakShot from "@/assets/websites/sarthak.jpg.asset.json";

const websiteProjects = [
  { name: "Priyanka Madaan", type: "Personal / Professional Website", url: "https://www.priyankamadaan.com/", image: priyankaShot.url },
  { name: "Green DragonFly", type: "E-commerce / Fashion Website", url: "https://greendragonflyfashion.com/", image: dragonflyShot.url },
  { name: "Sarthak & Chandrakiran", type: "Wedding Invitation Website", url: "https://sarthakandchandrakiran.lovable.app", image: sarthakShot.url },
];
import { clientLogos } from "@/lib/client-logos";
import {
  documentaryVideos,
  podcastVideos,
  trailerVideos,
  shortVideos,
  adVideos,
  showReels,
  motionGraphics,
  logoDesigns,
  bannerDesigns,
  invitationCards,
  showPosters,
  socialCreatives,
  youtubeThumb,
  youtubeEmbed,
} from "@/lib/portfolio-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        property: "og:image",
        content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/e80b427f-ae91-46ba-970e-d2448241bea2/id-preview-bb73f567--2e433687-83de-4c3a-8477-88351480417e.lovable.app-1784013564582.png",
      },
      {
        name: "twitter:image",
        content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/e80b427f-ae91-46ba-970e-d2448241bea2/id-preview-bb73f567--2e433687-83de-4c3a-8477-88351480417e.lovable.app-1784013564582.png",
      },
    ],
  }),
  component: Home,
});

const stats = [
  { target: 450, suffix: "+", label: "Projects Completed" },
  { target: 180, suffix: "+", label: "Happy Clients" },
  { target: 6, suffix: "+", label: "Years Experience" },
  { target: 50, suffix: "M+", label: "Views Generated" },
];

import capcutAsset from "@/assets/tools/CapCut.jpg.asset.json";
import canvaAsset from "@/assets/tools/Canva.jpg.asset.json";
import illustratorAsset from "@/assets/tools/Ai.jpg.asset.json";
import photoshopAsset from "@/assets/tools/Ps.jpg.asset.json";
import afterEffectsAsset from "@/assets/tools/Ae.jpg.asset.json";
import premiereAsset from "@/assets/tools/Pr.jpg.asset.json";

const tools = [
  { name: "CapCut", logo: capcutAsset.url },
  { name: "Canva", logo: canvaAsset.url },
  { name: "Adobe Illustrator", logo: illustratorAsset.url },
  { name: "Adobe Photoshop", logo: photoshopAsset.url },
  { name: "Adobe After Effects", logo: afterEffectsAsset.url },
  { name: "Adobe Premiere Pro", logo: premiereAsset.url },
];

function scrollToTop() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
}

const services = [
  "Video Editing",
  "Motion Graphics",
  "Logo Design",
  "Social Media Management",
  "Branding",
  "Meta Ads",
  "Google Ads",
  "SEO",
  "Website Design",
];

const industries = [
  { icon: "🏠", name: "Real Estate" },
  { icon: "❤️", name: "Healthcare" },
  { icon: "🎓", name: "Education" },
  { icon: "🏦", name: "Finance" },
  { icon: "🍽️", name: "Restaurants" },
  { icon: "📢", name: "Coaches" },
  { icon: "🌙", name: "Astrologers" },
  { icon: "💎", name: "Luxury Brands" },
  { icon: "🚀", name: "Startups" },
  { icon: "👤", name: "Personal Brands" },
  { icon: "🎙️", name: "Podcasts" },
  { icon: "🛒", name: "E-commerce" },
];

const highlights = [
  "Creative Agency",
  "Professional Team",
  "Growth-Focused Strategy",
  "Result-Driven Marketing",
  "Premium Deliverables",
];

const portfolioTabs = [
  { id: "documentary", label: "Documentary" },
  { id: "podcast", label: "Podcast" },
  { id: "trailer", label: "Trailers" },
  { id: "shorts", label: "Short Videos" },
  { id: "websites", label: "Websites" },
  { id: "ads", label: "Ad Videos" },
  { id: "showreels", label: "Show Reels" },
  { id: "motion", label: "Motion Graphics" },
  { id: "logo", label: "Logo Design" },
  { id: "banner", label: "Banners" },
  { id: "cards", label: "Cards" },
  { id: "posters", label: "Show Posters" },
  { id: "social", label: "Social Creatives" },
] as const;

type TabId = (typeof portfolioTabs)[number]["id"];

function Home() {
  const [tab, setTab] = useState<TabId>("documentary");
  const [lightbox, setLightbox] = useState<{ type: "video" | "image"; src: string } | null>(null);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <ScrollProgress />
      <Nav />

      <Hero />
      <Marquee items={services} />
      <About />
      <Stats />
      <Clients />
      <Achievements openLightbox={setLightbox} />

      <Tools />
      <Industries />
      <Portfolio tab={tab} setTab={setTab} openLightbox={setLightbox} />
      <Contact />
      <Footer />
      {lightbox && <Lightbox item={lightbox} onClose={() => setLightbox(null)} />}
      <BackToTop />
    </div>
  );
}

function ScrollProgress() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = document.documentElement;
      const max = (el.scrollHeight - el.clientHeight) || 1;
      const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
      if (ref.current) ref.current.style.transform = `scaleX(${pct / 100})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="fixed top-0 inset-x-0 z-[60] h-[3px] bg-transparent pointer-events-none">
      <div
        ref={ref}
        className="h-full w-full origin-left bg-gradient-brand shadow-[0_0_10px_var(--brand-glow)] transition-transform duration-150 ease-out"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const check = () => {
      rafRef.current = null;
      setVisible(window.scrollY > 400);
    };
    const onScroll = () => {
      if (!rafRef.current) rafRef.current = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleScrollToTop = () => scrollToTop();

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label="Back to top"
      className={`fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 flex items-center justify-center rounded-full p-0 transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 pointer-events-none"
      }`}
    >
      <span className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-card/90 backdrop-blur px-2.5 py-1 text-xs font-medium text-foreground opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
        Back to Top
      </span>
      <span className="group relative flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full border border-border bg-card/60 backdrop-blur-xl shadow-[0_8px_32px_-12px_rgba(0,0,0,0.5)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:border-brand/60 hover:bg-gradient-brand hover:text-primary-foreground hover:shadow-[0_0_40px_-10px_hsl(var(--brand)/0.5)]">
        <ArrowUp className="h-5 w-5 md:h-6 md:w-6 transition-transform duration-300 group-hover:-translate-y-0.5" />
      </span>
    </button>
  );
}


function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const root = document.documentElement;
    const stored = localStorage.getItem("theme");
    const initial: "light" | "dark" =
      stored === "light" || stored === "dark" ? stored : "dark";
    root.classList.remove("light", "dark");
    root.classList.add(initial);
    setTheme(initial);
  }, []);

  const toggle = () => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      const root = document.documentElement;
      root.classList.remove("light", "dark");
      root.classList.add(next);
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  return { theme, toggle };
}

function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`group relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card/60 backdrop-blur transition-all duration-300 hover:border-brand/60 hover:shadow-[0_0_24px_-6px_var(--brand)] focus:outline-none focus-visible:ring-2 focus-visible:ring-ring ${className}`}
    >
      <Sun
        className={`absolute h-4 w-4 text-foreground transition-all duration-500 ${
          isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
        }`}
      />
      <Moon
        className={`absolute h-4 w-4 text-foreground transition-all duration-500 ${
          isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
        }`}
      />
    </button>
  );
}

function Nav() {
  return (
    <header className="force-dark fixed top-0 inset-x-0 z-40 bg-background border-b border-border transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center">
          <span className="inline-flex items-center rounded-lg bg-[oklch(0.15_0.03_240)] px-3 py-1.5">
            <img src={logoAsset.url} alt="SparkWave Digital Media" className="h-7 w-auto" />
          </span>
        </a>
        <div className="flex items-center gap-4 md:gap-6">
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#about" className="hover:text-foreground transition-colors">About</a>
            <a href="#services" className="hover:text-foreground transition-colors">Services</a>
            <a href="#achievements" className="hover:text-foreground transition-colors">Achievements</a>
            <a href="#portfolio" className="hover:text-foreground transition-colors">Portfolio</a>
            <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}


function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-24 md:pt-44 md:pb-32 px-6">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 h-[500px] w-[900px] rounded-full bg-brand/20 blur-[120px]" />
        <div className="absolute top-64 left-1/4 h-[300px] w-[400px] rounded-full bg-brand-glow/20 blur-[100px]" />
      </div>
      <div className="max-w-6xl mx-auto text-center">
        <div className="text-3xl md:text-5xl font-extrabold tracking-tight text-gradient-brand mb-10 animate-float">
          SparkWave Digital Media
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs md:text-sm text-muted-foreground backdrop-blur">
          <span>🏆</span>
          <span>Best Digital Marketing Agency in Kolkata</span>
        </div>
        <h1 className="mt-8 text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight">
          We Don't Just Create Content.<br />
          <span className="text-gradient-brand">We Build Brands That Sell.</span>
        </h1>
        <p className="mt-8 max-w-3xl mx-auto text-base md:text-lg text-muted-foreground">
          Premium Video Editing • Branding • Social Media Marketing • Performance Marketing • Website Development
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#portfolio"
            className="inline-flex items-center justify-center rounded-full bg-gradient-brand px-8 py-3.5 text-sm font-semibold text-primary-foreground glow-brand hover:scale-[1.02] transition-transform"
          >
            View Portfolio
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full border border-border bg-card/60 backdrop-blur px-8 py-3.5 text-sm font-semibold text-foreground hover:bg-card transition-colors"
          >
            Book Free Strategy Call
          </a>
        </div>
      </div>
    </section>
  );
}

function Marquee({ items }: { items: string[] }) {
  const doubled = [...items, ...items];
  return (
    <div id="services" className="border-y border-border py-6 overflow-hidden bg-card/30 scroll-mt-20">
      <div className="flex gap-12 animate-marquee whitespace-nowrap w-max">
        {doubled.map((item, i) => (
          <div key={i} className="flex items-center gap-12 text-2xl md:text-4xl font-display font-semibold text-muted-foreground">
            <span className="hover:text-gradient-brand transition-all">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-brand font-semibold">Who We Are</div>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
              A Creative,<br />
              <span className="text-gradient-brand">Growth-Focused</span> Agency
            </h2>
          </div>
          <div className="space-y-6 text-muted-foreground text-base md:text-lg leading-relaxed">
            <p>
              <span className="text-foreground font-semibold">SparkWave Digital Media</span> is a results-driven Digital Marketing Agency based in Kolkata, helping businesses build powerful online brands through strategic marketing and creative content.
            </p>
            <p>
              We specialize in Social Media Management, Meta &amp; Google Ads, SEO, Content Marketing, Website Development, Graphic Design, Video Editing &amp; Motion Graphics, Photography, Videography, and Analytics.
            </p>
            <p>
              We proudly work with startups, businesses, real estate brands, astrologers, life coaches, healthcare professionals, educational institutes, and service-based companies to increase visibility, engagement, leads, and revenue.
            </p>
          </div>
        </div>
        <div className="mt-16 flex flex-wrap gap-3">
          {highlights.map((h) => (
            <span
              key={h}
              className="rounded-full border border-border bg-card/60 backdrop-blur px-5 py-2 text-sm text-foreground"
            >
              ✦ {h}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function useCountUp(target: number, start: boolean, duration = 2200) {
  const [value, setValue] = useState(0);
  const rafRef = useRef<number | null>(null);
  useEffect(() => {
    if (!start) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }
    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const p = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [start, target, duration]);
  return value;
}

function StatCard({ target, suffix, label, start }: { target: number; suffix: string; label: string; start: boolean }) {
  const value = useCountUp(target, start);
  const done = value >= target;
  return (
    <div
      className="group relative rounded-2xl border border-border bg-card/40 backdrop-blur-xl p-8 text-center shadow-[0_8px_32px_-12px_rgba(0,0,0,0.5)] transition-all duration-500 ease-out hover:-translate-y-2 hover:border-brand/60 hover:shadow-[0_20px_60px_-15px_hsl(var(--brand)/0.35)]"
    >
      <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_50%_0%,hsl(var(--brand)/0.15),transparent_70%)]" />
      <div className="relative text-5xl md:text-6xl font-bold text-gradient-brand font-display tabular-nums tracking-tight">
        {value}
        {done && suffix}
      </div>
      <div className="relative mt-3 text-sm md:text-base text-muted-foreground tracking-wide">{label}</div>
    </div>
  );
}

function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [start, setStart] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStart(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <section className="py-16 md:py-24 px-6">
      <div ref={ref} className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
        {stats.map((s) => (
          <StatCard key={s.label} target={s.target} suffix={s.suffix} label={s.label} start={start} />
        ))}
      </div>
    </section>
  );
}

const achievementImages = {
  initial: [
    "https://res.cloudinary.com/drpcl4uj3/image/upload/v1771237268/5_crdtny.png",
    "https://res.cloudinary.com/drpcl4uj3/image/upload/v1765959312/2_w5a2kb.png",
    "https://res.cloudinary.com/drpcl4uj3/image/upload/v1771237268/6_ekvqgt.png",
  ],
  more: [
    "https://res.cloudinary.com/drpcl4uj3/image/upload/v1765959312/9_v4i8wp.png",
    "https://res.cloudinary.com/drpcl4uj3/image/upload/v1765959311/4_y0etds.png",
    "https://res.cloudinary.com/drpcl4uj3/image/upload/v1765959311/3_kud5xx.png",
    "https://res.cloudinary.com/drpcl4uj3/image/upload/v1765959311/8_texobo.png",
    "https://res.cloudinary.com/drpcl4uj3/image/upload/v1771237268/7_odoa33.png",
    "https://res.cloudinary.com/drpcl4uj3/image/upload/v1765959311/1_a7nkdk.png",
  ],
};

function AchievementCard({ src, index, onOpen }: { src: string; index: number; onOpen: (src: string) => void }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(src)}
      className="group relative block w-full text-left overflow-hidden rounded-2xl border border-border bg-card/40 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.5)] transition-all duration-500 ease-out hover:-translate-y-2 hover:border-brand/60 hover:shadow-[0_20px_60px_-15px_hsl(var(--brand)/0.35)] animate-fade-in"
      style={{ animationDelay: `${(index % 6) * 80}ms`, animationFillMode: "backwards" }}
    >
      <img
        src={src}
        alt="Client achievement result"
        loading="lazy"
        className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
    </button>
  );
}

function ClientLogoItem({ name, url }: { name: string; url: string }) {
  return (
    <div className="group shrink-0 px-8 sm:px-12 md:px-16">
      <img
        src={url}
        alt={`${name} logo`}
        loading="lazy"
        decoding="async"
        width={280}
        height={72}
        className="h-14 sm:h-16 md:h-20 w-auto object-contain rounded-md grayscale opacity-50 transition-all duration-500 ease-out will-change-transform group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 group-hover:drop-shadow-[0_0_18px_var(--brand-glow)]"
      />
    </div>
  );
}

function Clients() {
  const half = [...clientLogos, ...clientLogos, ...clientLogos, ...clientLogos, ...clientLogos, ...clientLogos];
  const loop = [...half, ...half];
  return (
    <section id="clients" className="scroll-mt-20 py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-xs md:text-sm uppercase tracking-[0.25em] text-muted-foreground">
          Trusted By Brands
        </p>
        <h2 className="mt-3 text-2xl md:text-3xl font-semibold tracking-tight">
          Brands We&rsquo;ve <span className="text-gradient-brand">Worked With</span>
        </h2>
      </div>

      <div className="relative mt-12 md:mt-16">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 md:w-32 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 md:w-32 bg-gradient-to-l from-background to-transparent" />
        <div className="flex w-max animate-marquee-reverse items-center">
          {loop.map((logo, i) => (
            <ClientLogoItem key={`${logo.name}-${i}`} name={logo.name} url={logo.url} />
          ))}
        </div>
      </div>
    </section>
  );
}



function Achievements({ openLightbox }: { openLightbox: (l: { type: "video" | "image"; src: string }) => void }) {
  const [expanded, setExpanded] = useState(false);
  const open = (src: string) => openLightbox({ type: "image", src });
  return (
    <section id="achievements" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <div className="text-xs uppercase tracking-[0.3em] text-brand font-semibold">Our Achievements</div>
          <h2 className="mt-4 text-4xl md:text-6xl font-bold">
            Real Results, <span className="text-gradient-brand">Real Growth</span>
          </h2>
          <p className="mt-6 max-w-3xl mx-auto text-base md:text-lg text-muted-foreground leading-relaxed">
            See the transformation in action. Explore real before-and-after results that showcase how we've helped our clients achieve remarkable social media growth, increased engagement, and stronger content performance through our creative strategies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {achievementImages.initial.map((src, i) => (
            <AchievementCard key={src} src={src} index={i} onOpen={open} />
          ))}
        </div>

        <div
          className={`grid overflow-hidden transition-all duration-700 ease-out ${
            expanded ? "grid-rows-[1fr] opacity-100 mt-5 md:mt-6" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="min-h-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {achievementImages.more.map((src, i) => (
                <AchievementCard key={src} src={src} index={i} onOpen={open} />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <button
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-brand px-8 py-3.5 text-sm font-semibold text-primary-foreground glow-brand hover:scale-[1.02] transition-transform"
          >
            {expanded ? "Show Less" : "See More"}
            <svg
              viewBox="0 0 24 24"
              className={`h-4 w-4 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

function Tools() {
  return (
    <section className="py-20 md:py-24 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <div className="text-xs uppercase tracking-[0.3em] text-brand font-semibold">Our Creative Tools</div>
        <h2 className="mt-4 text-3xl md:text-5xl font-bold">
          We Use Industry-Leading<br />Creative Software
        </h2>
        <div className="mt-12 grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-4 sm:gap-6">
          {tools.map((t) => (
            <div
              key={t.name}
              className="group flex flex-col items-center gap-3"
            >
              <img
                src={t.logo}
                alt={`${t.name} logo`}
                loading="lazy"
                width={96}
                height={96}
                className="h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 object-contain drop-shadow-lg transition-transform group-hover:scale-105"
              />
              <span className="text-xs sm:text-sm font-medium text-center text-muted-foreground">{t.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Industries() {
  const doubled = [...industries, ...industries];
  return (
    <section className="py-20 md:py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 text-center mb-12">
        <div className="text-xs uppercase tracking-[0.3em] text-brand font-semibold">Industries We Serve</div>
        <h2 className="mt-4 text-3xl md:text-5xl font-bold">From Startups to Luxury Brands</h2>
      </div>
      <div className="overflow-hidden">
        <div className="flex gap-4 animate-marquee-slow w-max">
          {doubled.map((ind, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-full border border-border bg-card/60 backdrop-blur px-6 py-3 whitespace-nowrap"
            >
              <span className="text-xl">{ind.icon}</span>
              <span className="text-sm md:text-base font-medium">{ind.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Portfolio({
  tab,
  setTab,
  openLightbox,
}: {
  tab: TabId;
  setTab: (t: TabId) => void;
  openLightbox: (l: { type: "video" | "image"; src: string }) => void;
}) {
  const videoMap: Record<string, string[]> = {
    documentary: documentaryVideos,
    podcast: podcastVideos,
    trailer: trailerVideos,
    shorts: shortVideos,
    ads: adVideos,
    showreels: showReels,
    motion: motionGraphics,
  };
  const imageMap: Record<string, string[]> = {
    logo: logoDesigns,
    banner: bannerDesigns,
    cards: invitationCards,
    posters: showPosters,
    social: socialCreatives,
  };
  const isVideo = tab in videoMap;
  const videos = videoMap[tab] ?? [];
  const images = imageMap[tab] ?? [];
  const isShorts = tab === "shorts" || tab === "ads" || tab === "motion";

  return (
    <section id="portfolio" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-xs uppercase tracking-[0.3em] text-brand font-semibold">Portfolio</div>
          <h2 className="mt-4 text-4xl md:text-6xl font-bold">
            Work That <span className="text-gradient-brand">Speaks</span>
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {portfolioTabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all border ${
                tab === t.id
                  ? "bg-gradient-brand text-primary-foreground border-transparent"
                  : "bg-card/60 border-border text-muted-foreground hover:text-foreground hover:border-brand/50"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {isVideo && (
          <div
            className={`grid gap-5 ${
              isShorts
                ? "grid-cols-2 md:grid-cols-4 lg:grid-cols-6"
                : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {videos.map((url) => (
              <button
                key={url}
                onClick={() => openLightbox({ type: "video", src: youtubeEmbed(url) })}
                className={`group relative overflow-hidden rounded-2xl border border-border bg-card ${
                  isShorts ? "aspect-[9/16]" : "aspect-video"
                }`}
              >
                <img
                  src={youtubeThumb(url)}
                  alt="Portfolio video"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="h-14 w-14 rounded-full bg-gradient-brand flex items-center justify-center glow-brand group-hover:scale-110 transition-transform">
                    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-primary-foreground ml-1"><path d="M8 5v14l11-7z"/></svg>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {tab === "websites" && (
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {websiteProjects.map((w) => (
              <a
                key={w.url}
                href={w.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500 hover:-translate-y-1.5 hover:border-brand/50 hover:glow-brand"
              >
                <div className="p-3 pb-0">
                  <div className="overflow-hidden rounded-t-xl border border-border border-b-0 bg-muted">
                    <div className="flex items-center gap-1.5 px-3 py-2 border-b border-border">
                      <span className="h-2 w-2 rounded-full bg-muted-foreground/40" />
                      <span className="h-2 w-2 rounded-full bg-muted-foreground/40" />
                      <span className="h-2 w-2 rounded-full bg-muted-foreground/40" />
                      <span className="ml-2 truncate text-[11px] text-muted-foreground">
                        {w.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                      </span>
                    </div>
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={w.image}
                        alt={`${w.name} website preview`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex items-end justify-between gap-4 p-5">
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold text-foreground">{w.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{w.type}</p>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground transition-all group-hover:bg-gradient-brand group-hover:text-primary-foreground group-hover:border-transparent">
                    View Website <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}

        {!isVideo && tab !== "websites" && (
          <div className="grid gap-5 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {images.map((src) => (
              <button
                key={src}
                onClick={() => openLightbox({ type: "image", src })}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card aspect-square"
              >
                <img
                  src={src}
                  alt="Portfolio design"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Lightbox({
  item,
  onClose,
}: {
  item: { type: "video" | "image"; src: string };
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 bg-background/95 backdrop-blur-lg flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button
        className="absolute top-6 right-6 h-10 w-10 rounded-full bg-card border border-border flex items-center justify-center text-foreground hover:bg-muted"
        onClick={onClose}
        aria-label="Close"
      >
        ✕
      </button>
      <div
        className="relative max-w-6xl w-full max-h-[90vh] flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {item.type === "video" ? (
          <div className="w-full aspect-video max-h-[85vh]">
            <iframe
              src={`${item.src}?autoplay=1`}
              className="w-full h-full rounded-2xl border border-border"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <img src={item.src} alt="Preview" className="max-h-[85vh] w-auto rounded-2xl" />
        )}
      </div>
    </div>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 px-6 relative">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[400px] w-[800px] rounded-full bg-brand/10 blur-[120px]" />
      </div>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-6xl font-bold">
            Let's Build Something<br />
            <span className="text-gradient-brand">Remarkable</span>
          </h2>
          <a
            href="https://sparkwavedigitalmedia.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-brand px-10 py-4 text-base font-semibold text-primary-foreground glow-brand hover:scale-[1.02] transition-transform"
          >
            Our Website
          </a>
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-3xl md:text-5xl font-bold tracking-tight">
            Start a Conversation on
          </h3>
          <a
            href="https://wa.me/919123645335"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#25D366] px-10 py-4 text-base font-bold text-white shadow-[0_10px_30px_-10px_rgba(37,211,102,0.5)] transition-all duration-300 ease-out hover:scale-105 hover:bg-[#128C7E] hover:shadow-[0_14px_40px_-10px_rgba(37,211,102,0.6)]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.96.52 3.86 1.51 5.53L2.05 22l4.68-1.55c1.53.83 3.26 1.27 5.01 1.27h.04c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.12 13.86c-.24.68-1.4 1.36-1.96 1.45-.53.09-1.03.21-3.42-.73-2.89-1.14-4.74-4.04-4.88-4.23-.14-.19-1.16-1.55-1.16-2.96 0-1.41.74-2.1.99-2.39.25-.29.53-.36.71-.36.17 0 .35 0 .5.01.18.01.4.07.61.23.24.18.92.89 1.18 1.22.1.13.17.27.02.44-.15.17-.22.26-.41.43-.18.17-.39.36-.56.48-.18.13-.36.27-.17.53.19.26.85 1.4 1.82 2.27 1.25 1.17 2.31 1.53 2.64 1.7.33.17.52.14.71-.09.19-.22.82-.96 1.04-1.29.22-.33.44-.28.74-.15.29.13 1.87.88 2.19 1.04.33.16.55.24.63.38.08.13.08.76-.16 1.43z" />
            </svg>
            WhatsApp
          </a>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-5">
          <a
            href="tel:+918794645418"
            className="rounded-2xl border border-border bg-card/60 backdrop-blur p-8 hover:border-brand/50 transition-colors group"
          >
            <div className="text-3xl mb-4">📞</div>
            <div className="text-sm text-muted-foreground uppercase tracking-widest">Phone</div>
            <div className="mt-2 text-lg font-semibold group-hover:text-gradient-brand transition-all">
              {"\u00a0+91 91236 45335 / +91 87946 45418"}
            </div>
          </a>
          <a
            href="mailto:sparkwave.socialmedia@gmail.com"
            className="rounded-2xl border border-border bg-card/60 backdrop-blur p-8 hover:border-brand/50 transition-colors group"
          >
            <div className="text-3xl mb-4">📧</div>
            <div className="text-sm text-muted-foreground uppercase tracking-widest">Email</div>
            <div className="mt-2 text-base font-semibold break-all group-hover:text-gradient-brand transition-all">
              sparkwave.socialmedia@gmail.com
            </div>
          </a>
          <div className="rounded-2xl border border-border bg-card/60 backdrop-blur p-8 hover:border-brand/50 transition-colors group">
            <div className="text-3xl mb-4">📍</div>
            <div className="text-sm text-muted-foreground uppercase tracking-widest">Office</div>
            <div className="mt-2 text-sm leading-relaxed text-foreground group-hover:text-gradient-brand transition-all">
              30, Masterda Sarani, Italgacha, Motilal Colony, Rajbari, Dum Dum, Kolkata, West Bengal 700079
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const socials = [
    { label: "Instagram", url: "https://www.instagram.com/spark__wave/" },
    { label: "Facebook", url: "https://www.facebook.com/sparkwave.socialmedia/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/company/sparkwavelinkedin" },
    { label: "WhatsApp", url: "https://wa.me/919123645335" },
  ];
  return (
    <footer className="force-dark bg-background border-t border-border py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center rounded-lg bg-[oklch(0.15_0.03_240)] px-3 py-1.5 transition-all duration-300 ease-out hover:scale-105 hover:shadow-[0_0_20px_-4px_var(--brand-glow)] focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer"
          >
            <img src={logoAsset.url} alt="SparkWave Digital Media" className="h-7 w-auto" />
          </button>
          <div className="text-xs text-muted-foreground">© {new Date().getFullYear()} SparkWave Digital Media. All Rights Reserved.</div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground mr-2">Connect with Us:</span>
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-border bg-card/60 backdrop-blur px-4 py-1.5 text-sm hover:border-brand/50 hover:text-brand transition-all"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
