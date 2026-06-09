import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import Section from "@/components/Section";
import { ArrowRight, CheckCircle } from "lucide-react";
import serviceGraphic from "@/assets/service-graphic.jpg";

const services = [
  {
    title: "Posters & Flyers",
    description: "Eye-catching promotional materials for events, businesses, and campaigns. From concert posters to product flyers, I create designs that grab attention and communicate your message.",
    items: ["Event Posters", "Product Flyers", "Promotional Banners", "Print-Ready Files", "Custom Illustrations"],
  },
  {
    title: "Social Media Designs",
    description: "Engaging posts, covers, stories, and templates tailored for Instagram, Facebook, Twitter, and more. Boost your online presence with consistent, branded social content.",
    items: ["Instagram Posts & Stories", "Facebook Covers & Ads", "Twitter/X Headers", "LinkedIn Banners", "Content Templates"],
  },
  {
    title: "Brand Identity",
    description: "Complete brand packages including logos, color palettes, typography, and brand guidelines. Build a memorable and professional identity that sets you apart.",
    items: ["Logo Design", "Color Palettes", "Typography Systems", "Brand Guidelines", "Business Cards & Stationery"],
  },
  {
    title: "YouTube Thumbnails",
    description: "Click-worthy thumbnails designed to boost your video views. Bold, readable, and optimized for the YouTube platform to maximize click-through rates.",
    items: ["Custom Thumbnail Designs", "Series/Playlist Branding", "A/B Testing Variants", "Face + Text Compositions", "Trending Style Adaptations"],
  },
];

const Services = () => {
  return (
    <Layout>
      <Section>
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Services</p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Graphic Design Services</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Professional graphic design tailored to your needs. Every project is delivered with precision, creativity, and a commitment to excellence.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <img src={serviceGraphic} alt="Graphic Design" className="rounded-xl w-full glow-sm" />
          </motion.div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Designs That Make an Impact</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              I specialize in creating visually stunning designs that communicate your brand's message with clarity and style. From bold posters to refined brand identities, every piece is crafted to stand out.
            </p>
            <ul className="space-y-3 mb-8">
              {["Custom designs tailored to your vision", "Fast turnaround with professional quality", "Revisions included until you're satisfied", "High-resolution files ready for any use"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm">
                  <CheckCircle size={16} className="text-primary flex-shrink-0" />
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="bg-primary text-primary-foreground px-6 py-2.5 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity inline-flex items-center gap-2"
            >
              Get Started <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mt-20">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card border border-border rounded-xl p-6"
            >
              <h3 className="font-display text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">{service.description}</p>
              <ul className="space-y-2.5">
                {service.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm">
                    <CheckCircle size={14} className="text-primary flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </Section>
    </Layout>
  );
};

export default Services;
