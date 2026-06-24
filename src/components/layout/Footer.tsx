import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";
import rccgLogo from "@/assets/rccg-logo-generated.png";

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      {/* Main Footer */}
      <div className="container-church mx-auto section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand & Quick Links */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src={rccgLogo} alt="RCCGTFV Logo" className="h-12 w-12 rounded-full object-cover" />
              <div>
                <p className="font-display text-lg font-bold">RCCGTFV</p>
                <p className="text-xs text-secondary-foreground/70">Redeemed Christian Church</p>
              </div>
            </div>
            <p className="text-secondary-foreground/80 text-sm leading-relaxed mb-6">
              A vibrant community of faith, worship, and transformation in Jesus Christ.
            </p>
            <div className="flex gap-3">
           {[
            { Icon: Facebook, url: "https://web.facebook.com/rccgtfvph" },
             { Icon: Twitter, url: "https://twitter.com/rccgtfvph" },
            { Icon: Instagram, url: "https://www.instagram.com/rccgtfvph" },
            { Icon: Youtube, url: "https://www.youtube.com/@RCCG%20The%20Fruitful%20Vine%20PH?fbclid" },
           ].map(({ Icon, url }, i) => (
          <a
         key={i}
         href={url}
         target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors duration-300"
        aria-label="Social media"
         >
        <Icon className="h-4 w-4" />
        </a>
         ))}
          </div>

          </div>

          {/* Service Times & Links */}
          <div>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="font-display text-sm font-semibold mb-4 uppercase tracking-wide">Service Times</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <p className="font-semibold">Sunday</p>
                    <p className="text-secondary-foreground/70 text-xs">8:00, 9:00 & 11:00 AM</p>
                  </li>
                  <li>
                    <p className="font-semibold">Wednesday</p>
                    <p className="text-secondary-foreground/70 text-xs">5:00 PM</p>
                  </li>
                  <li>
                    <p className="font-semibold">Saturday</p>
                    <p className="text-secondary-foreground/70 text-xs">4:00 PM</p>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold mb-4 uppercase tracking-wide">Quick Links</h3>
                <ul className="space-y-2 text-sm">
                  {[
                    { name: "About", path: "/about" },
                    { name: "Sermons", path: "/sermons" },
                    { name: "Events", path: "/events" },
                    { name: "Donate", path: "/give" },
                  ].map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        className="text-secondary-foreground/70 hover:text-primary transition-colors duration-300"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-semibold mb-4 uppercase tracking-wide">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span className="text-secondary-foreground/70 text-xs">
                  49 Old Aba Road, Rumuobiakani, Port Harcourt, Nigeria, 50102
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <span className="text-secondary-foreground/70 text-xs">+234 0703 203 1778</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <span className="text-secondary-foreground/70 text-xs">rccgtfvph@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-secondary-foreground/10">
        <div className="container-church mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-secondary-foreground/60">
            © {new Date().getFullYear()} RCCGTFV — The Redeemed Christian Church of God. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-secondary-foreground/60">
            <a href="#" className="hover:text-secondary-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-secondary-foreground transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
