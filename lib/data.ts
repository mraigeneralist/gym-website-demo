export const stats = [
  { value: 15, suffix: "+", label: "Years of Excellence" },
  { value: 50, suffix: "+", label: "Expert Trainers" },
  { value: 10, suffix: "K+", label: "Active Members" },
  { value: 98, suffix: "%", label: "Member Retention" },
];

export const programs = [
  {
    name: "HIIT INFERNO",
    description:
      "Torch calories and build endurance with our high-intensity interval training. 45 minutes of pure, unrelenting energy.",
    duration: "45 MIN",
    gradient: "from-orange-900/40 to-red-950/60",
    icon: "🔥",
  },
  {
    name: "STRENGTH LAB",
    description:
      "Build raw power with progressive overload training. Expert-guided compound movements for maximum muscle growth.",
    duration: "60 MIN",
    gradient: "from-blue-900/40 to-indigo-950/60",
    icon: "💪",
  },
  {
    name: "POWER YOGA",
    description:
      "Find your edge between strength and flexibility. Dynamic flows designed for athletes who want mobility and focus.",
    duration: "50 MIN",
    gradient: "from-emerald-900/40 to-teal-950/60",
    icon: "🧘",
  },
  {
    name: "CYCLING SURGE",
    description:
      "Indoor cycling redefined. Climb, sprint, and recover through rhythm-driven sessions that push your cardio limits.",
    duration: "40 MIN",
    gradient: "from-purple-900/40 to-violet-950/60",
    icon: "🚴",
  },
  {
    name: "BOXING FORGE",
    description:
      "Learn technique. Build confidence. Heavy bag work, pad drills, and footwork that sharpens your body and mind.",
    duration: "55 MIN",
    gradient: "from-red-900/40 to-rose-950/60",
    icon: "🥊",
  },
  {
    name: "CROSSFIT GRIT",
    description:
      "Functional fitness at its peak. Constantly varied, high-intensity movements that prepare you for anything life throws.",
    duration: "50 MIN",
    gradient: "from-amber-900/40 to-yellow-950/60",
    icon: "⚡",
  },
];

export const trainers = [
  {
    name: "Marcus Chen",
    specialty: "Strength & Conditioning",
    bio: "NSCA-CSCS certified with 12 years of experience training professional athletes and everyday warriors alike.",
    gradient: "from-accent/10 via-dark-card to-dark",
    instagram: "#",
    twitter: "#",
  },
  {
    name: "Aisha Patel",
    specialty: "HIIT & Functional Training",
    bio: "Former competitive sprinter turned elite coach. Aisha designs programs that burn fat and build explosive power.",
    gradient: "from-purple-500/10 via-dark-card to-dark",
    instagram: "#",
    twitter: "#",
  },
  {
    name: "Diego Ramirez",
    specialty: "Boxing & MMA",
    bio: "Professional boxing coach with 8+ years in the ring. Diego brings discipline, technique, and raw intensity to every session.",
    gradient: "from-red-500/10 via-dark-card to-dark",
    instagram: "#",
    twitter: "#",
  },
  {
    name: "Sarah Kim",
    specialty: "Yoga & Mobility",
    bio: "RYT-500 certified yoga instructor specializing in athletic recovery. Sarah helps you move better so you can train harder.",
    gradient: "from-emerald-500/10 via-dark-card to-dark",
    instagram: "#",
    twitter: "#",
  },
];

export const pricingTiers = [
  {
    name: "BASIC",
    price: 29,
    description: "Perfect for getting started",
    features: [
      { text: "Full gym access", included: true },
      { text: "Locker room & showers", included: true },
      { text: "Free Wi-Fi", included: true },
      { text: "Group classes", included: false },
      { text: "Personal training", included: false },
      { text: "Nutrition coaching", included: false },
    ],
    featured: false,
  },
  {
    name: "PRO",
    price: 59,
    description: "Most popular choice",
    features: [
      { text: "Full gym access", included: true },
      { text: "Locker room & showers", included: true },
      { text: "Free Wi-Fi", included: true },
      { text: "All group classes", included: true },
      { text: "2 PT sessions/month", included: true },
      { text: "Nutrition coaching", included: false },
    ],
    featured: true,
  },
  {
    name: "ELITE",
    price: 89,
    description: "For serious athletes",
    features: [
      { text: "Full gym access", included: true },
      { text: "Locker room & showers", included: true },
      { text: "Free Wi-Fi", included: true },
      { text: "All group classes", included: true },
      { text: "Unlimited PT sessions", included: true },
      { text: "Nutrition coaching", included: true },
    ],
    featured: false,
  },
];

