import { useState, useEffect } from "react";

// ── icons ──────────────────────────────────────────────────────────────────
const StarIcon = () => (
  <svg className="w-5 h-5 text-yellow-400 fill-yellow-400" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
  </svg>
);

const CheckIcon = () => (
  <svg className="w-5 h-5 text-teal-400" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
  </svg>
);

const PhoneIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.66A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.66a16 16 0 006.43 6.43l1.01-1.01a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
  </svg>
);

const MapPinIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
  </svg>
);

const MenuIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
  </svg>
);

const CloseIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

// ── data ───────────────────────────────────────────────────────────────────
const services = [
  {
    icon: "🦷",
    title: "Soins Dentaires Généraux",
    description: "Consultations complètes, détartrage, obturations et soins de canal pour maintenir votre santé bucco-dentaire au quotidien.",
    color: "from-teal-400 to-cyan-500",
    bg: "bg-teal-50",
    border: "border-teal-100",
  },
  {
    icon: "✨",
    title: "Blanchiment Dentaire",
    description: "Retrouvez un sourire éclatant grâce à nos techniques de blanchiment professionnelles, sûres et efficaces.",
    color: "from-sky-400 to-blue-500",
    bg: "bg-sky-50",
    border: "border-sky-100",
  },
  {
    icon: "😁",
    title: "Orthodontie",
    description: "Alignement parfait de vos dents avec nos appareils orthodontiques modernes, adaptés à tous les âges.",
    color: "from-violet-400 to-purple-500",
    bg: "bg-violet-50",
    border: "border-violet-100",
  },
  {
    icon: "🏆",
    title: "Implants Dentaires",
    description: "Solutions permanentes et naturelles pour remplacer les dents manquantes grâce à la pose d'implants de haute qualité.",
    color: "from-amber-400 to-orange-500",
    bg: "bg-amber-50",
    border: "border-amber-100",
  },
  {
    icon: "💎",
    title: "Facettes Esthétiques",
    description: "Transformez votre sourire avec nos facettes en céramique, pour une apparence naturelle et un résultat parfait.",
    color: "from-rose-400 to-pink-500",
    bg: "bg-rose-50",
    border: "border-rose-100",
  },
  {
    icon: "🧒",
    title: "Dentisterie Pédiatrique",
    description: "Des soins bienveillants et adaptés pour les enfants, dans un environnement chaleureux et rassurant.",
    color: "from-green-400 to-emerald-500",
    bg: "bg-green-50",
    border: "border-green-100",
  },
];

const testimonials = [
  {
    name: "Fatima Z.",
    location: "Agadir",
    rating: 5,
    comment: "Une expérience exceptionnelle ! L'équipe est très professionnelle et accueillante. Mon sourire a été complètement transformé grâce à leurs facettes. Je recommande vivement !",
    avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=80&w=80",
    treatment: "Facettes Esthétiques",
  },
  {
    name: "Youssef A.",
    location: "Agadir",
    rating: 5,
    comment: "Le meilleur centre dentaire d'Agadir ! J'ai fait poser un implant et le résultat est naturel. Le personnel est à l'écoute et rassure à chaque étape.",
    avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=80&w=80",
    treatment: "Implant Dentaire",
  },
  {
    name: "Nadia M.",
    location: "Inezgane",
    rating: 5,
    comment: "Très satisfaite du blanchiment dentaire ! Résultat visible dès la première séance. Clinique propre, moderne et équipe souriante. Merci Souss Dental Center !",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=80&w=80",
    treatment: "Blanchiment Dentaire",
  },
  {
    name: "Hamid B.",
    location: "Ait Melloul",
    rating: 5,
    comment: "Mon fils a été suivi pour son orthodontie. Le docteur est excellent, très patient avec les enfants. Résultats superbes après le traitement. Merci infiniment !",
    avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=80&w=80",
    treatment: "Orthodontie",
  },
];

const stats = [
  { value: "5000+", label: "Patients Satisfaits" },
  { value: "10+", label: "Années d'Expérience" },
  { value: "15+", label: "Services Proposés" },
  { value: "100%", label: "Matériaux Certifiés" },
];

