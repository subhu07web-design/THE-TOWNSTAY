import { Link } from "react-router-dom";
import { Facebook, Instagram, Mail, MapPin, Phone, MessageCircle, ArrowRight } from "lucide-react";
import { HOTEL_DETAILS } from "@/src/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand & Description */}
          <div className="space-y-6">
            <Link to="/" className="text-2xl font-serif font-bold tracking-tighter">
              THE <span className="text-primary">TOWNSTAY</span>
            </Link>
            <p className="text-secondary-foreground/70 text-sm leading-relaxed">
              Experience the perfect blend of luxury, comfort, and local hospitality in the heart of North Lakhimpur. Your home away from home.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href={`https://wa.me/${HOTEL_DETAILS.phone.replace(/\D/g, '')}`} className="hover:text-primary transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif font-semibold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-4 text-sm text-secondary-foreground/70">
              <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/rooms" className="hover:text-primary transition-colors">Our Rooms</Link></li>
              <li><Link to="/facilities" className="hover:text-primary transition-colors">Facilities</Link></li>
              <li><Link to="/gallery" className="hover:text-primary transition-colors">Gallery</Link></li>
              <li><Link to="/booking" className="hover:text-primary transition-colors">Book Now</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-2">
            <h4 className="text-lg font-serif font-semibold mb-6 text-white">Contact Us</h4>
            <ul className="space-y-4 text-sm text-secondary-foreground/70">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <div className="flex flex-col space-y-2">
                  <span>{HOTEL_DETAILS.location}</span>
                  <a 
                    href="https://www.google.com/maps/dir/?api=1&destination=The+Townstay+North+Lakhimpur+Assam" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary hover:underline flex items-center text-xs font-bold"
                  >
                    VIEW ON GOOGLE MAPS <ArrowRight className="ml-1 w-3 h-3" />
                  </a>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href={`tel:${HOTEL_DETAILS.phone}`} className="hover:text-primary transition-colors">
                  {HOTEL_DETAILS.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href={`mailto:${HOTEL_DETAILS.email}`} className="hover:text-primary transition-colors">
                  {HOTEL_DETAILS.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-xs text-secondary-foreground/50">
            © {new Date().getFullYear()} The Townstay. All rights reserved.
          </p>
          <div className="flex space-x-6 text-xs text-secondary-foreground/50">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
