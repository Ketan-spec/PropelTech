export interface MaterialComponentItem {
  id: string;
  code: string;
  title: string;
  description: string;
  productRange: string[];
  productRangeRaw: string;
  imageUrl: string;
  fallbackImageUrl: string;
  tag: string;
}

export const MATERIALS_COMPONENTS_DATA: MaterialComponentItem[] = [
  {
    id: 'fluid-sealing',
    code: 'MCE.01 // FLUID SEALING',
    title: 'Fluid Sealing',
    description: "Reliable fluid sealing comes down to material properties, geometry, and working principle — compression set and stress relaxation behavior determine a seal's service life. We design, manufacture, and supply rubber seals engineered for the specific application.",
    productRangeRaw: "Hydraulic & pneumatic seals (piston seals, wipers, guide rings, back-up rings, chevron seals); rotary seals (oil seals, roto sliding seals, U-rings, low-friction seals, needle seals); static seals (O-rings, D-rings, X-rings, square rings, gaskets)",
    productRange: [
      'Hydraulic & pneumatic seals (piston seals, wipers, guide rings, back-up rings, chevron seals)',
      'Rotary seals (oil seals, roto sliding seals, U-rings, low-friction seals, needle seals)',
      'Static seals (O-rings, D-rings, X-rings, square rings, gaskets)'
    ],
    imageUrl: '/images/industrial-fluid-seals.jpg',
    fallbackImageUrl: 'https://cpimg.tistatic.com/08580606/b/4/Industrial-Fluid-Seals.jpg',
    tag: 'ESTABLISHED CAPABILITY'
  },
  {
    id: 'general-industrial-rubber',
    code: 'MCE.02 // INDUSTRIAL RUBBER',
    title: 'General Industrial Rubber Products',
    description: "Rubber's viscoelastic properties make it hard to replace across industrial applications. We supply and custom-develop rubber components for material-handling and industrial systems.",
    productRangeRaw: "Hoses, washers, stoppers, rings, flexible couplings, diaphragms, insulating rubber, mining screens, D-pulleys, rubber-to-metal bonded rollers, PU wheels, and conveyor/material-handling rubber parts",
    productRange: [
      'Hoses, washers, stoppers, rings, flexible couplings, diaphragms, and insulating rubber',
      'Mining screens, D-pulleys, rubber-to-metal bonded rollers, and PU wheels',
      'Conveyor and material-handling rubber components'
    ],
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Carton_Conveyor.jpg/960px-Carton_Conveyor.jpg',
    fallbackImageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    tag: 'ESTABLISHED CAPABILITY'
  },
  {
    id: 'vibration-control',
    code: 'MCE.03 // VIBRATION DAMPING',
    title: 'Vibration Control',
    description: "Every system vibrates at its own natural frequency — managing the ratio between that and the disturbing frequency is what controls damping performance. We design rubber-to-metal bonded mounts for maximum performance in both axial and radial directions.",
    productRangeRaw: "O-mounts, buffers, dampers, bushes, sandwich mounts, torque rod bushes",
    productRange: [
      'O-mounts, buffers, and industrial dampers',
      'Precision bushes, sandwich mounts, and torque rod bushes',
      'Axial and radial load-engineered rubber-to-metal isolators'
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/1c/Silentblock_500_1.jpg',
    fallbackImageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
    tag: 'ESTABLISHED CAPABILITY'
  },
  {
    id: 'dust-seal-system',
    code: 'MCE.04 // ENVIRONMENTAL PROTECTION',
    title: 'Dust Seal System',
    description: "Flexible-walled rubber components protect mechanical parts from dust, moisture, and environmental exposure. We develop special material blends for maximum service life, backed by CAD/CAE and FEM-based design support.",
    productRangeRaw: "Bellows, grommets, rubber matting, sheet rubber",
    productRange: [
      'Industrial bellows and convoluted dust boots',
      'Precision cable and wire grommets',
      'Protective rubber matting and high-durability sheet rubber'
    ],
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Flanged_Rubber_Bellows.jpg/960px-Flanged_Rubber_Bellows.jpg',
    fallbackImageUrl: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=800&q=80',
    tag: 'ESTABLISHED CAPABILITY'
  },
  {
    id: 'pharmaceutical-closures',
    code: 'MCE.05 // PHARMA & MEDICAL',
    title: 'Pharmaceutical Closures',
    description: "Our Butyl, Bromo-Butyl, and Chloro-Butyl based components are formulated for the quality and consistency pharmaceutical applications demand.",
    productRangeRaw: "Rubber stoppers and plungers for pharmaceutical glass containers, plastic containers, and medical devices",
    productRange: [
      'Rubber stoppers and plungers for pharmaceutical glass containers',
      'Closures for medical-grade plastic containers',
      'Sterilization-ready components for medical delivery devices'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
    fallbackImageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
    tag: 'ESTABLISHED CAPABILITY'
  },
  {
    id: 'liquid-polymer-products',
    code: 'MCE.06 // ADVANCED POLYMERS',
    title: 'Liquid Polymer Products',
    description: "We process low molecular weight polymers — cast polyurethane, silicone, epoxy, PVC, phenolic, bismaleimide, and PTFE — into components built to customer specification.",
    productRangeRaw: "Phenolic-glass fiber and PTFE-glass cloth composites, bismaleimide-glass cloth, antifriction textolite, cast urethane products, antifriction coating materials, masking liquid for plating processes, silicone/PVC/epoxy-based lacquers, enamels, glues, and sealants",
    productRange: [
      'Phenolic-glass fiber & PTFE-glass cloth composites, bismaleimide-glass cloth, and antifriction textolite',
      'Custom cast urethane products and antifriction coating materials',
      'Masking liquids for plating processes, plus silicone/PVC/epoxy-based lacquers, enamels, glues, and sealants'
    ],
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Aerospace_epoxy_resin.jpg/960px-Aerospace_epoxy_resin.jpg',
    fallbackImageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    tag: 'ESTABLISHED CAPABILITY'
  }
];
