export const site = {
  name: "Commander Group",
  tagline: "Diversified Expertise. Unified Excellence.",
  founded: 1996,
  address: "5A/5B Industrial Estate, Multan, Pakistan.",
  phones: ["+92 61 6514 060-61-62-63"],
  mobile: "0301-2055293",
  mobileContact: "Zain Hassan (Customer Relation Executive Officer)",
  fax: "+92 61 6514 089",
  emails: ["info@comdgroup.com", "hr@comdgroup.com", "Usman@comdgroup.com"],
  facebook: "https://www.facebook.com/COMMANDERGROUPMULTAN",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Companies", href: "/companies", children: true },
  { label: "Leadership", href: "/leadership" },
  { label: "Career", href: "/career" },
  { label: "Feedback", href: "/feedback" },
  { label: "Contact", href: "/contact" },
];

export type Company = {
  slug: string;
  name: string;
  short: string;
  sector: string;
  theme: string;
  logo?: string;
  cover: string;
  tagline?: string;
  description: string[];
  facts: { label: string; value: string }[];
  products: { name: string; image: string }[];
  gallery: string[];
  comingSoon?: boolean;
  capabilities?: { title: string; desc: string }[];
  audiences?: string[];
  mission?: string;
  vision?: string;
};

const agro = Array.from({ length: 12 }, (_, i) => `/img/commander-agro-${String(i + 1).padStart(2, "0")}-thumb.jpg`);
const gharbeenImgs = [
  "Abriter", "AmmoniumSulphate", "Armata", "Asclon", "Brunu", "Crazon", "Culver", "Duxi", "Flemming",
  "Orgapell", "Pracon", "SOP", "Vertisol", "aragon", "calder", "flanker", "fletcher", "fonzer", "guderian",
  "konev", "panzer", "paulus", "ringbolt", "rommel", "sabre", "turma", "zulu", "feb-01-2021", "feb-02-2021",
].map((n) => `/img/${n}-thumb.jpg`);
const petro = ["petrogas", ...[2, 3, 4, 5, 6, 7, 8].map((n) => `petrogas-0${n}`)].map((n) => `/img/${n}-thumb.jpg`);

