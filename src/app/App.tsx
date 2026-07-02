import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import {
  Menu, X, ArrowRight, Star, MapPin, Phone, Mail,
  Instagram, Facebook, ChevronDown, ChevronLeft, ChevronRight,
  Clock, Car, Award, Wifi, Coffee, Wind,
} from "lucide-react";

// ── Data ─────────────────────────────────────────────────────────────────────

const ROOMS = [
  {
    id: 1,
    name: "Ivory Garden Suite",
    category: "Suite · 78 m²",
    price: "From $680",
    period: "per night",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=1000&fit=crop&auto=format",
    features: ["Private Terrace", "Rain Shower", "Forest Views"],
    desc: "Nestled among ancient fig trees, this suite opens to a walled garden terrace with morning mist views and a deep soaking tub carved from local limestone.",
  },
  {
    id: 2,
    name: "Meridian Penthouse",
    category: "Penthouse · 145 m²",
    price: "From $1,480",
    period: "per night",
    image: "https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=800&h=1000&fit=crop&auto=format",
    features: ["Panoramic Deck", "Private Pool", "Butler Service"],
    desc: "The pinnacle of elevated living. Four hundred feet above sea level, with nothing between you and the Adriatic horizon. A dedicated butler attends every detail.",
  },
  {
    id: 3,
    name: "Stone House Villa",
    category: "Villa · 210 m²",
    price: "From $2,200",
    period: "per night",
    image: "https://images.unsplash.com/photo-1731336478850-6bce7235e320?w=800&h=1000&fit=crop&auto=format",
    features: ["Private Garden", "Plunge Pool", "Chef's Kitchen"],
    desc: "A complete private residence carved from local limestone. Your own chef, an infinity edge pool, and a walled garden thick with rosemary and olive trees.",
  },
];

const EXPERIENCES = [
  {
    id: 1,
    title: "The Sanctum Spa",
    category: "Wellness",
    desc: "Ancient healing traditions meet contemporary science across six treatment rooms, a thermal circuit, and a rooftop meditation pavilion suspended above the treeline. Every programme is tailored to the individual.",
    image: "https://images.unsplash.com/photo-1760681555570-96b2f4f4a56c?w=1400&h=900&fit=crop&auto=format",
    alt: "Infinity pool overlooking forest at golden hour",
    cta: "Explore Wellness",
  },
  {
    id: 2,
    title: "Embers Restaurant",
    category: "Dining",
    desc: "Fire-kissed cuisine from an open hearth kitchen. Chef Mara Voss sources every ingredient from within forty kilometres, changing the menu with each passing season and sometimes with each passing day.",
    image: "https://images.unsplash.com/photo-1718463384055-738905bdd16e?w=1400&h=900&fit=crop&auto=format",
    alt: "Long candlelit dining table",
    cta: "Reserve a Table",
  },
  {
    id: 3,
    title: "Wild Terrains",
    category: "Adventures",
    desc: "From dawn hikes through cloud forest trails to starlit kayaking on the estuary, our expedition team crafts journeys that leave the ordinary far behind. No two experiences are the same.",
    image: "https://images.unsplash.com/photo-1759941607814-37cbfbdf668e?w=1400&h=900&fit=crop&auto=format",
    alt: "Wooden structure framing mountain landscape",
    cta: "Plan Your Journey",
  },
];

const TESTIMONIALS = [
  {
    id: 1,
    name: "Helena Voss",
    title: "Creative Director, Berlin",
    rating: 5,
    text: "Arriving at Solis felt like stepping into a story I never wanted to leave. The staff remembered every preference from our first conversation. The food made me weep, and I slept better than I had in years. We have already booked our return.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=96&h=96&fit=crop&auto=format",
  },
  {
    id: 2,
    name: "James Okafor",
    title: "Architect, London",
    rating: 5,
    text: "The architecture is extraordinary — every corner feels considered yet never precious. This is what luxury should always be: effortless, warm, and rooted in place. The thermal circuit alone was worth the journey.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=96&h=96&fit=crop&auto=format",
  },
  {
    id: 3,
    name: "Mei-Lin Tanaka",
    title: "Author, Tokyo",
    rating: 5,
    text: "I have stayed in many of the world's great hotels. Solis is something altogether different — more personal, more considered. The silence here is a luxury in itself. I wrote an entire chapter in three days.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=96&h=96&fit=crop&auto=format",
  },
];

const GALLERY = [
  { id: 1, url: "https://images.unsplash.com/photo-1742844552700-3926862c5311?w=700&h=900&fit=crop&auto=format", alt: "Elegant interior with outdoor view", ratio: "3/4" },
  { id: 2, url: "https://images.unsplash.com/photo-1782854356665-000b01a48016?w=700&h=500&fit=crop&auto=format", alt: "Hotel lounge with chandeliers and large windows", ratio: "7/5" },
  { id: 3, url: "https://images.unsplash.com/photo-1779269751115-d253a6e5471a?w=700&h=500&fit=crop&auto=format", alt: "Green tree reflecting in calm pool", ratio: "7/5" },
  { id: 4, url: "https://images.unsplash.com/photo-1777792405832-30a5c284cea1?w=700&h=900&fit=crop&auto=format", alt: "Wine glasses with fresh florals", ratio: "3/4" },
  { id: 5, url: "https://images.unsplash.com/photo-1781912823378-837f967146c1?w=700&h=500&fit=crop&auto=format", alt: "Outdoor dining under white drapes", ratio: "7/5" },
  { id: 6, url: "https://images.unsplash.com/photo-1605346434674-a440ca4dc4c0?w=700&h=500&fit=crop&auto=format", alt: "Luxury bedroom with dark nightstand", ratio: "7/5" },
];

