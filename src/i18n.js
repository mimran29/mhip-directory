import { createContext, useContext } from "react";

// All website interface text in English (en) and Bahasa Melayu (ms).
// Company profile content (descriptions, mission, etc.) lives in companies.js
// and is shown as provided by each company.
export const STRINGS = {
  en: {
    "meta.title": "HIMAHALAL — Halal Manufacturers at KIMAR, Batu Caves",
    "lang.label": "Language",

    "nav.about": "About",
    "nav.directory": "Directory",
    "nav.careers": "Careers",

    "hero.alt": "Aerial view of Kompleks Industri Makanan MARA (KIMAR), Batu Caves",
    "hero.title1": "Malaysia's halal makers,",
    "hero.title2": "under one roof.",
    "hero.text": "Discover {n} halal-certified food manufacturers, partner with them for OEM, or apply to build your career with them.",
    "hero.explore": "Explore manufacturers",
    "hero.apply": "Apply for a job",

    "about.eyebrow": "About us",
    "about.title": "A home for Malaysian halal food manufacturing.",
    "about.p1": "HIMAHALAL brings together the halal-certified food manufacturers operating at Kompleks Industri Makanan MARA (KIMAR) in Batu Caves, Kuala Lumpur — from chocolate and ice cream to frozen paratha, café syrups, seasonings and canned classics.",
    "about.p2": "Our goal is simple: make it easy for buyers, distributors and brand owners to find trusted halal producers and OEM partners, and to connect jobseekers with careers in Malaysia's halal food industry.",
    "about.discover": "Discover",
    "about.discoverText": "Browse verified company profiles, certifications and products.",
    "about.partner": "Partner",
    "about.partnerText": "Every manufacturer offers OEM and private-label production.",
    "about.grow": "Grow",
    "about.growText": "Apply directly to the companies for jobs at the complex.",
    "stats.makers": "Halal manufacturers",
    "stats.exports": "Export markets",
    "stats.oldest": "Oldest brand founded",
    "stats.halal": "Halal certified",

    "dir.eyebrow": "Directory",
    "dir.title": "Meet the manufacturers",
    "dir.search": "Search company or brand…",
    "dir.searchAria": "Search companies",
    "dir.filterAria": "Filter by category",
    "dir.since": "Since {year}",
    "dir.view": "View profile →",
    "dir.empty": "No manufacturers match “{q}”.",
    "dir.logoAlt": "{name} logo",

    "careers.eyebrow": "Careers",
    "careers.title": "Build your career in halal food.",
    "careers.text": "Production, quality assurance, R&D, warehouse, sales and admin — the companies at KIMAR are always looking for good people. Send your application straight to the company you want to join.",
    "careers.step1": "Choose the company and the position you want.",
    "careers.step2": "Fill in your details and upload your resume.",
    "careers.step3": "Submit — your application goes straight to the company's hiring team.",

    "form.company": "Company *",
    "form.choose": "Choose a company…",
    "form.position": "Position applied for *",
    "form.positionPh": "e.g. Production Operator, QA Executive, Sales",
    "form.name": "Full name *",
    "form.email": "Email *",
    "form.phone": "Phone *",
    "form.experience": "Experience",
    "form.select": "Select…",
    "form.exp0": "Fresh graduate / no experience",
    "form.exp1": "1–2 years",
    "form.exp2": "3–5 years",
    "form.exp3": "More than 5 years",
    "form.resume": "Resume / CV *",
    "form.resumeHint": "(PDF or Word, max {max} MB)",
    "form.clickUpload": "Click to upload",
    "form.orDrag": "or drag your resume here",
    "form.change": "click to change",
    "form.about": "Tell them about yourself",
    "form.aboutPh": "Your skills, availability, why you'd like to join…",
    "form.submit": "Submit application",
    "form.sending": "Sending…",
    "form.hint": "Your application and resume go straight to the company's hiring team.",
    "form.sentTitle": "Application sent!",
    "form.sentText": "Your application and resume were sent to {company}. They'll contact you by email or phone if you're shortlisted.",
    "form.another": "Apply for another position",

    "err.badType": "Please choose a PDF or Word (.doc, .docx) file.",
    "err.tooBig": "Your resume is {size} MB. Please upload a file of {max} MB or less.",
    "err.noResume": "Please upload your resume.",
    "err.network": "Couldn't reach the server. Check your connection and try again.",
    "err.generic": "Something went wrong. Please try again.",
    "err.unknown_company": "Unknown company.",
    "err.missing_fields": "Please fill in your name, a valid email, phone and position.",
    "err.bad_file": "Please attach your resume as a PDF or Word file.",
    "err.file_too_big": "Resume must be 3 MB or smaller.",
    "err.not_configured": "Applications are not set up yet. Please email the company directly.",
    "err.send_failed": "We couldn't send your application. Please try again later.",

    "detail.back": "← Back to directory",
    "detail.facilityAlt": "{name} facility",
    "detail.location": "KIMAR Batu Caves",
    "detail.oem": "OEM AVAILABLE",
    "detail.applyHere": "Apply for a job here",
    "detail.established": "Established",
    "detail.brands": "Brands",
    "detail.brandsN": "{n} brands",
    "detail.exports": "Export markets",
    "detail.countriesN": "{n} countries",
    "detail.domestic": "Domestic",
    "detail.certs": "Certifications",
    "detail.about": "About",
    "detail.vision": "Vision",
    "detail.mission": "Mission",
    "detail.why": "Why choose {name}",
    "detail.featured": "Featured product",
    "detail.values": "Core values",
    "detail.bestSellers": "Best sellers",
    "detail.exportedTo": "Exported to",
    "detail.contact": "Contact",
    "detail.tel": "Tel",
    "detail.shopOn": "Shop on {shop}",
    "detail.gallery": "Facility & products",
    "detail.careersAt": "Careers at {name}",
    "detail.wantWork": "Want to work here?",
    "detail.applyText": "Upload your resume and your application goes straight to the {name} hiring team.",

    "footer.address": "Kompleks Industri Makanan MARA (KIMAR), KM13 Batu Caves, Selangor, Malaysia.",
    "footer.rights": "All rights reserved.",
  },

  ms: {
    "meta.title": "HIMAHALAL — Pengeluar Halal di KIMAR, Batu Caves",
    "lang.label": "Bahasa",

    "nav.about": "Tentang Kami",
    "nav.directory": "Direktori",
    "nav.careers": "Kerjaya",

    "hero.alt": "Pemandangan udara Kompleks Industri Makanan MARA (KIMAR), Batu Caves",
    "hero.title1": "Pengeluar halal Malaysia,",
    "hero.title2": "di bawah satu bumbung.",
    "hero.text": "Terokai {n} pengeluar makanan yang diperakui halal, bekerjasama dengan mereka untuk OEM, atau mohon untuk membina kerjaya bersama mereka.",
    "hero.explore": "Terokai pengeluar",
    "hero.apply": "Mohon pekerjaan",

    "about.eyebrow": "Tentang kami",
    "about.title": "Rumah bagi industri pembuatan makanan halal Malaysia.",
    "about.p1": "HIMAHALAL menghimpunkan pengeluar makanan yang diperakui halal yang beroperasi di Kompleks Industri Makanan MARA (KIMAR), Batu Caves, Kuala Lumpur — daripada coklat dan aiskrim hinggalah paratha sejuk beku, sirap kafe, perasa dan makanan dalam tin.",
    "about.p2": "Matlamat kami mudah: memudahkan pembeli, pengedar dan pemilik jenama mencari pengeluar halal dan rakan OEM yang dipercayai, serta menghubungkan pencari kerja dengan peluang kerjaya dalam industri makanan halal Malaysia.",
    "about.discover": "Terokai",
    "about.discoverText": "Layari profil syarikat, pensijilan dan produk yang disahkan.",
    "about.partner": "Bekerjasama",
    "about.partnerText": "Setiap pengeluar menawarkan pengeluaran OEM dan label persendirian.",
    "about.grow": "Berkembang",
    "about.growText": "Mohon pekerjaan terus kepada syarikat-syarikat di kompleks ini.",
    "stats.makers": "Pengeluar halal",
    "stats.exports": "Pasaran eksport",
    "stats.oldest": "Jenama tertua diasaskan",
    "stats.halal": "Diperakui halal",

    "dir.eyebrow": "Direktori",
    "dir.title": "Kenali Pengilang Kami",
    "dir.search": "Cari syarikat atau jenama…",
    "dir.searchAria": "Cari syarikat",
    "dir.filterAria": "Tapis mengikut kategori",
    "dir.since": "Sejak {year}",
    "dir.view": "Lihat profil →",
    "dir.empty": "Tiada pengeluar yang sepadan dengan “{q}”.",
    "dir.logoAlt": "Logo {name}",

    "careers.eyebrow": "Kerjaya",
    "careers.title": "Bina kerjaya anda dalam industri makanan halal.",
    "careers.text": "Pengeluaran, jaminan kualiti, R&D, gudang, jualan dan pentadbiran — syarikat-syarikat di KIMAR sentiasa mencari individu yang berkebolehan. Hantar permohonan anda terus kepada syarikat yang ingin anda sertai.",
    "careers.step1": "Pilih syarikat dan jawatan yang anda inginkan.",
    "careers.step2": "Isi butiran anda dan muat naik resume anda.",
    "careers.step3": "Hantar — permohonan anda terus sampai kepada pasukan pengambilan syarikat.",

    "form.company": "Syarikat *",
    "form.choose": "Pilih syarikat…",
    "form.position": "Jawatan yang dipohon *",
    "form.positionPh": "cth. Operator Pengeluaran, Eksekutif QA, Jualan",
    "form.name": "Nama penuh *",
    "form.email": "E-mel *",
    "form.phone": "No. telefon *",
    "form.experience": "Pengalaman",
    "form.select": "Pilih…",
    "form.exp0": "Lepasan graduan / tiada pengalaman",
    "form.exp1": "1–2 tahun",
    "form.exp2": "3–5 tahun",
    "form.exp3": "Lebih 5 tahun",
    "form.resume": "Resume / CV *",
    "form.resumeHint": "(PDF atau Word, maksimum {max} MB)",
    "form.clickUpload": "Klik untuk muat naik",
    "form.orDrag": "atau seret resume anda ke sini",
    "form.change": "klik untuk tukar",
    "form.about": "Ceritakan tentang diri anda",
    "form.aboutPh": "Kemahiran anda, bila boleh mula bekerja, sebab anda ingin menyertai…",
    "form.submit": "Hantar permohonan",
    "form.sending": "Menghantar…",
    "form.hint": "Permohonan dan resume anda dihantar terus kepada pasukan pengambilan syarikat.",
    "form.sentTitle": "Permohonan dihantar!",
    "form.sentText": "Permohonan dan resume anda telah dihantar kepada {company}. Mereka akan menghubungi anda melalui e-mel atau telefon jika anda disenarai pendek.",
    "form.another": "Mohon jawatan lain",

    "err.badType": "Sila pilih fail PDF atau Word (.doc, .docx).",
    "err.tooBig": "Saiz resume anda ialah {size} MB. Sila muat naik fail tidak melebihi {max} MB.",
    "err.noResume": "Sila muat naik resume anda.",
    "err.network": "Tidak dapat menghubungi pelayan. Semak sambungan anda dan cuba lagi.",
    "err.generic": "Berlaku ralat. Sila cuba lagi.",
    "err.unknown_company": "Syarikat tidak dikenali.",
    "err.missing_fields": "Sila isi nama, e-mel yang sah, nombor telefon dan jawatan.",
    "err.bad_file": "Sila lampirkan resume anda dalam format PDF atau Word.",
    "err.file_too_big": "Saiz resume mestilah 3 MB atau kurang.",
    "err.not_configured": "Permohonan belum disediakan. Sila e-mel syarikat secara terus.",
    "err.send_failed": "Kami tidak dapat menghantar permohonan anda. Sila cuba lagi kemudian.",

    "detail.back": "← Kembali ke direktori",
    "detail.facilityAlt": "Kemudahan {name}",
    "detail.location": "KIMAR Batu Caves",
    "detail.oem": "OEM DITAWARKAN",
    "detail.applyHere": "Mohon pekerjaan di sini",
    "detail.established": "Ditubuhkan",
    "detail.brands": "Jenama",
    "detail.brandsN": "{n} jenama",
    "detail.exports": "Pasaran eksport",
    "detail.countriesN": "{n} negara",
    "detail.domestic": "Domestik",
    "detail.certs": "Pensijilan",
    "detail.about": "Tentang",
    "detail.vision": "Visi",
    "detail.mission": "Misi",
    "detail.why": "Kenapa pilih {name}",
    "detail.featured": "Produk pilihan",
    "detail.values": "Nilai teras",
    "detail.bestSellers": "Produk terlaris",
    "detail.exportedTo": "Dieksport ke",
    "detail.contact": "Hubungi",
    "detail.tel": "Tel",
    "detail.shopOn": "Beli di {shop}",
    "detail.gallery": "Kemudahan & produk",
    "detail.careersAt": "Kerjaya di {name}",
    "detail.wantWork": "Ingin bekerja di sini?",
    "detail.applyText": "Muat naik resume anda dan permohonan anda akan terus sampai kepada pasukan pengambilan {name}.",

    "footer.address": "Kompleks Industri Makanan MARA (KIMAR), KM13 Batu Caves, Selangor, Malaysia.",
    "footer.rights": "Hak cipta terpelihara.",
  },
};

