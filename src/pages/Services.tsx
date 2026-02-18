import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import Section from "@/components/Section";
import { ArrowRight, CheckCircle } from "lucide-react";
import serviceGraphic from "@/assets/service-graphic.jpg";
import serviceWeb from "@/assets/service-web.jpg";
import serviceVideo from "@/assets/service-video.jpg";

const services = [
  {
    title: "Graphic Design",
    img: serviceGraphic,
    description: "From eye-catching social media posts to complete brand identities, I create designs that communicate your message with clarity and style.",
    items: ["Posters & Flyers", "Social Media Designs", "Brand Identity & Logos", "YouTube Thumbnails", "Business Cards & Stationery"],
  },
  {
    title: "Website Development",
    img: serviceWeb,
    description: "Modern, fast, and responsive websites built with the latest technologies. Whether it's a portfolio, business site, or landing page — I've got you covered.",
    items: ["Portfolio Websites", "Business Websites", "Landing Pages", "Responsive Design", "Modern UI/UX"],
  },
  {
    title: "Video Editing",
    img: serviceVideo,
    description: "Professional video editing that brings your story to life. Perfect for YouTube content, Instagram reels, promotional videos, and more.",
    items: ["YouTube Videos", "Social Media Reels", "Promotional Videos", "Transitions & Effects", "Color Grading"],
  },
];

const Services = () => {
  return (
    <Layout>
      <Section>
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Services</p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">What I Offer</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Professional creative services tailored to your needs. Each service is delivered with precision, creativity, and a commitment to excellence.
          </p>
        </div>

        <div className="space-y-20">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={`grid lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? "lg:direction-rtl" : ""}`}
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <img src={service.img} alt={service.title} className="rounded-xl w-full glow-sm" />
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <h2 className="text-2xl sm:text-3xl font-bold mb-4">{service.title}</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">{service.description}</p>
                <ul className="space-y-3 mb-8">
                  {service.items.map((item) => (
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
            </motion.div>
          ))}
        </div>
      </Section>
    </Layout>
  );
};

export default Services;