const OFFERS = [
  {
    id: 1,
    tag: "Summer Retreat",
    title: "Seven Nights, Seven Experiences",
    desc: "Our most immersive programme. Each evening curated by a different world: stargazing dinners, dawn river journeys, stone bath ceremonies, and a private concert on the peninsula.",
    detail: "Includes $900 in curated experiences",
    image: "https://images.unsplash.com/photo-1767319499485-91227d0bdf61?w=800&h=560&fit=crop&auto=format",
    alt: "Infinity pool with lounge chairs overlooking grassy field",
  },
  {
    id: 2,
    tag: "Wellness Escape",
    title: "The Body & Mind Renewal",
    desc: "Five nights built around a personalised wellness programme with daily spa access, nutrition consultations, breathwork sessions, and private yoga at sunrise facing the sea.",
    detail: "Airport transfer and welcome ritual included",
    image: "https://images.unsplash.com/photo-1766246595915-8699ba4712fb?w=800&h=560&fit=crop&auto=format",
    alt: "Woman relaxing in outdoor hot tub",
  },
];

const AMENITIES = [
  { icon: Wifi, label: "Private fibre connectivity" },
  { icon: Coffee, label: "In-suite coffee ritual" },
  { icon: Wind, label: "Air-conditioning & heating" },
  { icon: Car, label: "Complimentary transfers" },
];

// ── Utilities ─────────────────────────────────────────────────────────────────