// Category names and photo labels that come from companies.js
const DATA_MS = {
  All: "Semua",
  "Chocolate & Cocoa": "Coklat & Koko",
  "Seasonings & Mixes": "Perasa & Campuran",
  "Canned Food & Sauces": "Makanan Tin & Sos",
  "Dry Foods & Condiments": "Makanan Kering & Rempah",
  "Frozen Food": "Makanan Sejuk Beku",
  "Beverages & Supplements": "Minuman & Suplemen",
  "Snacks & Beverages": "Makanan Ringan & Minuman",
  "Ice Cream": "Aiskrim",
  Factory: "Kilang",
  "Production line": "Barisan pengeluaran",
  Products: "Produk",
  Warehouse: "Gudang",
  Laboratory: "Makmal",
};

const STORAGE_KEY = "himahalal-lang";

export function initialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "ms") return saved;
  } catch {
    /* storage unavailable */
  }
  return (navigator.language || "").toLowerCase().startsWith("ms") ? "ms" : "en";
}

export function saveLang(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* storage unavailable */
  }
}

export function makeT(lang) {
  const table = STRINGS[lang] || STRINGS.en;
  const t = (key, vars) => {
    let s = table[key] ?? STRINGS.en[key] ?? key;
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, v);
    return s;
  };
  t.data = (text) => (lang === "ms" && DATA_MS[text]) || text;
  t.lang = lang;
  return t;
}

export const LangContext = createContext(makeT("en"));
export const useT = () => useContext(LangContext);
