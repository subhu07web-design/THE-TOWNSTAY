import { HOTEL_DETAILS, FACILITIES } from "@/src/lib/constants";
import { motion } from "motion/react";

export default function Facilities() {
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
            <span className="text-primary font-semibold uppercase tracking-[0.3em] text-sm mb-4 block">Amenities</span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">World-Class Facilities</h1>
            <p className="text-white/70 max-w-2xl mx-auto text-lg">
              We provide a wide range of premium facilities to ensure your stay is comfortable, productive, and relaxing.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FACILITIES.map((facility, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="p-8 bg-white border border-border hover:border-primary transition-colors group"
              >
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                  <facility.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-3">{facility.name}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {facility.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Facility Sections */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom space-y-24">
          {/* Pool */}
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <div className="aspect-video overflow-hidden rounded-none shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=2070&auto=format&fit=crop"
                  alt="Swimming Pool"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="lg:w-1/2 space-y-6">
              <span className="text-primary font-semibold uppercase tracking-widest text-sm">Relaxation</span>
              <h2 className="text-4xl font-serif font-bold">The Infinity Pool</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Take a dip in our crystal-clear swimming pool. Whether you want to swim laps or just lounge by the water, our pool area offers the perfect escape from the city heat.
              </p>
            </div>
          </div>

          {/* Restaurant */}
          <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
            <div className="lg:w-1/2">
              <div className="aspect-video overflow-hidden rounded-none shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop"
                  alt="Restaurant"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="lg:w-1/2 space-y-6">
              <span className="text-primary font-semibold uppercase tracking-widest text-sm">Dining</span>
              <h2 className="text-4xl font-serif font-bold">Signature Restaurant</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Savor the flavors of Assam and beyond at our in-house restaurant. Our chefs use the freshest local ingredients to create culinary masterpieces for breakfast, lunch, and dinner.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
