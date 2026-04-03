/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Stethoscope, 
  MessageCircle, 
  Star, 
  ShieldCheck, 
  ArrowRight, 
  Check, 
  X, 
  Eye, 
  Zap, 
  Smartphone,
  Menu
} from "lucide-react";
import { useState, useEffect, useCallback, FormEvent } from "react";

// --- Constants ---
const WHATSAPP_NUMBER = "919265767332"; // Updated with user's number

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "glass-nav py-3" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div 
          className="text-xl font-black tracking-tighter text-brand-charcoal cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Clinical Precision
        </div>
        
        <div className="hidden md:flex items-center gap-10">
          {["Services", "Pricing"].map((item) => (
            <button 
              key={item} 
              onClick={() => scrollToSection(item.toLowerCase())}
              className="text-sm font-bold text-brand-charcoal/60 hover:text-brand-neon transition-colors"
            >
              {item}
            </button>
          ))}
          <button 
            onClick={() => scrollToSection("contact")}
            className="bg-brand-neon text-brand-charcoal text-xs font-black uppercase tracking-widest px-6 py-2.5 rounded-full hover:opacity-90 transition-opacity"
          >
            Get Audit
          </button>
        </div>

        <button className="md:hidden text-brand-charcoal">
          <Menu size={24} />
        </button>
      </div>
    </nav>
  );
};

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-display-lg mb-8">
            Get More Patients with a <span className="bg-brand-charcoal text-brand-neon px-3 inline-block transform -rotate-1">Professional</span> Clinic Website.
          </h1>
          <p className="text-xl text-brand-charcoal/70 max-w-xl mb-10 leading-relaxed">
            We build modern, high-converting websites for dentists and dermatologists that turn local searches into booked appointments. No technical headache.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => scrollToSection("contact")}
              className="btn-primary"
            >
              Get a Free Website Audit
            </button>
            <button 
              onClick={() => scrollToSection("pricing")}
              className="btn-secondary"
            >
              View Pricing
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="rounded-3xl overflow-hidden shadow-ambient transform lg:rotate-3 hover:rotate-0 transition-transform duration-700">
            <img 
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2070&auto=format&fit=crop" 
              alt="Modern Clinic"
              className="w-full aspect-[4/3] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-ambient border-l-4 border-brand-neon"
          >
            <div className="text-4xl font-black text-brand-charcoal">98%</div>
            <div className="text-xs font-bold text-brand-charcoal/40 uppercase tracking-widest">Booking Increase</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const TrustBar = () => {
  return (
    <div className="bg-brand-charcoal py-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        {[
          { icon: <Eye className="text-brand-neon" />, text: "1.3M+ local views generated" },
          { icon: <Zap className="text-brand-neon" />, text: "Fast Delivery (Live in 2-3 days)" },
          { icon: <Smartphone className="text-brand-neon" />, text: "100% Mobile Optimized" },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-3 text-white/90 font-bold tracking-tight">
            {item.icon}
            <span>{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const ProblemSolution = () => {
  return (
    <section className="py-24 px-6 bg-brand-charcoal/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 rounded-[2rem] overflow-hidden">
          <div className="bg-white p-12 md:p-20 flex flex-col justify-center">
            <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-red-500 mb-6">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" /> The Problem
            </span>
            <h2 className="text-display-md mb-6">Losing patients to local competitors?</h2>
            <p className="text-lg text-brand-charcoal/60 leading-relaxed">
              Relying solely on Google Maps, outdated mobile sites, or paying hefty aggregator fees is a race to the bottom. Your practice deserves a premium digital identity.
            </p>
          </div>
          <div className="bg-brand-charcoal p-12 md:p-20 flex flex-col justify-center text-white">
            <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-brand-neon mb-6">
              <span className="w-2 h-2 bg-brand-neon rounded-full" /> The Solution
            </span>
            <h2 className="text-display-md mb-6">Own your online presence.</h2>
            <p className="text-lg text-white/60 leading-relaxed">
              A dedicated clinic website builds digital trust, ranks higher on local Google searches, and patients book directly via WhatsApp with zero commission.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      icon: <Stethoscope />,
      title: "Modern Website Design",
      desc: "Fast, beautiful, tailored to your medical specialty. We create surgical precision in your digital layout."
    },
    {
      icon: <MessageCircle />,
      title: "WhatsApp Integration",
      desc: "A direct pipeline to your front desk. Convert browsing traffic into patients in a single click."
    },
    {
      icon: <Star />,
      title: "Google Reviews Setup",
      desc: "Automated prompts to capture 5-star reviews from satisfied patients. Boost your local authority effortlessly."
    },
    {
      icon: <ShieldCheck />,
      title: "Monthly Maintenance",
      desc: "We handle updates, backups, and security. You focus on your patients, we focus on your uptime."
    }
  ];

  return (
    <section id="services" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-display-md uppercase mb-4">Precision Services</h2>
          <div className="h-1.5 w-24 bg-brand-neon mx-auto rounded-full" />
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="p-10 rounded-3xl bg-brand-charcoal/5 hover:bg-white hover:shadow-ambient transition-all border-b-4 border-transparent hover:border-brand-neon group"
            >
              <div className="w-14 h-14 bg-brand-neon flex items-center justify-center rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                {s.icon}
              </div>
              <h3 className="text-2xl font-black mb-4">{s.title}</h3>
              <p className="text-brand-charcoal/60 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "Dr. Arpit",
      clinic: "SmileCare Dental",
      text: "Clinical Precision transformed our digital presence. We went from 5 inquiries a week to 25+ high-quality leads.",
      avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop"
    },
    {
      name: "Dr. Sarah",
      clinic: "SkinGlow Dermatology",
      text: "The WhatsApp integration is a game changer. Patients love the direct access, and our front desk is much more efficient.",
      avatar: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=2070&auto=format&fit=crop"
    },
    {
      name: "Dr. Rohan",
      clinic: "OrthoAlign Studio",
      text: "Finally, a team that understands the medical field. The design is professional, clean, and exactly what we needed.",
      avatar: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-24 px-6 bg-brand-charcoal text-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-display-md uppercase mb-4 text-brand-neon">Trusted by Experts</h2>
          <p className="text-white/50">Hear from the doctors who scaled their practices with us.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="p-10 rounded-[2rem] bg-white/5 border border-white/10 relative"
            >
              <div className="flex items-center gap-4 mb-8">
                <img 
                  src={r.avatar} 
                  alt={r.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-brand-neon"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="font-black text-brand-neon">{r.name}</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/40">{r.clinic}</div>
                </div>
              </div>
              <p className="text-lg italic text-white/80 leading-relaxed">"{r.text}"</p>
              <div className="flex gap-1 mt-8">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={14} className="fill-brand-neon text-brand-neon" />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const openWhatsApp = (plan: string) => {
    const message = encodeURIComponent(`Hi Clinical Precision! I'm interested in the ${plan} for my clinic. Can we discuss?`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  const tiers = [
    {
      name: "Basic Plan",
      price: "₹6,999",
      desc: "Perfect for clinics starting their online journey",
      features: [
        "Professional 1-page dental website",
        "Mobile-friendly design",
        "WhatsApp \"Book Appointment\" integration",
        "Services section (treatments showcase)",
        "Google Map integration",
        "Fast-loading optimized layout"
      ],
      notIncluded: [
        "Domain & hosting (client-owned)",
        "No maintenance"
      ],
      cta: "Start Basic",
      popular: false
    },
    {
      name: "Standard Plan",
      price: "₹14,999",
      desc: "Most popular for growing clinics",
      features: [
        "Professional 3-5 page dental website",
        "Mobile-friendly design",
        "WhatsApp \"Book Appointment\" integration",
        "Services section (treatments showcase)",
        "Google Map integration",
        "Fast-loading optimized layout",
        "1-year domain & hosting (fully managed)",
        "Basic SEO optimization",
        "Speed optimization",
        "3 months FREE maintenance"
      ],
      cta: "Get Standard",
      popular: true
    },
    {
      name: "Premium Plan",
      price: "₹21,999",
      desc: "Best for clinics serious about growth",
      features: [
        "Professional 5-8 page dental website",
        "Mobile-friendly design",
        "WhatsApp \"Book Appointment\" integration",
        "Services section (treatments showcase)",
        "Google Map integration",
        "Fast-loading optimized layout",
        "1-year domain & hosting (fully managed)",
        "Advanced SEO optimization",
        "Speed optimization",
        "6 months FREE maintenance & management",
        "Priority support"
      ],
      cta: "Go Premium",
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-24 px-6 bg-brand-charcoal/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-display-md uppercase mb-4">Choose Your Tier</h2>
          <p className="text-brand-charcoal/50">Simple, transparent pricing for growing practices.</p>
        </div>
        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier, i) => (
            <div 
              key={i}
              className={`relative p-10 rounded-[2.5rem] bg-white border-2 transition-all duration-500 flex flex-col ${tier.popular ? "border-brand-gold shadow-ambient lg:scale-105 z-10" : "border-transparent shadow-sm"}`}
            >
              {tier.popular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-brand-gold text-white px-6 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              <div className="mb-8">
                <h3 className="text-xl font-black mb-2">{tier.name}</h3>
                <div className="text-4xl font-black text-brand-charcoal mb-2">
                  {tier.price}<span className="text-sm font-bold text-brand-charcoal/30">/once</span>
                </div>
                <p className="text-sm text-brand-charcoal/50 leading-relaxed">{tier.desc}</p>
              </div>
              
              <ul className="space-y-4 mb-10 flex-grow">
                {tier.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm font-medium">
                    <Check size={18} className="text-brand-neon shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
                {tier.notIncluded?.map((f, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm font-medium text-brand-charcoal/30">
                    <X size={18} className="shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => openWhatsApp(tier.name)}
                className={`w-full py-4 rounded-full font-black text-sm uppercase tracking-widest transition-all ${tier.popular ? "bg-brand-neon text-brand-charcoal shadow-lg shadow-brand-neon/20" : "border-2 border-brand-charcoal text-brand-charcoal hover:bg-brand-charcoal hover:text-white"}`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", clinic: "", message: "" });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(`New Inquiry from Website:\n\nName: ${formData.name}\nClinic: ${formData.clinic}\nMessage: ${formData.message}`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
  };

  return (
    <section id="contact" className="py-24 px-6 bg-white">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-display-md mb-6 uppercase">Get Your Free Audit</h2>
        <p className="text-brand-charcoal/50 mb-12">Fill in the details below and we'll reach out to you on WhatsApp within 24 hours.</p>
        
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid md:grid-cols-2 gap-4">
            <input 
              required
              type="text" 
              placeholder="Your Name" 
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="bg-brand-charcoal/5 border-0 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-neon outline-none transition-all"
            />
            <input 
              required
              type="text" 
              placeholder="Clinic Name" 
              value={formData.clinic}
              onChange={(e) => setFormData({ ...formData, clinic: e.target.value })}
              className="bg-brand-charcoal/5 border-0 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-neon outline-none transition-all"
            />
          </div>
          <textarea 
            placeholder="Tell us about your current challenges..." 
            rows={4}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="bg-brand-charcoal/5 border-0 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-neon outline-none transition-all resize-none"
          />
          <button 
            type="submit"
            className="bg-brand-charcoal text-white font-black py-5 rounded-2xl hover:bg-brand-charcoal/90 transition-all flex items-center justify-center gap-3"
          >
            Send Inquiry to WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-charcoal py-16 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="text-brand-neon font-black uppercase tracking-widest text-lg">
          Clinical Precision
        </div>
        
        <div className="flex flex-wrap justify-center gap-10 text-[10px] font-black uppercase tracking-widest text-white/30">
          {["Privacy Policy", "Terms of Service", "HIPAA Compliance"].map(item => (
            <a key={item} href="#" className="hover:text-brand-neon transition-colors">{item}</a>
          ))}
        </div>
        
        <p className="text-[10px] font-bold text-white/20 text-center md:text-right">
          © 2024 Clinical Precision Agency. <br className="md:hidden" /> High-Performance for Healthcare.
        </p>
      </div>
    </footer>
  );
};

const WhatsAppFAB = () => {
  const openWhatsApp = () => {
    const message = encodeURIComponent("Hi Clinical Precision! I'd like to know more about your clinic website services.");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  return (
    <motion.button 
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={openWhatsApp}
      className="fixed bottom-8 right-8 z-[60] w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl"
    >
      <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.94 3.659 1.437 5.634 1.437h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </motion.button>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-neon selection:text-brand-charcoal">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <ProblemSolution />
        <Services />
        <Testimonials />
        <Pricing />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFAB />
    </div>
  );
}
