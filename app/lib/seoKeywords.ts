// SEO keyword groups for metadata.keywords. Home builds on all groups;
// /bogie-tracker on the tracker group; /about on the company group. Each page
// list below adds page-specific terms; keep them to what that page offers.

// Merges keyword lists, dropping case-insensitive duplicates (first one wins).
function mergeKeywords(...lists: readonly string[][]): string[] {
  const seen = new Set<string>();
  return lists.flat().filter((k) => {
    const key = k.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export const COMPANY_KEYWORDS = [
  "Bogie AI Technologies",
  "Bogie AI Technologies Pvt Ltd",
  "technology company Delhi NCR",
  "software company Delhi NCR",
  "logistics tech startup India",
  "mobility technology company India",
];

export const TRACKER_KEYWORDS = [
  "shipment tracking software India",
  "fleet tracking software",
  "dispatch management software",
  "last mile delivery tracking",
  "live order tracking link",
  "multi-drop trip tracking",
  "delivery tracking SaaS",
  "logistics SaaS India",
  "transport management software India",
  "driver tracking app",
  "proof of delivery software",
];

export const PLATFORM_KEYWORDS = [
  "mobility platform India",
  "logistics platform India",
  "ride booking platform",
  "dispatch and tracking platform",
];

export const CONSUMER_KEYWORDS = [
  "truck booking Delhi NCR",
  "cab booking Delhi NCR",
  "parcel delivery Delhi NCR",
  "ambulance booking Delhi NCR",
];

export const ALL_KEYWORDS = [
  ...COMPANY_KEYWORDS,
  ...TRACKER_KEYWORDS,
  ...PLATFORM_KEYWORDS,
  ...CONSUMER_KEYWORDS,
];

export const HOME_KEYWORDS = mergeKeywords(ALL_KEYWORDS, [
  "Bogie",
  "Bogie AI Technologies",
  "Bogie app",
  "bogie.in",
  "Bogie Tracker",
  "technology company Delhi NCR",
  "logistics tech startup India",
  "mobility technology company",
  "SaaS startup India",
  "shipment tracking software",
  "cab booking Delhi NCR",
  "truck booking Delhi NCR",
  "ambulance booking Delhi NCR",
  "parcel delivery Delhi NCR",
  "Bogie launching 2027",
  "Bogie app launch",
  "Bogie app launch date",
  "Bogie 2027",
]);

export const ABOUT_KEYWORDS = mergeKeywords(COMPANY_KEYWORDS, [
  "Bogie AI Technologies Pvt Ltd",
  "technology company Delhi NCR",
  "software company Delhi NCR",
  "IT company Delhi NCR",
  "tech startup Delhi NCR",
  "logistics tech startup India",
  "mobility technology company",
  "transport technology company",
  "SaaS startup India",
  "made in India software",
  "logistics platform",
  "mobility platform",
  "Bogie launching 2027",
]);

export const TRACKER_PAGE_KEYWORDS = mergeKeywords(TRACKER_KEYWORDS, [
  "shipment tracking software",
  "shipment tracking software India",
  "order tracking software",
  "delivery tracking software",
  "last mile delivery tracking",
  "live tracking link for customers",
  "live order tracking link",
  "real-time shipment tracking",
  "fleet management software",
  "fleet tracking software India",
  "dispatch management software",
  "delivery management software",
  "logistics SaaS India",
  "multi-drop delivery software",
  "multi-drop trip tracking",
  "driver tracking app",
  "proof of delivery software",
  "delivery confirmation software",
  "tracking link software",
  "B2B logistics software",
  "truck dispatch software",
  "trip management software",
]);

export const CAB_KEYWORDS = [
  "cab booking Delhi NCR",
  "taxi booking Delhi",
  "book cab online Delhi",
  "cab service Delhi",
  "cab service Noida",
  "cab service Ghaziabad",
  "cab service Faridabad",
  "cab app Delhi NCR",
  "taxi app India",
  "ride booking app",
  "local cab booking",
  "hourly cab rental Delhi",
  "Bogie cab",
  "Bogie cab launch 2027",
  "कैब बुकिंग दिल्ली",
  "टैक्सी बुकिंग दिल्ली",
];

export const TRUCK_KEYWORDS = [
  "truck booking Delhi NCR",
  "book truck online",
  "truck booking app",
  "mini truck booking Delhi",
  "tempo booking Delhi",
  "goods transport Delhi",
  "goods carrier booking",
  "loading vehicle booking",
  "truck rental Delhi",
  "commercial vehicle booking",
  "intercity truck booking",
  "Bogie truck",
  "ट्रक बुकिंग दिल्ली",
  "टेम्पो बुकिंग दिल्ली",
];

export const AMBULANCE_KEYWORDS = [
  "ambulance booking Delhi",
  "book ambulance online",
  "emergency ambulance Delhi NCR",
  "ambulance service Delhi NCR",
  "ambulance Noida",
  "ambulance Ghaziabad",
  "private ambulance Delhi",
  "patient transport service",
  "BLS ambulance Delhi",
  "ALS ambulance Delhi",
  "ambulance app",
  "zero commission ambulance",
  "Bogie ambulance",
  "एम्बुलेंस बुकिंग दिल्ली",
  "एम्बुलेंस सर्विस",
];

export const PARCEL_KEYWORDS = [
  "parcel delivery Delhi NCR",
  "courier service Delhi",
  "intracity parcel delivery",
  "hyperlocal delivery",
  "on-demand delivery Delhi",
  "pickup and drop service",
  "package delivery",
  "parcel tracking",
  "live parcel tracking",
  "bike courier Delhi",
  "Bogie parcel",
  "पार्सल डिलीवरी दिल्ली",
  "कूरियर सर्विस दिल्ली",
];

export const DRIVER_PARTNER_KEYWORDS = [
  "driver partner app",
  "become a driver partner",
  "drive with Bogie",
  "earn with Bogie",
  "cab driver partner app",
  "become a cab driver Delhi",
  "ambulance driver partner",
];

export const CAREERS_KEYWORDS = [
  "Bogie careers",
  "jobs at Bogie",
  "tech startup jobs Delhi NCR",
  "internship Delhi NCR tech startup",
];
