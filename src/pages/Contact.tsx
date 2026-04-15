import { HOTEL_DETAILS } from "@/src/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { motion } from "motion/react";

export default function Contact() {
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
            <span className="text-primary font-semibold uppercase tracking-[0.3em] text-sm mb-4 block">Get In Touch</span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Contact Us</h1>
            <p className="text-white/70 max-w-2xl mx-auto text-lg">
              Have questions or need assistance? Our team is here to help you plan your perfect stay at The Townstay.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-serif font-bold mb-8">Contact Information</h2>
                <div className="space-y-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold uppercase tracking-wider text-sm mb-1">Location</h4>
                      <p className="text-muted-foreground">{HOTEL_DETAILS.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold uppercase tracking-wider text-sm mb-1">Phone</h4>
                      <a href={`tel:${HOTEL_DETAILS.phone}`} className="text-muted-foreground hover:text-primary transition-colors">
                        {HOTEL_DETAILS.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold uppercase tracking-wider text-sm mb-1">Email</h4>
                      <a href={`mailto:${HOTEL_DETAILS.email}`} className="text-muted-foreground hover:text-primary transition-colors">
                        {HOTEL_DETAILS.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold uppercase tracking-wider text-sm mb-1">Reception</h4>
                      <p className="text-muted-foreground">Available 24 Hours / 7 Days a Week</p>
                    </div>
                  </div>
                </div>

                <Button asChild className="bg-primary hover:bg-accent text-white rounded-none px-8 py-6 text-lg font-bold w-full md:w-auto">
                  <a 
                    href="https://www.google.com/maps/dir/?api=1&destination=The+Townstay+North+Lakhimpur+Assam" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center"
                  >
                    <MapPin className="mr-2 w-5 h-5" /> GET DIRECTIONS ON GOOGLE MAPS
                  </a>
                </Button>
              </div>

              {/* Map Embed */}
              <div className="aspect-video w-full grayscale hover:grayscale-0 transition-all duration-500 shadow-xl border border-border">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3544.755494488435!2d94.1024341!3d27.2425514!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3740e7f7f7f7f7f7%3A0x7f7f7f7f7f7f7f7f!2sNorth%20Lakhimpur%2C%20Assam!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 md:p-12 shadow-2xl border border-border">
              <h2 className="text-3xl font-serif font-bold mb-8">Send Us a Message</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="first-name">First Name</Label>
                    <Input id="first-name" placeholder="John" className="rounded-none h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="last-name">Last Name</Label>
                    <Input id="last-name" placeholder="Doe" className="rounded-none h-12" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="john@example.com" className="rounded-none h-12" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" placeholder="Booking Inquiry" className="rounded-none h-12" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="How can we help you?" className="rounded-none min-h-[150px]" />
                </div>
                <Button className="w-full bg-primary hover:bg-accent text-white rounded-none py-8 text-lg font-bold tracking-widest">
                  <Send className="mr-2 w-5 h-5" /> SEND MESSAGE
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
