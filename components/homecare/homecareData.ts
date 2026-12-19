export interface StatItem {
  id: string;
  icon: string;
  label: string;
  value: string;
  sublabel: string;
}

export const STATS_ITEMS: StatItem[] = [
  {
    id: 'battery',
    icon: '/homecare-assets/008dce4232eba4ba.svg',
    label: 'BATTERY',
    value: '3 HRS',
    sublabel: 'UP TO · CONTINUOUS USE',
  },
  {
    id: 'pressure',
    icon: '/homecare-assets/3471560c3f00be48.svg',
    label: 'PRESSURE',
    value: '1400 PSI',
    sublabel: 'CLEANING PRESSURE',
  },
  {
    id: 'power',
    icon: '/homecare-assets/f1a896f1136a5363.svg',
    label: 'POWER',
    value: '0',
    sublabel: 'SOCKETS NEEDED',
  },
  {
    id: 'cordless',
    icon: '/homecare-assets/9f0358f5868d93af.svg',
    label: 'PORTABILITY',
    value: '100%',
    sublabel: 'CORDLESS',
  },
];

export interface FeatureItem {
  title: string;
  description: string;
  icon: string;
  iconAlt: string;
}

export const LEFT_FEATURES: FeatureItem[] = [
  {
    title: 'Powerful Battery Operation',
    description: 'Clean outdoor spaces without connecting to a power socket.',
    icon: '/homecare-assets/aca731ca5b2ca4af.svg',
    iconAlt: 'Battery operation icon',
  },
  {
    title: 'Up to 3 Hours of Continuous Use',
    description: 'Handle multiple cleaning tasks with a single charge.',
    icon: '/homecare-assets/e0196e7a59487c8b.svg',
    iconAlt: 'Continuous use icon',
  },
  {
    title: 'No Power Socket Needed',
    description: 'Clean balconies, driveways and patios with greater flexibility.',
    icon: '/homecare-assets/dcc4245a3f0d3130.svg',
    iconAlt: 'No power socket icon',
  },
  {
    title: 'Cordless & Portable',
    description: 'Move around outdoor spaces without dragging power cables.',
    icon: '/homecare-assets/63a1590c7a91447d.svg',
    iconAlt: 'Cordless portable icon',
  },
];

export const RIGHT_FEATURES: FeatureItem[] = [
  {
    title: 'High-Pressure Cleaning',
    description: 'Remove dirt and grime from suitable outdoor surfaces.',
    icon: '/homecare-assets/2d02f857bdd3857c.svg',
    iconAlt: 'High-pressure cleaning icon',
  },
  {
    title: 'Flexible Water Intake',
    description: 'Draw water from a suitable bucket or container.',
    icon: '/homecare-assets/3b0a5551b039dbd9.svg',
    iconAlt: 'Flexible water intake icon',
  },
  {
    title: 'Quick Setup',
    description: 'Connect the hose and get ready to clean.',
    icon: '/homecare-assets/fb3fb5911ac3b345.svg',
    iconAlt: 'Quick setup icon',
  },
  {
    title: 'Easy to Carry and Store',
    description: 'Compact design fits conveniently into home storage spaces.',
    icon: '/homecare-assets/62d59c5ef9a2bc36.svg',
    iconAlt: 'Easy storage icon',
  },
];

export const LIMIT_PILLS = [
  'NO SOCKET',
  'NO CABLES',
  'JUST FILL',
  'SWITCH ON',
  'CLEAN',
];

export interface HowItWorksStep {
  title: string;
  description: string;
  image: string;
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    title: 'Fill Water',
    description: 'Place the filter hose into a clean water container.',
    image: '/homecare-assets/9294dbd5956e4772.png',
  },
  {
    title: 'Connect Hose',
    description: 'Securely connect the hose to the washer.',
    image: '/homecare-assets/bf03acb354b157e3.png',
  },
  {
    title: 'Switch ON',
    description: 'Start the washer and select the appropriate spray setting.',
    image: '/homecare-assets/2c3d79545946f6b1.png',
  },
  {
    title: 'Start Cleaning',
    description: 'Spray away dirt from suitable outdoor surfaces.',
    image: '/homecare-assets/88eb11a4b3781643.png',
  },
];

export interface UseCaseTab {
  id: string;
  label: string;
  description: string;
  image: string;
  isCroppedHero?: boolean;
}

