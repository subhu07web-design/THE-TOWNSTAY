import React, { useState } from "react";
import { HOTEL_DETAILS, ROOM_CATEGORIES } from "@/src/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { Calendar as CalendarIcon, CheckCircle2, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "motion/react";

export default function Booking() {
  const [dateIn, setDateIn] = useState<Date>();
  const [dateOut, setDateOut] = useState<Date>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center bg-background">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="container-custom max-w-xl text-center p-12 bg-white shadow-2xl border border-border"
        >
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl font-serif font-bold mb-4">Booking Confirmed!</h1>
          <p className="text-muted-foreground text-lg mb-8">
            Thank you for choosing The Townstay. We have received your booking request and will contact you shortly to confirm the details.
          </p>
          <Button asChild className="bg-primary hover:bg-accent text-white rounded-none px-10 py-6 text-lg">
            <a href="/">RETURN HOME</a>
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-muted/30">
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-white p-8 md:p-12 shadow-xl border border-border">
                <h1 className="text-4xl font-serif font-bold mb-8">Book Your Stay</h1>
                
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" placeholder="John Doe" required className="rounded-none h-12" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" placeholder="john@example.com" required className="rounded-none h-12" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" type="tel" placeholder="+91 98765 43210" required className="rounded-none h-12" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="guests">Number of Guests</Label>
                      <Select required>
                        <SelectTrigger className="rounded-none h-12">
                          <SelectValue placeholder="Select guests" />
                        </SelectTrigger>
                        <SelectContent>
                          {[1, 2, 3, 4, 5, 6].map((num) => (
                            <SelectItem key={num} value={num.toString()}>{num} {num === 1 ? 'Guest' : 'Guests'}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Check-in Date</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-full justify-start text-left font-normal rounded-none h-12",
                              !dateIn && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {dateIn ? format(dateIn, "PPP") : <span>Pick a date</span>}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={dateIn}
                            onSelect={setDateIn}
                            initialFocus
                            disabled={(date) => date < new Date()}
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                    <div className="space-y-2">
                      <Label>Check-out Date</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-full justify-start text-left font-normal rounded-none h-12",
                              !dateOut && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {dateOut ? format(dateOut, "PPP") : <span>Pick a date</span>}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={dateOut}
                            onSelect={setDateOut}
                            initialFocus
                            disabled={(date) => date < (dateIn || new Date())}
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="room-type">Room Category</Label>
                    <Select required>
                      <SelectTrigger className="rounded-none h-12">
                        <SelectValue placeholder="Select room type" />
                      </SelectTrigger>
                      <SelectContent>
                        {ROOM_CATEGORIES.map((room) => (
                          <SelectItem key={room.id} value={room.id}>{room.name} (₹{room.price}/night)</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-accent text-white rounded-none py-8 text-xl font-bold tracking-widest"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-6 w-6 animate-spin" />
                        PROCESSING...
                      </>
                    ) : (
                      "CONFIRM BOOKING"
                    )}
                  </Button>
                </form>
              </div>
            </div>

            {/* Summary / Info */}
            <div className="space-y-8">
              <div className="bg-secondary text-white p-8 shadow-xl">
                <h3 className="text-2xl font-serif font-bold mb-6">Why Book Direct?</h3>
                <ul className="space-y-4">
                  {[
                    "Best Price Guaranteed",
                    "Early Check-in (Subject to availability)",
                    "Complimentary Wi-Fi",
                    "No Hidden Booking Fees",
                    "Priority Room Upgrades"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start space-x-3 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-8 border border-border shadow-lg">
                <h3 className="text-xl font-serif font-bold mb-4">Need Help?</h3>
                <p className="text-muted-foreground text-sm mb-6">
                  Our reservation team is available 24/7 to assist you with your booking.
                </p>
                <div className="space-y-4">
                  <a href={`tel:${HOTEL_DETAILS.phone}`} className="flex items-center text-primary font-bold hover:underline">
                    <CalendarIcon className="mr-2 w-5 h-5" /> {HOTEL_DETAILS.phone}
                  </a>
                  <a href={`mailto:${HOTEL_DETAILS.email}`} className="flex items-center text-primary font-bold hover:underline">
                    <CalendarIcon className="mr-2 w-5 h-5" /> {HOTEL_DETAILS.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
