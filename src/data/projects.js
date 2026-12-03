/* ===================================================================
   PROJECTS  —  the photo albums on the Gallery page
   -------------------------------------------------------------------
   HOW TO ADD A PROJECT
   1. Copy in the FIVE photos you want (they are renamed 01.jpg … 05.jpg
      and duplicates are skipped):
        npm run add-photos -- "C:\path\to\photo folder" 2025-puja-drive
      Or put them in  public/images/projects/2025-puja-drive/  yourself.
   2. Add a block to `projects` below, with the same id as the folder.
   3. Save. The photos appear, in file-name order.

   FIVE PHOTOS PER PROJECT
   An album holds up to five photos — so the albums stay a similar size
   and the gallery loads quickly. A sixth photo in the folder is simply
   not shown, and `npm test` says which project has too many.

   HOW TO SWAP A PHOTO IN AN EXISTING PROJECT
   Delete the photo you don't want from its folder and its caption below,
   then run the same command with that project's id, or drop the new file
   into the folder yourself.

   FIELDS
   • id        folder name in public/images/projects/  (year first keeps
               the folders in order: "2025-puja-drive")
   • year      shown on the album and used to sort (newest first)
   • category  one of: education, festival, winter
               (drives the Gallery filter buttons)
   • cover     the photo used on the Home page and Our Work page;
               defaults to the first photo
   • captions  optional, per photo: { "03.jpg": { en, bn } }.
               A photo without one is captioned with the project title.
   • active    set false to hide a project without deleting it
=================================================================== */