export const USE_CASE_TABS: UseCaseTab[] = [
  {
    id: 'balcony-terrace',
    label: 'Balcony & Terrace',
    description: 'Clean suitable floor tiles, corners and outdoor areas with ease.',
    image: '/homecare-assets/202ef09b8a97f83c.png',
    isCroppedHero: true,
  },
  {
    id: 'driveway-parking',
    label: 'Driveway & Parking',
    description: 'Remove dirt, dust and grime from suitable outdoor flooring.',
    image: '/homecare-assets/88eb11a4b3781643.png',
  },
  {
    id: 'patio-garden',
    label: 'Patio & Garden',
    description: 'Clean garden pathways, patio floors and outdoor seating areas.',
    image: '/homecare-assets/161ed359f8aadf07.png',
  },
  {
    id: 'outdoor-furniture',
    label: 'Outdoor Furniture',
    description: 'Wash dust and grime off patio chairs, tables and outdoor loungers.',
    image: '/homecare-assets/8e53af6670aeca4d.png',
  },
  {
    id: 'gates-exterior',
    label: 'Gates & Exterior Surfaces',
    description: 'Rinse metal gates, boundary walls and exterior home surfaces effortlessly.',
    image: '/homecare-assets/296f38c9dd29f1db.png',
  },
  {
    id: 'home-garden-equipment',
    label: 'Home & Garden Equipment',
    description: 'Clean gardening tools, pots and outdoor equipment in minutes.',
    image: '/homecare-assets/7216a9342d175e51.png',
  },
];

export interface VacuumFeature {
  kicker: string;
  title: string;
  icon: string;
}

export const VACUUM_FEATURE_ROWS: VacuumFeature[][] = [
  [
    {
      kicker: 'DRY CLEANING',
      title: 'Dust & Debris',
      icon: '/homecare-assets/52ca597dc2dd94a4.svg',
    },
    {
      kicker: 'WET CLEANING',
      title: 'Small Spills',
      icon: '/homecare-assets/c83491e4c445ff84.svg',
    },
  ],
  [
    {
      kicker: 'FLOOR CARE',
      title: 'Tiles & Floors',
      icon: '/homecare-assets/70b43c98b6022153.svg',
    },
    {
      kicker: 'SOFT SURFACES',
      title: 'Rugs & Upholstery',
      icon: '/homecare-assets/2944823f674294aa.svg',
    },
  ],
  [
    {
      kicker: 'DETAILED CLEANING',
      title: 'Corners & Edges',
      icon: '/homecare-assets/fcaf073327835e81.svg',
    },
    {
      kicker: 'QUICK CLEANUP',
      title: 'Everyday Messes',
      icon: '/homecare-assets/ffc6ffb177e25611.svg',
    },
  ],
];

