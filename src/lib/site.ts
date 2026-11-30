/**
 * Single source of truth for business facts.
 * ⚠️ Values marked REPLACE must be updated with real business details before launch.
 */
export const site = {
  name: "Airam AC Service",
  shortName: "Airam",
  tagline: "Chennai's premium AC service, repair and maintenance company",
  url: "https://www.airamacservice.com", // live site; apex airamacservice.com 308s here. .in is not a working canonical.

  phone: "+91 97912 35273",
  phoneHref: "tel:+919791235273",
  whatsappNumber: "919791235273",
  email: "hello@airamacservice.in", // REPLACE

  gstin: "", // Hidden on the site until the owner provides the real GSTIN.

  address: {
    line: "Velachery Main Road", // REPLACE
    locality: "Velachery",
    city: "Chennai",
    state: "Tamil Nadu",
    pincode: "600042", // REPLACE
  },

  hours: "Mon–Sun · 8:00 AM – 9:00 PM",
  hoursSchema: { opens: "08:00", closes: "21:00" },
  emergencyNote: "Emergency visits till 11 PM",

  // Confirmed by the owner on 30 Nov 2026: 4.6 rating (300+ Sulekha reviews),
  // 8,000+ units serviced, 92% same-day visits. Keep these on the site.
  rating: { value: 4.6, count: 300 },

  stats: {
    yearsHandsOn: 12, // REPLACE — founder's total years incl. father's business
    unitsServiced: 8000,
    localities: 15,
    sameDayPct: 92,
  },

  founder: {
    story:
      "Airam began long before it had a name — on service calls with my father, hauling gauges and copper coil through Chennai summers. Years of fixing every brand and every fault taught me one thing: this trade runs on trust, not transactions.",
  },

  geo: { latitude: 12.9791, longitude: 80.2212 }, // REPLACE with office coordinates
} as const;

export type Site = typeof site;