export const companies: Company[] = [
  {
    slug: "commander-agro",
    name: "Commander Agro (Pvt) Ltd.",
    short: "Commander Agro",
    sector: "Agro Chemicals · Manufacturing",
    theme: "agro",
    logo: "/img/commander-agro-logo.png",
    cover: "/img/commander-agro-02.jpg",
    tagline: "Agricultural Excellence, Driven by Innovation.",
    description: [
      "Pioneering agrochemical industry driven by extensive research and innovation through state-of-the-art production facilities, advanced industrial architecture and modern machinery.",
      "Its established liquid, powder and granular formulation capabilities help bridge technical inputs and market-ready agricultural solutions.",
      "From technical sourcing to formulated crop protection, Commander Agro brings industrial capability to the heart of Pakistan's agricultural value chain.",
    ],
    facts: [
      { label: "Established", value: "1996" },
      { label: "Site area", value: "15 hectares" },
      { label: "Certification", value: "ISO 17025" },
    ],
    products: [
      { name: "Pesticides", image: "/img/commander-agro-01.jpg" },
      { name: "Fungicides", image: "/img/commander-agro-03.jpg" },
      { name: "Weedicides", image: "/img/commander-agro-05.jpg" },
    ],
    gallery: agro,
    mission: "To transform technical knowledge and quality-driven manufacturing capabilities into dependable agrochemical solutions through responsible sourcing, disciplined formulation processes and continuous operational improvement. We strive to strengthen Pakistan's agricultural value chain by delivering consistent product quality, fostering long-term partnerships with international principals and distributors and upholding high standards of professionalism, reliability and industrial excellence.",
    vision: "To be a leading force in Pakistan's agrochemical industry, recognized for technical expertise, manufacturing excellence and the development of reliable crop protection formulations that support agricultural productivity and industry advancement.",
    capabilities: [
      { title: "Pioneering Agrochemical Operations", desc: "Pioneering excellence in agrochemical imports, advanced formulation, and precision packaging, backed by decades of industry expertise and technological advancement." },
      { title: "State-of-the-Art Production Facilities", desc: "State-of-the-art production facilities featuring modern industrial architecture, advanced machinery, and integrated manufacturing technologies designed to ensure precision, efficiency, and consistent product quality." },
      { title: "Research & Formulation Excellence", desc: "Driving agricultural innovation through scientific research, advanced formulation techniques, and stringent quality control practices." },
    ],
    audiences: ["Importers & international principals", "Agricultural distributors", "Institutional buyers"],
  },
  {
    slug: "gharbeen",
    name: "Gharbeen (Pvt) Ltd.",
    short: "Gharbeen",
    sector: "Agro Chemicals · Distribution",
    theme: "gharbeen",
    logo: "/img/gharbeen-logo.png",
    cover: "/img/Armata.jpg",
    tagline: "From Product Innovation to Farmer Adoption.",
    description: [
      "Established in 2011, Gharbeen (Pvt.) Ltd. is the market-facing agricultural business of Commander Group. It builds the commercial bridge between agricultural products and farming communities through distribution relationships, field engagement, product education and market development.",
      "Its proposition is not simply selling inputs, but making agricultural solutions accessible, understandable and relevant to growers' needs.",
      "Our field teams educate farmers at their doorstep, delivering knowledge alongside every product.",
    ],
    facts: [
      { label: "Launched", value: "2011" },
      { label: "Regional hubs", value: "5" },
      { label: "Reach", value: "Nationwide" },
    ],
    products: [
      { name: "Armata", image: "/img/Armata.jpg" },
      { name: "Flanker", image: "/img/flanker.jpg" },
      { name: "Rommel", image: "/img/rommel.jpg" },
    ],
    gallery: gharbeenImgs,
    mission: "To connect agricultural solutions with the people and fields where their value is realized, making crop protection accessible, understandable and relevant to every grower's needs.",
    vision: "To become the most trusted agricultural distribution brand in Pakistan, building the commercial bridge between innovation and farmer adoption through channel reach, field engagement and product education.",
    capabilities: [
      { title: "Dealer Relationships", desc: "Building and maintaining a trusted network of agricultural dealers and distributors across Pakistan." },
      { title: "Field Sales", desc: "On-the-ground sales teams connecting crop-protection solutions to regional agricultural markets." },
      { title: "Farmer Engagement", desc: "Educating farmers at their doorstep, delivering knowledge alongside every product." },
      { title: "Product Awareness", desc: "Making agricultural solutions accessible, understandable and relevant to growers' needs." },
      { title: "Crop Nutrition & Soil-Support Portfolio", desc: "A comprehensive range covering fungicides, herbicides, insecticides, crop nutrition and soil conditioners." },
    ],
    audiences: ["Farmers", "Agro-dealers", "Distributors", "Regional agricultural markets"],
  },
  {
    slug: "mak-ag",
    name: "MAK AG",
    short: "MAK AG",
    sector: "Agricultural Solutions",
    theme: "agro",
    logo: "/img/mak-ag-logo.png",
    cover: "/img/commander-agro-10.jpg",
    description: [
      "A next-generation agri-solutions company bridging the gap between cutting-edge science and on-the-ground farming across Pakistan.",
      "MAK AG delivers advanced crop-protection formulations, precision-agriculture consulting, and integrated pest-management programs tailored to South Asian conditions.",
      "From soil health diagnostics to harvest optimization, we empower farmers with the tools and knowledge to grow more with less.",
    ],
    facts: [
      { label: "Part of", value: "Commander Group" },
      { label: "Focus", value: "Precision Agri" },
      { label: "Reach", value: "All Pakistan" },
    ],
    products: [
      { name: "Crop Protection", image: "/img/commander-agro-09.jpg" },
      { name: "Growth Enhancers", image: "/img/commander-agro-10.jpg" },
      { name: "Soil Solutions", image: "/img/commander-agro-11.jpg" },
    ],
    gallery: [],
    mission: "To deliver quality agricultural products to farming communities through an efficient, responsive and well-connected distribution network. We are committed to strengthening dealer and customer relationships, supporting timely product access, maintaining professional service standards and contributing to a more productive and sustainable agricultural value chain.",
    vision: "To become a trusted and progressive agricultural distribution company in Pakistan, recognized for dependable product availability, strong market reach and meaningful relationships with farmers, dealers and business partners.",
    capabilities: [
      { title: "Advanced Crop-Protection Formulations", desc: "Delivering next-generation agrochemical products tailored to South Asian growing conditions." },
      { title: "Precision-Agriculture Consulting", desc: "Data-driven advisory services helping farmers optimise inputs and maximise yields." },
      { title: "Integrated Pest Management", desc: "Holistic pest-control programs combining chemical, biological and cultural strategies." },
      { title: "Soil Health Diagnostics", desc: "From soil analysis to harvest optimisation, empowering farmers with actionable insights." },
    ],
    audiences: ["Progressive farmers", "Agricultural consultants", "Institutional buyers"],
  },
  {
    slug: "gharbeen-seeds",
    name: "Gharbeen Seeds (Pvt) Ltd.",
    short: "Gharbeen Seeds",
    sector: "Seeds · Agriculture",
    theme: "seeds",
    logo: "/img/gharbeen-seeds-logo.png",
    cover: "/img/commander-agro-04.jpg",
    tagline: "Superior Genetics. Prosperous Harvests.",
    description: [
      "Advancing superior seed varieties with enhanced yield potential, climate resilience, and improved agricultural performance.",
      "Our seed categories, sourcing arrangements and quality procedures are designed to deliver proven performance in Pakistan's diverse agro-ecological zones.",
      "Engineered for higher yields, stronger disease resistance and climate adaptability across Pakistan's most important crops: wheat, cotton, rice and maize.",
    ],
    facts: [
      { label: "Division of", value: "Commander Group" },
      { label: "Focus", value: "Certified Seeds" },
      { label: "Coverage", value: "Nationwide" },
    ],
    products: [
      { name: "Wheat Seeds", image: "/img/commander-agro-04.jpg" },
      { name: "Cotton Seeds", image: "/img/commander-agro-06.jpg" },
      { name: "Rice Seeds", image: "/img/commander-agro-08.jpg" },
      { name: "Maize Seeds", image: "/img/commander-agro-10.jpg" },
    ],
    gallery: [],
    mission: "To develop a trusted seed-focused enterprise guided by product suitability, quality-conscious practices, agricultural understanding and meaningful relationships with growers and industry partners. Our ambition is to support confident planting decisions, encourage responsible agricultural development and create long-term value for farming communities through a customer-focused approach.",
    vision: "To contribute to an agricultural future where informed seed selection, dependable agricultural inputs and a commitment to quality help farmers establish stronger crops and unlock greater productive potential.",
    capabilities: [
      { title: "Superior Seed Varieties", desc: "Focused on identifying and developing superior seed varieties with enhanced genetic potential, improved crop performance, and greater yield potential." },
      { title: "Climate-Resilient Agriculture", desc: "Working towards advanced seed varieties with improved tolerance to extreme weather conditions, environmental stresses, and changing climatic patterns." },
      { title: "Innovation for Agricultural Productivity", desc: "Combining agricultural expertise and modern seed technologies to support sustainable productivity, superior harvest quality, and greater farming prosperity." },
    ],
    audiences: ["Growers", "Agricultural dealers", "Seed-sector partners"],
  },
  {
    slug: "commander-petrogas",
    name: "Commander Petrogas (Pvt) Ltd.",
    short: "Commander Petrogas",
    sector: "Energy · LPG",
    theme: "petrogas",
    logo: "/img/petrogas-logo.png",
    cover: "/img/petrogas.jpg",
    tagline: "Powering Homes. Energizing Industries.",
    description: [
      "Delivering reliable and efficient LPG solutions across domestic, retail, commercial, and industrial sectors.",
      "In a market where reliable availability, safe handling and effective distribution matter, the company positions its infrastructure and operational discipline as the foundation of dependable service.",
      "We hold the distinction of being Pakistan's only LPG facility with both ISO 9000 and ISO 14000 certifications.",
    ],
    facts: [
      { label: "Established", value: "2017" },
      { label: "Certifications", value: "ISO 9000 & 14000" },
    ],
    products: [
      { name: "LPG Cylinders", image: "/img/petrogas.jpg" },
      { name: "Bulk Supply", image: "/img/petrogas-03.jpg" },
      { name: "Distribution", image: "/img/petrogas-05.jpg" },
    ],
    gallery: petro,
    mission: "To deliver dependable LPG storage, handling, cylinder filling and distribution services through responsible operations, infrastructure efficiency, disciplined safety practices and consistent service quality. We are committed to strengthening our distribution relationships, supporting commercial and domestic energy needs and creating long-term value through operational reliability, customer confidence and continuous improvement.",
    vision: "To be a trusted and progressive enterprise in Pakistan's LPG sector, recognized for operational integrity, dependable energy services and a commitment to supporting the evolving energy requirements of households, commerce and industry.",
    capabilities: [
      { title: "Retail & Commercial LPG Solutions", desc: "Delivering reliable LPG solutions tailored to the evolving energy requirements of domestic consumers, commercial establishments, and retail markets." },
      { title: "Industrial LPG Solutions", desc: "Providing dependable LPG supply solutions to industrial enterprises, supporting operational continuity, energy efficiency, and business productivity." },
      { title: "Advanced LPG Infrastructure", desc: "Integrated LPG storage, filling, handling, and distribution infrastructure, supported by a commitment to operational safety, supply reliability, and service excellence." },
    ],
    audiences: ["LPG distributors", "Hospitality & commercial buyers", "Domestic supply channels"],
  },
  {
    slug: "rafco-energy",
    name: "Rafco Energy (Pvt) Ltd.",
    short: "Rafco Energy",
    sector: "Solvents · Chemicals · Global Sourcing",
    theme: "energy",
    logo: "/img/rafco-energy-logo.png",
    cover: "/img/petrogas-05.jpg",
    tagline: "Connecting Global Resources with Industrial Excellence.",
    description: [
      "Connecting global markets with industrial demand through the sourcing, supply of industrial solvents and chemical solutions.",
      "A disciplined, forward-looking company positioned to capitalize on opportunities across Pakistan's evolving industrial landscape.",
      "We are committed to expanding market access, improving supply-chain efficiency, and delivering sustainable solutions for Pakistan's rapidly growing chemical processing industries.",
    ],
    facts: [
      { label: "Part of", value: "Commander Group" },
      { label: "Sector", value: "Petrochemicals" },
      { label: "Focus", value: "Global Sourcing" },
    ],
    products: [
      { name: "Energy Trading", image: "/img/petrogas-06.jpg" },
      { name: "Distribution", image: "/img/petrogas-07.jpg" },
      { name: "Infrastructure", image: "/img/petrogas-08.jpg" },
    ],
    gallery: [],
    mission: "To pursue sustainable business opportunities through disciplined strategic planning, responsible commercial practices and enduring partnerships. As part of Commander Group, we aspire to build a strong foundation for future growth, create meaningful stakeholder value and contribute to the continued development of Pakistan's energy economy.",
    vision: "To establish a respected and forward-looking presence in Pakistan's energy sector, recognized for strategic vision, responsible enterprise development, commercial integrity and a commitment to long-term progress.",
    capabilities: [
      { title: "Industrial Petrochemical Solutions", desc: "Specializing in the sourcing, trading, and supply of industrial solvents to meet the diverse requirements of manufacturing and chemical processing industries." },
      { title: "Global Sourcing & Supply Chain Excellence", desc: "Connecting international chemical markets with domestic industrial requirements through strategic sourcing, efficient supply chain management, and dependable business partnerships." },
      { title: "Industrial Chemical Solutions", desc: "Delivering quality-focused chemical and solvent solutions tailored to the requirements of agrochemical formulation, paints, coatings, and other industrial manufacturing sectors." },
    ],
    audiences: ["Energy-sector counterparties", "Prospective partners", "Institutional investors"],
  },
];

