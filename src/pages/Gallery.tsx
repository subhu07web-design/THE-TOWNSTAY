import { HOTEL_DETAILS } from "@/src/lib/constants";
import { motion } from "motion/react";

const GALLERY_IMAGES = [
  "https://res.cloudinary.com/duy2rot8s/image/upload/v1776138624/townstay_img_3_zpxsp9.webp",
  "https://res.cloudinary.com/duy2rot8s/image/upload/v1776138494/the_townstay_img1_icdzdp.webp",
  "https://res.cloudinary.com/duy2rot8s/image/upload/v1776138789/townstay_img_6_evkwrb.webp",
  "https://res.cloudinary.com/duy2rot8s/image/upload/v1776138800/townstay_img7_jmvy8b.webp",
  "https://res.cloudinary.com/duy2rot8s/image/upload/v1776138814/townstay_img8_rip8ny.webp",
  "https://res.cloudinary.com/duy2rot8s/image/upload/v1776138582/townstay_img_2_i10yka.webp",
  "https://res.cloudinary.com/duy2rot8s/image/upload/v1776252908/townstay_img_11_ey32gd.webp",
  "https://res.cloudinary.com/duy2rot8s/image/upload/v1776252917/townstay_img_12_jr2b4d.webp",
  "https://res.cloudinary.com/duy2rot8s/image/upload/v1776252940/townstay_img_14_qkugu5.webp",
];

export default function Gallery() {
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
            <span className="text-primary font-semibold uppercase tracking-[0.3em] text-sm mb-4 block">Visual Tour</span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Our Gallery</h1>
            <p className="text-white/70 max-w-2xl mx-auto text-lg">
              Take a look at our beautiful property, elegant rooms, and world-class facilities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {GALLERY_IMAGES.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="break-inside-avoid"
              >
                <div className="relative group overflow-hidden shadow-xl">
                  <img
                    src={img}
                    alt={`Gallery ${i + 1}`}
                    className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 border border-white rounded-full flex items-center justify-center text-white">
                      <span className="text-2xl font-light">+</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