function FadeIn({
  children,
  delay = 0,
  className = "",
  direction = "up",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "left" | "right" | "none";
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const initial =
    direction === "up"
      ? { opacity: 0, y: 32 }
      : direction === "left"
      ? { opacity: 0, x: -32 }
      : direction === "right"
      ? { opacity: 0, x: 32 }
      : { opacity: 0 };
  const animate = inView
    ? { opacity: 1, y: 0, x: 0 }
    : initial;

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={animate}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span
      className={`block font-sans text-[11px] tracking-[0.3em] uppercase mb-5 ${
        light ? "text-ivory/40" : "text-bronze"
      }`}
    >
      {children}
    </span>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────────

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2 Guests");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Rotate testimonials
  useEffect(() => {
    const id = setInterval(
      () => setActiveTestimonial((t) => (t + 1) % TESTIMONIALS.length),
      6000
    );
    return () => clearInterval(id);
  }, []);

  return (
    <div className="bg-ivory text-charcoal font-sans overflow-x-hidden">

      {/* ──────────────────────── NAVIGATION ──────────────────────── */}
      <nav
        role="navigation"
        aria-label="Main navigation"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? "bg-ivory/96 backdrop-blur-md border-b border-stone/20 shadow-[0_1px_24px_rgba(28,26,24,0.06)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 xl:px-16 flex items-center justify-between h-[76px]">
          {/* Logo */}
          <a href="#" aria-label="Solis Retreat — return to top" className="flex flex-col leading-none select-none">
            <span
              className={`font-serif text-[22px] tracking-[0.15em] transition-colors duration-500 ${
                scrolled ? "text-charcoal" : "text-ivory"
              }`}
            >
              SOLIS
            </span>
            <span
              className={`font-sans text-[8px] tracking-[0.4em] uppercase transition-colors duration-500 ${
                scrolled ? "text-bronze" : "text-ivory/50"
              }`}
            >
              Boutique · Retreat
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-7 xl:gap-9" role="menubar">
            {["Rooms", "Dining", "Spa", "Experiences", "Gallery", "Offers", "Journal"].map((item) => (
              <li key={item} role="none">
                <a
                  href={`#${item.toLowerCase()}`}
                  role="menuitem"
                  className={`font-sans text-[11px] tracking-[0.18em] uppercase transition-colors duration-300 hover:text-bronze ${
                    scrolled ? "text-charcoal/60" : "text-ivory/70"
                  }`}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-5">
            <a
              href="#booking"
              className={`hidden lg:inline-flex items-center gap-2 font-sans text-[11px] tracking-[0.22em] uppercase px-6 py-3 border transition-all duration-300 ${
                scrolled
                  ? "border-bronze text-charcoal hover:bg-bronze hover:text-ivory hover:border-bronze"
                  : "border-ivory/40 text-ivory hover:bg-ivory/10"
              }`}
            >
              Reserve Now
            </a>
            <button
              className={`lg:hidden p-2 transition-colors ${scrolled ? "text-charcoal" : "text-ivory"}`}
              onClick={() => setMobileOpen((o) => !o)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-ivory border-t border-stone/20 px-6 pt-5 pb-8"
          >
            <ul className="space-y-4" role="menu">
              {["Rooms", "Dining", "Spa", "Experiences", "Gallery", "Offers", "Journal", "Contact"].map(
                (item) => (
                  <li key={item} role="none">
                    <a
                      href={`#${item.toLowerCase()}`}
                      role="menuitem"
                      className="block font-sans text-xs tracking-[0.2em] uppercase text-charcoal/60 hover:text-bronze transition-colors py-1"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
            <a
              href="#booking"
              className="mt-7 inline-block font-sans text-[11px] tracking-[0.22em] uppercase px-6 py-3 bg-charcoal text-ivory hover:bg-bronze transition-colors"
            >
              Reserve Now
            </a>
          </motion.div>
        )}
      </nav>

      {/* ──────────────────────── HERO ──────────────────────── */}
      <section
        aria-label="Hero"
        className="relative flex items-end min-h-screen"
        style={{ minHeight: "100svh" }}
      >
        {/* Background */}
        <div className="absolute inset-0 bg-charcoal overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1782854356665-000b01a48016?w=2000&h=1300&fit=crop&auto=format)",
            }}
            role="img"
            aria-label="Elegant hotel lounge with chandeliers and large windows"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-charcoal/15" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/30 via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-10 xl:px-16 pb-24 md:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="block font-sans text-[11px] tracking-[0.38em] uppercase text-ivory/50 mb-6">
              Pelješac Peninsula · Croatia
            </span>
            <h1 className="font-serif text-[52px] md:text-[72px] lg:text-[88px] xl:text-[100px] text-ivory leading-[1.02] mb-7 max-w-4xl">
              Where Stillness<br />Becomes{" "}
              <em className="italic text-bronze/90">Unforgettable</em>
            </h1>
            <p className="font-sans text-[15px] md:text-[17px] text-ivory/60 mb-10 max-w-md leading-[1.8]">
              Fourteen suites. One private peninsula. A philosophy of exceptional, unhurried hospitality.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a
                href="#rooms"
                className="inline-flex items-center justify-center gap-3 bg-bronze text-ivory font-sans text-[11px] tracking-[0.22em] uppercase px-8 py-4 hover:bg-bronze/90 transition-colors"
              >
                Explore Rooms <ArrowRight size={13} />
              </a>
              <a
                href="#experiences"
                className="inline-flex items-center justify-center gap-3 border border-ivory/30 text-ivory font-sans text-[11px] tracking-[0.22em] uppercase px-8 py-4 hover:bg-ivory/10 transition-colors"
              >
                Discover More
              </a>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-9 right-10 hidden md:flex flex-col items-center gap-2"
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        >
          <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-ivory/30 rotate-90 origin-center mb-4">
            Scroll
          </span>
          <ChevronDown size={16} className="text-ivory/30" />
        </motion.div>

        {/* Side label */}
        <div
          className="absolute right-10 top-1/2 -translate-y-1/2 hidden xl:block"
          aria-hidden
        >
          <span
            className="font-sans text-[9px] tracking-[0.35em] uppercase text-ivory/20"
            style={{ writingMode: "vertical-rl" }}
          >
            Est. 2019 · Adriatic Coast
          </span>
        </div>
      </section>

      {/* ──────────────────────── BOOKING BAR ──────────────────────── */}
      <section
        id="booking"
        aria-label="Booking widget"
        className="bg-charcoal"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 xl:px-16 py-5 md:py-0">
          <div className="flex flex-col md:flex-row md:items-stretch md:divide-x divide-ivory/10 gap-4 md:gap-0">
            <div className="flex items-center gap-3 pr-0 md:pr-8 py-0 md:py-5">
              <span className="font-serif text-sm italic text-ivory/40 hidden lg:block whitespace-nowrap">
                Reserve Your Stay
              </span>
            </div>

            {[
              {
                label: "Check In",
                node: (
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    aria-label="Check-in date"
                    className="w-full bg-transparent font-sans text-[13px] text-ivory outline-none cursor-pointer"
                  />
                ),
              },
              {
                label: "Check Out",
                node: (
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    aria-label="Check-out date"
                    className="w-full bg-transparent font-sans text-[13px] text-ivory outline-none cursor-pointer"
                  />
                ),
              },
              {
                label: "Guests",
                node: (
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    aria-label="Number of guests"
                    className="w-full bg-transparent font-sans text-[13px] text-ivory outline-none appearance-none cursor-pointer"
                  >
                    {["1 Guest", "2 Guests", "3 Guests", "4 Guests", "5+ Guests"].map((g) => (
                      <option key={g} value={g} className="bg-charcoal text-ivory">
                        {g}
                      </option>
                    ))}
                  </select>
                ),
              },
              {
                label: "Room Type",
                node: (
                  <select
                    aria-label="Room type"
                    className="w-full bg-transparent font-sans text-[13px] text-ivory outline-none appearance-none cursor-pointer"
                  >
                    {["All Rooms", "Ivory Garden Suite", "Meridian Penthouse", "Stone House Villa"].map(
                      (r) => (
                        <option key={r} value={r} className="bg-charcoal text-ivory">
                          {r}
                        </option>
                      )
                    )}
                  </select>
                ),
              },
            ].map(({ label, node }) => (
              <div key={label} className="flex-1 px-0 md:px-7 py-4 md:py-5">
                <label className="block font-sans text-[9px] tracking-[0.28em] uppercase text-ivory/35 mb-1.5">
                  {label}
                </label>
                {node}
              </div>
            ))}

            <div className="flex items-center pl-0 md:pl-6 py-2 md:py-0">
              <button className="w-full md:w-auto bg-bronze text-ivory font-sans text-[11px] tracking-[0.25em] uppercase px-8 py-4 hover:bg-bronze/90 transition-colors whitespace-nowrap">
                Check Availability
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────── BRAND STORY ──────────────────────── */}
      <section
        aria-labelledby="story-heading"
        className="py-36 md:py-48 px-6 md:px-10 xl:px-16 max-w-[1440px] mx-auto"
      >
        <div className="grid md:grid-cols-2 gap-16 md:gap-28 xl:gap-36 items-center">
          <FadeIn direction="left">
            <div>
              <Eyebrow>Our Philosophy</Eyebrow>
              <h2
                id="story-heading"
                className="font-serif text-[38px] md:text-[50px] xl:text-[58px] text-charcoal leading-[1.1] mb-8"
              >
                Fourteen Rooms.<br />
                One Singular{" "}
                <em className="italic text-bronze">Intention.</em>
              </h2>
              <p className="font-sans text-[15px] text-charcoal/55 leading-[1.9] mb-5">
                Solis was born from a simple conviction: that true luxury is not found in excess, but in the quality of attention. We built fourteen rooms — no more — so that every guest feels not like a visitor, but like a long-awaited friend.
              </p>
              <p className="font-sans text-[15px] text-charcoal/55 leading-[1.9] mb-10">
                Perched on a private peninsula above the Adriatic, our stone-and-timber retreat draws from the craft traditions of the Dalmatian coast, woven together with contemporary ease and a deep philosophy of nourishment.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-3 font-sans text-[11px] tracking-[0.22em] uppercase text-bronze border-b border-bronze pb-px hover:gap-5 transition-all"
              >
                Read Our Story <ArrowRight size={12} />
              </a>
            </div>
          </FadeIn>

          <FadeIn direction="right" delay={0.15}>
            <div className="relative">
              <div
                className="aspect-[4/5] bg-stone/30"
                style={{
                  backgroundImage:
                    "url(https://images.unsplash.com/photo-1742844552700-3926862c5311?w=900&h=1100&fit=crop&auto=format)",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
                role="img"
                aria-label="Elegant interior with stunning outdoor view"
              />
              {/* Floating stat cards */}
              <div className="absolute -bottom-7 -left-5 md:-left-10 bg-ivory border border-stone/25 p-5 shadow-sm">
                <div className="font-serif text-[42px] leading-none text-bronze mb-1">14</div>
                <div className="font-sans text-[10px] tracking-[0.2em] uppercase text-charcoal/40">
                  Curated Suites
                </div>
              </div>
              <div className="absolute -top-7 -right-5 md:-right-10 bg-charcoal p-5 shadow-sm">
                <div className="font-serif text-[36px] leading-none text-ivory mb-1">2019</div>
                <div className="font-sans text-[9px] tracking-[0.2em] uppercase text-ivory/35">
                  Est. Adriatic
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Stat strip */}
        <FadeIn delay={0.2} className="mt-28 md:mt-40">
          <div className="grid grid-cols-2 md:grid-cols-4 border border-stone/20">
            {[
              { num: "14", label: "Private Suites" },
              { num: "3★", label: "Michelin Recognition" },
              { num: "98%", label: "Guest Return Rate" },
              { num: "1 : 1", label: "Staff to Guest Ratio" },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className={`px-8 py-10 text-center ${i < 3 ? "border-r border-stone/20" : ""} ${i >= 2 ? "border-t border-stone/20 md:border-t-0" : ""}`}
              >
                <div className="font-serif text-[42px] md:text-[52px] text-charcoal mb-2 leading-none">
                  {stat.num}
                </div>
                <div className="font-sans text-[10px] tracking-[0.2em] uppercase text-charcoal/35">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* ──────────────────────── ROOMS & SUITES ──────────────────────── */}
      <section
        id="rooms"
        aria-labelledby="rooms-heading"
        className="pb-36 md:pb-48"
      >
        <div className="px-6 md:px-10 xl:px-16 max-w-[1440px] mx-auto mb-14">
          <FadeIn>
            <Eyebrow>Accommodation</Eyebrow>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
              <h2
                id="rooms-heading"
                className="font-serif text-[38px] md:text-[50px] xl:text-[58px] text-charcoal leading-[1.1]"
              >
                Rooms & Suites
              </h2>
              <a
                href="#"
                className="inline-flex items-center gap-2 font-sans text-[11px] tracking-[0.22em] uppercase text-bronze border-b border-bronze pb-px"
              >
                View All Rooms <ArrowRight size={12} />
              </a>
            </div>
          </FadeIn>
        </div>

        <div className="px-6 md:px-10 xl:px-16 max-w-[1440px] mx-auto grid md:grid-cols-3 gap-8 xl:gap-10">
          {ROOMS.map((room, i) => (
            <FadeIn key={room.id} delay={i * 0.12}>
              <article className="group cursor-pointer">
                <div className="relative overflow-hidden bg-stone/20 mb-6" style={{ aspectRatio: "4/5" }}>
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-[800ms] group-hover:scale-[1.04]"
                    style={{ backgroundImage: `url(${room.image})` }}
                    role="img"
                    aria-label={room.name}
                  />
                  <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/15 transition-colors duration-500" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-ivory/92 font-sans text-[9px] tracking-[0.18em] uppercase px-3 py-1.5 text-charcoal">
                      {room.category}
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="bg-bronze text-ivory font-sans text-[10px] tracking-[0.22em] uppercase px-5 py-2.5">
                      View Room
                    </span>
                  </div>
                </div>

                <h3 className="font-serif text-[22px] text-charcoal mb-2">{room.name}</h3>
                <p className="font-sans text-[13px] text-charcoal/50 leading-[1.85] mb-4">{room.desc}</p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {room.features.map((f) => (
                    <span
                      key={f}
                      className="font-sans text-[9px] tracking-[0.15em] uppercase text-charcoal/45 border border-stone/35 px-2.5 py-1"
                    >
                      {f}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-5 border-t border-stone/25">
                  <div>
                    <span className="font-serif text-[24px] text-charcoal">{room.price}</span>
                    <span className="font-sans text-[12px] text-charcoal/35 ml-2">{room.period}</span>
                  </div>
                  <a
                    href="#booking"
                    className="font-sans text-[11px] tracking-[0.2em] uppercase text-bronze border-b border-bronze pb-px hover:gap-2 transition-all"
                    aria-label={`Book ${room.name}`}
                  >
                    Book Now
                  </a>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        {/* Amenities strip */}
        <FadeIn delay={0.1} className="mt-20 md:mt-24 bg-sand">
          <div className="px-6 md:px-10 xl:px-16 max-w-[1440px] mx-auto py-10 flex flex-col md:flex-row md:items-center gap-8 md:gap-0 md:divide-x divide-stone/25">
            <span className="font-serif text-[15px] italic text-charcoal/40 md:pr-10 shrink-0">
              Every suite includes
            </span>
            {AMENITIES.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3 md:px-10">
                <Icon size={15} className="text-bronze shrink-0" aria-hidden />
                <span className="font-sans text-[12px] text-charcoal/55">{label}</span>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* ──────────────────────── EXPERIENCES ──────────────────────── */}
      <section
        id="experiences"
        aria-labelledby="exp-heading"
        className="bg-sand pt-36 md:pt-48 pb-0"
      >
        <div className="px-6 md:px-10 xl:px-16 max-w-[1440px] mx-auto mb-16">
          <FadeIn>
            <Eyebrow>Curated Experiences</Eyebrow>
            <h2
              id="exp-heading"
              className="font-serif text-[38px] md:text-[50px] xl:text-[58px] text-charcoal leading-[1.1] max-w-2xl"
            >
              Every Moment,<br />
              Intentionally{" "}
              <em className="italic text-bronze">Crafted</em>
            </h2>
          </FadeIn>
        </div>

        <div>
          {EXPERIENCES.map((exp, i) => (
            <FadeIn key={exp.id}>
              <div
                className={`flex flex-col ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Image */}
                <div className="md:w-[58%] relative overflow-hidden bg-stone/30">
                  <div
                    className="w-full aspect-[16/10] md:aspect-auto md:min-h-[520px] bg-cover bg-center"
                    style={{ backgroundImage: `url(${exp.image})` }}
                    role="img"
                    aria-label={exp.alt}
                  />
                </div>

                {/* Text */}
                <div
                  className={`md:w-[42%] bg-ivory flex items-center py-16 px-8 ${
                    i % 2 === 0
                      ? "md:pl-20 md:pr-14 xl:pl-24"
                      : "md:pr-20 md:pl-14 xl:pr-24"
                  }`}
                >
                  <div>
                    <Eyebrow>{exp.category}</Eyebrow>
                    <h3 className="font-serif text-[30px] md:text-[38px] text-charcoal mb-6 leading-[1.15]">
                      {exp.title}
                    </h3>
                    <p className="font-sans text-[14px] text-charcoal/50 leading-[1.95] mb-8">
                      {exp.desc}
                    </p>
                    <a
                      href="#"
                      className="inline-flex items-center gap-3 font-sans text-[11px] tracking-[0.22em] uppercase text-bronze border-b border-bronze pb-px hover:gap-5 transition-all"
                    >
                      {exp.cta} <ArrowRight size={12} />
                    </a>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ──────────────────────── GALLERY ──────────────────────── */}
      <section
        id="gallery"
        aria-labelledby="gallery-heading"
        className="py-36 md:py-48 px-6 md:px-10 xl:px-16 max-w-[1440px] mx-auto"
      >
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
            <div>
              <Eyebrow>Visual Journal</Eyebrow>
              <h2
                id="gallery-heading"
                className="font-serif text-[38px] md:text-[50px] xl:text-[58px] text-charcoal leading-[1.1]"
              >
                Gallery
              </h2>
            </div>
            <a
              href="#"
              className="inline-flex items-center gap-2 font-sans text-[11px] tracking-[0.22em] uppercase text-bronze border-b border-bronze pb-px"
            >
              Full Collection <ArrowRight size={12} />
            </a>
          </div>
        </FadeIn>

        {/* Masonry columns */}
        <div
          className="columns-1 sm:columns-2 lg:columns-3"
          style={{ columnGap: "12px" }}
        >
          {GALLERY.map((img, i) => (
            <FadeIn key={img.id} delay={i * 0.07} className="break-inside-avoid mb-3">
              <button
                className="block w-full relative overflow-hidden group cursor-pointer bg-stone/20 focus-visible:outline-2 focus-visible:outline-bronze focus-visible:outline-offset-2"
                onClick={() => setLightbox(i)}
                aria-label={`Open image: ${img.alt}`}
              >
                <div
                  className="w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.04]"
                  style={{
                    backgroundImage: `url(${img.url})`,
                    aspectRatio: img.ratio,
                  }}
                  role="img"
                  aria-label={img.alt}
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/28 transition-colors duration-500 flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-sans text-[9px] tracking-[0.3em] uppercase text-ivory bg-charcoal/60 px-4 py-2">
                    View
                  </span>
                </div>
              </button>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/96 flex items-center justify-center p-6 md:p-12"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal
          aria-label="Image lightbox"
        >
          <button
            className="absolute top-5 right-5 text-ivory/50 hover:text-ivory transition-colors p-2"
            onClick={() => setLightbox(null)}
            aria-label="Close lightbox"
          >
            <X size={22} />
          </button>
          <img
            src={GALLERY[lightbox].url.replace("w=700", "w=1400")}
            alt={GALLERY[lightbox].alt}
            className="max-h-[85vh] max-w-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4">
            <button
              className="text-ivory/40 hover:text-ivory transition-colors p-2"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((lightbox - 1 + GALLERY.length) % GALLERY.length);
              }}
            >
              <ChevronLeft size={20} />
            </button>
            <span className="font-sans text-[11px] text-ivory/30">
              {lightbox + 1} / {GALLERY.length}
            </span>
            <button
              className="text-ivory/40 hover:text-ivory transition-colors p-2"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((lightbox + 1) % GALLERY.length);
              }}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      )}

      {/* ──────────────────────── TESTIMONIALS ──────────────────────── */}
      <section
        aria-labelledby="testimonials-heading"
        className="bg-charcoal py-36 md:py-48 px-6 md:px-10 xl:px-16"
      >
        <div className="max-w-[860px] mx-auto text-center">
          <FadeIn>
            <Eyebrow light>Guest Stories</Eyebrow>
            <h2
              id="testimonials-heading"
              className="font-serif text-[38px] md:text-[50px] xl:text-[58px] text-ivory mb-20 leading-[1.1]"
            >
              In Their Own Words
            </h2>
          </FadeIn>

          <div className="relative" style={{ minHeight: 320 }}>
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: i === activeTestimonial ? 1 : 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 flex flex-col items-center"
                aria-hidden={i !== activeTestimonial}
                role="group"
                aria-roledescription="testimonial"
              >
                <div className="flex gap-1 mb-7" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={13} className="text-bronze fill-bronze" aria-hidden />
                  ))}
                </div>
                <blockquote className="font-serif text-[18px] md:text-[22px] xl:text-[24px] text-ivory/75 leading-[1.75] mb-9 italic max-w-[700px]">
                  &ldquo;{t.text}&rdquo;
                </blockquote>
                <div className="flex items-center gap-4">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover grayscale opacity-60"
                  />
                  <div className="text-left">
                    <div className="font-sans text-[13px] text-ivory/80">{t.name}</div>
                    <div className="font-sans text-[11px] text-ivory/35">{t.title}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Dot navigation */}
          <div className="flex justify-center items-center gap-4 mt-10" role="tablist" aria-label="Testimonials">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === activeTestimonial}
                aria-label={`Testimonial ${i + 1}`}
                onClick={() => setActiveTestimonial(i)}
                className={`h-px transition-all duration-400 ${
                  i === activeTestimonial ? "w-10 bg-bronze" : "w-5 bg-ivory/20"
                }`}
              />
            ))}
          </div>

          {/* Prev / next */}
          <div className="flex justify-center gap-3 mt-8">
            <button
              className="text-ivory/25 hover:text-ivory/60 transition-colors p-2"
              onClick={() => setActiveTestimonial((activeTestimonial - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              className="text-ivory/25 hover:text-ivory/60 transition-colors p-2"
              onClick={() => setActiveTestimonial((activeTestimonial + 1) % TESTIMONIALS.length)}
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* ──────────────────────── SEASONAL OFFERS ──────────────────────── */}
      <section
        id="offers"
        aria-labelledby="offers-heading"
        className="py-36 md:py-48 px-6 md:px-10 xl:px-16 max-w-[1440px] mx-auto"
      >
        <FadeIn>
          <Eyebrow>Special Offers</Eyebrow>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-14">
            <h2
              id="offers-heading"
              className="font-serif text-[38px] md:text-[50px] xl:text-[58px] text-charcoal leading-[1.1]"
            >
              Seasonal Escapes
            </h2>
            <a
              href="#"
              className="inline-flex items-center gap-2 font-sans text-[11px] tracking-[0.22em] uppercase text-bronze border-b border-bronze pb-px"
            >
              All Offers <ArrowRight size={12} />
            </a>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8 xl:gap-10">
          {OFFERS.map((offer, i) => (
            <FadeIn key={offer.id} delay={i * 0.14}>
              <article className="group cursor-pointer">
                <div className="relative overflow-hidden bg-stone/20 mb-7" style={{ aspectRatio: "16/10" }}>
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-[800ms] group-hover:scale-[1.04]"
                    style={{ backgroundImage: `url(${offer.image})` }}
                    role="img"
                    aria-label={offer.alt}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 to-transparent" />
                  <div className="absolute top-5 left-5">
                    <span className="bg-bronze text-ivory font-sans text-[9px] tracking-[0.25em] uppercase px-3 py-1.5">
                      {offer.tag}
                    </span>
                  </div>
                </div>

                <h3 className="font-serif text-[26px] md:text-[30px] text-charcoal mb-3 leading-[1.2]">
                  {offer.title}
                </h3>
                <p className="font-sans text-[13px] text-charcoal/50 leading-[1.85] mb-4">{offer.desc}</p>
                <div className="flex items-center gap-2 mb-6">
                  <Award size={12} className="text-bronze shrink-0" aria-hidden />
                  <span className="font-sans text-[12px] text-bronze">{offer.detail}</span>
                </div>
                <a
                  href="#booking"
                  className="inline-flex items-center gap-3 font-sans text-[11px] tracking-[0.22em] uppercase text-charcoal border-b border-charcoal/25 pb-px hover:text-bronze hover:border-bronze transition-colors"
                >
                  Enquire Now <ArrowRight size={12} />
                </a>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ──────────────────────── DESTINATION ──────────────────────── */}
      <section
        aria-labelledby="location-heading"
        className="bg-sand py-36 md:py-48 px-6 md:px-10 xl:px-16"
      >
        <div className="max-w-[1440px] mx-auto grid md:grid-cols-2 gap-16 md:gap-24 xl:gap-32 items-center">
          <FadeIn direction="left">
            <div>
              <Eyebrow>Getting Here</Eyebrow>
              <h2
                id="location-heading"
                className="font-serif text-[38px] md:text-[50px] xl:text-[58px] text-charcoal leading-[1.1] mb-7"
              >
                The Adriatic<br />
                Peninsula,{" "}
                <em className="italic text-bronze">Croatia</em>
              </h2>
              <p className="font-sans text-[14px] text-charcoal/50 leading-[1.95] mb-10">
                Perched where ancient pine forests meet crystal waters, Solis occupies a private peninsula reachable only by boat. The nearest village is twelve minutes away. The nearest city, a world apart.
              </p>
              <div className="space-y-5 mb-11">
                {[
                  { icon: MapPin, text: "Pelješac Peninsula, Dalmatia, Croatia" },
                  { icon: Clock, text: "Nearest Airport: Dubrovnik (DBV) — 90 min" },
                  { icon: Car, text: "Private transfers arranged upon reservation" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-start gap-4">
                    <Icon size={14} className="text-bronze mt-0.5 shrink-0" aria-hidden />
                    <span className="font-sans text-[13px] text-charcoal/55 leading-relaxed">{text}</span>
                  </div>
                ))}
              </div>
              <a
                href="#"
                className="inline-flex items-center gap-3 font-sans text-[11px] tracking-[0.22em] uppercase text-bronze border-b border-bronze pb-px hover:gap-5 transition-all"
              >
                Travel Directions <ArrowRight size={12} />
              </a>
            </div>
          </FadeIn>

          <FadeIn direction="right" delay={0.15}>
            <div className="relative">
              <div
                className="aspect-square bg-stone/30 overflow-hidden"
                style={{
                  backgroundImage:
                    "url(https://images.unsplash.com/photo-1637730827702-de34e9ae4ede?w=900&h=900&fit=crop&auto=format)",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
                role="img"
                aria-label="Aerial view of the hotel property"
              >
                <div className="absolute inset-0 bg-charcoal/15" />
              </div>
              {/* Overlay card */}
              <div className="absolute bottom-6 left-6 bg-ivory/93 backdrop-blur-sm px-5 py-4 shadow-sm">
                <div className="flex items-center gap-2 mb-1.5">
                  <MapPin size={11} className="text-bronze" aria-hidden />
                  <span className="font-sans text-[9px] tracking-[0.25em] uppercase text-charcoal/40">
                    Solis Retreat
                  </span>
                </div>
                <div className="font-serif text-[14px] text-charcoal">
                  Pelješac Peninsula · Croatia
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ──────────────────────── NEWSLETTER ──────────────────────── */}
      <section
        aria-labelledby="newsletter-heading"
        className="py-24 md:py-32 px-6 md:px-10 border-t border-b border-stone/20"
      >
        <div className="max-w-[600px] mx-auto text-center">
          <FadeIn>
            <Eyebrow>Journal & Offers</Eyebrow>
            <h2
              id="newsletter-heading"
              className="font-serif text-[32px] md:text-[40px] text-charcoal mb-4 leading-[1.15]"
            >
              Stay in the Conversation
            </h2>
            <p className="font-sans text-[13px] text-charcoal/45 mb-9 leading-[1.9] max-w-md mx-auto">
              Seasonal stories, exclusive offers, and the occasional revelation from our peninsula — delivered only when something worth sharing arrives.
            </p>

            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-bronze/30 px-8 py-5 text-center"
              >
                <p className="font-serif text-[18px] text-charcoal italic">Thank you for joining us.</p>
                <p className="font-sans text-[12px] text-charcoal/40 mt-1">Expect something beautiful soon.</p>
              </motion.div>
            ) : (
              <form
                className="flex border border-stone/30 max-w-[420px] mx-auto"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email) setSubscribed(true);
                }}
                noValidate
              >
                <input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  aria-label="Email address for newsletter"
                  className="flex-1 px-5 py-4 font-sans text-[13px] bg-transparent outline-none text-charcoal placeholder-charcoal/25"
                />
                <button
                  type="submit"
                  className="bg-charcoal text-ivory font-sans text-[10px] tracking-[0.25em] uppercase px-6 py-4 hover:bg-bronze transition-colors"
                >
                  Subscribe
                </button>
              </form>
            )}

            <p className="font-sans text-[10px] text-charcoal/25 mt-4">
              No frequency. No noise. Only what matters.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ──────────────────────── FOOTER ──────────────────────── */}
      <footer className="bg-charcoal pt-20 md:pt-24 pb-10 px-6 md:px-10 xl:px-16">
        <div className="max-w-[1440px] mx-auto">
          {/* Top grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 mb-16 md:mb-20">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <div className="mb-5">
                <div className="font-serif text-[22px] text-ivory tracking-[0.15em]">SOLIS</div>
                <div className="font-sans text-[8px] tracking-[0.4em] uppercase text-bronze">
                  Boutique · Retreat
                </div>
              </div>
              <p className="font-sans text-[12px] text-ivory/35 leading-[1.85] mb-7 max-w-[190px]">
                A private peninsula sanctuary on the Adriatic coast of Croatia. Fourteen rooms. Infinite stillness.
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-ivory/25 hover:text-bronze transition-colors" aria-label="Instagram">
                  <Instagram size={16} />
                </a>
                <a href="#" className="text-ivory/25 hover:text-bronze transition-colors" aria-label="Facebook">
                  <Facebook size={16} />
                </a>
              </div>
            </div>

            {/* Explore */}
            <div>
              <h3 className="font-sans text-[9px] tracking-[0.3em] uppercase text-ivory/25 mb-5">
                Explore
              </h3>
              <ul className="space-y-3">
                {["Rooms & Suites", "Dining", "Spa & Wellness", "Experiences", "Gallery", "Seasonal Offers"].map(
                  (link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="font-sans text-[12px] text-ivory/40 hover:text-bronze transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Information */}
            <div>
              <h3 className="font-sans text-[9px] tracking-[0.3em] uppercase text-ivory/25 mb-5">
                Information
              </h3>
              <ul className="space-y-3">
                {["About Solis", "Journal", "Weddings & Events", "Sustainability", "Press Kit", "Careers"].map(
                  (link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="font-sans text-[12px] text-ivory/40 hover:text-bronze transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-sans text-[9px] tracking-[0.3em] uppercase text-ivory/25 mb-5">
                Contact
              </h3>
              <div className="space-y-5">
                {[
                  { icon: MapPin, text: "Pelješac Peninsula\nDalmatia, Croatia" },
                  { icon: Phone, text: "+385 20 123 456" },
                  { icon: Mail, text: "stay@solisretreat.com" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex gap-3">
                    <Icon size={12} className="text-bronze mt-0.5 shrink-0" aria-hidden />
                    <span className="font-sans text-[12px] text-ivory/40 whitespace-pre-line leading-[1.75]">
                      {text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-ivory/8 pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <span className="font-sans text-[11px] text-ivory/18">
              © 2025 Solis Retreat. All rights reserved.
            </span>
            <nav aria-label="Footer legal links">
              <ul className="flex flex-wrap gap-5">
                {["Privacy Policy", "Terms of Use", "Cookie Settings", "Accessibility"].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-sans text-[11px] text-ivory/18 hover:text-ivory/45 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