// ── component ──────────────────────────────────────────────────────────────
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="font-sans bg-white text-gray-800 overflow-x-hidden">
      {/* ── NAV ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-md">
                <span className="text-white text-lg">🦷</span>
              </div>
              <div>
                <span className={`font-bold text-lg leading-none block transition-colors ${scrolled ? "text-gray-900" : "text-white"}`}>
                  Souss Dental
                </span>
                <span className={`text-xs font-medium leading-none transition-colors ${scrolled ? "text-teal-600" : "text-teal-300"}`}>
                  Center
                </span>
              </div>
            </div>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-7">
              {["accueil", "services", "pourquoi-nous", "temoignages", "contact"].map((id) => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className={`text-sm font-medium capitalize transition-colors hover:text-teal-500 ${
                    scrolled ? "text-gray-700" : "text-white/90"
                  }`}
                >
                  {id === "pourquoi-nous" ? "Pourquoi nous" : id.charAt(0).toUpperCase() + id.slice(1)}
                </button>
              ))}
            </div>

            {/* CTA + mobile toggle */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => scrollTo("contact")}
                className="hidden md:flex items-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg shadow-teal-200 hover:shadow-teal-300 hover:scale-105 transition-all duration-200"
              >
                📅 Prendre RDV
              </button>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className={`md:hidden p-2 rounded-lg transition-colors ${scrolled ? "text-gray-700" : "text-white"}`}
              >
                {menuOpen ? <CloseIcon /> : <MenuIcon />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden transition-all duration-300 overflow-hidden ${
            menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white border-t border-gray-100 px-4 py-4 space-y-1">
            {["accueil", "services", "pourquoi-nous", "temoignages", "contact"].map((id) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="block w-full text-left px-3 py-2.5 text-gray-700 hover:text-teal-600 hover:bg-teal-50 rounded-lg text-sm font-medium transition-colors capitalize"
              >
                {id === "pourquoi-nous" ? "Pourquoi nous" : id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            ))}
            <button
              onClick={() => scrollTo("contact")}
              className="w-full mt-2 bg-gradient-to-r from-teal-500 to-cyan-600 text-white px-5 py-3 rounded-xl text-sm font-semibold shadow-md"
            >
              📅 Prendre Rendez-vous
            </button>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section id="accueil" className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/3881451/pexels-photo-3881451.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600"
            alt="Souss Dental Center"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent" />
        </div>

        {/* Floating shapes */}
        <div className="absolute top-32 right-20 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl animate-pulse hidden lg:block" />
        <div className="absolute bottom-20 right-40 w-48 h-48 bg-cyan-400/10 rounded-full blur-2xl animate-pulse hidden lg:block" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="max-w-2xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
              Centre Dentaire Agréé — Agadir, Maroc 🇲🇦
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Votre Sourire,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-300">
                Notre Priorité
              </span>
            </h1>

            <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-lg">
              Chez <strong className="text-white">Souss Dental Center</strong>, nous combinons technologie
              de pointe et expertise médicale pour vous offrir des soins dentaires d'excellence à Agadir.
            </p>

            {/* Features */}
            <div className="flex flex-wrap gap-3 mb-10">
              {["Équipements Modernes", "Équipe Experte", "Tarifs Accessibles"].map((f) => (
                <div key={f} className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 px-3 py-1.5 rounded-full text-sm">
                  <CheckIcon />
                  {f}
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollTo("contact")}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-8 py-4 rounded-2xl font-bold text-base shadow-xl shadow-teal-500/30 hover:shadow-teal-500/50 hover:scale-105 transition-all duration-200"
              >
                📅 Prendre Rendez-vous
              </button>
              <button
                onClick={() => scrollTo("services")}
                className="flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-2xl font-semibold text-base hover:bg-white/20 transition-all duration-200"
              >
                Découvrir Nos Services →
              </button>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="absolute bottom-0 left-0 right-0 z-10 bg-white/95 backdrop-blur-md border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-2xl font-extrabold text-teal-600">{s.value}</div>
                  <div className="text-xs text-gray-500 font-medium">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <span className="inline-block bg-teal-50 text-teal-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 border border-teal-100">
              Ce Que Nous Offrons
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              Nos Services Dentaires
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-base">
              Une gamme complète de soins dentaires pour toute la famille, alliant expertise médicale et confort patient.
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className={`group relative ${s.bg} border ${s.border} rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden`}
              >
                {/* Decorative circle */}
                <div className={`absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br ${s.color} opacity-10 rounded-full group-hover:opacity-20 transition-opacity`} />
                
                <div className={`inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br ${s.color} rounded-2xl text-2xl shadow-md mb-4`}>
                  {s.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{s.description}</p>

                <div className={`mt-4 inline-flex items-center gap-1 text-sm font-semibold bg-gradient-to-r ${s.color} bg-clip-text text-transparent`}>
                  En savoir plus <span>→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section id="pourquoi-nous" className="py-24 bg-gradient-to-br from-teal-600 via-teal-700 to-cyan-800 relative overflow-hidden">
        {/* Decorative shapes */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <span className="inline-block bg-white/10 text-teal-100 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 border border-white/20">
                Pourquoi Nous Choisir ?
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-6">
                L'Excellence Dentaire au Cœur d'Agadir
              </h2>
              <p className="text-teal-100 text-base leading-relaxed mb-8">
                Souss Dental Center vous accueille dans un espace moderne et confortable, équipé des dernières technologies pour des soins précis et indolores. Notre équipe de professionnels dévoués met tout en œuvre pour votre bien-être.
              </p>

              <div className="space-y-4">
                {[
                  { icon: "🏥", text: "Cabinet équipé de technologies de dernière génération" },
                  { icon: "👨‍⚕️", text: "Dentistes expérimentés et certifiés en spécialités multiples" },
                  { icon: "🛡️", text: "Protocoles d'hygiène et stérilisation stricts" },
                  { icon: "💳", text: "Tarifs transparents, facilités de paiement disponibles" },
                  { icon: "⏱️", text: "Rendez-vous rapides et horaires flexibles pour vous servir" },
                ].map((item) => (
                  <div key={item.text} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center text-xl border border-white/20">
                      {item.icon}
                    </div>
                    <p className="text-white/90 text-sm leading-relaxed pt-2">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right – image grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-2xl h-48">
                  <img
                    src="https://images.pexels.com/photos/6502344/pexels-photo-6502344.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400"
                    alt="Équipement dentaire"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-2xl h-36">
                  <img
                    src="https://images.pexels.com/photos/4270094/pexels-photo-4270094.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=400"
                    alt="Consultation dentaire"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="rounded-2xl overflow-hidden shadow-2xl h-36">
                  <img
                    src="https://images.pexels.com/photos/4270361/pexels-photo-4270361.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=400"
                    alt="Modèle dentaire"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-2xl h-48">
                  <img
                    src="https://images.pexels.com/photos/19879757/pexels-photo-19879757.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400"
                    alt="Soins dentaires"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="temoignages" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block bg-amber-50 text-amber-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 border border-amber-100">
              Ce Que Disent Nos Patients
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              Témoignages
            </h2>
            <p className="text-gray-500 max-w-lg mx-auto text-base">
              La satisfaction de nos patients est notre plus grande récompense. Découvrez leurs expériences.
            </p>
          </div>

          {/* Featured testimonial */}
          <div className="max-w-3xl mx-auto mb-10">
            <div className="relative bg-gradient-to-br from-teal-50 to-cyan-50 border border-teal-100 rounded-3xl p-8 shadow-lg transition-all duration-500">
              <div className="absolute top-6 right-8 text-6xl text-teal-200 font-serif leading-none">"</div>
              
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>

              <p className="text-gray-700 text-lg leading-relaxed mb-6 relative z-10">
                {testimonials[activeTestimonial].comment}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={testimonials[activeTestimonial].avatar}
                    alt={testimonials[activeTestimonial].name}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-teal-300"
                  />
                  <div>
                    <div className="font-bold text-gray-900">{testimonials[activeTestimonial].name}</div>
                    <div className="text-sm text-gray-500">{testimonials[activeTestimonial].location}</div>
                  </div>
                </div>
                <div className="hidden sm:flex items-center gap-2 bg-teal-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                  <span>🦷</span>
                  {testimonials[activeTestimonial].treatment}
                </div>
              </div>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  className={`transition-all duration-300 rounded-full ${
                    i === activeTestimonial ? "w-8 h-2.5 bg-teal-500" : "w-2.5 h-2.5 bg-gray-200"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* All testimonials grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {testimonials.map((t, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                className={`text-left p-4 rounded-2xl border transition-all duration-300 ${
                  i === activeTestimonial
                    ? "border-teal-300 bg-teal-50 shadow-md"
                    : "border-gray-100 bg-gray-50 hover:border-teal-200 hover:bg-teal-50/50"
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <img src={t.avatar} alt={t.name} className="w-8 h-8 rounded-full object-cover" />
                  <div>
                    <div className="text-xs font-bold text-gray-800">{t.name}</div>
                    <div className="text-xs text-gray-400">{t.location}</div>
                  </div>
                </div>
                <div className="flex gap-0.5 mb-1">
                  {[...Array(t.rating)].map((_, j) => (
                    <svg key={j} className="w-3 h-3 text-yellow-400 fill-yellow-400" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-xs text-gray-600 line-clamp-2">{t.comment}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── APPOINTMENT CTA ── */}
      <section id="rdv" className="py-20 bg-gradient-to-r from-gray-900 to-gray-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-4 left-10 text-9xl">🦷</div>
          <div className="absolute top-10 right-20 text-7xl">✨</div>
          <div className="absolute bottom-4 left-1/3 text-8xl">😁</div>
        </div>
        <div className="relative max-w-4xl mx-auto text-center px-4 sm:px-6">
          <span className="inline-block bg-teal-500/20 text-teal-300 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 border border-teal-500/30">
            Prenez Soin de Votre Sourire
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Prêt à Transformer Votre Sourire ?
          </h2>
          <p className="text-gray-400 text-base mb-10 max-w-xl mx-auto">
            Contactez-nous dès aujourd'hui pour prendre rendez-vous. Notre équipe est disponible pour vous accueillir et répondre à toutes vos questions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+212528227157"
              className="flex items-center justify-center gap-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-8 py-4 rounded-2xl font-bold text-base shadow-xl shadow-teal-500/20 hover:scale-105 transition-all duration-200"
            >
              <PhoneIcon />
              Appeler Maintenant
            </a>
            <a
              href="https://www.instagram.com/souss_dental_center/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-4 rounded-2xl font-bold text-base shadow-xl shadow-pink-500/20 hover:scale-105 transition-all duration-200"
            >
              <InstagramIcon />
              Instagram
            </a>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block bg-teal-50 text-teal-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 border border-teal-100">
              Nous Trouver
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
              Contactez-Nous
            </h2>
            <p className="text-gray-500 max-w-md mx-auto text-base">
              Nous sommes à votre disposition pour vous aider et vous accueillir dans notre centre.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Info cards */}
            <div className="space-y-5">
              {/* Address */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-teal-50 border border-teal-100 rounded-xl flex items-center justify-center text-teal-600">
                  <MapPinIcon />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Adresse</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Avenue Hassan I, Imm Chaimaa N°5,<br />
                    Au dessus de Sofac Crédit,<br />
                    <strong>Agadir, Maroc 🇲🇦</strong>
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-teal-50 border border-teal-100 rounded-xl flex items-center justify-center text-teal-600">
                  <PhoneIcon />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Téléphone</h3>
                  <a href="tel:+212528227157" className="block text-teal-600 hover:text-teal-700 font-semibold text-sm transition-colors">
                    +212 528 227 157
                  </a>
                  <a href="tel:+212614786058" className="block text-teal-600 hover:text-teal-700 font-semibold text-sm transition-colors">
                    +212 614 786 058
                  </a>
                </div>
              </div>

              {/* Instagram */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-pink-50 to-rose-50 border border-pink-100 rounded-xl flex items-center justify-center text-pink-500">
                  <InstagramIcon />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Instagram</h3>
                  <a
                    href="https://www.instagram.com/souss_dental_center/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-pink-500 hover:text-pink-600 font-semibold text-sm transition-colors"
                  >
                    @souss_dental_center
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-teal-50 border border-teal-100 rounded-xl flex items-center justify-center text-xl">
                    🕐
                  </div>
                  <h3 className="font-bold text-gray-900">Horaires d'Ouverture</h3>
                </div>
                <div className="space-y-2">
                  {[
                    { day: "Lundi – Vendredi", hours: "09:00 – 19:00" },
                    { day: "Samedi", hours: "09:00 – 17:00" },
                    { day: "Dimanche", hours: "Fermé" },
                  ].map((h) => (
                    <div key={h.day} className="flex justify-between text-sm">
                      <span className="text-gray-600">{h.day}</span>
                      <span className={`font-semibold ${h.hours === "Fermé" ? "text-red-400" : "text-teal-600"}`}>
                        {h.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Appointment form */}
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
              <h3 className="text-2xl font-extrabold text-gray-900 mb-2">Prendre Rendez-vous</h3>
              <p className="text-gray-500 text-sm mb-6">Remplissez ce formulaire et nous vous contacterons dans les plus brefs délais.</p>

              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Prénom *</label>
                    <input
                      type="text"
                      placeholder="Votre prénom"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nom *</label>
                    <input
                      type="text"
                      placeholder="Votre nom"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Téléphone *</label>
                  <input
                    type="tel"
                    placeholder="+212 6XX XXX XXX"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Service Souhaité</label>
                  <select className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition-all bg-white">
                    <option value="">Choisir un service...</option>
                    {services.map((s) => (
                      <option key={s.title} value={s.title}>{s.title}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Date Souhaitée</label>
                  <input
                    type="date"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message (optionnel)</label>
                  <textarea
                    rows={3}
                    placeholder="Décrivez brièvement votre problème ou votre demande..."
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 text-white py-4 rounded-xl font-bold text-base shadow-lg shadow-teal-200 hover:shadow-teal-300 hover:scale-[1.01] transition-all duration-200"
                >
                  📅 Confirmer le Rendez-vous
                </button>

                <p className="text-center text-xs text-gray-400">
                  Ou appelez-nous directement au{" "}
                  <a href="tel:+212528227157" className="text-teal-600 font-semibold">+212 528 227 157</a>
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ── MAP SECTION ── */}
      <section className="h-72 relative overflow-hidden">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3450.123456789!2d-9.5981!3d30.4202!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xdb3b6e9999999999%3A0x0!2sAvenue%20Hassan%20I%2C%20Agadir%2C%20Morocco!5e0!3m2!1sfr!2sma!4v1234567890"
          width="100%"
          height="100%"
          style={{ border: 0, filter: "grayscale(20%) contrast(1.05)" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Souss Dental Center - Localisation"
        />
        <div className="absolute inset-0 pointer-events-none border-t-4 border-teal-500/30" />
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-gray-900 text-white pt-14 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-md">
                  <span className="text-white text-xl">🦷</span>
                </div>
                <div>
                  <span className="font-bold text-xl text-white block leading-none">Souss Dental Center</span>
                  <span className="text-teal-400 text-xs font-medium">Agadir, Maroc</span>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                Votre centre dentaire de confiance à Agadir. Nous vous offrons des soins de qualité dans un environnement moderne et confortable.
              </p>
              <div className="flex gap-3 mt-5">
                <a
                  href="https://www.instagram.com/souss_dental_center/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl flex items-center justify-center hover:scale-110 transition-transform"
                >
                  <InstagramIcon />
                </a>
                <a
                  href="tel:+212528227157"
                  className="w-9 h-9 bg-teal-600 rounded-xl flex items-center justify-center hover:scale-110 transition-transform"
                >
                  <PhoneIcon />
                </a>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Services</h4>
              <ul className="space-y-2">
                {services.slice(0, 5).map((s) => (
                  <li key={s.title}>
                    <span className="text-gray-400 text-sm hover:text-teal-400 transition-colors cursor-pointer">
                      {s.title}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Contact</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-2 text-gray-400 text-sm">
                  <MapPinIcon />
                  <span>Avenue Hassan I, Imm Chaimaa N°5, Agadir</span>
                </div>
                <a href="tel:+212528227157" className="flex items-center gap-2 text-gray-400 hover:text-teal-400 text-sm transition-colors">
                  <PhoneIcon />
                  +212 528 227 157
                </a>
                <a href="tel:+212614786058" className="flex items-center gap-2 text-gray-400 hover:text-teal-400 text-sm transition-colors">
                  <PhoneIcon />
                  +212 614 786 058
                </a>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-gray-500 text-xs text-center sm:text-left">
              © 2025 Souss Dental Center. Tous droits réservés.
            </p>
            <p className="text-gray-600 text-xs flex items-center gap-1">
              Fait avec <span className="text-rose-500">❤</span> à Agadir, Maroc 🇲🇦
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
