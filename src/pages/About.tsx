import { HOTEL_DETAILS } from "@/src/lib/constants";
import { CheckCircle2, Star, Users, MapPin } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="bg-secondary text-white py-20">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-semibold uppercase tracking-[0.3em] text-sm mb-4 block">Our Story</span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">About The Townstay</h1>
            <p className="text-white/70 max-w-2xl mx-auto text-lg">
              Discover the history and mission behind North Lakhimpur's most prestigious hotel and homestay.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Intro */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-serif font-bold mb-8">Redefining Hospitality in Assam</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                The Townstay was born out of a vision to provide travelers with a home-like experience without compromising on the luxuries of a high-end hotel. Located strategically opposite A.PDC, L Board in North Lakhimpur, we have become the preferred choice for both business and leisure travelers.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Our property is designed with a focus on comfort, peace, and premium service. From our fully equipped kitchens in every room to our 24/7 room service, every detail is crafted to make you feel special.
              </p>
              
              <div className="grid grid-cols-2 gap-8 pt-8">
                <div>
                  <div className="text-4xl font-serif font-bold text-primary mb-2">300+</div>
                  <div className="text-sm font-bold uppercase tracking-widest">Happy Guests</div>
                </div>
                <div>
                  <div className="text-4xl font-serif font-bold text-primary mb-2">5.0</div>
                  <div className="text-sm font-bold uppercase tracking-widest">Google Rating</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop"
                alt="Hotel Staff"
                className="w-full h-full object-cover shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -right-8 bg-primary p-8 text-white hidden md:block">
                <h4 className="text-2xl font-serif font-bold mb-2">Our Mission</h4>
                <p className="text-sm italic">"To provide a sanctuary of peace and luxury for every traveler."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="text-primary font-semibold uppercase tracking-[0.3em] text-sm mb-4 block">The Townstay Difference</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold">Why Choose Us?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: MapPin,
                title: "Prime Location",
                desc: "Located in the heart of North Lakhimpur, close to all major business and transport hubs."
              },
              {
                icon: Star,
                title: "Premium Comfort",
                desc: "Luxury bedding, modern amenities, and spacious rooms designed for your relaxation."
              },
              {
                icon: Users,
                title: "Personalized Service",
                desc: "Our dedicated staff is committed to making your stay unforgettable with personalized attention."
              }
            ].map((item, i) => (
              <div key={i} className="text-center space-y-4">
                <div className="w-20 h-20 bg-white shadow-lg rounded-full flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-2xl font-serif font-bold">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
