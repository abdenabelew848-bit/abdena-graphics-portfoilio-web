import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Palette, Star, CheckCircle } from "lucide-react";
import Layout from "@/components/Layout";
import Section from "@/components/Section";

import profilePhoto from "@/assets/home/abdena-profile.png.asset.json";
import gdVsAiThumb from "@/assets/home/gd-vs-ai-thumb.png.asset.json";

import abdenaInnovatesLogo from "@/assets/portfolio-batch5/abdena-innovates-logo.png.asset.json";
import mavoraDigitalMockup from "@/assets/home/mavora-digital-new.png.asset.json";

import thumbSocialAnxiety from "@/assets/portfolio-batch6/thumb-social-anxiety.png.asset.json";
import thumbAdonayBerhane from "@/assets/portfolio-batch6/thumb-adonay-berhane.png.asset.json";
import thumbTradeSmarter from "@/assets/portfolio-batch6/thumb-trade-smarter.png.asset.json";
import thumbHeresNow from "@/assets/portfolio-batch6/thumb-heres-now.png.asset.json";
import thumbEthiopiaMystery from "@/assets/portfolio-batch6/thumb-ethiopia-mystery.png.asset.json";

import justSport from "@/assets/portfolio-batch3/just-sport.png.asset.json";
import digitalMarketing1 from "@/assets/portfolio-batch3/digital-marketing-1.png.asset.json";
import daladalaSmart from "@/assets/portfolio-batch4/daladala-smart-smp.png.asset.json";
import abdenaCv from "@/assets/portfolio-batch4/abdena-cv.png.asset.json";

const featured = [
  { title: "Abdena Innovates — Brand Logo", category: "Logo Design", img: abdenaInnovatesLogo.url, fit: "contain" as const },
  { title: "ABDENA INNOVATES DIGITAL MOCKUP", category: "Brand Identity", img: mavoraDigitalMockup.url, fit: "contain" as const },
  { title: "Graphic Design vs AI — Thumbnail", category: "YouTube Thumbnail", img: gdVsAiThumb.url, fit: "contain" as const },
];

const sampleWorks = [
  { title: "Social Anxiety", category: "YouTube Thumbnail", img: thumbSocialAnxiety.url },
  { title: "Adonay Berhane Interview", category: "YouTube Thumbnail", img: thumbAdonayBerhane.url },
  { title: "Trade Smarter Not Harder", category: "YouTube Thumbnail", img: thumbTradeSmarter.url },
  { title: "Here's Now", category: "YouTube Thumbnail", img: thumbHeresNow.url },
  { title: "Ethiopia Mystery", category: "YouTube Thumbnail", img: thumbEthiopiaMystery.url },
  { title: "JUST Sport Advertisement", category: "Social Media Post", img: justSport.url },
  { title: "Digital Marketing Ad — Edition 1", category: "Social Media Post", img: digitalMarketing1.url },
  { title: "DalaDala Smart — Transport Ad", category: "Social Media Post", img: daladalaSmart.url },
  { title: "Abdena Belew — Graphic Design CV", category: "CV Design", img: abdenaCv.url },
];

