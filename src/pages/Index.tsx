import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Palette, Globe, Video, Star, CheckCircle } from "lucide-react";
import Layout from "@/components/Layout";
import Section from "@/components/Section";
import heroImg from "@/assets/abdena-hero.png";
import serviceGraphic from "@/assets/service-graphic.jpg";
import serviceWeb from "@/assets/service-web.jpg";
import serviceVideo from "@/assets/service-video.jpg";

const Home = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
        <div className="container-narrow px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-4">
                Digital Creator & Designer
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Crafting Digital
                <br />
                <span className="text-gradient">Experiences</span>
                <br />
                That Inspire
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-lg">
                I'm Abdena Belew — a graphic designer, web developer, and video editor creating impactful digital content that elevates brands and tells stories.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="bg-primary text-primary-foreground px-7 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
                >
                  Book a Project <ArrowRight size={18} />
                </Link>
                <Link
                  to="/portfolio"
                  className="border border-border text-foreground px-7 py-3 rounded-lg font-semibold hover:bg-secondary transition-colors"
                >
                  View Portfolio
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative flex justify-center"
            >
              <div className="relative w-72 h-72 sm:w-96 sm:h-96">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 to-transparent blur-3xl" />
                <img
                  src={heroImg}
                  alt="Abdena Belew"
                  className="relative w-full h-full object-cover rounded-2xl glow"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <Section>
        <div className="text-center mb-14">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">What I Do</p>
          <h2 className="text-3xl sm:text-4xl font-bold">My Services</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Palette, title: "Graphic Design", desc: "Eye-catching posters, social media designs, branding, and thumbnails that captivate your audience.", img: serviceGraphic },
            { icon: Globe, title: "Web Development", desc: "Modern, responsive websites — portfolios, business sites, and custom web solutions built to perform.", img: serviceWeb },
            { icon: Video, title: "Video Editing", desc: "Professional video editing for YouTube, social media reels, and promotional content using CapCut.", img: serviceVideo },
          ].map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-colors"
            >
              <div className="h-44 overflow-hidden">
                <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <s.icon className="text-primary mb-3" size={28} />
                <h3 className="font-display text-lg font-semibold mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/services" className="text-primary font-semibold text-sm hover:underline inline-flex items-center gap-1">
            Explore All Services <ArrowRight size={16} />
          </Link>
        </div>
      </Section>

      {/* Why Choose Me */}
      <Section className="bg-card">
        <div className="text-center mb-14">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Why Me</p>
          <h2 className="text-3xl sm:text-4xl font-bold">Why Choose Abdena Graphics</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Quality First", desc: "Every project receives meticulous attention to detail and professional-grade output." },
            { title: "Fast Delivery", desc: "Efficient workflows ensure your projects are completed on time, every time." },
            { title: "Creative Vision", desc: "Unique, original designs that make your brand stand out from the crowd." },
            { title: "Client Focused", desc: "Your goals are my priority. I work closely with you to exceed expectations." },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-6"
            >
              <CheckCircle className="text-primary mx-auto mb-4" size={32} />
              <h3 className="font-display font-semibold mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section>
        <div className="text-center mb-14">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Testimonials</p>
          <h2 className="text-3xl sm:text-4xl font-bold">What Clients Say</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "Sarah M.", role: "Entrepreneur", text: "Abdena delivered an incredible logo and brand identity for my startup. His creativity and professionalism exceeded all my expectations." },
            { name: "Daniel K.", role: "YouTuber", text: "The video editing quality is outstanding. My channel's engagement doubled after working with Abdena on my content." },
            { name: "Hana T.", role: "Business Owner", text: "My new website looks amazing and works perfectly on all devices. Abdena truly understands modern web design." },
          ].map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-card border border-border rounded-xl p-6"
            >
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
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-muted-foreground mb-8">
            Let's collaborate and create something extraordinary. Get in touch today and let's bring your vision to life.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              Contact Me
            </Link>
            <Link
              to="/services"
              className="border border-border text-foreground px-8 py-3 rounded-lg font-semibold hover:bg-secondary transition-colors"
            >
              View Services
            </Link>
          </div>
        </div>
      </Section>
    </Layout>
  );
};

export default Home;