export const testimonials = [
  {
    name: "James T.",
    rating: 5,
    quote:
      "JERAFIT completely transformed my approach to fitness. The trainers don't just count reps — they build warriors.",
    duration: "Member for 3 years",
  },
  {
    name: "Priya S.",
    rating: 5,
    quote:
      "I've been to dozens of gyms. Nothing compares to the energy and community here. This place is different.",
    duration: "Member for 1 year",
  },
  {
    name: "Mike D.",
    rating: 5,
    quote:
      "Lost 30 lbs in 6 months. The boxing program is no joke. Diego pushed me past every limit I thought I had.",
    duration: "Member for 2 years",
  },
  {
    name: "Elena R.",
    rating: 5,
    quote:
      "The yoga classes here aren't your typical zen sessions. Sarah makes you work. My flexibility and strength are unrecognizable.",
    duration: "Member for 8 months",
  },
  {
    name: "Chris W.",
    rating: 5,
    quote:
      "Worth every penny of the Elite membership. The nutrition coaching alone has been a game changer for my performance.",
    duration: "Member for 2 years",
  },
  {
    name: "Fatima A.",
    rating: 5,
    quote:
      "As a woman who was intimidated by gyms, JERAFIT made me feel powerful from day one. The community is incredible.",
    duration: "Member for 1.5 years",
  },
  {
    name: "David L.",
    rating: 5,
    quote:
      "The HIIT classes are insane in the best way possible. I've never been in better shape. My resting heart rate dropped 15 BPM.",
    duration: "Member for 4 years",
  },
  {
    name: "Yuki M.",
    rating: 5,
    quote:
      "Clean facility, top-tier equipment, and trainers who actually care. JERAFIT isn't a gym — it's a lifestyle upgrade.",
    duration: "Member for 6 months",
  },
];

export const galleryItems = [
  { label: "Weight Room", gradient: "from-accent/5 to-dark-card", aspect: "aspect-[4/5]" },
  { label: "Boxing Ring", gradient: "from-red-500/10 to-dark-card", aspect: "aspect-square" },
  { label: "Cycling Studio", gradient: "from-purple-500/8 to-dark-card", aspect: "aspect-[3/4]" },
  { label: "Yoga Studio", gradient: "from-emerald-500/8 to-dark-card", aspect: "aspect-[4/3]" },
  { label: "Recovery Zone", gradient: "from-blue-500/8 to-dark-card", aspect: "aspect-square" },
  { label: "Functional Area", gradient: "from-amber-500/8 to-dark-card", aspect: "aspect-[3/4]" },
  { label: "Cardio Floor", gradient: "from-orange-500/8 to-dark-card", aspect: "aspect-[4/5]" },
  { label: "Lounge", gradient: "from-accent/5 to-dark-card", aspect: "aspect-[4/3]" },
  { label: "Outdoor Deck", gradient: "from-teal-500/8 to-dark-card", aspect: "aspect-square" },
  { label: "Pro Shop", gradient: "from-pink-500/8 to-dark-card", aspect: "aspect-[3/4]" },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Programs", href: "#programs" },
  { label: "Trainers", href: "#trainers" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export const footerLinks = {
  quickLinks: [
    { label: "About Us", href: "#" },
    { label: "Classes", href: "#programs" },
    { label: "Trainers", href: "#trainers" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ],
  programs: [
    { label: "HIIT Inferno", href: "#programs" },
    { label: "Strength Lab", href: "#programs" },
    { label: "Power Yoga", href: "#programs" },
    { label: "Boxing Forge", href: "#programs" },
    { label: "CrossFit Grit", href: "#programs" },
  ],
};