const Home = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
        <div className="container-narrow px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
              <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-4">
                Abdena Belew · Graphic Designer
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Graphic Designer Creating
                <br />
                <span className="text-gradient">Professional Brands</span>
                <br />
                & Visual Content
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-lg">
                Logo Design, Brand Identity, Social Media Graphics, and YouTube Thumbnails that help businesses look memorable and grow with confidence.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/portfolio" className="bg-primary text-primary-foreground px-7 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center gap-2">
                  View More Portfolio <ArrowRight size={18} />
                </Link>
                <Link to="/contact" className="border border-primary text-primary px-7 py-3 rounded-lg font-semibold hover:bg-primary/10 transition-colors">
                  Hire Me
                </Link>
                <Link to="/services" className="border border-border text-foreground px-7 py-3 rounded-lg font-semibold hover:bg-secondary transition-colors">
                  Services
                </Link>
                <Link to="/about" className="border border-border text-foreground px-7 py-3 rounded-lg font-semibold hover:bg-secondary transition-colors">
                  About
                </Link>
                <Link to="/contact" className="border border-border text-foreground px-7 py-3 rounded-lg font-semibold hover:bg-secondary transition-colors">
                  Contact
                </Link>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }} className="relative flex justify-center">
              <div className="relative w-72 h-72 sm:w-96 sm:h-96">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 to-transparent blur-3xl" />
                <img src={profilePhoto.url} alt="Abdena Belew — Graphic Designer" className="relative w-full h-full object-cover rounded-2xl glow" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Projects (My Best Work) */}
      <Section>
        <div className="text-center mb-12">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">My Best Work</p>
          <h2 className="text-3xl sm:text-4xl font-bold">Featured Projects</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mt-4">
            A snapshot of recent brand identity, logo, and thumbnail work.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {featured.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-card border border-border rounded-xl overflow-hidden group"
            >
              <div className="aspect-square overflow-hidden bg-background flex items-center justify-center">
                <img src={p.img} alt={p.title} className={`w-full h-full ${p.fit === "contain" ? "object-contain p-2" : "object-cover"} group-hover:scale-105 transition-transform duration-500`} loading="lazy" />
              </div>
              <div className="p-5">
                <p className="text-primary text-xs font-semibold uppercase tracking-wider mb-1">{p.category}</p>
                <h3 className="font-display font-semibold">{p.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Sample Thumbnails & SMPs */}
        <div className="text-center mt-20 mb-10">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">More Samples</p>
          <h3 className="text-2xl sm:text-3xl font-bold">Thumbnails & Social Posts</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {sampleWorks.map((w, i) => (
            <motion.div
              key={w.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="bg-card border border-border rounded-lg overflow-hidden group"
            >
              <div className="aspect-square overflow-hidden bg-background">
                <img src={w.img} alt={w.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              </div>
              <div className="p-3">
                <p className="text-primary text-[10px] font-semibold uppercase tracking-wider mb-0.5">{w.category}</p>
                <p className="text-sm font-medium truncate">{w.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/portfolio" className="bg-primary text-primary-foreground px-7 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity inline-flex items-center gap-2">
            See Full Portfolio <ArrowRight size={18} />
          </Link>
        </div>
      </Section>

      {/* Services */}
      <Section className="bg-card">
        <div className="text-center mb-14">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">What I Do</p>
          <h2 className="text-3xl sm:text-4xl font-bold">Graphic Design Services</h2>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-background border border-border rounded-2xl p-8 sm:p-12 max-w-3xl mx-auto"
        >
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
              <Palette className="text-primary" size={32} />
            </div>
          </div>
          <h3 className="font-display text-2xl font-semibold text-center mb-4">Full Brand Graphic Design</h3>
          <p className="text-muted-foreground text-center leading-relaxed mb-6">
            From concept to final delivery — logos, brand identity, social media content, and thumbnails crafted with precision and purpose.
          </p>
          <div className="text-center">
            <Link to="/services" className="text-primary font-semibold text-sm hover:underline inline-flex items-center gap-1">
              Learn More <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </Section>

      {/* About Me (short) */}
      <Section>
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">About Me</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Hi, I'm Abdena Belew</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Graphic Designer specializing in Logo Design, Brand Identity, Social Media Graphics, and YouTube Thumbnails. I help businesses create professional and memorable visual brands.
          </p>
          <Link to="/about" className="text-primary font-semibold text-sm hover:underline inline-flex items-center gap-1">
            More About Me <ArrowRight size={16} />
          </Link>
        </div>
      </Section>

      {/* Testimonials */}
      <Section className="bg-card">
        <div className="text-center mb-14">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Testimonials</p>
          <h2 className="text-3xl sm:text-4xl font-bold">What Clients Say</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "Sarah M.", role: "Entrepreneur", text: "Abdena delivered an incredible logo and brand identity for my startup. His creativity and professionalism exceeded all my expectations." },
            { name: "Daniel K.", role: "Content Creator", text: "The thumbnails Abdena designed completely transformed my channel. My click-through rate improved significantly!" },
            { name: "Hana T.", role: "Business Owner", text: "The social media designs were stunning and perfectly matched our brand. Abdena truly understands visual communication." },
          ].map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="bg-background border border-border rounded-xl p-6">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, si) => (
                  <Star key={si} size={16} className="fill-primary text-primary" />
                ))}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">"{t.text}"</p>
              <div>
                <p className="font-semibold text-sm">{t.name}</p>
                <p className="text-muted-foreground text-xs">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section className="bg-gradient-to-r from-primary/10 via-primary/5 to-background">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Elevate Your Brand?</h2>
          <p className="text-muted-foreground mb-8">
            Let's collaborate and create stunning visuals that make your brand unforgettable.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">
              Contact Me
            </Link>
            <Link to="/portfolio" className="border border-border text-foreground px-8 py-3 rounded-lg font-semibold hover:bg-secondary transition-colors">
              View Portfolio
            </Link>
          </div>
        </div>
      </Section>
    </Layout>
  );
};

export default Home;
