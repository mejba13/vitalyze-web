export const siteConfig = {
  name: "Vitalyze",
  description: "AI-Powered Personal Health Companion",
  url: "https://vitalyze.app",
};

export const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it Works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#testimonials", label: "Testimonials" },
];

export const features = [
  {
    id: 1,
    title: "AI Health Assistant",
    description:
      "Get instant, personalized health insights powered by advanced AI that understands your unique health profile.",
    icon: "Brain",
    color: "primary",
  },
  {
    id: 2,
    title: "Video Consultations",
    description:
      "Connect with certified doctors through crystal-clear HD video calls, anytime, anywhere.",
    icon: "Video",
    color: "secondary",
  },
  {
    id: 3,
    title: "Smart Health Tracking",
    description:
      "Monitor your vitals seamlessly and sync with your favorite wearables for comprehensive health data.",
    icon: "Activity",
    color: "accent",
  },
  {
    id: 4,
    title: "Enterprise Security",
    description:
      "Your health data is protected with HIPAA compliance and military-grade end-to-end encryption.",
    icon: "Shield",
    color: "rose",
  },
  {
    id: 5,
    title: "Smart Scheduling",
    description:
      "AI-powered appointment booking that finds the perfect time slot for you and your doctor.",
    icon: "Calendar",
    color: "warning",
  },
  {
    id: 6,
    title: "Family Profiles",
    description:
      "Manage health records for your entire family in one secure, easy-to-navigate dashboard.",
    icon: "Users",
    color: "cyan",
  },
];

export const howItWorks = [
  {
    step: 1,
    title: "Download & Sign Up",
    description:
      "Get the app from your store and create your secure health profile in under 2 minutes.",
    icon: "Download",
  },
  {
    step: 2,
    title: "Connect Your Devices",
    description:
      "Sync your wearables and health apps to build a complete picture of your wellness.",
    icon: "Smartphone",
  },
  {
    step: 3,
    title: "Get AI Insights",
    description:
      "Receive personalized health recommendations and early warning alerts powered by AI.",
    icon: "Sparkles",
  },
  {
    step: 4,
    title: "Consult Experts",
    description:
      "Book video appointments with specialists who have full context of your health history.",
    icon: "Stethoscope",
  },
];

export const pricingPlans = [
  {
    id: "free",
    name: "Free",
    price: 0,
    description: "Perfect for getting started with basic health tracking",
    features: [
      "Basic AI health insights",
      "Health metrics tracking",
      "1 family member profile",
      "Community support",
      "Basic health reports",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: 9.99,
    description: "For individuals serious about their health journey",
    features: [
      "Advanced AI health assistant",
      "Unlimited video consultations",
      "Priority doctor matching",
      "Wearable integrations",
      "Detailed health analytics",
      "24/7 priority support",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    id: "family",
    name: "Family",
    price: 19.99,
    description: "Complete health management for the whole family",
    features: [
      "Everything in Pro",
      "Up to 6 family profiles",
      "Family health dashboard",
      "Pediatric specialists",
      "Shared health calendar",
      "Family wellness reports",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Product Manager, San Francisco",
    content:
      "Vitalyze has completely transformed how I manage my health. The AI insights caught a vitamin deficiency I had no idea about. The video consultations save me hours every month.",
    avatar: "SM",
    rating: 5,
  },
  {
    id: 2,
    name: "Dr. James Chen",
    role: "Cardiologist, Boston",
    content:
      "As a physician, I recommend Vitalyze to my patients. The health tracking integration gives me real-time data, and the AI summaries help me prepare for consultations efficiently.",
    avatar: "JC",
    rating: 5,
  },
  {
    id: 3,
    name: "Maria Rodriguez",
    role: "Working Mom, Austin",
    content:
      "Managing three kids' health appointments used to be a nightmare. With Vitalyze's family profiles and smart scheduling, everything is organized in one place. Absolute lifesaver!",
    avatar: "MR",
    rating: 5,
  },
];

export const footerLinks = {
  product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Security", href: "#" },
    { label: "Integrations", href: "#" },
  ],
  company: [
    { label: "About", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
    { label: "Contact", href: "#" },
  ],
  resources: [
    { label: "Blog", href: "#" },
    { label: "Help Center", href: "#" },
    { label: "API Docs", href: "#" },
    { label: "Status", href: "#" },
  ],
  legal: [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
    { label: "HIPAA", href: "#" },
    { label: "Cookies", href: "#" },
  ],
};

export const socialLinks = [
  { label: "Twitter", href: "#", icon: "Twitter" },
  { label: "LinkedIn", href: "#", icon: "Linkedin" },
  { label: "Instagram", href: "#", icon: "Instagram" },
  { label: "GitHub", href: "#", icon: "Github" },
];