export interface ComparisonRow {
  feature: string;
  conventional: string;
  aquaforce: string;
  checkIcon: string;
  variant: 'odd' | 'even';
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Power Connection',
    conventional: 'Requires an electrical connection',
    aquaforce: 'Cordless battery-powered washing',
    checkIcon: '/homecare-assets/8ea05819632b14d7.svg',
    variant: 'odd',
  },
  {
    feature: 'Portability',
    conventional: 'Can be difficult to move around',
    aquaforce: 'Easy to carry and move',
    checkIcon: '/homecare-assets/8ea05819632b14d7.svg',
    variant: 'even',
  },
  {
    feature: 'Cleaning Location',
    conventional: 'Limited by cable reach and setup',
    aquaforce: 'More flexibility across outdoor spaces',
    checkIcon: '/homecare-assets/8ea05819632b14d7.svg',
    variant: 'odd',
  },
  {
    feature: 'Water Supply',
    conventional: 'Depends on model and setup',
    aquaforce: 'Can draw water from a suitable container',
    checkIcon: '/homecare-assets/8ea05819632b14d7.svg',
    variant: 'even',
  },
  {
    feature: 'Setup',
    conventional: 'Cables and setup may be required',
    aquaforce: 'Quick hose connection and setup',
    checkIcon: '/homecare-assets/03d20c87aa9b0a84.svg',
    variant: 'odd',
  },
  {
    feature: 'Storage',
    conventional: 'Depends on the size of the machine',
    aquaforce: 'Compact, portable design',
    checkIcon: '/homecare-assets/8ea05819632b14d7.svg',
    variant: 'even',
  },
];

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export const TESTIMONIAL_ROWS: TestimonialItem[][] = [
  [
    {
      quote:
        'Car wash ke sath sath main AC outdoor units aur rooftop solar panels bhi clean karta hoon. Seedhi pe chadh ke wire carry karna bohot risky tha, lekin Aquaforce cordless hone se single-handedly koi bhi rooftop ya balcony job bina power socket ke kar leta hoon.',
      name: 'Karthik Rao',
      role: 'Doorstep Multi-Service Cleaning Pro, Bengaluru',
      avatar: '/homecare-assets/e8b62d62709759eb.png',
    },
    {
      quote:
        'Apartment basements mein socket dhoondne ke liye security guard se request karni padti thi. Aquaforce lene ke baad wire ka jhanjhat hi khatam! Machine bike ke carrier pe fit hoti hai, bucket mein siphon daalo aur 20 mins mein deep foam wash finish. Daily 7-8 cars aaram se cover hoti hain!',
      name: 'Rahul Sharma',
      role: 'Doorstep Wash Partner, Urban Company (Bengaluru)',
      avatar: '/homecare-assets/9b8aecab2928ed6c.png',
    },
    {
      quote:
        'Gated societies mein hose pipe lagana allow nahi hota. Aquaforce bucket se paani siphon karta hai aur sirf 2 bucket mein poori SUV chamka deta hoon. Customers mera cordless setup dekh kar bohot impress hote hain aur direct regular monthly car wash package book karte hain.',
      name: 'Suresh Verma',
      role: 'Doorstep Auto Spa Specialist, Hyderabad',
      avatar: '/homecare-assets/887345d5bb868a27.png',
    },
  ],
  [
    {
      quote:
        'Maine 3 Aquaforce units apni mobile wash team ke liye li hain. Hamare riders bike pe carry karke din bhar societies mein travel karte hain. Battery backup solid hai, foam cannon quality top-class hai, aur har banda ab 30% zyada daily orders complete kar raha hai.',
      name: 'Vikram Reddy',
      role: 'Owner, QuickClean Mobile Detailing, Chennai',
      avatar: '/homecare-assets/0595ec7fe7695def.png',
    },
    {
      quote:
        'Pehle 40 meter ka heavy extension board leke ghoomta tha. Wire ulajhta tha aur multi-storey parking mein socket dhoondna sar-dard tha. Aquaforce ne mera kaam bohot aasan kar diya. Bas battery lagayi aur wash shuru. Mera daily income almost double ho gaya hai!',
      name: 'Rajesh Gupta',
      role: 'Freelance Doorstep Detailing Partner, Delhi NCR',
      avatar: '/homecare-assets/726617d456cdc22c.png',
    },
    {
      quote:
        'Motorcycle ke peeche carrier pe pura setup fix ho jata hai. Subah se shaam tak 6 cars aur 4 bikes easily wash kar leta hoon. 1400 PSI se wheel arches aur chassis ka hard mud turant nikalta hai. Hum auto care service partners ke liye ye best investment hai.',
      name: 'Manoj Kumar',
      role: 'Freelance Car & Bike Washer, Chandigarh',
      avatar: '/homecare-assets/9bc730773965c6ed.png',
    },
  ],
  [
    {
      quote:
        'Bike pe mobile detailing service chalata hoon. Pehle petrol generator carry karna padta tha jo heavy aur noisy tha. Aquaforce ka 1400 PSI pressure superb hai — chain grime, engine fins aur tyre mud bina kisi wire ke 15 minute mein clean. Mera daily fuel cost ₹250 bach gaya!',
      name: 'Arjun Mehta',
      role: 'Two-Wheeler Mobile Detailer, Pune',
      avatar: '/homecare-assets/12c95aa4e80e9987.png',
    },
    {
      quote:
        'High-rise apartments ke podium parking mein paani ka tap aur plug point dono nahi milte. Aquaforce bucket se direct water lift karta hai. Thick snow foam spray dekh kar customers khush hoke 5-star rating dete hain aur mujhe har order pe achhi tip bhi milti hai!',
      name: 'Amit Patel',
      role: 'Doorstep Car Care Partner, Mumbai',
      avatar: '/homecare-assets/3b6de139ccca40b3.png',
    },
    {
      quote:
        'Doorstep car wash business start karne ke liye expensive shop lene ki zaroorat nahi padi. Sirf ek bike aur ye Aquaforce machine se apna business shuru kiya. 1 mahine mein machine ki poori cost vasool ho gayi. Har cleaning professional ke paas ye honi chahiye!',
      name: 'Aditya Singh',
      role: 'Independent Mobile Detailing Entrepreneur, Jaipur',
      avatar: '/homecare-assets/ca6cd7dfbb328e1d.png',
    },
  ],
];
