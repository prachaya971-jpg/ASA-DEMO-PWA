export interface ExhibitorItem {
  id: string;
  booth: string;
  name: string;
  thaiName: string;
  category: string;
  logo: string;
  logoBg?: string;
}

export const SHARED_EXHIBITOR_DETAIL = {
  hall: "Hall 1",
  venue: "IMPACT Challenger",
  tags: ["Painting Solution", "Gypsum", "Tile"],
  heroImages: [
    "/images/image 321.png",
    "/images/image 321.png",
    "/images/image 321.png",
    "/images/image 321.png",
  ],
  totalPhotos: 4,
  reusableModules: "24",
  carbonInfo: "TBD",
  aboutShort:
    "Explore materials and integrated building solutions for contemporary architecture, from wall panels to complete facade systems.",
  aboutFull:
    "Explore materials and integrated building solutions for contemporary architecture, from wall panels to complete facade systems. Designed with sustainability in mind, our modular booth and eco-certified product lines support low-carbon construction across residential and commercial projects.",
  products: [
    {
      id: "p1",
      title: "Architectural Panels",
      subtitle: "Walls & surfaces",
      image: "/images/Architectural panels photograph.png",
    },
    {
      id: "p2",
      title: "Sustainable Building Materials",
      subtitle: "Material selection",
      image: "/images/Sustainable building materials photograph.png",
    },
  ],
  brochure: {
    title: "TOA Product Catalog 2027",
    meta: "PDF · 24.8 MB",
    cover: "/images/PDF cover.png",
  },
  contact: {
    website: "www.toagroup.com",
    email: "contact@toa.com",
    phone: "02-586-3333",
    address:
      "31/2 Moo 3, Bangna-Trad Road, Bang Sao Thong Subdistrict, Bang Sao Thong District, Samut Prakan 10570, Thailand",
  },
};

export const EXHIBITORS: ExhibitorItem[] = [
  {
    id: "toa",
    booth: "S106/8",
    name: "TOA PAINT (THAILAND) PUBLIC CO., LTD.",
    thaiName: "Architectural Coatings & Building Solutions",
    category: "Painting Solution",
    logo: "/images/Screenshot 2569-10-28 at 12.29.15 2.png",
    logoBg: "#FFFFFF",
  },
  {
    id: "toda",
    booth: "TP01",
    name: "TODA PVC LEATHER CO., LTD.",
    thaiName: "Interior Finishing & Surface Materials",
    category: "Interior Materials & Supplies",
    logo: "/images/1.png",
    logoBg: "#FFFFFF",
  },
  {
    id: "jorakay",
    booth: "F109",
    name: "JORAKAY CORPORATION CO., LTD.",
    thaiName: "Construction Chemicals & Tile Adhesives",
    category: "Dryset Mortar",
    logo: "/images/3.png",
    logoBg: "#FFFFFF",
  },
  {
    id: "dos",
    booth: "TP01",
    name: "THAMMASORN CO., LTD.",
    thaiName: "Water Management & Environmental Solutions",
    category: "Water Tank",
    logo: "/images/2.png",
    logoBg: "#009E3C",
  },
  {
    id: "pumpkin",
    booth: "L203",
    name: "PUMPKIN CORPORATION CO., LTD. (L203)",
    thaiName: "Professional Hand & Power Tools",
    category: "Hardware & Tools",
    logo: "/images/4.png",
    logoBg: "#000000",
  },
  {
    id: "aluframe",
    booth: "TP02",
    name: "THAI ALUWORK CO., LTD.",
    thaiName: "Architectural Aluminum Extrusion Systems",
    category: "Aluminum Profiles",
    logo: "/images/5.png",
    logoBg: "#FFFFFF",
  },
];