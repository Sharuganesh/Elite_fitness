// Centralized site-wide constants for Elite Fitness Studio
export const SITE = {
  name: "Elite Fitness Studio",
  tagline: "Premium Men & Ladies Gym in Kovilpatti",
  phone: "+91 87782 85877",
  phoneHref: "tel:+918778285877",
  whatsapp: "https://wa.me/918778285877?text=Hi%20Elite%20Fitness%20Studio%2C%20I%27d%20like%20to%20know%20more%20about%20your%20memberships.",
  email: "elitefitnessstudiokvp@gmail.com",
  emailHref: "mailto:elitefitnessstudiokvp@gmail.com",
  instagram: "https://www.instagram.com/elitefitnessstudiokvp/",
  maps: "https://maps.app.goo.gl/WLGLLkUNbN6gPD157",
  mapsEmbed: "https://www.google.com/maps?q=Elite+Fitness+Studio+Kovilpatti&output=embed",
  address:
    "Nagajothi Campus, Ilayarasanendal Road, Opposite EB Office, Nadarajapuram, Kovilpatti, Tamil Nadu 628502",
  hours: [
    { day: "Mon – Sat", time: "5:00 AM – 9:30 PM" },
    { day: "Sunday", time: "6:00 AM – 12:00 PM" },
  ],
  rating: { value: 4.9, count: 54 },
  logo: "https://customer-assets.emergentagent.com/job_1bf76200-f7d7-4211-b406-1d43094a3dfa/artifacts/gtp97l5p_elite_logo.jpg",
  images: {
    turf: "https://customer-assets.emergentagent.com/job_1bf76200-f7d7-4211-b406-1d43094a3dfa/artifacts/owhhzou1_4s.jpg",
    trainers: "https://customer-assets.emergentagent.com/job_1bf76200-f7d7-4211-b406-1d43094a3dfa/artifacts/isp961pm_6s.jpg",
    gymHall: "https://customer-assets.emergentagent.com/job_1bf76200-f7d7-4211-b406-1d43094a3dfa/artifacts/wrncjljd_9s.jpg",
    woodFloor: "https://customer-assets.emergentagent.com/job_1bf76200-f7d7-4211-b406-1d43094a3dfa/artifacts/lke5ewjk_10s.jpg",
    crossfit: "https://images.unsplash.com/photo-1556817411-58c45dd94e8c?crop=entropy&cs=srgb&fm=jpg&q=85",
    yoga: "https://images.unsplash.com/photo-1683056255281-e52a141924f0?crop=entropy&cs=srgb&fm=jpg&q=85",
    zumba: "https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?crop=entropy&cs=srgb&fm=jpg&q=85",
    premium: "https://images.unsplash.com/photo-1775993167276-743bbcde77e1?crop=entropy&cs=srgb&fm=jpg&q=85",
    barbell: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?crop=entropy&cs=srgb&fm=jpg&q=85",
    cardio: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?crop=entropy&cs=srgb&fm=jpg&q=85",
    transformation: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?crop=entropy&cs=srgb&fm=jpg&q=85",
    nutrition: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?crop=entropy&cs=srgb&fm=jpg&q=85",
    dumbbells: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?crop=entropy&cs=srgb&fm=jpg&q=85",
    deadlift: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?crop=entropy&cs=srgb&fm=jpg&q=85",
    boxing: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?crop=entropy&cs=srgb&fm=jpg&q=85",
  },
};

export const PLANS = {
  monthly: [
    { name: "Cardio", price: 1200, period: "/month", features: ["Access to cardio zone", "Locker access", "Free Wi-Fi", "AC environment"] },
    { name: "Cardio + Strength", price: 1800, period: "/month", features: ["Full gym access", "Group classes", "Locker + showers", "Diet stall access"], popular: true },
    { name: "Personal Training", price: 4500, period: "/month", features: ["1-on-1 certified coach", "Custom workout plan", "Diet plan", "Body composition tracking"] },
  ],
  quarterly: [
    { name: "Cardio", price: 3300, period: "/3 months", features: ["Access to cardio zone", "Locker access", "Free Wi-Fi", "AC environment"] },
    { name: "Cardio + Strength", price: 4800, period: "/3 months", features: ["Full gym access", "Group classes", "Locker + showers", "Diet stall access"], popular: true },
    { name: "Personal Training", price: 12000, period: "/3 months", features: ["1-on-1 certified coach", "Custom workout plan", "Diet plan", "Body composition tracking"] },
  ],
  half: [
    { name: "Cardio", price: 6000, period: "/6 months", features: ["Access to cardio zone", "Locker access", "Free Wi-Fi", "AC environment"] },
    { name: "Cardio + Strength", price: 8500, period: "/6 months", features: ["Full gym access", "Group classes", "Locker + showers", "Diet stall access"], popular: true },
    { name: "Personal Training", price: 22000, period: "/6 months", features: ["1-on-1 certified coach", "Custom workout plan", "Diet plan", "Body composition tracking"] },
  ],
  annual: [
    { name: "Cardio", price: 10000, period: "/year", features: ["Access to cardio zone", "Locker access", "Free Wi-Fi", "AC environment"] },
    { name: "Cardio + Strength", price: 14000, period: "/year", features: ["Full gym access", "Group classes", "Locker + showers", "Diet stall access", "2 free PT sessions"], popular: true },
    { name: "Personal Training", price: 38000, period: "/year", features: ["1-on-1 certified coach", "Custom workout plan", "Diet plan", "Body composition tracking", "Quarterly assessment"] },
  ],
};