export const vision =
  "To be Pakistan's most customer-centric conglomerate: a diversified enterprise that anticipates needs, pioneers solutions, and delivers unmatched value across agriculture and energy.";
export const mission = [
  "Uphold world-class quality management across every product line",
  "Foster innovation through integrated R&D and strategic partnerships",
  "Operate with full transparency, accountability and efficiency at every level",
];

export const chairman = {
  name: "Col. Muhammad Rafique (late)",
  role: "Founding Chairman | Commander Group",
  memorial: "In Loving Memory of Col. Muhammad Rafique (late)",
  memorialNote:
    "The following message reflects the vision, values, and enduring legacy of our respected Founding Chairman, Col. Muhammad Rafique (late), whose leadership laid the foundation for Commander Group’s continued success.",
  excerpt:
    "With profound gratitude to Almighty Allah, I reflect on the journey of Commander Group since its establishment in 1996. What began with a clear vision and a determination to serve has grown into a diversified group of businesses, built on the enduring values of integrity, commitment and excellence.",
  letter: [
    "With profound gratitude to Almighty Allah, I reflect on the journey of Commander Group since its establishment in 1996. What began with a clear vision and a determination to serve has grown into a diversified group of businesses, built on the enduring values of integrity, commitment and excellence. Every milestone reflects the dedication of our people, the confidence of our customers and partners, and the trust placed in us over the years.",
    "Our progress is measured not simply by the scale of our operations, but by the value we create and the relationships we sustain. Across agriculture, seeds and energy, we remain focused on understanding evolving customer needs, delivering dependable solutions and raising the standards by which we operate. We recognize that lasting success must be earned every day through responsible decisions, consistent performance and an unwavering commitment to quality.",
    "As industries evolve and new opportunities emerge, we are determined to move forward with ambition and discipline. We will continue to invest in our people, embrace meaningful innovation, strengthen operational excellence and build partnerships founded on transparency and mutual respect. Challenges will inevitably arise, but our shared purpose and collective capabilities give us confidence in the future.",
    "Above all, trust remains the foundation of Commander Group. To our customers, business partners, employees and stakeholders, I reaffirm our commitment to act with integrity, honor our responsibilities and pursue sustainable growth that creates lasting value. With the blessings of Almighty Allah, we look forward to the next chapter of progress and shared success. Insha’Allah.",
  ],
  regards: "With warm regards,",
  signer: "Col. Muhammad Rafique (late)",
  signerRole: "",
  bios: [
    {
      name: "Choudhry Usman Rafique",
      role: "Chairman | Commander Group",
      image: "/img/ceo.gif",
      paras: [
        "At Commander Petrogas, our ambition is to build an organization recognized for reliability, forward-thinking leadership and lasting customer relationships. In a rapidly changing business environment, success depends on our ability to anticipate market needs, respond decisively and consistently deliver on our commitments.",
        "With nearly three decades of experience across the pesticides and petrochemical industries, I have seen firsthand how innovation, disciplined execution and the early adoption of relevant technologies can transform businesses. My academic background in Business and Information Technology, including undergraduate studies in Australia and postgraduate studies in England, has further shaped my belief in combining sound business judgment with modern systems and data-driven decision-making.",
        "Our priorities are clear: operational excellence, a strong culture of accountability, the continuous development of our people and an unwavering focus on customer confidence. I believe that high-performing teams are built through open communication, mutual respect and a shared commitment to measurable results.",
        "As we advance, we will remain focused on strengthening our capabilities, pursuing responsible growth and creating enduring value for our customers, employees and stakeholders. Together, we aim to shape a resilient, innovative and trusted future for Commander Petrogas.",
      ],
    },
    {
      name: "Mrs. Samina Rafique",
      role: "Director Operations | Commander Petrogas (Pvt.) Ltd.",
      image: "/img/ceo.gif",
      paras: [
        "Mrs. Samina Rafique brings a thoughtful combination of corporate leadership, management experience and a longstanding commitment to social responsibility to her role as Director of Commander Petrogas (Pvt.) Ltd.",
        "A graduate of an overseas university, she has more than a decade of experience in management and social development. Her involvement with national and international non-governmental organizations reflects a sustained dedication to community welfare, with particular interests in education, healthcare and women’s empowerment.",
        "Her approach to leadership is grounded in the belief that sound governance and responsible business practices are essential to long-term organizational success. At Commander Petrogas, she contributes to strategic planning and corporate governance, supporting the company’s commitment to accountability, sustainable progress and stakeholder confidence.",
        "Through her professional and philanthropic endeavors, Mrs. Rafique continues to champion a vision of leadership that connects business performance with positive and meaningful social impact.",
      ],
    },
    {
      name: "Mrs. Zoya Usman",
      role: "Director Admin | Commander Petrogas (Pvt.) Ltd.",
      image: "/img/ceo.gif",
      paras: [
        "At Commander Petrogas, we believe that lasting success is built on a clear vision, the confidence of our customers, and an unwavering commitment to safety, quality, and service. As we look toward the future, our aspiration is to take the strength of our existing operations beyond the plant and closer to the communities and businesses we serve.",
        "A key part of this vision is the planned expansion of our retail presence through a network of Commander Petrogas-branded LPG outlets and distribution points, developed in phases as market opportunities, regulatory approvals, and operational readiness allow. We envision modern, accessible facilities that uphold rigorous safety standards, deliver dependable service, and make quality energy solutions more convenient for households, commercial customers, and industry.",
        "Our growth strategy will be guided by responsible investment, capable teams, strong partnerships, and the adoption of efficient technologies. Each step forward will reflect our commitment to customer trust, regulatory compliance, environmental responsibility, and sustainable long-term value.",
        "I am confident that, with the dedication of our people and the continued support of our stakeholders, Commander Petrogas can establish a stronger market presence and contribute meaningfully to Pakistan’s evolving energy needs. Together, we aim to turn this vision into a legacy of progress, reliability, and shared prosperity.",
      ],
    },
  ],
};

