import { Link } from "react-router-dom";
import { Mail, Phone, Send } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container-narrow section-padding">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <h3 className="font-display text-xl font-bold mb-3">
              <span className="text-gradient">Abdena</span> Graphics
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
              Creative graphic designer specializing in posters, social media designs, brand identity, and thumbnails. Let's bring your vision to life.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4 text-foreground">Quick Links</h4>
            <div className="flex flex-col gap-2.5">
              {[
                { to: "/", label: "Home" },
                { to: "/about", label: "About" },
                { to: "/services", label: "Services" },
                { to: "/portfolio", label: "Portfolio" },
                { to: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4 text-foreground">Contact</h4>
            <div className="flex flex-col gap-3">
              <a href="mailto:abdenabelew848@gmail.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Mail size={14} /> abdenabelew848@gmail.com
              </a>
              <a href="tel:0972803325" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Phone size={14} /> 0972803325
              </a>
              <a href="https://t.me/ABPixelstudio" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Send size={14} /> @bi21619
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Abdena Graphics. All rights reserved.
          </p>
          <Link to="/privacy" className="text-xs text-muted-foreground hover:text-primary transition-colors">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
