import galleryHair from "@/assets/gallery-hair.jpg";
import galleryBeard from "@/assets/gallery-beard.jpg";
import galleryColor from "@/assets/gallery-color.jpg";
import galleryBridal from "@/assets/gallery-bridal.jpg";
import galleryFacial from "@/assets/gallery-facial.jpg";
import galleryProducts from "@/assets/gallery-products.jpg";
import heroSalon from "@/assets/hero-salon.jpg";

export const SALON = {
  name: "B Bounce Unisex Salon",
  shortName: "BBounce",
  phone: "09972826907",
  phoneDial: "+919972826907",
  whatsapp: "919972826907",
  hours: "9:00 AM – 9:00 PM, Open Daily",
  address: {
    lines: [
      "Site No.3, Above Poorvika Mobiles",
      "Opp Honda Stadium, Adarsh Nagar",
      "Malur, Karnataka 563130",
    ],
    full: "Site No.3, Above Poorvika Mobiles, Opp Honda Stadium, Adarsh Nagar, Malur, Karnataka 563130",
  },
  instagram: "https://instagram.com",
  facebook: "https://facebook.com",
  rating: 4.5,
  clients: 147,
};

export const MAP_QUERY = encodeURIComponent(
  "B Bounce Unisex Salon, Adarsh Nagar, Malur, Karnataka 563130",
);

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Gallery", href: "#gallery" },
  { label: "Offers", href: "#offers" },
  { label: "Reviews", href: "#reviews" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const WHY_US = [
  {
    icon: "Scissors",
    title: "Professional Stylists",
    text: "Trained experts who read your hair, face shape and lifestyle before the first cut.",
  },
  {
    icon: "Gem",
    title: "Luxury Interior",
    text: "A calm, gold-lit studio designed to make every appointment feel like an escape.",
  },
  {
    icon: "ShieldCheck",
    title: "Clean & Hygienic",
    text: "Sanitised tools, fresh linen and single-use essentials for every single guest.",
  },
  {
    icon: "BadgeIndianRupee",
    title: "Affordable Packages",
    text: "Honest, transparent pricing with combo packages built for real budgets.",
  },
  {
    icon: "Sparkles",
    title: "Latest Hair Trends",
    text: "Global cuts, colours and finishes updated season after season.",
  },
  {
    icon: "FlaskConical",
    title: "Premium Products",
    text: "Salon-grade brands only — kind to your hair, skin and scalp.",
  },
];

export const SERVICES = [
  {
    icon: "Scissors",
    name: "Hair Cut",
    desc: "Precision cuts for men & women, shaped to your face and texture.",
    from: 150,
  },
  {
    icon: "Wind",
    name: "Hair Styling",
    desc: "Blow-dry, curls, waves and event-ready finishes.",
    from: 300,
  },
  {
    icon: "Droplets",
    name: "Hair Spa",
    desc: "Deep-conditioning ritual that restores shine and softness.",
    from: 599,
  },
  {
    icon: "Palette",
    name: "Hair Color",
    desc: "Global colour, highlights and balayage with ammonia-free options.",
    from: 899,
  },
  {
    icon: "Sparkle",
    name: "Beard Grooming",
    desc: "Sharp beard sculpting, line-ups and hot-towel shaves.",
    from: 100,
  },
  {
    icon: "Flower2",
    name: "Facial",
    desc: "Brightening and de-tan facials for an instant glow.",
    from: 499,
  },
  {
    icon: "Crown",
    name: "Bridal Makeup",
    desc: "HD bridal looks with draping, hair and complete styling.",
    from: 4999,
  },
  {
    icon: "Sun",
    name: "Skin Care",
    desc: "Clean-ups, masks and targeted treatments for healthy skin.",
    from: 349,
  },
  {
    icon: "Layers",
    name: "Keratin",
    desc: "Frizz control with lasting smoothness and mirror shine.",
    from: 2999,
  },
  {
    icon: "Wand2",
    name: "Smoothening",
    desc: "Sleek, manageable hair that stays effortless daily.",
    from: 2499,
  },
  {
    icon: "Feather",
    name: "Threading",
    desc: "Clean brow shaping and precise facial threading.",
    from: 40,
  },
  {
    icon: "Leaf",
    name: "Waxing",
    desc: "Gentle rica and honey waxing for smooth skin.",
    from: 199,
  },
];

export const PRICING = [
  {
    name: "Hair Cut",
    price: 150,
    unit: "onwards",
    items: ["Consultation & wash", "Precision cut", "Blow-dry finish"],
  },
  {
    name: "Beard Trim",
    price: 100,
    unit: "onwards",
    items: ["Shape & line-up", "Hot towel", "Beard oil finish"],
  },
  {
    name: "Hair Spa",
    price: 599,
    unit: "onwards",
    items: ["Scalp massage", "Deep conditioning", "Steam & rinse"],
  },
  {
    name: "Hair Color",
    price: 899,
    unit: "onwards",
    items: ["Global or roots", "Ammonia-free option", "Colour-lock serum"],
    featured: true,
  },
  {
    name: "Facial",
    price: 499,
    unit: "onwards",
    items: ["Cleanse & exfoliate", "Massage & mask", "Glow finish"],
  },
  {
    name: "Bridal Package",
    price: 4999,
    unit: "onwards",
    items: ["HD bridal makeup", "Hair & draping", "Pre-bridal add-ons"],
  },
];

export const OFFERS = [
  {
    tag: "Flat 20% OFF",
    title: "First Visit Offer",
    text: "New to B Bounce? Enjoy 20% off any single service on your first appointment.",
  },
  {
    tag: "Student Discount",
    title: "10% Off With ID",
    text: "Show a valid student ID and save on cuts, beard grooming and styling.",
  },
  {
    tag: "Weekend Offer",
    title: "Spa + Cut Combo",
    text: "Book a hair spa with any cut on Saturday or Sunday and save ₹300.",
  },
  {
    tag: "Festival Package",
    title: "Family Bundles",
    text: "Special seasonal packages for families and bridal groups during festivals.",
  },
];

export const GALLERY = [
  { src: heroSalon, alt: "Luxury salon interior at B Bounce Malur", label: "Salon Interior" },
  { src: galleryHair, alt: "Glossy hair transformation after styling", label: "Hair Transformation" },
  { src: galleryBeard, alt: "Precision beard styling and fade", label: "Beard Styling" },
  { src: galleryColor, alt: "Balayage hair colouring in progress", label: "Hair Coloring" },
  { src: galleryBridal, alt: "Bridal makeup with gold jewellery", label: "Bridal Makeup" },
  { src: galleryFacial, alt: "Facial and skin care treatment setup", label: "Skin & Facial" },
  { src: galleryProducts, alt: "Premium salon products on marble shelf", label: "Premium Products" },
];

export const TESTIMONIALS = [
  {
    name: "Ananya R.",
    initial: "A",
    rating: 5,
    text: "Best salon in Malur, hands down. The stylist understood exactly what I wanted and my hair spa left my hair unbelievably soft.",
  },
  {
    name: "Karthik S.",
    initial: "K",
    rating: 5,
    text: "Clean setup, great music and a beard trim that actually suits my face. I have been coming back every three weeks.",
  },
  {
    name: "Priya M.",
    initial: "P",
    rating: 5,
    text: "Got my bridal makeup done here and every single photo turned out beautiful. The team was patient and so professional.",
  },
  {
    name: "Naveen K.",
    initial: "N",
    rating: 4,
    text: "Very reasonable pricing for the quality. The hair colour has held up perfectly for over a month now.",
  },
  {
    name: "Shreya B.",
    initial: "S",
    rating: 5,
    text: "Loved the keratin treatment. Frizz-free hair and honest advice about aftercare instead of an upsell.",
  },
  {
    name: "Imran A.",
    initial: "I",
    rating: 5,
    text: "Feels premium without the premium attitude. Friendly staff and always on time with appointments.",
  },
];

export const TEAM = [
  { name: "Bharath", role: "Founder & Master Stylist", initial: "B" },
  { name: "Deepa", role: "Senior Hair Stylist", initial: "D" },
  { name: "Anitha", role: "Beauty & Bridal Expert", initial: "A" },
  { name: "Rahul", role: "Skin & Grooming Specialist", initial: "R" },
];

export const SERVICE_NAMES = SERVICES.map((s) => s.name);
