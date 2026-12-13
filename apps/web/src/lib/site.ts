export const site = {
  name: 'Strathcona Summit Solutions',
  shortName: 'Strathcona Summit',
  tagline: 'Reliable Cleaning and Renovation Specialists',
  description:
    'Mount Washington vacation rentals, property management, cleaning and renovations from a local Vancouver Island team.',
  // The live domain, used for link previews and canonical URLs. Not read from
  // NEXT_PUBLIC_SITE_URL: that still pointed at the old strathconasummitsolutions.com,
  // so Facebook, iMessage and others kept showing that domain's cached preview.
  url: 'https://www.strathconasummit.com',
  contactEmail: 'hello@strathconasummit.com',
  phone: '778-762-3035',
  phoneHref: 'tel:+17787623035',
  // Shown instead of a property's street address, which guests get after booking
  propertyArea: 'Mount Washington, Vancouver Island',
  logos: {
    icon: '/STRATLOGO-ICON.png',
    mark: '/logo-mark.png',
    full: '/STRAT.LOGO.png',
  },
  // 1200x630 link-preview card (under 300 KB so WhatsApp shows it)
  ogImage: '/og-image.jpg',
  images: {
    hero: '/HeroImage.jpg',
    homepage: '/Strat summit images/Homepage 1.jpg',
    renovations: '/Renos.png',
    hosts: '/Strat summit images/About Us Homepage Image.jpeg',
    joel: '/Strat summit images/Joel Headshot.JPG',
    amanda: '/Strat summit images/Amanda Headshot.JPG',
    propertyManagement: '/Strat summit images/Property Management 1.jpg',
    mountWashington: '/Strat summit images/Mt Washington Info 1.jpg',
    cleaning: '/Strat summit images/Cleaning 1.jpg',
  },
} as const
