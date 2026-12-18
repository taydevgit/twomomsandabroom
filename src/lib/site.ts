// Single place for business details and page copy.
// TODO: replace every placeholder value before launch.

export const site = {
  name: "Two Moms & a Broom",
  tagline: "Two moms. One spotless home.",
  values: ["Reliable", "Friendly", "Thorough"],
  serviceArea: "Greater Houston, TX", // short form for titles
  serviceAreas: ["Spring", "Houston", "Willis", "Conroe", "The Woodlands", "Montgomery", "Humble", "Kingwood"],
  phone: "(713) 296-0284",
  phoneTel: "+17132960284", // used in tel: links
  facebook: "", // TODO: optional link
  reviewsUrl: "https://share.google/Sdpx9PjXWHQofPqUq", // Google reviews
};

export const cleanTypes = ["Regular cleans", "Deep cleans", "Move-in / Move-out"];

// Each slug maps to /public/services/<slug>-before.jpg and <slug>-after.jpg
// sparkles: [x%, y%] spots on shiny surfaces (faucets, glass, mirrors) in the AFTER photo
// TODO: confirm the "includes" lists with the owners.
export const services = [
  {
    slug: "living-room",
    sparkles: [[55, 64], [79, 39], [25, 35], [63, 60], [49, 88], [55, 8], [38, 30]] as [number, number][],
    title: "Living Rooms",
    blurb: "The room everyone lives in, back to company-ready.",
    includes: ["Dusting shelves, decor, and ceiling fans", "Vacuuming carpets and rugs, under cushions", "Mopping hard floors and wiping baseboards", "Tidying and straightening"],
  },
  {
    slug: "kitchen",
    sparkles: [[27, 45], [34, 61], [76, 33], [76, 54], [16, 68], [23, 29], [59, 66]] as [number, number][],
    title: "Kitchens",
    blurb: "Counters you can actually see, and a sink that shines.",
    includes: ["Counters, backsplash, and cabinet fronts", "Stovetop, microwave, and appliance exteriors", "Sink and fixtures scrubbed and polished", "Floors swept and mopped"],
  },
  {
    slug: "bathroom",
    sparkles: [[17, 51], [9, 16], [54, 34], [55, 43], [75, 54], [16, 11], [76, 25]] as [number, number][],
    title: "Bathrooms",
    blurb: "Scrubbed, disinfected, and sparkling top to bottom.",
    includes: ["Tubs, showers, and soap scum removal", "Toilets cleaned and disinfected", "Mirrors, sinks, and fixtures polished", "Floors mopped and trash emptied"],
  },
  {
    slug: "bedroom",
    sparkles: [[68, 39], [9, 47], [49, 46], [83, 83], [89, 39], [10, 57], [25, 34]] as [number, number][],
    title: "Bedrooms",
    blurb: "A calm, fresh room to come home to.",
    includes: ["Beds made (linens changed on request)", "Dusting nightstands, dressers, and blinds", "Vacuuming, including under the bed", "Mirrors and glass wiped streak-free"],
  },
];

// Hand-picked REAL Google reviews, copied word for word (trim with "..." only, never reword).
// Use the name as shown on Google (first name + last initial is fine). Never write or edit reviews.
// The "See all reviews on Google" link keeps this honest: it's a highlight reel, not the full record.
export const testimonials = [
  {
    name: "Christopher S.",
    rating: 5,
    quote: `Wow!! What else can I say??
Helena and and her crew are absolutely phenomenal!!
We had another company cancel last minute and a new tenant arriving the next day.
She was able to get us scheduled the same day- later that afternoon.
She is very detailed orientated and takes such pride in her work.
I could not be more pleased and DEFINITELY recommend her for all your cleaning needs.
Weekly-monthly-or just the occasional help when family is coming in- call the best!!
Call Two Moms and A Broom!!`,
  },
  {
    name: "Taylor R.",
    rating: 5,
    quote: "My wife and I have two small children, and between work and the kids we had fallen way behind on keeping up with the house. Two Moms & a Broom worked us in last minute and got our whole house back in order. They were extremely respectful, polite and thorough, and it was such a relief to walk into a clean home again. Highly recommend!",
  },
];
