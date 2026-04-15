import { Wifi, Car, Utensils, Coffee, Waves, Dumbbell, Briefcase, Shirt, Plane, Dog, Baby, Refrigerator, Accessibility, Ban, CookingPot } from "lucide-react";

export const HOTEL_DETAILS = {
  name: "The Townstay",
  location: "Opposite A.PDC, L Board, North Lakhimpur, Assam – 787001",
  phone: "+91 9876543210", // Placeholder, user can update
  email: "info@thetownstay.com",
  rating: 5.0,
  reviewsCount: 300,
  startingPrice: 1438,
};

export const ROOM_CATEGORIES = [
  {
    id: "deluxe",
    name: "Deluxe Room",
    description: "Spacious and elegant room with modern amenities for a comfortable stay.",
    price: 1800,
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070&auto=format&fit=crop",
    features: ["AC", "Free Wi-Fi", "Kitchen", "Refrigerator", "Room Service"],
  },
  {
    id: "standard",
    name: "Standard Room",
    description: "Perfect for solo travelers or couples looking for a cozy and affordable stay.",
    price: 1438,
    image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=2070&auto=format&fit=crop",
    features: ["AC", "Free Wi-Fi", "Room Service"],
  },
  {
    id: "family",
    name: "Family Room",
    description: "Large room designed for families, featuring extra space and child-friendly facilities.",
    price: 2500,
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=2070&auto=format&fit=crop",
    features: ["AC", "Free Wi-Fi", "Kitchen", "Refrigerator", "Family Friendly"],
  },
];

export const FACILITIES = [
  { name: "Free Wi-Fi", icon: Wifi, description: "High-speed internet throughout the property." },
  { name: "Free Parking", icon: Car, description: "Secure on-site parking for all guests." },
  { name: "Restaurant", icon: Utensils, description: "Delicious local and international cuisine." },
  { name: "Room Service", icon: Coffee, description: "24/7 in-room dining for your convenience." },
  { name: "Swimming Pool", icon: Waves, description: "Relaxing outdoor pool for all ages." },
  { name: "Fitness Center", icon: Dumbbell, description: "Fully equipped gym to stay active." },
  { name: "Business Center", icon: Briefcase, description: "Professional space for your work needs." },
  { name: "Laundry Service", icon: Shirt, description: "Quick and efficient laundry facilities." },
  { name: "Airport Shuttle", icon: Plane, description: "Hassle-free transport to and from the airport." },
  { name: "Pet Friendly", icon: Dog, description: "We welcome your furry friends." },
  { name: "Family Friendly", icon: Baby, description: "Safe and fun environment for children." },
  { name: "Kitchen in Rooms", icon: CookingPot, description: "Equipped kitchens for home-like cooking." },
  { name: "Refrigerator", icon: Refrigerator, description: "In-room fridge to keep your items fresh." },
  { name: "Disabled Friendly", icon: Accessibility, description: "Accessible facilities for all guests." },
  { name: "Non-smoking", icon: Ban, description: "Clean and smoke-free environment." },
];

export const TESTIMONIALS = [
  {
    name: "Rahul Sharma",
    comment: "The Townstay is truly a gem in North Lakhimpur. The luxury and comfort are unmatched. Highly recommended!",
    rating: 5,
  },
  {
    name: "Priya Das",
    comment: "Amazing hospitality and the rooms are so clean. The kitchen facility in the room was a lifesaver.",
    rating: 5,
  },
  {
    name: "John Doe",
    comment: "Best hotel experience in Assam. The pool and fitness center are top-notch. Will definitely visit again.",
    rating: 5,
  },
];
