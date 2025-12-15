import { Instagram, Linkedin, Facebook } from "lucide-react";

// Custom TikTok icon since lucide-react doesn't have one
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const Footer = () => {
  const quickLinks = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ];

  const services = [
    "Dental Cleaning",
    "Teeth Whitening",
    "Dental Implants",
    "Orthodontics",
    "Cosmetic Dentistry",
  ];

  const socialLinks = [
    { icon: Instagram, href: "https://www.instagram.com/perfect_smile961?igsh=dmhkNWx0MTBwcWFr", label: "Instagram" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/rami-zarzour-29b01a4a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app", label: "LinkedIn" },
    { icon: Facebook, href: "https://www.facebook.com/people/Perfect-Smile-by-Dr-Rami-Zarzour/61576279892348/?rdid=LDJWBB6J9zYYlTFs&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F17mBbjgJ2s%2F", label: "Facebook" },
    { icon: TikTokIcon, href: "https://www.tiktok.com/@perfect_smile75?_r=1&_t=ZS-92BjFbj0lmx", label: "TikTok" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-card border-t border-border/30 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/3 rounded-full blur-[150px]" />
      </div>

      <div className="container-custom section-padding pb-8 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <p className="font-script text-2xl text-foreground">Perfect Smile</p>
              <p className="text-xs text-muted-foreground tracking-wide">DENTAL CLINIC</p>
            </div>
            <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
              Your trusted partner for dental care and a brighter smile. Quality dental services with a gentle touch.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl glass-card flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all duration-300 group"
                >
                  <social.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-foreground">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm link-underline"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-foreground">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <button
                    onClick={() => scrollToSection("#services")}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm link-underline"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-foreground">Contact Info</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a href="https://wa.me/96179072123" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  +961 79 072 123 (WhatsApp)
                </a>
              </li>
              <li>
                <a href="mailto:Perfectsmile961@gmail.com" className="hover:text-primary transition-colors">
                  Perfectsmile961@gmail.com
                </a>
              </li>
              <li>
                JF7F+6G8, Mazboud 5677
              </li>
              <li className="pt-2">
                <span className="text-foreground">Mon - Fri:</span> 9AM - 6PM<br />
                <span className="text-foreground">Saturday:</span> 10AM - 4PM
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Perfect Smile Dental Clinic. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
