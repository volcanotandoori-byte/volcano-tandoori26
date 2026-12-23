export const SITE_URL = "https://tandoori-volcano-oven.com";

export const siteContent = {
  id: 1,
  companyName: "Tandoori Volcano",
  facebookUrl: "https://www.facebook.com/mina.n.sadek.5/",
  slogan: "Handcrafted clay tandoor ovens and commercial bakery ovens for food businesses.",
  aboutTitle: "About Us",
  aboutText:
    "We are a company specialised in manufacturing bread ovens of all types, with years of experience serving bakeries across Egypt and the region. Every oven is built by hand from the best materials to ensure efficiency, durability and energy savings.",
  vision: "To be the first choice for bakery owners when it comes to ovens.",
  mission:
    "To deliver high-quality ovens at fair prices, backed by excellent installation and maintenance service.",
  phone: "+48 509 601 817",
  whatsApp: "+48 509 601 817",
  email: "Volcano.tandoori@gmail.com",
  address: "Warsaw, Poland",
  workingHours: "Sat - Thu: 9:00 AM - 6:00 PM",
};

export const mosaicDescription =
  "This tandoor pairs a clay cooking chamber with a geometric black-and-silver mosaic exterior and a front-mounted control panel, as shown in the product photos. Its patterned finish gives the oven a distinctive look in restaurant and hospitality kitchens.\n\nChoose the Single or Twin configuration to suit your space. The specifications below list the dimensions and weight for each size. Contact our team to confirm fuel setup, installation requirements and delivery for your location.";

export const products = [
  {
    id: 1,
    name: "Traditional Baladi Bread Oven",
    description:
      "Stainless-steel electric baladi bread oven for bakery production. Review the listed capacity and dimensions, then contact Tandoori Volcano to confirm the electrical requirements and suitability for your bakery.",
    capacity: "1,500 loaves/hour",
    fuelType: "Electric",
    dimensions: "3 × 2 m",
    imageUrl: "/tandoori-solo500.jpg",
    imageUrl2: "/stock-pot-single500.jpg",
    isFeatured: true,
    isVisible: true,
    showOnHome: true,
    sortOrder: 1,
  },
  {
    id: 2,
    name: "Automatic Conveyor Oven",
    description:
      "Stainless-steel electric conveyor oven for continuous bakery production. Review the listed capacity and dimensions, then contact Tandoori Volcano to confirm the electrical requirements and suitability for your production line.",
    capacity: "3,000 loaves/hour",
    fuelType: "Electric",
    dimensions: "6 × 2 m",
    imageUrl: "/stock-pot-single500.jpg",
    imageUrl2: "/tandoori-solo500.jpg",
    isFeatured: true,
    isVisible: true,
    showOnHome: false,
    sortOrder: 2,
  },
  {
    id: 3,
    name: "Rotary Rack Oven",
    description:
      "A rotary rack oven for baking bread, rolls and pastries. Listed specifications include an 18-tray capacity, electric or gas fuel, and a 2 × 1.5 m footprint. Ask us to confirm the configuration for your bakery.",
    capacity: "18 trays",
    fuelType: "Electric / Gas",
    dimensions: "2 × 1.5 m",
    imageUrl: "/logo.jpg",
    imageUrl2: "",
    isFeatured: false,
    isVisible: true,
    showOnHome: false,
    sortOrder: 3,
  },
  {
    id: 4,
    name: "Mosaic Tandoor Oven",
    description: mosaicDescription,
    capacity: "",
    fuelType: "",
    dimensions: "",
    imageUrl: "/1.jpeg",
    imageUrl2: "/2.jpeg",
    imageUrl3: "/3.jpeg",
    isFeatured: false,
    isVisible: true,
    showOnHome: true,
    sortOrder: 4,
  },
];

export const tandooriSizes = [
  { size: "Domestic", width: '23" or 590mm', depth: '26" or 660mm', height: '26" or 660mm', weight: "60kg" },
  { size: "Domestic large", width: '23" or 590mm', depth: '26" or 660mm', height: '29" or 740mm', weight: "65kg" },
  { size: "Small", width: '26" or 660mm', depth: '30" or 760mm', height: '32" or 810mm', weight: "95kg" },
  { size: "Standard", width: '28" or 710mm', depth: '32" or 810mm', height: '35" or 890mm', weight: "130kg" },
  { size: "Large", width: '30" or 760mm', depth: '34" or 860mm', height: '35" or 890mm', weight: "150kg" },
  { size: "Extra Large", width: '32" or 810mm', depth: '36" or 910mm', height: '35" or 890mm', weight: "170kg" },
  { size: "JUMBO", width: '34" or 860mm', depth: '38" or 970mm', height: '35" or 890mm', weight: "190kg" },
];

export const mosaicSizes = [
  { size: "Single", width: '26" or 660mm', depth: '34" or 860mm', height: '36" or 920mm', weight: "175kg" },
  { size: "twin", width: '62" or 1570mm', depth: '34" or 860mm', height: '36" or 920mm', weight: "300kg" },
];