import { Link, useLocation } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/contact", label: "Contact" },
];

const PageNav = ({ exclude = [] }: { exclude?: string[] }) => {
  const { pathname } = useLocation();
  return (
    <div className="flex flex-wrap justify-center gap-3 py-8">
      {links
        .filter((l) => l.to !== pathname && !exclude.includes(l.to))
        .map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className="border border-border text-foreground px-5 py-2 rounded-lg text-sm font-semibold hover:bg-primary/10 hover:border-primary hover:text-primary transition-colors"
          >
            {l.label}
          </Link>
        ))}
    </div>
  );
};

export default PageNav;