export const testimonials = [
  { name: "Muhammad Aslam", role: "Farmer, Multan", text: "My cotton yield jumped 30% after switching to Commander Agro. Their field training sessions changed the way I approach crop protection. I wouldn't go back." },
  { name: "Haji Bashir Ahmed", role: "Distributor, Lahore", text: "In 12 years of partnership with Gharbeen, I've never had a quality complaint from a single farmer. Their field support team is the best in Pakistan, hands down." },
  { name: "Abdul Rehman", role: "Retailer, Faisalabad", text: "Commander Petrogas delivers on time, every time. In an industry full of supply gaps, their consistency has made them my most trusted energy partner." },
];

export const socialHighlights = [
  { id: "1124329853811618", type: "reel" as const },
  { id: "2352682908900947", type: "reel" as const },
  { id: "3071145966420863", type: "reel" as const },
  { id: "3030880800585375", type: "reel" as const },
  { id: "1996296641156515", type: "video" as const },
  { id: "862044446773690", type: "video" as const },
  { id: "2689405191420109", type: "video" as const },
  { id: "2472767463219324", type: "reel" as const },
  { id: "28109537778658725", type: "reel" as const },
  { id: "1098516726115685", type: "reel" as const },
  { id: "1061133076720852", type: "reel" as const },
];

