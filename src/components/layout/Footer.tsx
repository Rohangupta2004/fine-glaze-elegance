import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Linkedin } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/quality-safety", label: "Quality & Safety" },
  { href: "/service-request", label: "Service Request" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const services = [
  { label: "Aluminium Windows & Doors", href: "/aluminium-windows-doors" },
  { label: "Curtain Wall Systems", href: "/curtain-wall-systems" },
  { label: "Structural Glazing", href: "/structural-glazing" },
  { label: "ACP Cladding", href: "/acp-aluminium-cladding" },
  { label: "Glass Railings", href: "/glass-railings" },
  { label: "Facade Maintenance", href: "/maintenance-services" },
];

const moreLinks = [
  {
    label: "Pune",
    links: [
      { label: "Curtain walls", href: "/curtain-wall-pune" },
      { label: "Structural glazing", href: "/structural-glazing-pune" },
      { label: "ACP cladding", href: "/acp-cladding-pune" },
      { label: "Glass railings", href: "/glass-railing-pune" },
      { label: "Facade maintenance", href: "/facade-maintenance-pune" },
    ],
  },
  {
    label: "Mumbai",
    links: [
      { label: "Curtain walls", href: "/curtain-wall-mumbai" },
      { label: "Structural glazing", href: "/structural-glazing-mumbai" },
      { label: "ACP cladding", href: "/acp-cladding-mumbai" },
      { label: "Glass railings", href: "/glass-railing-mumbai" },
      { label: "Aluminium facades", href: "/aluminium-facade-mumbai" },
      { label: "Facade maintenance", href: "/facade-maintenance-mumbai" },
    ],
  },
  {
    label: "Guides",
    links: [
      { label: "Curtain wall installation film", href: "/how-unitized-curtain-walls-are-installed" },
      { label: "Curtain wall vs structural glazing", href: "/curtain-wall-vs-structural-glazing" },
      { label: "PVDF vs powder coating", href: "/pvdf-vs-powder-coating-aluminium" },
      { label: "Aluminium vs ACP cladding", href: "/aluminium-vs-acp-cladding" },
      { label: "Facade AMC guide", href: "/facade-amc-guide" },
      { label: "Facade waterproofing", href: "/facade-waterproofing" },
    ],
  },
];

export const Footer = () => {
  return (
    <footer 
      className="text-white"
      style={{ background: "linear-gradient(180deg, hsl(25 25% 12%) 0%, hsl(20 20% 8%) 100%)" }}
    >
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-5">
            <img
              src="Logofg.webp"
             alt="Fine Glaze Logo"
              className="h-12 w-auto brightness-0 invert"
            />
            <p className="text-white/70 text-sm leading-relaxed">
              Facade design, fabrication, installation and maintenance — from Pune and Mumbai.
              Own fabrication unit at Pisoli, Pune. Embassy REIT Best Vendor Performance 2024.
            </p>
            {/* Social Links */}
            <div className="flex gap-3 pt-2">
              <a
                href="https://www.linkedin.com/company/fine-glaze"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 flex items-center justify-center hover:bg-amber-600 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-white/70 hover:text-amber-400 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/faq"
                  className="text-white/70 hover:text-amber-400 transition-colors text-sm"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Services — Now with internal links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    to={service.href}
                    className="text-white/70 hover:text-amber-400 transition-colors text-sm"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-amber-500 mt-1 shrink-0" />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Fine+Glaze+A3+LW-13+Pragati+Serene+Mohammed+Wadi+Pune+411060"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white text-sm transition-colors"
                >
                  A3 LW-13, Pragati Serene Building, Sr.No.2, HDFC Bank Chowk, Plot B, Autadwadi Handewadi, Mahadev Wadi, Mohammed Wadi,
                  <br />
                  Pune – 411060
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-amber-500 shrink-0" />
                <a
                  href="tel:+918369233566"
                  className="text-white/70 hover:text-white text-sm transition-colors"
                >
                  +91 8369233566
                  <br />
                  +91 02068299428
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-amber-500 shrink-0" />
                <a
                  href="mailto:info@fineglaze.com"
                  className="text-white/70 hover:text-white text-sm transition-colors"
                >
                  info@fineglaze.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Where we work — only places we actually operate */}
      <div className="border-t border-white/10 py-5">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-white/60">
            <span className="font-semibold text-amber-400 uppercase tracking-wider shrink-0">
              Where we work:
            </span>
            <nav aria-label="Service areas" className="flex flex-wrap gap-x-3 gap-y-1 text-white/70">
              {[
                { name: "Facade contractor in Pune", href: "/facade-contractor-pune" },
                { name: "Mumbai", href: "/facade-contractor-mumbai" },
                { name: "Navi Mumbai", href: "/facade-contractor-navi-mumbai" },
                { name: "Thane", href: "/facade-contractor-thane" },
              ].map((loc) => (
                <Link key={loc.href} to={loc.href} className="hover:text-amber-400 transition-colors">
                  {loc.name}
                </Link>
              ))}
              <span className="text-white/50">· Other locations considered case by case</span>
            </nav>
          </div>
        </div>
      </div>

      {/* Services by city, and guides that need a route in */}
      <div className="border-t border-white/10 py-5">
        <div className="container mx-auto px-4 space-y-3 text-xs">
          {moreLinks.map((group) => (
            <nav key={group.label} aria-label={group.label} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-white/70">
              <span className="w-full sm:w-14 font-semibold text-white">{group.label}</span>
              {group.links.map((link) => (
                <Link key={link.href} to={link.href} className="py-1 hover:text-amber-400 transition-colors">
                  {link.label}
                </Link>
              ))}
            </nav>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-3 text-sm text-white/50">
            <p>© {new Date().getFullYear()} Fine Glaze. All rights reserved.</p>
            <span className="hidden sm:inline text-white/20">|</span>
            <p>GST No: 27BFJPG1853A1ZU</p>
          </div>
          <div className="flex gap-6 text-sm">
            <Link to="/privacy-policy" className="text-white/50 hover:text-amber-400 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="text-white/50 hover:text-amber-400 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
