// ILLUSTRATIVE demo logic only — not connected to any real channel or AI model.
export type Lang = "en" | "bn" | "banglish";

export function detectLang(text: string): Lang {
  if (/[\u0980-\u09FF]/.test(text)) return "bn";
  if (/\b(ki|koto|ache|achen|dam|kivabe|kibhabe|korbo|dite|apnar|amar|vai|bhai|apu|den)\b/i.test(text)) return "banglish";
  return "en";
}

const R: Record<string, Record<Lang, string>> = {
  price: {
    en: "Our Cotton Panjabi (demo item) is ৳1,450 and the Silk Saree is ৳3,200. Want me to start an order?",
    bn: "আমাদের কটন পাঞ্জাবি (ডেমো) ৳১,৪৫০ এবং সিল্ক শাড়ি ৳৩,২০০। অর্ডার শুরু করবো?",
    banglish: "Cotton Panjabi (demo) er dam ৳1,450 ar Silk Saree ৳3,200. Order start kori?",
  },
  delivery: {
    en: "Delivery inside Dhaka takes 1–2 days (৳70), outside Dhaka 3–5 days (৳130). Cash on delivery available.",
    bn: "ঢাকার ভিতরে ১–২ দিন (৳৭০), ঢাকার বাইরে ৩–৫ দিন (৳১৩০)। ক্যাশ অন ডেলিভারি আছে।",
    banglish: "Dhakar vitore 1–2 din (৳70), baire 3–5 din (৳130). Cash on delivery ache.",
  },
  order: {
    en: "Sure! Send your name, phone, address and the product — I'll log it for the team to confirm.",
    bn: "অবশ্যই! আপনার নাম, ফোন, ঠিকানা আর প্রোডাক্টের নাম দিন — টিম কনফার্ম করবে।",
    banglish: "Obosshoi! Apnar naam, phone, address ar product er naam din — team confirm korbe.",
  },
  hours: {
    en: "I'm here 24/7. A human teammate joins for anything I can't answer, usually within business hours.",
    bn: "আমি ২৪/৭ আছি। যেটা আমি পারি না, সেটা আমাদের টিম দেখবে।",
    banglish: "Ami 24/7 achi. Ja ami parbo na, seta amader team dekhbe.",
  },
  fallback: {
    en: "Good question — I've flagged it for a human teammate. Meanwhile, ask me about prices, delivery or ordering.",
    bn: "ভালো প্রশ্ন — টিমকে জানিয়ে দিলাম। এর মধ্যে দাম, ডেলিভারি বা অর্ডার নিয়ে জিজ্ঞেস করুন।",
    banglish: "Bhalo proshno — team ke janiye dilam. Ei majhe dam, delivery ba order niye jiggesh korun.",
  },
};

export function botReply(text: string): { lang: Lang; text: string; intent: string } {
  const lang = detectLang(text);
  const t = text.toLowerCase();
  let intent = "fallback";
  if (/price|cost|dam|koto|দাম|কত/.test(t)) intent = "price";
  else if (/deliver|shipping|কবে|ডেলিভারি|pathan|pathaben/.test(t)) intent = "delivery";
  else if (/order|buy|kinbo|korbo|অর্ডার|কিনব/.test(t)) intent = "order";
  else if (/hour|open|time|somoy|সময়|kokhon/.test(t)) intent = "hours";
  return { lang, intent, text: R[intent]?.[lang] ?? R["fallback"]![lang] };
}
