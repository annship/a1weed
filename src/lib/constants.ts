export const BUSINESS = {
  name: "A-1 Weed Control",
  phone: "480-832-4111",
  phoneTel: "+14808324111",
  email: "info@a-1weedcontrol.com",
  address: {
    street: "4301 E Douglas Ave",
    city: "Gilbert",
    state: "AZ",
    zip: "85234",
  },
  license: "8193",
  url: "https://www.a-1weedcontrol.com",
  yearsInBusiness: "20+",
  founded: "2003",
  social: {
    facebook: "https://www.facebook.com/a1weedcontrol",
    yelp: "https://www.yelp.com/biz/a-1-weed-control-gilbert",
    youtube: "https://www.youtube.com/@a1weedcontrol",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Weed Removal", href: "/services/weed-removal" },
      { label: "Weed Prevention", href: "/services/weed-prevention" },
    ],
  },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Contact", href: "/contact" },
] as const;

export const SERVICE_AREAS = [
  {
    slug: "gilbert-az",
    city: "Gilbert",
    state: "AZ",
    description:
      "Our home base — serving Gilbert homeowners and businesses with reliable weed control for over 20 years.",
    nearby: ["chandler-az", "mesa-az"],
  },
  {
    slug: "chandler-az",
    city: "Chandler",
    state: "AZ",
    description:
      "Professional weed removal and prevention for Chandler residential and commercial properties.",
    nearby: ["gilbert-az", "mesa-az"],
  },
  {
    slug: "mesa-az",
    city: "Mesa",
    state: "AZ",
    description:
      "Trusted weed control services throughout Mesa — from residential yards to large commercial lots.",
    nearby: ["gilbert-az", "chandler-az", "fountain-hills-az"],
  },
  {
    slug: "fountain-hills-az",
    city: "Fountain Hills",
    state: "AZ",
    description:
      "Keeping Fountain Hills properties weed-free with environmentally safe treatments.",
    nearby: ["scottsdale-az", "mesa-az"],
  },
  {
    slug: "scottsdale-az",
    city: "Scottsdale",
    state: "AZ",
    description:
      "Premium weed control for Scottsdale homes, HOAs, and commercial properties.",
    nearby: ["fountain-hills-az", "mesa-az"],
  },
] as const;

export const SERVICES = [
  {
    title: "Weed Removal",
    slug: "weed-removal",
    shortDescription:
      "Eliminate existing weeds quickly and effectively with professional post-emergent herbicide treatments.",
    icon: "Sprout" as const,
  },
  {
    title: "Weed Prevention",
    slug: "weed-prevention",
    shortDescription:
      "Stop weeds before they start with pre-emergent herbicide applications timed for Arizona's growing seasons.",
    icon: "Shield" as const,
  },
  {
    title: "Residential",
    slug: "weed-removal",
    shortDescription:
      "Homes, vacant lots, HOA common areas, and apartment complexes — we handle properties of any size.",
    icon: "Home" as const,
  },
  {
    title: "Commercial",
    slug: "weed-removal",
    shortDescription:
      "Business complexes, storage yards, and commercial lots kept clean and professional.",
    icon: "Building2" as const,
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Sarah M.",
    city: "Gilbert, AZ",
    rating: 5,
    text: "A-1 Weed Control has been taking care of our property for years. Always on time, always thorough. Our yard has never looked better!",
    source: "Google",
  },
  {
    name: "Mike R.",
    city: "Chandler, AZ",
    rating: 5,
    text: "Called for a free estimate and they were out the next day. Very professional and the results speak for themselves. Highly recommend!",
    source: "Yelp",
  },
  {
    name: "Jennifer L.",
    city: "Mesa, AZ",
    rating: 5,
    text: "We've used several weed control companies over the years, but A-1 is by far the best. Fair pricing, great service, and they actually show up when they say they will.",
    source: "Google",
  },
] as const;

export const FAQS = [
  {
    question: "How often should I treat my property for weeds?",
    answer:
      "For optimal results in Arizona, we recommend pre-emergent treatments twice a year — once in early fall (September-October) and once in late winter (February-March). Post-emergent treatments can be applied as needed when active weeds appear.",
  },
  {
    question: "Are your chemicals safe for pets and children?",
    answer:
      "Yes. We carefully select environmentally safe herbicides and follow all EPA guidelines. We recommend keeping pets and children off treated areas until the application has dried, typically 1-2 hours.",
  },
  {
    question: "What is pre-emergent vs. post-emergent treatment?",
    answer:
      "Pre-emergent herbicides create a barrier in the soil that prevents weed seeds from germinating — it stops weeds before they grow. Post-emergent herbicides target and eliminate weeds that are already growing and visible.",
  },
  {
    question: "Do you offer free estimates?",
    answer:
      "Absolutely! We provide free phone estimates for all residential and commercial properties. Call us at 480-832-4111 or submit a quote request through our website.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We serve the entire East Valley including Gilbert, Chandler, Mesa, Fountain Hills, Scottsdale, and surrounding communities. Contact us to confirm service availability in your area.",
  },
] as const;
