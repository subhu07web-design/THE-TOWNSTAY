import { HOTEL_DETAILS, ROOM_CATEGORIES } from "@/src/lib/constants";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Check, Info } from "lucide-react";
import { motion } from "motion/react";

export default function Rooms() {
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
            <span className="text-primary font-semibold uppercase tracking-[0.3em] text-sm mb-4 block">Accommodation</span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Our Rooms & Suites</h1>
            <p className="text-white/70 max-w-2xl mx-auto text-lg">
              Each room at The Townstay is thoughtfully designed to provide the ultimate comfort and luxury. Choose the perfect space for your stay.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Rooms List */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="space-y-24">
            {ROOM_CATEGORIES.map((room, i) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col lg:items-center gap-12 ${i % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}
              >
                {/* Image */}
                <div className="lg:w-1/2">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-none shadow-2xl group">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-0 left-0 bg-primary text-white px-8 py-4 text-xl font-serif font-bold">
                      ₹{room.price} <span className="text-sm font-sans font-normal">/ night</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="lg:w-1/2 space-y-6">
                  <h2 className="text-4xl font-serif font-bold">{room.name}</h2>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {room.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 py-6 border-y border-border">
                    {room.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <Check className="w-5 h-5 text-primary" />
                        <span className="text-sm font-medium">{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Button asChild size="lg" className="bg-primary hover:bg-accent text-white rounded-none px-8 py-6 text-lg font-bold flex-1">
                      <Link to="/booking">BOOK THIS ROOM</Link>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="rounded-none border-secondary text-secondary hover:bg-secondary hover:text-white px-8 py-6 text-lg flex-1">
                      <Link to="/contact">INQUIRE NOW</Link>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="py-16 bg-muted">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-4 rounded-full">
                <Info className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold">Need a Custom Stay?</h3>
                <p className="text-muted-foreground">Contact us for long-term stays or group bookings.</p>
              </div>
            </div>
            <Button asChild variant="secondary" className="rounded-none px-8 py-6">
              <Link to="/contact">CONTACT US</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