export const projects = [
  {
    id: "2022-sharodiya-sahosathi",
    year: 2022,
    category: "festival",
    cover: "03.jpg",
    title: { en: "Sharodiya Sahosathi", bn: "শারদীয়া সহসাথী" },
    summary: {
      en: "Before Durga Puja, our volunteers spent an evening with a group of children and handed each of them new shoes, stationery and books, so that they too had something new for the festival.",
      bn: "দুর্গাপুজোর আগে আমাদের স্বেচ্ছাসেবকরা একদল শিশুর সঙ্গে একটা সন্ধ্যা কাটান এবং প্রত্যেকের হাতে নতুন জুতো, খাতা-পেন ও বই তুলে দেন, যাতে উৎসবে তাদের কাছেও কিছু নতুন থাকে।",
    },
    captions: {
      "01.jpg": { en: "Volunteers with the children after the gifts were handed out", bn: "উপহার বিতরণের পর শিশুদের সঙ্গে স্বেচ্ছাসেবকরা" },
      "02.jpg": { en: "Opening the new stationery kits", bn: "নতুন খাতা-পেনের কিট খোলা হচ্ছে" },
      "03.jpg": { en: "A Puja gift of new shoes and books", bn: "পুজোর উপহার — নতুন জুতো ও বই" },
      "04.jpg": { en: "Everyone together, gifts in hand", bn: "উপহার হাতে সবাই একসঙ্গে" },
    },
  },
  {
    id: "2021-micro-library",
    year: 2021,
    category: "education",
    cover: "01.jpg",
    title: { en: "Micro Library", bn: "মাইক্রো লাইব্রেরি" },
    summary: {
      en: "We collected Bengali storybooks, classics and school guidebooks and set up a small lending library at a women and children's development centre in Santoshpur, Kolkata. The children who use it now helped us open it.",
      bn: "বাংলা গল্পের বই, ক্লাসিক ও স্কুলের সহায়িকা সংগ্রহ করে কলকাতার সন্তোষপুরে একটি নারী ও শিশু উন্নয়ন কেন্দ্রে ছোট একটি গ্রন্থাগার গড়ে তোলা হয়। উদ্বোধন হয় সেই শিশুদের সঙ্গেই, যারা আজ এটি ব্যবহার করে।",
    },
    captions: {
      "01.jpg": { en: "Children with their new library", bn: "নতুন গ্রন্থাগার নিয়ে শিশুরা" },
      "02.jpg": { en: "The Micro Library shelf", bn: "মাইক্রো লাইব্রেরির বইয়ের তাক" },
      "03.jpg": { en: "Families, volunteers and children on opening day", bn: "উদ্বোধনের দিনে পরিবার, স্বেচ্ছাসেবক ও শিশুরা" },
      "04.jpg": { en: "Donated books collected for the library", bn: "গ্রন্থাগারের জন্য সংগ্রহ করা দানের বই" },
      "05.jpg": { en: "The first young members of the Micro Library", bn: "মাইক্রো লাইব্রেরির প্রথম খুদে সদস্যরা" },
    },
  },
  {
    id: "2020-cyclone-relief",
    year: 2020,
    category: "winter",
    cover: "03.jpg",
    title: { en: "Amphan Relief at Gosaba", bn: "গোসাবায় আমফান ত্রাণ" },
    summary: {
      en: "When Cyclone Amphan flooded the Sundarbans, volunteers packed food and essentials in Kolkata, then carried them by boat to island villages cut off by the water and handed them out family by family.",
      bn: "ঘূর্ণিঝড় আমফানে সুন্দরবন প্লাবিত হলে স্বেচ্ছাসেবকরা কলকাতায় খাবার ও প্রয়োজনীয় সামগ্রী প্যাক করে নৌকায় জলবন্দি দ্বীপের গ্রামগুলিতে পৌঁছে দেন এবং পরিবার ধরে ধরে বিতরণ করেন।",
    },
    captions: {
      "01.jpg": { en: "Relief handed out on the river embankment", bn: "নদীবাঁধের উপর ত্রাণ বিতরণ" },
      "02.jpg": { en: "Packing rice, biscuits and essentials for the trip", bn: "যাত্রার জন্য চাল, বিস্কুট ও প্রয়োজনীয় সামগ্রী প্যাকিং" },
      "03.jpg": { en: "Relief boats at the riverbank", bn: "নদীর পাড়ে ত্রাণের নৌকা" },
      "04.jpg": { en: "Families gathered on the embankment", bn: "বাঁধের উপর জড়ো হওয়া পরিবারগুলি" },
      "05.jpg": { en: "The volunteer team with the relief load at dusk", bn: "সন্ধ্যায় ত্রাণসামগ্রী নিয়ে স্বেচ্ছাসেবক দল" },
    },
  },
  {
    id: "2019-sharodiya-sahosathi-special-children",
    year: 2019,
    category: "festival",
    cover: "01.jpg",
    title: { en: "Sharodiya Sahosathi for special children", bn: "বিশেষ শিশুদের জন্য শারদীয়া সহসাথী" },
    summary: {
      en: "Before Durga Puja our volunteers went to a school in Diamond Harbour and gave every child a set of new clothes along with a school bag, a water bottle, storybooks, stationery and chocolates, so they had something new for the festival too.",
      bn: "দুর্গাপুজোর আগে আমাদের স্বেচ্ছাসেবকরা ডায়মন্ড হারবারের একটি স্কুলে গিয়ে প্রত্যেক শিশুর হাতে নতুন জামাকাপড়ের সঙ্গে স্কুলব্যাগ, জলের বোতল, গল্পের বই, খাতা-পেন ও চকোলেট তুলে দেন, যাতে উৎসবে তাদের কাছেও কিছু নতুন থাকে।",
    },
    captions: {
      "01.jpg": { en: "The volunteers and the children with our banner", bn: "আমাদের ব্যানারের সঙ্গে স্বেচ্ছাসেবক ও শিশুরা" },
      "02.jpg": { en: "A packet of new clothes handed to a student", bn: "এক ছাত্রের হাতে নতুন জামার প্যাকেট" },
      "03.jpg": { en: "Another packet handed over in the classroom", bn: "ক্লাসঘরে আরও একটি প্যাকেট তুলে দেওয়া হচ্ছে" },
      "04.jpg": { en: "New clothes, bags, bottles, books and chocolates, ready to hand out", bn: "বিতরণের জন্য সাজানো নতুন জামা, ব্যাগ, বোতল, বই ও চকোলেট" },
      "05.jpg": { en: "Everyone together at the school after the hand-out", bn: "বিতরণের পর স্কুলে সবাই একসঙ্গে" },
    },
  },
  {
    id: "2019-netaji-jayanti-winter-drive",
    year: 2019,
    category: "winter",
    cover: "01.jpg",
    title: { en: "Netaji's birthday winter drive", bn: "নেতাজির জন্মদিনে শীতবস্ত্র বিতরণ" },
    summary: {
      en: "On Netaji Subhas Chandra Bose's birthday our volunteers set up in a lane in Sovabazar, north Kolkata, and handed blankets and clothes to the families living there, one by one.",
      bn: "নেতাজি সুভাষচন্দ্র বসুর জন্মদিনে আমাদের স্বেচ্ছাসেবকরা উত্তর কলকাতার শোভাবাজারের একটি গলিতে শিবির করে সেখানকার পরিবারগুলির হাতে একে একে কম্বল ও জামাকাপড় তুলে দেন।",
    },
    captions: {
      "01.jpg": { en: "A blanket handed over in the lane at Sovabazar", bn: "শোভাবাজারের গলিতে কম্বল তুলে দেওয়া হচ্ছে" },
      "02.jpg": { en: "Trying on a new dress from the drive", bn: "বিতরণে পাওয়া নতুন জামা পরে দেখা" },
      "03.jpg": { en: "The volunteer team with a portrait of Netaji", bn: "নেতাজির প্রতিকৃতির সঙ্গে স্বেচ্ছাসেবক দল" },
      "04.jpg": { en: "Our banner over the lane on the day of the drive", bn: "বিতরণের দিনে গলির উপর আমাদের ব্যানার" },
      "05.jpg": { en: "The volunteer team with the blankets, before the hand-out began", bn: "বিতরণ শুরুর আগে কম্বল নিয়ে স্বেচ্ছাসেবক দল" },
    },
  },
  {
    id: "2018-shantipur-children",
    year: 2018,
    category: "education",
    cover: "01.jpg",
    title: { en: "For the children of Shantipur", bn: "শান্তিপুরের শিশুদের পাশে" },
    summary: {
      en: "Our first work outside Kolkata: volunteers travelled to a primary school in Shantipur and spent the day with the children, handing out new school bags, stationery and prizes.",
      bn: "কলকাতার বাইরে আমাদের প্রথম কাজ: স্বেচ্ছাসেবকরা শান্তিপুরের একটি প্রাথমিক বিদ্যালয়ে গিয়ে শিশুদের সঙ্গে দিনটা কাটান এবং তাদের হাতে নতুন স্কুলব্যাগ, খাতা-পেন ও পুরস্কার তুলে দেন।",
    },
    captions: {
      "01.jpg": { en: "The children and volunteers with our banner in the schoolyard", bn: "স্কুলের উঠোনে আমাদের ব্যানারের সঙ্গে শিশু ও স্বেচ্ছাসেবকরা" },
      "02.jpg": { en: "Volunteers and a teacher introducing themselves in the classroom", bn: "ক্লাসঘরে স্বেচ্ছাসেবক ও শিক্ষকের পরিচয়পর্ব" },
      "03.jpg": { en: "New stationery on every desk", bn: "প্রতিটি বেঞ্চে নতুন খাতা-পেন" },
      "04.jpg": { en: "A prize for one of the students, to applause", bn: "হাততালির মধ্যে এক ছাত্রের হাতে পুরস্কার" },
      "05.jpg": { en: "New school bags, with mothers watching from the window", bn: "নতুন স্কুলব্যাগ, জানলা দিয়ে দেখছেন মায়েরা" },
    },
  },
  {
    id: "2020-covid-relief",
    year: 2020,
    category: "winter",
    cover: "01.jpg",
    title: { en: "Covid Relief", bn: "কোভিড ত্রাণ" },
    summary: {
      en: "When the lockdown took away daily work, our volunteers packed rice, dal, potatoes and other essentials and took them by e-rickshaw to families around Belgharia who had nothing left to fall back on.",
      bn: "লকডাউনে রোজকার কাজ হারিয়ে যাঁদের আর কোনও উপায় ছিল না, বেলঘরিয়ার সেই পরিবারগুলির জন্য আমাদের স্বেচ্ছাসেবকরা চাল, ডাল, আলু ও অন্যান্য প্রয়োজনীয় সামগ্রী প্যাক করে টোটোয় করে পৌঁছে দেন।",
    },
    captions: {
      "01.jpg": { en: "Volunteers in masks, ready to set out with the relief", bn: "মাস্ক পরে ত্রাণ নিয়ে বেরোনোর জন্য তৈরি স্বেচ্ছাসেবকরা" },
      "02.jpg": { en: "Bags of rations ready to hand out", bn: "বিতরণের জন্য তৈরি রেশনের ব্যাগ" },
      "03.jpg": { en: "Sacks of rice, dal and potatoes collected for the drive", bn: "ত্রাণের জন্য সংগ্রহ করা চাল, ডাল ও আলুর বস্তা" },
      "04.jpg": { en: "Rice, dal and essentials packed family by family", bn: "পরিবার ধরে ধরে প্যাক করা চাল, ডাল ও প্রয়োজনীয় সামগ্রী" },
      "05.jpg": { en: "E-rickshaws carrying the relief, with our banner", bn: "আমাদের ব্যানার লাগিয়ে ত্রাণ নিয়ে চলেছে টোটো" },
    },
  },
  {
    id: "2019-indian-museum-excursion",
    year: 2019,
    category: "education",
    cover: "01.jpg",
    title: { en: "A day at the Indian Museum", bn: "ভারতীয় সংগ্রহশালায় একটি দিন" },
    summary: {
      en: "We took a busload of children from poor families to the Indian Museum in Kolkata, for a day of looking at history up close instead of reading about it in a classroom.",
      bn: "দরিদ্র পরিবারের একদল শিশুকে বাসে করে আমরা কলকাতার ভারতীয় সংগ্রহশালায় নিয়ে গিয়েছিলাম। ক্লাসঘরে বই পড়ার বদলে সেদিন ইতিহাসকে কাছ থেকে দেখার দিন।",
    },
    captions: {
      "01.jpg": { en: "Everyone together at the Indian Museum", bn: "ভারতীয় সংগ্রহশালায় সবাই একসঙ্গে" },
      "02.jpg": { en: "Lining up to go into the galleries", bn: "গ্যালারিতে ঢোকার জন্য সারি" },
      "03.jpg": { en: "Our bus for the day, with the Marudyaan banner", bn: "মরুদ্যানের ব্যানার লাগানো সেদিনের বাস" },
      "04.jpg": { en: "On the bus to the museum", bn: "সংগ্রহশালার পথে বাসে" },
      "05.jpg": { en: "Listening to a guide in one of the galleries", bn: "গ্যালারিতে গাইডের কথা শোনা" },
    },
  },
  {
    id: "2018-help-an-author",
    year: 2018,
    category: "education",
    cover: "02.jpg",
    title: { en: "Help an Author", bn: "লেখকের পাশে" },
    summary: {
      en: "Our volunteers visited an elderly writer at home, listened to the story of their work and noted down what was needed to help it reach readers.",
      bn: "আমাদের স্বেচ্ছাসেবকরা এক প্রবীণ লেখকের বাড়িতে গিয়ে তাঁর লেখার কথা শোনেন এবং সেই লেখা পাঠকের কাছে পৌঁছে দিতে কী প্রয়োজন, তা লিখে নেন।",
    },
    captions: {
      "01.jpg": { en: "One of our volunteers with the author", bn: "লেখকের সঙ্গে আমাদের এক স্বেচ্ছাসেবক" },
      "02.jpg": { en: "The volunteer team with the author at home", bn: "লেখকের বাড়িতে তাঁর সঙ্গে স্বেচ্ছাসেবক দল" },
      "03.jpg": { en: "The author", bn: "লেখক" },
      "04.jpg": { en: "Taking notes while the author talks", bn: "লেখকের কথা শুনতে শুনতে নোট নেওয়া" },
      "05.jpg": { en: "Telling us about a lifetime of writing", bn: "সারা জীবনের লেখালেখির গল্প" },
    },
  },
  {
    id: "2017-first-winter-project",
    year: 2017,
    category: "winter",
    cover: "04.jpg",
    title: { en: "Our first winter project", bn: "আমাদের প্রথম শীতবস্ত্র উদ্যোগ" },
    summary: {
      en: "Where it all began: on Christmas Day 2017 our volunteers went out on the streets of Kolkata at night with blankets, woollen caps and food for people spending the winter on the footpath.",
      bn: "যেখান থেকে শুরু: ২০১৭-র বড়দিনের রাতে আমাদের স্বেচ্ছাসেবকরা কম্বল, উলের টুপি আর খাবার নিয়ে কলকাতার পথে নেমেছিলেন ফুটপাতে শীত কাটানো মানুষদের জন্য।",
    },
    captions: {
      "01.jpg": { en: "Blankets, woollen caps and food packed and ready to go", bn: "বিতরণের জন্য গুছিয়ে রাখা কম্বল, উলের টুপি ও খাবার" },
      "02.jpg": { en: "The volunteers out on the streets that night", bn: "সেই রাতে পথে নামা স্বেচ্ছাসেবকরা" },
      "03.jpg": { en: "A woollen cap for a woman sleeping on the footpath", bn: "ফুটপাতে রাত কাটানো এক মহিলার হাতে উলের টুপি" },
      "04.jpg": { en: "Food handed to a man wrapped in his new blanket", bn: "নতুন কম্বলে মোড়া এক মানুষের হাতে খাবার তুলে দেওয়া হচ্ছে" },
      "05.jpg": { en: "A blanket, a cap and something to eat on a cold night", bn: "শীতের রাতে একটা কম্বল, একটা টুপি আর কিছু খাবার" },
    },
  },
];

/* --- helpers (used by the site and the tests) ----------------------- */

export const projectPhotoSrc = (id, file) => `/images/projects/${id}/${file}`;

/* Joins the projects above with the photos found in their folders.
   photoMap: { [id]: ["01.jpg", …] } — or, on the site, entries like
   { file, width, height, blur, srcset } with the WebP copies (see
   scripts/project-photos.mjs). Hidden projects and projects with no
   photos yet are left out. Newest year first. */
export function buildGallery(list, photoMap) {
  return list
    .filter((p) => p.active !== false && photoMap[p.id]?.length)
    .map((p) => {
      const entries = photoMap[p.id].map((e) => (typeof e === "string" ? { file: e } : e));
      const photos = entries.map(({ file, ...image }) => ({
        ...image,
        id: `${p.id}/${file}`,
        file,
        src: projectPhotoSrc(p.id, file),
        caption: p.captions?.[file] ?? p.title,
      }));
      const cover = photos.find((ph) => ph.file === p.cover) ?? photos[0];
      return { ...p, photos, cover, coverSrc: cover.src };
    })
    .sort((a, b) => b.year - a.year);
}
