// Single source of truth for company content — keeps pages DRY.

export const COMPANY = {
  name: "Fabirflex Industries",
  shortName: "Fabirflex",
  tagline: "Plastic Recycling • Granule Manufacturing • Chemical Trading",
  location: "Morbi, Gujarat, India",
  // TODO: replace with real contact details
  phone: "+91 00000 00000",
  whatsapp: "910000000000", // digits only, country code first
  email: "info@fabirflex.com",
  address: "Morbi, Gujarat, India",
  mapsEmbed:
    "https://www.google.com/maps?q=Morbi,Gujarat,India&output=embed",
  mapsLink: "https://www.google.com/maps/place/Morbi,+Gujarat",
};

export const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Chemical Trading", href: "/chemical-trading" },
  { label: "Our Process", href: "/process" },
  { label: "Contact", href: "/contact" },
];

export const DIVISIONS = [
  {
    id: "recycling",
    no: "01",
    title: "Plastic Recycling & Granules",
    desc: "In-house washing line and recycled granules — PP, BOPP, LD/LLDPE and MLP — supplied ready-to-use to manufacturers across India.",
    href: "/products",
    icon: "recycle",
  },
  {
    id: "washed",
    no: "02",
    title: "Washed Plastic Material",
    desc: "Pre-granule washed & dried plastic (BOPP, LD, LLDPE, PP) for recyclers and plants running their own granulation.",
    href: "/products#washed",
    icon: "water",
  },
  {
    id: "pet",
    no: "03",
    title: "Food-Grade PET Products",
    desc: "Post-consumer PET processed into PET Flex, PET Straps and eco-friendly fiber for sustainable manufacturing.",
    href: "/products#pet",
    icon: "leaf",
  },
  {
    id: "chemical",
    no: "04",
    title: "Chemical Trading",
    desc: "Direct manufacturer-to-user supply of Sulphur, Caustic Soda, Soda Ash and more in bulk or bags.",
    href: "/chemical-trading",
    icon: "flask",
  },
];

export const RAW_MATERIALS = [
  { code: "BOPP", name: "Biaxially Oriented Polypropylene" },
  { code: "LLDPE", name: "Linear Low-Density Polyethylene" },
  { code: "LD", name: "Low-Density Polyethylene" },
  { code: "PP", name: "Polypropylene" },
  { code: "MLP", name: "Multi-Layer Packaging" },
];

export const GRANULES = [
  {
    code: "PP",
    name: "PP Granules",
    desc: "Recycled polypropylene granules for straps, furniture, toys and injection moulding.",
  },
  {
    code: "BOPP",
    name: "BOPP Recycled Granules",
    desc: "Reprocessed BOPP granules for film and packaging applications.",
  },
  {
    code: "LD/LLDPE",
    name: "LD / LLDPE Granules",
    desc: "Recycled low-density and linear low-density polyethylene granules.",
  },
  {
    code: "MLP",
    name: "MLP Recycled Granules",
    desc: "Granules recovered from multi-layer packaging waste.",
  },
];

export const PP_END_USES = [
  { industry: "PP Straps Manufacturing", application: "Packaging straps" },
  { industry: "PP Furniture Manufacturing", application: "Chairs, tables, moulded furniture" },
  { industry: "Toy Manufacturing", application: "Plastic toy components" },
  { industry: "Injection Moulding", application: "Industrial plastic parts" },
  { industry: "General Plastic Processing", application: "Various industrial uses" },
];

export const WASHED_MATERIALS = [
  { code: "BOPP", name: "BOPP — Washed & dried film/material" },
  { code: "LD", name: "LD — Washed Low-Density PE" },
  { code: "LLDPE", name: "LLDPE — Washed Linear Low-Density PE" },
  { code: "PP", name: "PP — Washed Polypropylene material" },
];

export const PET_PRODUCTS = [
  { name: "PET Flex", desc: "Processed PET sheets / film from food-grade PET." },
  { name: "PET Straps", desc: "Durable straps produced from recycled PET." },
  { name: "Eco-Friendly Fiber", desc: "Recycled PET converted into sustainable fiber." },
];

export const CHEMICALS = [
  { no: 1, name: "Sulphur", grade: "Industrial Grade", supply: "Direct Company Loading" },
  { no: 2, name: "Caustic Soda Lye", grade: "Liquid", supply: "Bulk Supply" },
  { no: 3, name: "Soda Ash Dense", grade: "Industrial", supply: "Bulk / Bags" },
  { no: 4, name: "Caustic Soda Flakes", grade: "Industrial", supply: "Bulk / Bags" },
  { no: 5, name: "Soda Ash Light", grade: "Industrial", supply: "Bulk / Bags" },
];

export const PROCESS_STEPS = [
  { step: "01", title: "Collect", desc: "Raw plastic material is sourced and collected from trusted suppliers." },
  { step: "02", title: "Grind", desc: "Material is shredded and ground to a uniform, processable size." },
  { step: "03", title: "Wash", desc: "Thorough washing removes contaminants, inks and residue." },
  { step: "04", title: "Dry", desc: "Washed material is dried on our in-house drying line." },
  { step: "05", title: "Supply", desc: "Ready-to-use material — sold direct or processed into granules." },
];

// Options for the enquiry-form product dropdown.
export const ENQUIRY_PRODUCTS = [
  "PP Granules",
  "BOPP Recycled Granules",
  "LD / LLDPE Granules",
  "MLP Recycled Granules",
  "Washed BOPP",
  "Washed LD",
  "Washed LLDPE",
  "Washed PP",
  "PET Flex",
  "PET Straps",
  "Eco-Friendly Fiber",
  "Sulphur",
  "Caustic Soda Lye",
  "Soda Ash Dense",
  "Caustic Soda Flakes",
  "Soda Ash Light",
  "Other / General Enquiry",
];

export const STATS = [
  { value: "5+", label: "Plastic raw-material types processed" },
  { value: "4", label: "Recycled granule product lines" },
  { value: "5", label: "Industrial chemicals traded" },
  { value: "100%", label: "In-house washing & drying line" },
];
