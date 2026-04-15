import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Star, ArrowRight, CheckCircle2, MapPin, Phone, Wifi, Waves, Utensils, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { HOTEL_DETAILS, ROOM_CATEGORIES, TESTIMONIALS } from "@/src/lib/constants";
import { motion, AnimatePresence } from "motion/react";

const HERO_IMAGES = [
  "https://res.cloudinary.com/duy2rot8s/image/upload/v1776138582/townstay_img_2_i10yka.webp", // Left
  "https://res.cloudinary.com/duy2rot8s/image/upload/v1776138839/townstay_img_9_jgefoz.webp", // Middle/Front
  "https://res.cloudinary.com/duy2rot8s/image/upload/v1776138729/townstay_img5_uahfip.webp", // Right
];

export default function Home() {
  const [currentImageIndex, setCurrentImageIndex] = useState(1); // Start with the middle one

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentImageIndex}
              src={HERO_IMAGES[currentImageIndex]}
              alt="Luxury Hotel Exterior"
              className="w-full h-full object-cover"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="container-custom relative z-10 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center space-x-2 mb-6">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              <span className="text-sm font-medium tracking-widest uppercase">
                {HOTEL_DETAILS.rating} Rating ({HOTEL_DETAILS.reviewsCount}+ Reviews)
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 leading-tight">
              Comfort, Luxury & <br />
              <span className="text-primary italic">Peace</span> in the City
            </h1>
            
            <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto font-light">
              Experience the finest hospitality in North Lakhimpur. Starting from <span className="font-semibold text-white">₹{HOTEL_DETAILS.startingPrice}</span> per night.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-accent text-white rounded-none px-10 py-7 text-lg font-bold">
                <Link to="/booking">BOOK YOUR STAY</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-black rounded-none px-10 py-7 text-lg">
                <Link to="/rooms">EXPLORE ROOMS</Link>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-1 h-12 bg-gradient-to-b from-primary to-transparent rounded-full" />
        </div>
      </section>

      {/* Quick Highlights */}
      <section className="bg-white py-12 border-b border-border">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Wifi, label: "Free Wi-Fi" },
              { icon: Waves, label: "Swimming Pool" },
              { icon: Utensils, label: "Restaurant" },
              { icon: Dumbbell, label: "Fitness Center" },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center space-y-2">
                <div className="p-3 bg-muted rounded-full">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <span className="text-sm font-semibold uppercase tracking-wider">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-primary font-semibold uppercase tracking-[0.3em] text-sm mb-4 block">Welcome to The Townstay</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">
                Your Premium Gateway to <br /> North Lakhimpur
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Located in the heart of the city, The Townstay offers an unparalleled experience of luxury and comfort. Our mission is to provide every guest with a memorable stay through exceptional service and world-class amenities.
              </p>
              
              <ul className="space-y-4 mb-10">
                {[
                  "Prime location opposite A.PDC, L Board",
                  "Fully equipped kitchens in all rooms",
                  "5.0★ rating based on 300+ Google reviews",
                  "Family and pet-friendly environment"
                ].map((item, i) => (
                  <li key={i} className="flex items-center space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>

              <Button asChild variant="link" className="text-primary p-0 h-auto text-lg font-bold group">
                <Link to="/about" className="flex items-center">
                  LEARN MORE ABOUT US <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src="https://res.cloudinary.com/duy2rot8s/image/upload/v1776138640/townstay_img_4_jgr8gx.webp"
                  alt="Luxury Lobby"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-2xl shadow-xl hidden md:block">
                <div className="text-4xl font-serif font-bold text-primary mb-1">5.0</div>
                <div className="text-sm font-bold uppercase tracking-widest">Google Rating</div>
                <div className="flex mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <span className="text-primary font-semibold uppercase tracking-[0.3em] text-sm mb-4 block">Accommodation</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold">Featured Rooms</h2>
            </div>
            <Button asChild variant="outline" className="rounded-none border-primary text-primary hover:bg-primary hover:text-white">
              <Link to="/rooms">VIEW ALL ROOMS</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ROOM_CATEGORIES.map((room, i) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Card className="overflow-hidden border-none shadow-lg group rounded-none">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 text-sm font-bold">
                      FROM ₹{room.price}
                    </div>
                  </div>
                  <CardContent className="p-6 bg-white">
                    <h3 className="text-2xl font-serif font-bold mb-3">{room.name}</h3>
                    <p className="text-muted-foreground text-sm mb-6 line-clamp-2">
                      {room.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {room.features.slice(0, 3).map((feat, idx) => (
                        <span key={idx} className="text-[10px] uppercase tracking-widest bg-muted px-2 py-1 font-bold">
                          {feat}
                        </span>
                      ))}
                    </div>
                    <Button asChild className="w-full bg-secondary hover:bg-primary text-white rounded-none">
                      <Link to="/booking">BOOK NOW</Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-secondary text-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="text-primary font-semibold uppercase tracking-[0.3em] text-sm mb-4 block">Guest Reviews</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold">What Our Guests Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white/5 p-8 border border-white/10 relative"
              >
                <div className="flex mb-4">
                  {[...Array(t.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-lg italic mb-6 text-white/80 leading-relaxed">"{t.comment}"</p>
                <div className="font-bold uppercase tracking-widest text-sm">— {t.name}</div>
                <div className="absolute -top-4 -right-4 text-primary opacity-20">
                  <Star className="w-12 h-12 fill-current" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Map Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <span className="text-primary font-semibold uppercase tracking-[0.3em] text-sm block">Our Location</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight">
                Easy to Find, <br /> Hard to Leave
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-wider text-sm mb-1">Address</h4>
                    <p className="text-muted-foreground">{HOTEL_DETAILS.location}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-wider text-sm mb-1">Contact</h4>
                    <p className="text-muted-foreground">{HOTEL_DETAILS.phone}</p>
                  </div>
                </div>
              </div>
              <Button asChild size="lg" className="bg-primary hover:bg-accent text-white rounded-none px-10 py-7 text-lg font-bold">
                <a 
                  href="https://www.google.com/maps/dir/?api=1&destination=The+Townstay+North+Lakhimpur+Assam" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center"
                >
                  GET DIRECTIONS <ArrowRight className="ml-2 w-5 h-5" />
                </a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-[450px] w-full shadow-2xl border border-border overflow-hidden grayscale hover:grayscale-0 transition-all duration-700"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3544.755494488435!2d94.1024341!3d27.2425514!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3740e7f7f7f7f7f7%3A0x7f7f7f7f7f7f7f7f!2sNorth%20Lakhimpur%2C%20Assam!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="The Townstay Location"
              ></iframe>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-8">
            Ready to Experience Luxury?
          </h2>
          <p className="text-white/90 text-lg mb-10 max-w-2xl mx-auto">
            Book your stay at The Townstay today and enjoy the best rates, premium comfort, and unforgettable hospitality.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-secondary hover:text-white rounded-none px-10 py-7 text-lg font-bold">
              <Link to="/booking">BOOK NOW</Link>
            </Button>
            <a href={`tel:${HOTEL_DETAILS.phone}`} className="flex items-center text-white font-bold text-lg hover:underline">
              <Phone className="mr-2 w-5 h-5" /> CALL US: {HOTEL_DETAILS.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