export const socialGalleryVideos = [
  { id: "1996296641156515", title: "Farmer Saleem — Specter Plus", category: "Field Results" },
  { id: "862044446773690", title: "Farmer — Stud Seed Treatment", category: "Field Results" },
  { id: "2689405191420109", title: "Farmer Shehbaz Khan — Products", category: "Field Results" },
  { id: "2472767463219324", title: "Farmer Yousuf — Kingo & Zulu", category: "Field Results" },
  { id: "28109537778658725", title: "Zulu Zinelys — Rice Crop", category: "Field Results" },
  { id: "1098516726115685", title: "Farmer Feedback", category: "Field Results" },
  { id: "1061133076720852", title: "Farmer Saleem — Cotton Field", category: "Field Results" },
  { id: "1124329853811618", title: "Dealer Conference 2026", category: "Events" },
  { id: "2352682908900947", title: "Pakistan Agriculture Show Day 1", category: "Events" },
  { id: "3071145966420863", title: "Agriculture Show Day 2 Highlights", category: "Events" },
  { id: "3030880800585375", title: "Agriculture Show Day 2 — Awards", category: "Events" },
];

export const stats = [
  { value: 1996, label: "Year Established", plain: true },
  { value: 30, suffix: "", label: "Years of Trust" },
  { value: 3000, suffix: "+", label: "Retail Partners" },
];

export const distributors = [
  ["Rana Gas", "Multan", "0302 7352908"],
  ["Al-Wasif Agency", "Multan", "0300 2957875"],
  ["Al-Fateh Gas Agency", "Multan", "0308 8214949"],
  ["BHATTI Gas Agency", "Multan", "0309 3304204"],
  ["M Iqbal Gas Agency", "Multan", "0300 1496401"],
  ["Qasim Gas Agency", "Multan", "0307 7465307"],
  ["Ahsan Gas Agency", "Multan", "0306 4540857"],
  ["Safi Gas Agency", "Multan", "0304 7230854"],
  ["Mughal Brother Gas Agency", "Multan", "0300 6304226"],
  ["Sultan Gas Agency", "Multan", "0304 3019273"],
];
