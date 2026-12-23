import fs from "node:fs";
import path from "node:path";

const writings = JSON.parse(fs.readFileSync("data/pr_writings.json", "utf8"));
const blogPosts = writings.filter(w => w.kind === "project");
const sahityaPosts = writings.filter(w => w.kind !== "project");

const projects = [
  {
    id: "nepdate-patro", repo: "", essay: "nepdate-patro", cat: "web", year: "2024", img: "nepdate-patro.jpg",
    title: "NepDate Patro Ecosystem", titleNe: "नेपडेट पात्रो इकोसिस्टम",
    tech: "Web · Android · Bikram Sambat",
    desc: "A fast, clean, and ads-free Nepali Bikram Sambat calendar concept spanning web and Android with accurate date conversion.",
    descNe: "वेब र एन्ड्रोइडका लागि छिटो, सफा र विज्ञापन-मुक्त नेपाली बिक्रम सम्बत् पात्रो अवधारणा।",
    longDesc: [
      "NepDate explores how a modern Nepali calendar should feel: calm, fast, readable, and completely free from distracting clutter or intrusive ads.",
      "Built around everyday Bikram Sambat (BS) and Gregorian (AD) workflows, it complements the live BS ↔ AD converter and Panchang Explorer inside this lab."
    ],
    longDescNe: [
      "नेपडेटले आधुनिक नेपाली पात्रो कस्तो हुनुपर्छ भन्ने देखाउँछ — शान्त, छिटो, पढ्न सजिलो र अनावश्यक विज्ञापनबाट मुक्त।",
      "दैनिक बिक्रम सम्बत् (BS) र ईस्वी सम्बत् (AD) रूपान्तरणसँगै यसले प्रयोगशालाको लाइभ पञ्चाङ्ग उपकरणलाई पूर्ण बनाउँछ।"
    ],
    stack: ["Bikram Sambat", "Web App", "Android", "Date Engine"],
    highlights: ["Clean, ads-free calendar reading experience", "Fast BS ↔ AD conversion workflows", "Paired with live Panchang sky metrics inside Experiment Lab"],
    highlightsNe: ["सफा र विज्ञापन-मुक्त पात्रो अनुभव", "छिटो र सटीक BS ↔ AD रूपान्तरण", "लाइभ पञ्चाङ्ग र आकाश उपकरणसँग जोडिएको"],
    url: "https://nepdate.khumnath.com.np", live: "/lab/?tab=calendar", stars: 0, forks: 0
  },
  {
    id: "hisabkitab", repo: "", essay: "", cat: "tools", year: "2026", img: "hisabkitab.jpg",
    title: "HisabKitab Expense Manager", titleNe: "हिसाबकिताब खर्च व्यवस्थापक",
    tech: "Local-First · Personal Finance",
    desc: "A local-first daily expense manager and personal finance app focused on private financial tracking and complete data ownership.",
    descNe: "व्यक्तिगत वित्तीय गोपनीयता र पूर्ण डेटा स्वामित्वमा केन्द्रित लोकल-फर्स्ट दैनिक खर्च व्यवस्थापक एप।",
    longDesc: [
      "HisabKitab (Hisaab Kitaab) is built around a straightforward principle: your daily financial records belong solely to you.",
      "Its local-first architecture prioritizes private expense tracking, transparent disclosures, and full export/deletion ownership."
    ],
    longDescNe: [
      "हिसाबकिताब एउटा सरल सिद्धान्तमा आधारित छ — तपाईंको दैनिक आर्थिक विवरणमा पूर्ण अधिकार तपाईंको मात्र हुन्छ।",
      "यसको लोकल-फर्स्ट आर्किटेक्चरले गोप्य खर्च ट्र्याकिङ, पारदर्शी नीति र डेटा एक्सपोर्ट/डिलिट स्वतन्त्रतालाई प्राथमिकता दिन्छ।"
    ],
    stack: ["Local-First", "Personal Finance", "Privacy Architecture", "Mobile"],
    highlights: ["Local-first daily income and expense tracking", "Private financial data with no hidden tracking", "Full privacy documentation hosted inside this repository"],
    highlightsNe: ["दैनिक आम्दानी र खर्चको लोकल-फर्स्ट अभिलेख", "कुनै लुकेको ट्र्याकिङ बिना सुरक्षित वित्तीय डेटा", "गोपनीयता नीति यही रिपोजिटरीमा उपलब्ध"],
    url: "./hisabkitab/privacy.html", live: "/hisabkitab/privacy.html", stars: 0, forks: 0
  },
  {
    id: "madal-vst", repo: "advancedmadal", essay: "madalvst-by-pk", cat: "audio", year: "2024", img: "madal-vst.jpg",
    title: "Nepali Madal VST / AU", titleNe: "नेपाली मादल VST / AU",
    tech: "JUCE · VST3 / AU · C++",
    desc: "Digitizing the national drum of Nepal with deep round-robin samples and authentic earthy resonance for modern DAWs.",
    descNe: "नेपालको राष्ट्रिय बाजा मादललाई आधुनिक संगीत स्टुडियो (DAW) का लागि प्राकृतिक ध्वनिसहित डिजिटल रूप।",
    longDesc: [
      "Recording a physical Madal cleanly outside a treated studio is challenging. This project preserves its warm bass and bright treble articulations inside a playable virtual instrument.",
      "Try the synthesized Virtual Madal right below on this page — play 8 expressive strokes or trigger Jhyaure, Keherwa, Dadra, Tamang Selo, and Maruni loops instantly."
    ],
    longDescNe: [
      "उपयुक्त स्टुडियोबाहिर मादलको शुद्ध ध्वनि रेकर्ड गर्न कठिन हुन्छ। यस परियोजनाले मादलका गहिरो र तीखो बोलहरूलाई प्लेएबल प्लगइनमा संरक्षित गर्दछ।",
      "तपाईं यही पेजमै तल रहेको भर्चुअल मादलबाट ८ बोल र झ्याउरे, केहरवा, दादरा, तामाङ सेलो तथा मारुनी ताल प्रत्यक्ष बजाउन सक्नुहुन्छ।"
    ],
    stack: ["JUCE", "VST3 / AU", "C++", "Round-Robin Sampling"],
    highlights: ["Expressive folk dynamics and authentic resonance", "Built for modern studio DAWs on desktop", "Interactive browser tribute inside Madal Lab"],
    highlightsNe: ["प्राकृतिक लोक ताल र मौलिक गुञ्जन", "आधुनिक डेस्कटप DAW सफ्टवेयरका लागि तयार", "मादल ल्याबमा प्रत्यक्ष बजाउन मिल्ने"],
    url: "https://github.com/prchapagain/advancedmadal", live: "/madal/", stars: 2, forks: 0
  },
  {
    id: "merobaja-pro", repo: "merobaja", essay: "merobaja-pro-vst", cat: "audio", year: "2024", img: "merobaja-pro.jpg",
    title: "MeroBaja Pro VST Suite", titleNe: "मेरोबाजा प्रो VST सुइट",
    tech: "VST / AU · macOS & Windows",
    desc: "Traditional Himalayan and Eastern virtual instruments suite built for authentic folk, film, and modern music production.",
    descNe: "लोक, चलचित्र र आधुनिक संगीत निर्माणका लागि परम्परागत हिमाली तथा पूर्वीय वाद्ययन्त्रहरूको भर्चुअल प्लगइन संग्रह।",
    longDesc: [
      "Modern DAWs rarely include authentic Himalayan instruments. MeroBaja Pro brings traditional Nepali and Eastern tones into cross-platform VST and AU plugins.",
      "Designed for folk producers, composers, and independent creators crafting rich regional soundscapes."
    ],
    longDescNe: [
      "आधुनिक संगीत सफ्टवेयरमा हिमाली वाद्ययन्त्रहरू विरलै पाइन्छन्। मेरोबाजा प्रोले नेपाली र पूर्वीय धुनहरूलाई macOS र Windows प्लगइनमा ल्याउँछ।",
      "लोक संगीत निर्माता, कम्पोजर र स्वतन्त्र कलाकारहरूका लागि समर्पित।"
    ],
    stack: ["VST / AU", "macOS", "Windows", "Sound Design"],
    highlights: ["Curated suite of Nepali & Eastern musical instruments", "Cross-platform plugin compatibility", "Detailed background essay inside Sahitya Sanctuary"],
    highlightsNe: ["नेपाली र पूर्वीय वाद्ययन्त्रहरूको संग्रह", "macOS र Windows दुवैमा चल्ने", "साहित्य अभयारण्यमा विस्तृत लेख उपलब्ध"],
    url: "https://github.com/prchapagain/merobaja", live: "https://merotips.com", stars: 1, forks: 0
  },
  {
    id: "smart-translit", repo: "nepali-smart-transliteration", essay: "", cat: "tools", year: "2025", img: "smart-translit.jpg",
    title: "Nepali Smart Transliteration", titleNe: "नेपाली स्मार्ट ट्रान्सलिटरेसन",
    tech: "TypeScript · Web App",
    desc: "Fast real-time Romanized Nepali to Devanagari Unicode converter with smart suggestions for both desktop and mobile.",
    descNe: "रोमन नेपालीलाई तुरुन्तै शुद्ध देवनागरी युनिकोडमा बदल्ने छिटो र मोबाइल-मैत्री वेब उपकरण।",
    longDesc: [
      "Typing Nepali on a standard Roman keyboard should feel effortless. Nepali Smart Transliteration translates phonetic input into crisp Devanagari Unicode in real time.",
      "Built with smart suggestions, instant copy workflows, and responsive layouts optimized for phones and desktops."
    ],
    longDescNe: [
      "सामान्य रोमन किबोर्डबाट नेपाली लेख्न सजिलो हुनुपर्छ। यस उपकरणले टाइप गर्दागर्दै रोमन नेपालीलाई शुद्ध देवनागरी युनिकोडमा रूपान्तरण गर्छ।",
      "स्मार्ट सुझाव, एक-क्लिक कपी र मोबाइल-डेस्कटप रेस्पोन्सिभ डिजाइनसहित।"
    ],
    stack: ["TypeScript", "Unicode", "Devanagari", "Responsive UI"],
    highlights: ["Real-time phonetic Roman → Devanagari conversion", "Context-aware Nepali suggestions", "Try a built-in version inside Experiment Lab"],
    highlightsNe: ["रियल-टाइम रोमन → देवनागरी रूपान्तरण", "सन्दर्भअनुसार नेपाली शब्द सुझाव", "एक्सपेरिमेन्ट ल्याबमा प्रत्यक्ष प्रयोग गर्न मिल्ने"],
    url: "https://github.com/prchapagain/nepali-smart-transliteration", live: "https://prchapagain.com.np/nepali-smart-transliteration/", stars: 0, forks: 0
  },
  {
    id: "cv-maker", repo: "cv-maker", essay: "cv-maker", cat: "tools", year: "2024", img: "cv-maker.jpg",
    title: "CV Maker", titleNe: "सीभी मेकर",
    tech: "HTML · CSS · JavaScript",
    desc: "Privacy-first browser resume builder with 4 live templates, auto-save, JSON backup, and crisp vector PDF / PNG export.",
    descNe: "४ लाइभ टेम्पलेट, अटो-सेभ, JSON ब्याकअप र PDF / PNG एक्सपोर्टसहितको गोपनीय ब्राउजर बायोडाटा निर्माता।",
    longDesc: [
      "CV Maker runs completely in the browser with pure HTML, CSS, and JavaScript — no accounts, no uploads, and instant live preview.",
      "Switch between Modern, Executive, Minimal, and Banner templates, customize fonts and accent colors, reorder sections, back up via JSON, and export vector PDFs or high-res PNGs."
    ],
    longDescNe: [
      "सीभी मेकर पूर्ण रूपमा ब्राउजरमै चल्छ — कुनै खाता खोल्न वा डेटा अपलोड गर्नुपर्दैन।",
      "४ व्यावसायिक टेम्पलेट, रंग र फन्ट छनोट, JSON ब्याकअप र स्पष्ट PDF/PNG एक्सपोर्ट सुविधा।"
    ],
    stack: ["JavaScript", "HTML / CSS", "localStorage", "PDF / PNG Export"],
    highlights: ["4 customizable professional resume templates", "100% browser-private auto-save and JSON backup", "Responsive desktop split-pane & mobile preview toggle"],
    highlightsNe: ["४ आकर्षक र अनुकूलन योग्य टेम्पलेट", "१००% सुरक्षित अटो-सेभ र JSON ब्याकअप", "डेस्कटप र मोबाइल दुवैमा सहज प्रिभ्यु"],
    url: "https://github.com/prchapagain/cv-maker", live: "https://prchapagain.github.io/cv-maker/", stars: 0, forks: 0
  },
  {
    id: "sabda-sansar", repo: "sabda-sansar", essay: "", cat: "web", year: "2024", img: "sabda-sansar.jpg",
    title: "PR Sabda Sansar", titleNe: "पीआर शब्द संसार",
    tech: "JavaScript · Nepali Culture",
    desc: "Dynamic Nepali web platform bringing Bikram Sambat date & time conversions together with inspiring daily Nepali quotes.",
    descNe: "बिक्रम सम्बत् मिति रूपान्तरण र दैनिक प्रेरणादायी नेपाली विचारहरू प्रस्तुत गर्ने सांस्कृतिक वेब प्लेटफर्म।",
    longDesc: [
      "PR Sabda Sansar blends everyday calendar utility with literary reflection — pairing Bikram Sambat date conversions with curated Nepali quotes.",
      "Its spirit continues in the HD Quote Card PNG Studio and BS ↔ AD tools inside Experiment Lab."
    ],
    longDescNe: [
      "पीआर शब्द संसारले दैनिक पात्रो उपयोगिता र साहित्यिक भावलाई जोड्छ — नेपाली मिति रूपान्तरणसँगै छानिएका विचारहरू।",
      "यसको भावना एक्सपेरिमेन्ट ल्याबको कोट कार्ड स्टुडियो र BS ↔ AD उपकरणमा निरन्तर छ।"
    ],
    stack: ["JavaScript", "Bikram Sambat", "Nepali Quotes", "Web App"],
    highlights: ["Accurate BS date and time conversion", "Curated daily Nepali quotes", "Promotes Nepali language and literature online"],
    highlightsNe: ["सटीक बिक्रम सम्बत् मिति र समय रूपान्तरण", "दैनिक नेपाली विचार र उद्धरणहरू", "नेपाली भाषा र साहित्यको प्रवर्द्धन"],
    url: "https://github.com/prchapagain/sabda-sansar", live: "https://prchapagain.com.np/sabda-sansar/", stars: 0, forks: 0
  },
  {
    id: "merotube", repo: "merotube", essay: "fm-player", cat: "web", year: "2024", img: "merotube.jpg",
    title: "MeroTube & Nepali FM Player", titleNe: "मेरोट्युब र नेपाली एफएम प्लेयर",
    tech: "HTML5 · HLS / Video.js",
    desc: "Streaming Nepali television, radio stations, and movies from any browser — connecting the global Nepali diaspora.",
    descNe: "विश्वभरबाटै नेपाली टिभी च्यानल, रेडियो र चलचित्र ब्राउजरबाट हेर्न-सुन्न मिल्ने स्ट्रिमिङ प्लेयर।",
    longDesc: [
      "Powered by Video.js and HLS live streaming, MeroTube makes switching between Nepali & Indian television channels and cinema streams effortless in any modern browser.",
      "Created so Nepalis everywhere can stay connected to familiar voices, broadcasts, and stories."
    ],
    longDescNe: [
      "Video.js र HLS प्रविधिमा आधारित मेरोट्युबबाट नेपाली टिभी च्यानल, एफएम र चलचित्र सहजै स्ट्रिम गर्न सकिन्छ।",
      "संसारभर रहेका नेपालीहरूलाई आफ्नै स्वर, समाचार र चलचित्रसँग जोडिराख्न निर्माण गरिएको।"
    ],
    stack: ["HTML5", "Video.js", "HLS Streaming", "JavaScript"],
    highlights: ["Seamless HLS streaming inside the browser", "Channel list with active playback highlighting", "Zero-install access across desktop and mobile"],
    highlightsNe: ["ब्राउजरमै सहज HLS लाइभ स्ट्रिमिङ", "स्पष्ट च्यानल सूची र प्लेब्याक संकेत", "डेस्कटप र मोबाइल दुवैमा तत्काल चल्ने"],
    url: "https://github.com/prchapagain/merotube", live: "https://prchapagain.github.io/merotube/", stars: 1, forks: 1
  },
  {
    id: "nepali-barnamala", repo: "nepali-barnamala", essay: "", cat: "tools", year: "2026", img: "nepali-barnamala.jpg",
    title: "Nepali Barnamala", titleNe: "नेपाली वर्णमाला",
    tech: "Education · Open Source",
    desc: "Educational open-source project dedicated to preserving and teaching foundational Nepali Devanagari script.",
    descNe: "नेपाली देवनागरी लिपि र आधारभूत वर्णमाला सिकाउन तथा संरक्षण गर्न समर्पित खुला शैक्षिक परियोजना।",
    longDesc: [
      "Nepali Barnamala explores simple, accessible digital ways to teach and preserve foundational Nepali Devanagari alphabets for new generations."
    ],
    longDescNe: [
      "नेपाली वर्णमालाले नयाँ पुस्ताका लागि सरल र पहुँचयोग्य डिजिटल माध्यमबाट देवनागरी अक्षरहरू सिकाउने प्रयास गर्छ।"
    ],
    stack: ["Open Source", "Education", "Devanagari"],
    highlights: ["Focused on Nepali alphabet fundamentals", "Open repository for community collaboration"],
    highlightsNe: ["नेपाली वर्णमालाको आधारभूत सिकाइमा केन्द्रित", "सामुदायिक सहकार्यका लागि खुला रिपोजिटरी"],
    url: "https://github.com/prchapagain/nepali-barnamala", live: "", stars: 0, forks: 0
  }
];

const BASE_URL = (process.env.SITE_URL || "https://prchapagain.com.np").replace(/\/+$/, "");
const TODAY_ISO = "2026-12-23";

// Complete public GitHub repository index for @prchapagain (verified via GitHub API)
const githubRepos = [
  {
    name: "advancedmadal",
    url: "https://github.com/prchapagain/advancedmadal",
    homepage: "",
    internal: "./madal-vst/",
    desc: "Advanced Nepali Madal musical instrument VST and AU plugins.",
    language: "Audio DSP",
    langColor: "#3cc5b6",
    stars: 2, forks: 0, fork: false,
    topics: ["madal", "vst", "au", "nepali-music"]
  },
  {
    name: "cv-maker",
    url: "https://github.com/prchapagain/cv-maker",
    homepage: "https://prchapagain.github.io/cv-maker/",
    internal: "./cv-maker/",
    desc: "Make professional CVs easily in the browser with live preview and export.",
    language: "JavaScript",
    langColor: "#e8ae48",
    stars: 0, forks: 0, fork: false,
    topics: ["cv", "cv-maker", "javascript", "nepali", "resume-builder"]
  },
  {
    name: "merobaja",
    url: "https://github.com/prchapagain/merobaja",
    homepage: "https://merotips.com",
    internal: "./merobaja-pro/",
    desc: "Nepali musical instruments VST and AU plugin suite for macOS and Windows.",
    language: "Shell / DSP",
    langColor: "#3cc5b6",
    stars: 1, forks: 0, fork: true,
    topics: ["vst", "au", "nepali-instruments"]
  },
  {
    name: "merotube",
    url: "https://github.com/prchapagain/merotube",
    homepage: "https://prchapagain.github.io/merotube/",
    internal: "./merotube/",
    desc: "HTML5 player with Nepali and Indian TV channels, FM radio, and movies.",
    language: "JavaScript",
    langColor: "#e8ae48",
    stars: 1, forks: 1, fork: false,
    topics: ["fm", "iptv-player", "nepali", "nepalitv", "tvplayer"]
  },
  {
    name: "nepali-smart-transliteration",
    url: "https://github.com/prchapagain/nepali-smart-transliteration",
    homepage: "https://prchapagain.com.np/nepali-smart-transliteration/",
    internal: "./smart-translit/",
    desc: "Fast real-time Romanized Nepali to Devanagari Unicode web converter.",
    language: "TypeScript",
    langColor: "#50bfff",
    stars: 0, forks: 0, fork: false,
    topics: ["nepali", "unicode", "roman-to-devnagari", "keyboard"]
  },
  {
    name: "sabda-sansar",
    url: "https://github.com/prchapagain/sabda-sansar",
    homepage: "https://prchapagain.com.np/sabda-sansar/",
    internal: "./sabda-sansar/",
    desc: "PR Sabda Sansar: Bikram Sambat date & time conversions with daily Nepali quotes.",
    language: "JavaScript",
    langColor: "#e8ae48",
    stars: 0, forks: 0, fork: false,
    topics: ["nepali-date-converter", "nepali-quotes", "nepali-timezone"]
  },
  {
    name: "nepali-barnamala",
    url: "https://github.com/prchapagain/nepali-barnamala",
    homepage: "",
    internal: "./nepali-barnamala/",
    desc: "Open-source project dedicated to Nepali Devanagari script and alphabet learning.",
    language: "Open Source",
    langColor: "#a8b3c4",
    stars: 0, forks: 0, fork: false,
    topics: ["nepali", "devanagari", "education"]
  },
  {
    name: "khumnath.github.io",
    url: "https://github.com/prchapagain/khumnath.github.io",
    homepage: "https://prchapagain.github.io/khumnath.github.io/",
    internal: "",
    desc: "Public GitHub Pages mirror & experimental web deployment of PR Chapagain Labs.",
    language: "HTML",
    langColor: "#e06c75",
    stars: 0, forks: 0, fork: true,
    topics: ["github-pages", "mirror", "web"]
  }
];

const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const kindKey = { story: "kind_story", poem: "kind_poem", muktak: "kind_muktak", project: "kind_project" };
const kindLabel = { story: "Story · कथा", poem: "Poem · कविता", muktak: "Muktak · मुक्तक", project: "Project Essay" };
const WRITING_THUMB_MAP = {
  "sapana-ra-mera-ba": "sapana-ra-mera-ba.jpg",
  "sachhai-samjhinnau-malai": "sachhai-samjhinnau-malai.jpg",
  "timi-a-poetry-by-prchapagain": "timi-a-poetry-by-prchapagain.jpg",
  "yauta-samachar": "yauta-samachar.jpg",
  "muktak-sangraha": "muktak-sangraha.jpg",
  "chhimeki-premika": "chhimeki-premika.jpg",
  "cihanko-haso": "cihanko-haso.jpg",
  "sathiko-date-story-by-prchapagain": "sathiko-date-story-by-prchapagain.jpg",
  "seti-bhauju-story": "seti-bhauju-story.jpg",
  "nepdate-patro": "nepdate-patro.jpg",
  "cv-maker": "cv-maker.jpg",
  "merobaja-pro-vst": "merobaja-pro.jpg",
  "madalvst-by-pk": "madal-vst.jpg",
  "fm-player": "fm-player.jpg"
};
const imgNameFor = (w) => WRITING_THUMB_MAP[w.id] || "writings.jpg";

function canonicalPathFor(file) {
  if (file === "index.html") return "/";
  if (file.endsWith("/index.html")) return "/" + file.slice(0, -10);
  return "/" + file;
}

function crumbJsonLd(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, urlPath], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${BASE_URL}${urlPath}`
    }))
  };
}

const PERSON_LD = {
  "@type": "Person",
  "@id": `${BASE_URL}/#person`,
  name: "PR Chapagain",
  alternateName: "PR Chapagain Labs",
  url: `${BASE_URL}/`,
  image: `${BASE_URL}/assets/img/prlab/avatar.jpg`,
  jobTitle: "Developer, Audio Plugin Creator & Nepali Writer",
  sameAs: [
    "https://github.com/prchapagain",
    "https://www.facebook.com/prchapagain/",
    "https://www.instagram.com/prchapagain_/",
    "https://t.me/prchapagain"
  ]
};

function shell({
  file, title, desc, ogImg = "gateway.jpg", ogType = "website",
  keywords = "PR Chapagain, PR Chapagain Labs, Nepali writer, Nepali literature, Madal VST, MeroBaja Pro, Bikram Sambat, Nepali digital experiments, NepDate, HisabKitab",
  active = "home", bodyClass = "", extraHead = "", content = "", extraScript = "",
  noindex = false, jsonLd = null, publishedTime = ""
}) {
  const relDir = path.dirname(file);
  const depth = relDir === "." ? 0 : relDir.split(path.sep).length;
  const pfx = depth === 0 ? "./" : "../".repeat(depth);
  const canonUrl = `${BASE_URL}${canonicalPathFor(file)}`;
  const ogImgAbs = `${BASE_URL}/assets/img/thumbs/${ogImg}`;
  const nav = [
    ["home", "", "Home", "nav_home"],
    ["blog", "blog/", "Blog", "nav_blog"],
    ["writings", "writings/", "Sahitya", "nav_writings"],
    ["lab", "lab/", "Lab", "nav_lab"],
    ["projects", "projects/", "Projects", "nav_projects"],
    ["about", "about/", "About", "nav_about"],
    ["contact", "contact/", "Contact", "nav_contact"]
  ];
  const dock = [
    ["home", "", "Home", "dock_home", `<path d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9Z"/>`],
    ["blog", "blog/", "Blog", "dock_blog", `<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>`],
    ["writings", "writings/", "Sahitya", "dock_writings", `<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>`],
    ["lab", "lab/", "Lab", "dock_lab", `<path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/>`],
    ["projects", "projects/", "Projects", "dock_vault", `<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>`]
  ];
  const ldBlock = jsonLd
    ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": Array.isArray(jsonLd) ? jsonLd : [jsonLd] }).replace(/</g, "\\u003c")}</script>`
    : "";

  const html = `<!doctype html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}" />
  <meta name="keywords" content="${esc(keywords)}" />
  <meta name="author" content="PR Chapagain" />
  <meta name="robots" content="${noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1"}" />
  <link rel="canonical" href="${canonUrl}" />
  <link rel="alternate" hreflang="en" href="${canonUrl}" />
  <link rel="alternate" hreflang="ne" href="${canonUrl}" />
  <link rel="alternate" hreflang="x-default" href="${canonUrl}" />
  <meta name="theme-color" content="#05070b" />
  <link rel="icon" href="${pfx}favicon.ico" />
  <link rel="icon" type="image/png" sizes="32x32" href="${pfx}favicon-32x32.png" />
  <link rel="icon" type="image/png" sizes="16x16" href="${pfx}favicon-16x16.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="${pfx}apple-touch-icon.png" />
  <link rel="manifest" href="${pfx}site.webmanifest" />
  <meta property="og:site_name" content="PR Chapagain Labs" />
  <meta property="og:type" content="${ogType}" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:locale:alternate" content="ne_NP" />
  <meta property="og:url" content="${canonUrl}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:image" content="${ogImgAbs}" />
  <meta property="og:image:secure_url" content="${ogImgAbs}" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${esc(title)}" />
  ${publishedTime ? `<meta property="article:published_time" content="${esc(publishedTime)}" /><meta property="article:author" content="PR Chapagain" />` : ""}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:url" content="${canonUrl}" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(desc)}" />
  <meta name="twitter:image" content="${ogImgAbs}" />
  <meta name="twitter:image:alt" content="${esc(title)}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,400;1,600&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Noto+Serif+Devanagari:wght@400;500;600;700&family=Outfit:wght@500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="${pfx}assets/css/universe.css" />
  ${ldBlock}
  ${extraHead}
</head>
<body class="${bodyClass}">
  <canvas id="cosmos-canvas" aria-hidden="true"></canvas>
  <div id="warp-curtain" aria-hidden="true"></div>

  <header class="site-header">
    <a href="${pfx}" class="brand" aria-label="PR Chapagain Labs Home">
      <span class="brand-orb" aria-hidden="true">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9Z"/><circle cx="17" cy="7" r="1.4" fill="currentColor" stroke="none"/></svg>
      </span>
      <span>PR Chapagain <span style="color:var(--gold);font-weight:500;" data-t="brand_sub">Labs</span></span>
    </a>
    <nav class="nav-links" aria-label="Primary realms">
      ${nav.map(([k, h, label, tk]) => `<a class="nav-link ${active === k ? "active" : ""}" ${active === k ? 'aria-current="page"' : ""} href="${pfx}${h}" data-t="${tk}">${label}</a>`).join("")}
    </nav>
    <div class="nav-actions">
      <button type="button" class="icon-btn" data-ambient-btn aria-label="Toggle ambient Himalayan sound" title="Ambient Soundscape">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
      </button>
      <button type="button" class="icon-btn cmd-trigger" id="cmd-trigger" aria-label="Warp Drive Search">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <span class="cmd-label" data-t="warp_label">Warp</span>
        <span class="kbd">⌘K</span>
      </button>
      <button type="button" class="icon-btn" id="lang-toggle" aria-label="Switch language between English and Nepali">ने</button>
      <button type="button" class="icon-btn" id="theme-toggle" aria-label="Switch theme"></button>
    </div>
  </header>

  <main class="page-enter">
    ${content}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-inner">
        <div>
          <strong style="font-family:var(--font-display);color:var(--text);">PR Chapagain <span style="color:var(--gold);" data-t="brand_sub">Labs</span></strong>
          <span style="margin-left:0.65rem;" data-t="footer_tagline">A world of digital experiments.</span>
        </div>
        <div class="footer-links">
          <a href="${pfx}blog/" data-t="nav_blog">Blog</a>
          <a href="${pfx}writings/" data-t="nav_writings">Sahitya</a>
          <a href="${pfx}lab/" data-t="nav_lab">Lab</a>
          <a href="${pfx}projects/" data-t="nav_projects">Projects</a>
          <a href="${pfx}madal/" data-t="nav_madal">Madal Room</a>
          <a href="${pfx}about/" data-t="nav_about">About</a>
          <a href="${pfx}contact/" data-t="nav_contact">Contact</a>
          <a href="${pfx}hisabkitab/privacy.html" data-t="footer_privacy">HisabKitab Privacy</a>
          <a href="${pfx}admin/" data-t="footer_admin">Admin</a>
        </div>
      </div>
      <div class="footer-meta-row">
        <span>© 2026 PR Chapagain · prchapagain.com.np</span>
        <div class="footer-socials" aria-label="Social profiles">
          <a class="footer-social-btn" href="https://github.com/prchapagain" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>
          </a>
          <a class="footer-social-btn" href="https://www.facebook.com/prchapagain/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 22v-8.2h2.76l.41-3.2H13.5V8.55c0-.93.26-1.56 1.59-1.56h1.7V4.12a22.7 22.7 0 0 0-2.48-.13c-2.45 0-4.13 1.5-4.13 4.25v2.36H7.4v3.2h2.78V22h3.32Z"/></svg>
          </a>
          <a class="footer-social-btn" href="https://www.instagram.com/prchapagain_/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
          </a>
          <a class="footer-social-btn" href="https://t.me/prchapagain" target="_blank" rel="noopener noreferrer" aria-label="Telegram" title="Telegram">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
          </a>
          <a class="footer-social-btn" href="https://wa.me/9779817417650" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.4 8.4 0 0 1-12.5 7.3L3 20l1.2-5.3A8.4 8.4 0 1 1 21 11.5Z"/></svg>
          </a>
          <a class="footer-social-btn" href="mailto:pharshucg@gmail.com" aria-label="Email" title="Email">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
          </a>
        </div>
      </div>
    </div>
  </footer>

  <nav class="mobile-dock" aria-label="Mobile realms">
    ${dock.map(([k, h, label, tk, svg]) => `<a class="dock-item ${active === k ? "active" : ""}" href="${pfx}${h}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${svg}</svg><span data-t="${tk}">${label}</span></a>`).join("")}
  </nav>

  <div class="cmd-backdrop" id="cmd-backdrop" role="dialog" aria-modal="true" aria-label="Warp Drive Search">
    <div class="cmd-dialog">
      <div class="cmd-input-wrap">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--gold);"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <input type="text" id="cmd-input" data-tp="cmd_ph" placeholder="Search realms, tools, projects, stories, or poems…" autocomplete="off" />
        <span class="kbd">ESC</span>
      </div>
      <div class="cmd-results" id="cmd-results"></div>
    </div>
  </div>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>

  <script src="${pfx}assets/js/posts-data.js"></script>
  <script src="${pfx}assets/js/nepali-tools.js"></script>
  <script src="${pfx}assets/js/audio-engine.js"></script>
  <script src="${pfx}assets/js/i18n.js"></script>
  <script src="${pfx}assets/js/feed-engine.js"></script>
  <script src="${pfx}assets/js/analytics.js"></script>
  <script src="${pfx}assets/js/universe.js"></script>
  ${extraScript}
</body>
</html>`;

  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html, "utf8");
}

// ---------------------------------------------------------------------------
// 1. GATEWAY (index.html)
// ---------------------------------------------------------------------------
const spotlightList = [
  { tagKey: "sp_0_tag", titleKey: "sp_0_title", href: "./writings/sapana-ra-mera-ba/" },
  { tagKey: "sp_1_tag", titleKey: "sp_1_title", href: "./madal/" },
  { tagKey: "sp_2_tag", titleKey: "sp_2_title", href: "./projects/hisabkitab/" },
  { tagKey: "sp_3_tag", titleKey: "sp_3_title", href: "./writings/muktak-sangraha/" },
  { tagKey: "sp_4_tag", titleKey: "sp_4_title", href: "./lab/?tab=quote" }
];

shell({
  file: "index.html",
  title: "PR Chapagain Labs — Writer & Digital Experimenter",
  desc: "Official site of PR Chapagain. Nepali stories, poems, muktaks, virtual Madal instruments, and open-source digital experiments — gathered in one quiet world.",
  keywords: "PR Chapagain, PR Chapagain Labs, Nepali writer, Nepali stories, Nepali poems, muktak, Madal VST, MeroBaja Pro, NepDate, HisabKitab, digital experiments",
  ogImg: "gateway.jpg",
  active: "home",
  jsonLd: [
    PERSON_LD,
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: `${BASE_URL}/`,
      name: "PR Chapagain Labs",
      description: "A writer’s archive and living world of Nepali virtual instruments, tools, stories, poems, and digital experiments by PR Chapagain.",
      inLanguage: ["en", "ne"],
      publisher: { "@id": `${BASE_URL}/#person` },
      potentialAction: {
        "@type": "SearchAction",
        target: `${BASE_URL}/writings/?q={search_term_string}`,
        "query-input": "required name=search_term_string"
      }
    }
  ],
  content: `
  <section class="home-hero">
    <div class="realm-bg" aria-hidden="true">
      <img src="./assets/img/thumbs/gateway.jpg" alt="Himalayan alpine valley at twilight with golden crescent reflection" />
      <div class="realm-vignette"></div>
    </div>
    <div class="container">
      <div class="gateway-center" style="margin-bottom:0;">
        <h1 class="gateway-title">PR Chapagain <span style="color:var(--gold);">Labs</span></h1>
        <p class="gateway-tagline">
          <span data-t="gw_tagline_1">A world of digital experiments.</span>
          <span data-t="gw_tagline_2">A personal archive of ideas, projects, and creative explorations.</span>
        </p>
        <div class="gateway-cta">
          <a href="./blog/" class="btn btn-gold" data-t="gw_cta1">Read Blog →</a>
          <a href="./writings/" class="btn btn-glass" data-t="gw_cta2">Explore Sahitya</a>
        </div>
        <div class="home-clock-line" data-npt-clock>Loading…</div>
      </div>
    </div>
  </section>

  ${(() => {
    const fBlog = blogPosts.find(w => w.id === "nepdate-patro") || blogPosts[0];
    const fSahitya = sahityaPosts.find(w => w.id === "sapana-ra-mera-ba") || sahityaPosts[0];
    const moreBlog = blogPosts.filter(w => w.id !== fBlog.id).slice(0, 3);
    const moreSahitya = ["muktak-sangraha", "yauta-samachar", "seti-bhauju-story"].map(id => sahityaPosts.find(w => w.id === id)).filter(Boolean);
    return `
  <section class="home-section">
    <div class="container">
      <div class="editorial-pair reveal-up">
        <a href="./blog/${fBlog.id}/" class="feature-card">
          <div class="feature-card-media"><img src="./assets/img/thumbs/${imgNameFor(fBlog)}" alt="${esc(fBlog.title)}" /></div>
          <div class="feature-card-body">
            <div class="desk-card-meta">
              <span class="kind-badge project" data-t="gw_pick_blog">Featured Blog Post</span>
              <span>${fBlog.readMinutes} min</span>
            </div>
            <h3 data-ne="${esc(fBlog.titleNe || fBlog.title)}">${esc(fBlog.title)}</h3>
            <p data-ne="${esc(fBlog.excerptNe || fBlog.excerpt)}">${esc(fBlog.excerpt)}</p>
            <span class="feature-card-foot" data-t="bl_read">Read Blog Post →</span>
          </div>
        </a>
        <a href="./writings/${fSahitya.id}/" class="feature-card">
          <div class="feature-card-media"><img src="./assets/img/thumbs/${imgNameFor(fSahitya)}" alt="${esc(fSahitya.title)}" /></div>
          <div class="feature-card-body">
            <div class="desk-card-meta">
              <span class="kind-badge story" data-t="gw_pick_sahitya">Featured Sahitya</span>
              <span>${fSahitya.readMinutes} min</span>
            </div>
            <h3 data-ne="${esc(fSahitya.titleNe || fSahitya.title)}">${esc(fSahitya.title)}</h3>
            <p data-ne="${esc(fSahitya.excerptNe || fSahitya.excerpt)}">${esc(fSahitya.excerpt)}</p>
            <span class="feature-card-foot" data-t="wr_open_room">Open Reading Room →</span>
          </div>
        </a>
      </div>
    </div>
  </section>

  <section class="home-section">
    <div class="container">
      <div class="home-section-head">
        <div>
          <small data-t="gw_blog_kicker">From the Blog</small>
          <h2 data-t="gw_blog_title">Latest Blog Posts</h2>
          <p data-t="gw_blog_sub">In-depth guides on Nepali calendars, folk audio plugins, web tools, and streaming.</p>
        </div>
        <a href="./blog/" class="home-all-link" data-t="gw_blog_all">View All ${blogPosts.length} Blog Posts →</a>
      </div>
      <div class="desk-grid reveal-up">
        ${moreBlog.map(w => `
          <a href="./blog/${w.id}/" class="desk-card">
            <div class="desk-card-media"><img src="./assets/img/thumbs/${imgNameFor(w)}" alt="${esc(w.title)}" /></div>
            <div class="desk-card-body">
              <div class="desk-card-meta">
                <span class="kind-badge project" data-t="kind_project">Blog Post</span>
                <span>${w.readMinutes} min</span>
              </div>
              <h3 data-ne="${esc(w.titleNe || w.title)}">${esc(w.title)}</h3>
              <p data-ne="${esc(w.excerptNe || w.excerpt)}">${esc(w.excerpt)}</p>
            </div>
          </a>`).join("")}
      </div>
    </div>
  </section>

  <section class="home-section">
    <div class="container">
      <div class="home-section-head">
        <div>
          <small data-t="gw_sahitya_kicker">साहित्य कक्ष</small>
          <h2 data-t="gw_sahitya_title">Selected Sahitya</h2>
          <p data-t="gw_sahitya_sub">Original Nepali stories, poems, and muktaks with quiet reading rooms.</p>
        </div>
        <a href="./writings/" class="home-all-link" data-t="gw_sahitya_all">View All ${sahityaPosts.length} Sahitya Works →</a>
      </div>
      <div class="desk-grid reveal-up">
        ${moreSahitya.map(w => `
          <a href="./writings/${w.id}/" class="desk-card">
            <div class="desk-card-media"><img src="./assets/img/thumbs/${imgNameFor(w)}" alt="${esc(w.title)}" /></div>
            <div class="desk-card-body">
              <div class="desk-card-meta">
                <span class="kind-badge ${w.kind}" data-t="${kindKey[w.kind]}">${esc(kindLabel[w.kind])}</span>
                <span>${w.readMinutes} min</span>
              </div>
              <h3 data-ne="${esc(w.titleNe || w.title)}">${esc(w.title)}</h3>
              <p data-ne="${esc(w.excerptNe || w.excerpt)}">${esc(w.excerpt)}</p>
            </div>
          </a>`).join("")}
      </div>
    </div>
  </section>

  <section class="home-section">
    <div class="container">
      <div class="home-section-head">
        <div>
          <small data-t="gw_explore_kicker">Interactive Corners</small>
          <h2 data-t="gw_explore_title">Tools, Experiments &amp; Sound</h2>
        </div>
      </div>
      <div class="quiet-tiles reveal-up">
        <a href="./lab/" class="quiet-tile">
          <img src="./assets/img/thumbs/lab.jpg" alt="Digital Workbench" />
          <div class="quiet-tile-label"><strong data-t="gw_tile_lab">Digital Workbench</strong><span>→</span></div>
        </a>
        <a href="./projects/" class="quiet-tile">
          <img src="./assets/img/thumbs/projects.jpg" alt="Projects and GitHub" />
          <div class="quiet-tile-label"><strong data-t="gw_tile_proj">Projects &amp; GitHub</strong><span>→</span></div>
        </a>
        <a href="./madal/" class="quiet-tile">
          <img src="./assets/img/thumbs/madal.jpg" alt="Virtual Madal Room" />
          <div class="quiet-tile-label"><strong data-t="gw_tile_madal">Virtual Madal Room</strong><span>→</span></div>
        </a>
      </div>

      <div class="oss-strip reveal-up" style="margin-top:2rem;">
        <div class="oss-strip-head">
          <div>
            <small data-t="gw_oss_kicker">Open-Source Shelf</small>
            <strong data-t="gw_oss_title">Experiments Linked from GitHub</strong>
          </div>
          <a href="./projects/#github-directory" class="mono" style="font-size:0.75rem;color:var(--gold-bright);" data-t="gw_oss_all">Explore All Experiments &amp; Code →</a>
        </div>
        <div class="oss-chip-row">
          ${githubRepos.map(r => `
            <a class="oss-chip" href="${r.url}" target="_blank" rel="noopener noreferrer">
              <span class="oss-dot" style="background:${r.langColor};"></span>
              <span>${esc(r.name)}</span>
              <span class="oss-arrow">↗</span>
            </a>`).join("")}
        </div>
      </div>
    </div>
  </section>`;
  })()}`
});

// ---------------------------------------------------------------------------
// 2. SOUND REALM (madal/index.html)
// ---------------------------------------------------------------------------
shell({
  file: "madal/index.html",
  title: "Virtual Madal Studio — Online Nepali Drum Synth | PR Chapagain Labs",
  desc: "Play an 8-pad synthesized Nepali Madal with studio reverb, folk swing, tap tempo, saved beats, and a 16-step beat sequencer right in your browser.",
  keywords: "Virtual Madal, Nepali Madal online, Madal VST, Madal beat sequencer, Jhyaure rhythm, Keherwa, Tamang Selo, Maruni, PR Chapagain Labs",
  ogImg: "madal.jpg",
  active: "madal",
  jsonLd: [
    crumbJsonLd([["Home", "/"], ["Virtual Madal Room", "/madal/"]]),
    {
      "@type": "WebApplication",
      name: "Virtual Madal Room",
      url: `${BASE_URL}/madal/`,
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      author: { "@id": `${BASE_URL}/#person` },
      description: "Browser-based synthesized Nepali Madal drum workstation with 8 strokes, studio reverb, folk swing, and 16-step sequencer."
    }
  ],
  content: `
  <section class="realm-hero">
    <div class="realm-bg" aria-hidden="true">
      <img src="../assets/img/thumbs/madal.jpg" alt="Nepali Madal studio" />
      <div class="realm-vignette"></div>
    </div>
    <div class="container">
      <span class="eyebrow" data-t="md_eyebrow">Audio DSP Studio · Nepali Percussion</span>
      <h1 class="realm-hero-title" data-t="md_title">Virtual Madal Studio</h1>
      <p class="realm-hero-sub" data-t="md_sub">Inspired by Nepali Madal VST &amp; MeroBaja Pro — play 8 expressive strokes, sculpt studio reverb &amp; folk swing, tap tempo, and save your own beats right in the browser.</p>
    </div>
  </section>

  <section class="realm-body">
    <div class="container">
      <div class="rack-panel">
        <div class="viz-grid">
          <div class="viz-box"><span class="viz-label" data-t="md_scope">Oscilloscope · Time Domain</span><canvas id="scope-canvas"></canvas></div>
          <div class="viz-box"><span class="viz-label" data-t="md_spec">Harmonic Spectrum · Frequency</span><canvas id="spec-canvas"></canvas></div>
        </div>

        <div class="pads-deck" id="pads-deck">
          <button type="button" class="madal-pad" data-stroke="ghin"><span class="pad-glyph">घिं</span><strong data-t="pad_ghin">Ghin (Bass)</strong><span class="mono" style="font-size:0.68rem;color:var(--text-muted);">KEY A</span></button>
          <button type="button" class="madal-pad" data-stroke="dhin"><span class="pad-glyph">धीं</span><strong data-t="pad_dhin">Dhin (Deep)</strong><span class="mono" style="font-size:0.68rem;color:var(--text-muted);">KEY S</span></button>
          <button type="button" class="madal-pad" data-stroke="dha"><span class="pad-glyph">धा</span><strong data-t="pad_dha">Dha (Full)</strong><span class="mono" style="font-size:0.68rem;color:var(--text-muted);">KEY D</span></button>
          <button type="button" class="madal-pad" data-stroke="ta"><span class="pad-glyph">ता</span><strong data-t="pad_ta">Ta (Crisp)</strong><span class="mono" style="font-size:0.68rem;color:var(--text-muted);">KEY F</span></button>
          <button type="button" class="madal-pad" data-stroke="na"><span class="pad-glyph">ना</span><strong data-t="pad_na">Na (Soft)</strong><span class="mono" style="font-size:0.68rem;color:var(--text-muted);">KEY J</span></button>
          <button type="button" class="madal-pad" data-stroke="kha"><span class="pad-glyph">ख</span><strong data-t="pad_kha">Kha (Slap)</strong><span class="mono" style="font-size:0.68rem;color:var(--text-muted);">KEY K</span></button>
          <button type="button" class="madal-pad" data-stroke="tin"><span class="pad-glyph">तिं</span><strong data-t="pad_tin">Tin (Bright)</strong><span class="mono" style="font-size:0.68rem;color:var(--text-muted);">KEY L</span></button>
          <button type="button" class="madal-pad" data-stroke="tun"><span class="pad-glyph">तुन</span><strong data-t="pad_tun">Tun (Ring)</strong><span class="mono" style="font-size:0.68rem;color:var(--text-muted);">KEY ;</span></button>
        </div>
      </div>

      <div class="rack-panel">
        <div class="toolbar" style="margin-bottom:0.85rem;">
          <div>
            <span class="eyebrow" style="margin-bottom:0.25rem;" data-t="md_seq_kicker">Interactive Pattern Matrix</span>
            <h2 style="margin:0;font-family:var(--font-display);font-size:1.5rem;" data-t="md_seq_title">Folk Beat Sequencer</h2>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.42rem;">
            <button type="button" class="btn btn-gold btn-sm" id="seq-play" data-t="md_play">Play ▶</button>
            <button type="button" class="btn btn-glass btn-sm" id="tap-tempo-btn" data-t="md_tap">Tap BPM</button>
            <button type="button" class="btn btn-glass btn-sm" id="seq-save" data-t="md_save">Save Beat</button>
            <button type="button" class="btn btn-glass btn-sm" id="seq-load" data-t="md_load">Load Beat</button>
            <button type="button" class="btn btn-glass btn-sm" id="seq-clear" data-t="md_clear">Clear</button>
          </div>
        </div>

        <div class="filter-bar" style="margin-bottom:0.85rem;">
          <button type="button" class="filter-btn active" data-preset="jhyaure" data-t="pr_jhyaure">Jhyaure 6/8</button>
          <button type="button" class="filter-btn" data-preset="keherwa" data-t="pr_keherwa">Keherwa 4/4</button>
          <button type="button" class="filter-btn" data-preset="dadra" data-t="pr_dadra">Dadra 3/4</button>
          <button type="button" class="filter-btn" data-preset="selo" data-t="pr_selo">Tamang Selo</button>
          <button type="button" class="filter-btn" data-preset="maruni" data-t="pr_maruni">Maruni</button>
        </div>

        <div class="seq-wrap">
          <table class="seq-table" id="seq-table"></table>
        </div>
        <div class="swipe-hint" data-t="md_swipe">Swipe horizontally → for all steps</div>

        <div class="fx-grid-5">
          <div class="fx-card">
            <div class="field-label"><span data-t="md_fx_tempo">Tempo</span><span class="mono" id="fx-bpm-val">118</span></div>
            <input type="range" id="fx-bpm" min="65" max="165" value="118" />
          </div>
          <div class="fx-card">
            <div class="field-label"><span data-t="md_fx_tune">Tuning</span><span class="mono" id="fx-pitch-val">0%</span></div>
            <input type="range" id="fx-pitch" min="0.8" max="1.25" step="0.01" value="1" />
          </div>
          <div class="fx-card">
            <div class="field-label"><span data-t="md_fx_reverb">Studio Reverb</span><span class="mono" id="fx-reverb-val">24%</span></div>
            <input type="range" id="fx-reverb" min="0" max="0.8" step="0.02" value="0.24" />
          </div>
          <div class="fx-card">
            <div class="field-label"><span data-t="md_fx_swing">Folk Swing</span><span class="mono" id="fx-swing-val">0%</span></div>
            <input type="range" id="fx-swing" min="0" max="0.32" step="0.02" value="0" />
          </div>
          <div class="fx-card">
            <div class="field-label"><span data-t="md_fx_out">Master Out</span><span class="mono" id="fx-gain-val">85%</span></div>
            <input type="range" id="fx-gain" min="0.1" max="1" step="0.05" value="0.85" />
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:0.65rem;margin-top:1.5rem;">
          <a href="../projects/madal-vst/" class="btn btn-glass btn-sm" data-t="md_link_vst">Nepali Madal VST Page →</a>
          <a href="../projects/merobaja-pro/" class="btn btn-glass btn-sm" data-t="md_link_mb">MeroBaja Pro Page →</a>
          <a href="../blog/madalvst-by-pk/" class="btn btn-glass btn-sm" data-t="md_link_story">Read Blog Post →</a>
        </div>
      </div>
    </div>
  </section>`,
  extraScript: `<script>
  document.addEventListener("DOMContentLoaded", () => {
    const A = window.PR_AUDIO, U = window.PR_UNIVERSE;
    A.attachScope(document.getElementById("scope-canvas"));
    A.attachSpectrum(document.getElementById("spec-canvas"));

    const TRACKS = ["dhin", "ghin", "dha", "ta", "na", "kha", "tin", "tun"];
    let stepsCount = 12, matrix = {};
    const resetMatrix = (n = 16) => { stepsCount = n; TRACKS.forEach(t => matrix[t] = new Array(n).fill(0)); };

    const table = document.getElementById("seq-table");
    const renderSeq = () => {
      table.innerHTML = TRACKS.map(t => \`<tr><td class="seq-label">\${t.toUpperCase()}</td>\${
        matrix[t].map((v, i) => \`<td><button type="button" class="seq-cell \${v ? "on" : ""} \${i % 4 === 0 ? "bar-start" : ""}" data-track="\${t}" data-i="\${i}" style="width:100%;" aria-label="\${t} step \${i+1}"></button></td>\`).join("")
      }</tr>\`).join("");
      table.querySelectorAll(".seq-cell").forEach(btn => {
        btn.addEventListener("click", () => {
          const t = btn.dataset.track, i = Number(btn.dataset.i);
          matrix[t][i] = matrix[t][i] ? 0 : 1;
          btn.classList.toggle("on", !!matrix[t][i]);
          if (matrix[t][i]) A.playStroke(t);
        });
      });
    };

    const loadPreset = (name) => {
      const p = A.PRESETS[name]; if (!p) return;
      resetMatrix(p.steps);
      Object.entries(p.tracks).forEach(([t, arr]) => { if (matrix[t]) matrix[t] = arr.slice(0, p.steps); });
      document.getElementById("fx-bpm").value = p.bpm;
      document.getElementById("fx-bpm-val").textContent = p.bpm;
      A.setBpm(p.bpm); renderSeq();
    };

    const flash = (s) => {
      const el = document.querySelector(\`.madal-pad[data-stroke="\${s}"]\`);
      if (!el) return;
      el.classList.remove("hit"); void el.offsetWidth; el.classList.add("hit");
      setTimeout(() => el.classList.remove("hit"), 160);
    };

    document.querySelectorAll(".madal-pad").forEach(p => p.addEventListener("pointerdown", (e) => {
      if (e.type === "touchstart") e.preventDefault();
      A.playStroke(p.dataset.stroke); flash(p.dataset.stroke);
    }));

    const keys = { a:"ghin", s:"dhin", d:"dha", f:"ta", j:"na", k:"kha", l:"tin", ";":"tun" };
    document.addEventListener("keydown", (e) => {
      if (e.target.matches("input,textarea,select") || e.metaKey || e.ctrlKey) return;
      const st = keys[e.key.toLowerCase()];
      if (st) { A.playStroke(st); flash(st); }
    });

    const onStep = (idx) => {
      table.querySelectorAll(".seq-cell").forEach(c => c.classList.toggle("playhead", Number(c.dataset.i) === idx));
      TRACKS.forEach(t => { if (matrix[t][idx]) flash(t); });
    };

    const playBtn = document.getElementById("seq-play");
    const syncPlayLabel = () => { playBtn.textContent = A.isPlaying() ? U.t("md_stop") : U.t("md_play"); };
    window.addEventListener("prlabs:langchange", syncPlayLabel);
    const restartIfPlaying = () => { if (A.isPlaying()) A.startSeq(() => matrix, () => stepsCount, onStep); };
    playBtn.addEventListener("click", () => {
      if (A.isPlaying()) { A.stopSeq(); table.querySelectorAll(".playhead").forEach(c=>c.classList.remove("playhead")); }
      else { A.startSeq(() => matrix, () => stepsCount, onStep); }
      syncPlayLabel();
    });

    document.getElementById("seq-save").addEventListener("click", () => {
      localStorage.setItem("prlabs_saved_beat", JSON.stringify({ stepsCount, bpm: Number(document.getElementById("fx-bpm").value), matrix }));
      U.toast(U.t("toast_beat_saved"));
    });
    document.getElementById("seq-load").addEventListener("click", () => {
      try {
        const saved = JSON.parse(localStorage.getItem("prlabs_saved_beat") || "null");
        if (!saved) { U.toast(U.t("toast_beat_none")); return; }
        stepsCount = saved.stepsCount || 12; matrix = saved.matrix;
        document.getElementById("fx-bpm").value = saved.bpm || 118;
        document.getElementById("fx-bpm-val").textContent = saved.bpm || 118;
        A.setBpm(saved.bpm || 118); renderSeq(); restartIfPlaying();
        U.toast(U.t("toast_beat_loaded"));
      } catch { U.toast(U.t("toast_beat_none")); }
    });

    let taps = [];
    document.getElementById("tap-tempo-btn").addEventListener("click", () => {
      const now = performance.now();
      if (taps.length && now - taps[taps.length - 1] > 2000) taps = [];
      taps.push(now); if (taps.length > 5) taps.shift();
      if (taps.length >= 2) {
        const diffs = taps.slice(1).map((t, i) => t - taps[i]);
        const avg = diffs.reduce((a, b) => a + b, 0) / diffs.length;
        const calcBpm = Math.max(65, Math.min(165, Math.round(60000 / avg)));
        document.getElementById("fx-bpm").value = calcBpm;
        document.getElementById("fx-bpm-val").textContent = calcBpm;
        A.setBpm(calcBpm); restartIfPlaying();
      }
      A.playStroke("kha");
    });

    document.getElementById("seq-clear").addEventListener("click", () => { resetMatrix(stepsCount); renderSeq(); });
    document.querySelectorAll("[data-preset]").forEach(b => b.addEventListener("click", () => {
      document.querySelectorAll("[data-preset]").forEach(x => x.classList.toggle("active", x === b));
      loadPreset(b.dataset.preset); restartIfPlaying();
    }));

    document.getElementById("fx-bpm").addEventListener("input", (e) => { document.getElementById("fx-bpm-val").textContent = e.target.value; A.setBpm(e.target.value); restartIfPlaying(); });
    document.getElementById("fx-pitch").addEventListener("input", (e) => { A.setPitch(e.target.value); document.getElementById("fx-pitch-val").textContent = Math.round((Number(e.target.value)-1)*100) + "%"; });
    document.getElementById("fx-reverb").addEventListener("input", (e) => { A.setReverb(e.target.value); document.getElementById("fx-reverb-val").textContent = Math.round(Number(e.target.value)*100) + "%"; });
    document.getElementById("fx-swing").addEventListener("input", (e) => { A.setSwing(e.target.value); document.getElementById("fx-swing-val").textContent = Math.round((Number(e.target.value)/0.32)*100) + "%"; });
    document.getElementById("fx-gain").addEventListener("input", (e) => { A.setGain(e.target.value); document.getElementById("fx-gain-val").textContent = Math.round(Number(e.target.value)*100) + "%"; });

    loadPreset("jhyaure");
  });
  </script>`
});

// ---------------------------------------------------------------------------
// 3. SHARED READING ROOM BUILDER (used cleanly for BOTH Blog & Sahitya)
// ---------------------------------------------------------------------------

function madalMiniHtml(pfx = "../../") {
  return `
  <section class="madal-mini" id="madal-mini" aria-label="Interactive Virtual Madal">
    <div class="madal-mini-head">
      <div>
        <span class="eyebrow" style="margin:0;" data-t="mm_kicker">Play Live Right Here</span>
        <h3 data-t="mm_title">Interactive Virtual Madal</h3>
      </div>
      <a href="${pfx}madal/" class="btn btn-glass btn-sm" data-t="mm_full">Open Full 16-Step Studio →</a>
    </div>
    <div class="madal-mini-pads">
      <button type="button" class="madal-mini-pad" data-mstroke="ghin"><span class="glyph">घिं</span><strong data-t="pad_ghin">Ghin (Bass)</strong><small>A</small></button>
      <button type="button" class="madal-mini-pad" data-mstroke="dhin"><span class="glyph">धीं</span><strong data-t="pad_dhin">Dhin (Deep)</strong><small>S</small></button>
      <button type="button" class="madal-mini-pad" data-mstroke="dha"><span class="glyph">धा</span><strong data-t="pad_dha">Dha (Full)</strong><small>D</small></button>
      <button type="button" class="madal-mini-pad" data-mstroke="ta"><span class="glyph">ता</span><strong data-t="pad_ta">Ta (Crisp)</strong><small>F</small></button>
      <button type="button" class="madal-mini-pad" data-mstroke="na"><span class="glyph">ना</span><strong data-t="pad_na">Na (Soft)</strong><small>J</small></button>
      <button type="button" class="madal-mini-pad" data-mstroke="kha"><span class="glyph">ख</span><strong data-t="pad_kha">Kha (Slap)</strong><small>K</small></button>
      <button type="button" class="madal-mini-pad" data-mstroke="tin"><span class="glyph">तिं</span><strong data-t="pad_tin">Tin (Bright)</strong><small>L</small></button>
      <button type="button" class="madal-mini-pad" data-mstroke="tun"><span class="glyph">तुन</span><strong data-t="pad_tun">Tun (Ring)</strong><small>;</small></button>
    </div>
    <div class="madal-mini-controls">
      <div class="madal-mini-loops">
        <button type="button" class="madal-loop-btn" data-mloop="jhyaure" data-t="pr_jhyaure">Jhyaure 6/8</button>
        <button type="button" class="madal-loop-btn" data-mloop="keherwa" data-t="pr_keherwa">Keherwa 4/4</button>
        <button type="button" class="madal-loop-btn" data-mloop="dadra" data-t="pr_dadra">Dadra 3/4</button>
        <button type="button" class="madal-loop-btn" data-mloop="selo" data-t="pr_selo">Tamang Selo</button>
        <button type="button" class="madal-loop-btn" data-mloop="maruni" data-t="pr_maruni">Maruni</button>
      </div>
      <button type="button" class="btn btn-gold btn-sm" id="mm-stop-btn" data-t="md_stop" style="display:none;">Stop ■</button>
    </div>
  </section>`;
}

const MADAL_MINI_SCRIPT = `
  (() => {
    const root = document.getElementById("madal-mini");
    const A = window.PR_AUDIO;
    if (!root || !A) return;
    let activeLoop = "";
    const stopBtn = document.getElementById("mm-stop-btn");
    const flash = (s) => {
      const el = root.querySelector(\`.madal-mini-pad[data-mstroke="\${s}"]\`);
      if (!el) return;
      el.classList.remove("hit"); void el.offsetWidth; el.classList.add("hit");
      setTimeout(() => el.classList.remove("hit"), 150);
    };
    root.querySelectorAll(".madal-mini-pad").forEach((pad) => {
      pad.addEventListener("pointerdown", () => {
        A.playStroke(pad.dataset.mstroke);
        flash(pad.dataset.mstroke);
      });
    });
    const keys = { a:"ghin", s:"dhin", d:"dha", f:"ta", j:"na", k:"kha", l:"tin", ";":"tun" };
    document.addEventListener("keydown", (e) => {
      if (e.target.matches("input,textarea,select") || e.metaKey || e.ctrlKey) return;
      const st = keys[e.key.toLowerCase()];
      if (st) { A.playStroke(st); flash(st); }
    });
    const setActiveLoopUI = (name) => {
      activeLoop = name || "";
      root.querySelectorAll("[data-mloop]").forEach((b) => b.classList.toggle("active", b.dataset.mloop === activeLoop));
      if (stopBtn) stopBtn.style.display = activeLoop ? "" : "none";
    };
    root.querySelectorAll("[data-mloop]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const name = btn.dataset.mloop;
        if (activeLoop === name && A.isPlaying()) {
          A.stopSeq(); setActiveLoopUI(""); return;
        }
        const preset = A.PRESETS[name];
        if (!preset) return;
        const tracks = {};
        ["dhin","ghin","dha","ta","na","kha","tin","tun"].forEach((k) => {
          tracks[k] = (preset.tracks[k] || new Array(preset.steps).fill(0)).slice(0, preset.steps);
        });
        A.setBpm(preset.bpm);
        A.startSeq(() => tracks, () => preset.steps, (idx) => {
          Object.keys(tracks).forEach((k) => { if (tracks[k][idx]) flash(k); });
        });
        setActiveLoopUI(name);
      });
    });
    if (stopBtn) stopBtn.addEventListener("click", () => { A.stopSeq(); setActiveLoopUI(""); });
    window.addEventListener("beforeunload", () => { if (A.isPlaying()) A.stopSeq(); });
  })();
`;

function buildReadingRoom({ list, folder, activeNav, backKey, backLabel, prevKey, prevLabel, nextKey, nextLabel, sectionName, baseCrumbName }) {
  list.forEach((w, idx) => {
    const prev = list[(idx - 1 + list.length) % list.length];
    const next = list[(idx + 1) % list.length];
    const related = list.filter(x => x.id !== w.id && (w.kind === "project" ? true : x.kind === w.kind)).slice(0, 3);
    const img = imgNameFor(w);
    const isVerse = w.kind === "poem" || w.kind === "muktak";

    shell({
      file: `${folder}/${w.id}/index.html`,
      title: `${w.title} | PR Chapagain Labs`,
      desc: w.excerpt,
      keywords: `${w.title}, ${w.titleNe || ""}, PR Chapagain, ${w.kind}, Nepali literature, PR Chapagain Labs`,
      ogImg: img,
      ogType: "article",
      publishedTime: w.date || TODAY_ISO,
      active: activeNav,
      bodyClass: "post-page",
      jsonLd: [
        crumbJsonLd([["Home", "/"], [baseCrumbName, `/${folder}/`], [w.title, `/${folder}/${w.id}/`]]),
        {
          "@type": "BlogPosting",
          headline: w.title,
          description: w.excerpt,
          image: `${BASE_URL}/assets/img/thumbs/${img}`,
          datePublished: w.date || TODAY_ISO,
          dateModified: w.date || TODAY_ISO,
          author: { "@id": `${BASE_URL}/#person` },
          publisher: { "@id": `${BASE_URL}/#person` },
          inLanguage: w.kind === "project" ? ["en", "ne"] : "ne",
          mainEntityOfPage: `${BASE_URL}/${folder}/${w.id}/`,
          articleSection: sectionName,
          ...(w.wordCount ? { wordCount: w.wordCount } : {}),
          timeRequired: `PT${w.readMinutes}M`
        }
      ],
      content: `
      <div id="reading-progress" aria-hidden="true"></div>
      <section class="post-hero">
        <img class="post-hero-img" src="../../assets/img/thumbs/${img}" alt="${esc(w.title)}" />
        <div class="post-hero-grad"></div>
        <div class="container post-hero-inner">
          <a href="../" class="mono" style="font-size:0.76rem;color:var(--gold-bright);letter-spacing:0.1em;text-transform:uppercase;" data-t="${backKey}">${backLabel}</a>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.65rem;margin-top:0.85rem;">
            <span class="kind-badge ${w.kind}" data-t="${kindKey[w.kind]}">${esc(kindLabel[w.kind] || w.kind)}</span>
            <span class="mono" style="font-size:0.76rem;color:rgba(244,246,250,0.82);">${w.date} · ${w.readMinutes} min${w.wordCount ? ` · ${w.wordCount} words` : ""}</span>
          </div>
          <h1 class="post-title" data-ne="${esc(w.titleNe || w.title)}">${esc(w.title)}</h1>
        </div>
      </section>

      <div class="post-layout">
        <div class="post-tool-dock" role="toolbar" aria-label="Reading controls">
          <div class="tool-seg" role="group" aria-label="Reading theme">
            <button type="button" class="tool-pill active" data-rtheme="dark" data-t="rd_dark">Dark</button>
            <button type="button" class="tool-pill" data-rtheme="sepia" data-t="rd_sepia">Sepia</button>
            <button type="button" class="tool-pill" data-rtheme="paper" data-t="rd_paper">Paper</button>
          </div>
          <div class="tool-group">
            <button type="button" class="tool-pill" id="fs-down" aria-label="Decrease font size">A-</button>
            <button type="button" class="tool-pill" id="fs-up" aria-label="Increase font size">A+</button>
            <button type="button" class="tool-pill" id="focus-btn" data-t="rd_focus">Focus</button>
            <button type="button" class="tool-pill" id="tts-btn" data-t="rd_listen">🔊 Listen</button>
            <button type="button" class="tool-pill" data-ambient-btn data-tk-on="rd_amb_on" data-tk-off="rd_amb">♪ Ambient</button>
            <button type="button" class="tool-pill" id="bm-btn">☆ Save</button>
            <span class="post-rem-time" id="rem-time">${w.readMinutes}m left</span>
          </div>
        </div>

        ${w.id === "madalvst-by-pk" ? madalMiniHtml("../../") : ""}

        <article class="post-article ${isVerse ? "is-verse" : (w.kind === "story" ? "is-story" : "")}" id="post-article">
          ${w.htmlNe
            ? `<div data-lang-block="en">${w.html}</div><div data-lang-block="ne" hidden>${w.htmlNe}</div>`
            : w.html}
        </article>

        ${w.notesHtml ? `<aside class="reading-notes" aria-label="Editorial reading notes and literary context">${w.notesHtml}</aside>` : ""}

        <div class="post-engagement" id="post-engagement" aria-label="Like, comment, and share"></div>

        <div class="author-sig">
          <div class="author-sig-left">
            <img src="../../assets/img/prlab/avatar.jpg" alt="PR Chapagain" />
            <div>
              <strong style="font-family:var(--font-display);font-size:1.02rem;display:block;">PR Chapagain</strong>
              <span style="font-size:0.82rem;color:var(--text-secondary);" data-t="rd_author_role">Writer, Developer &amp; Sound Explorer</span>
            </div>
          </div>
          <a href="../../lab/?tab=quote&text=${encodeURIComponent(w.titleNe || w.title)}" class="btn btn-gold btn-sm" data-t="rd_to_quote">Turn into Quote Card →</a>
        </div>

        <div class="prev-next-grid">
          <a href="../${prev.id}/" class="pn-card">
            <img src="../../assets/img/thumbs/${imgNameFor(prev)}" alt="${esc(prev.title)}" />
            <span data-t="${prevKey}">${prevLabel}</span>
            <strong data-ne="${esc(prev.titleNe || prev.title)}">${esc(prev.title)}</strong>
          </a>
          <a href="../${next.id}/" class="pn-card" style="text-align:right;align-items:flex-end;">
            <img src="../../assets/img/thumbs/${imgNameFor(next)}" alt="${esc(next.title)}" />
            <span data-t="${nextKey}">${nextLabel}</span>
            <strong data-ne="${esc(next.titleNe || next.title)}">${esc(next.title)}</strong>
          </a>
        </div>

        ${related.length ? `
        <div class="related-section">
          <span class="eyebrow" style="margin:0;" data-t="rd_more">More in this collection</span>
          <div class="related-grid">
            ${related.map(r => `<a href="../${r.id}/" class="related-card"><small>${r.date} · ${r.readMinutes} min</small><strong data-ne="${esc(r.titleNe || r.title)}">${esc(r.title)}</strong></a>`).join("")}
          </div>
        </div>` : ""}
      </div>`,
      extraScript: `<script>
      document.addEventListener("DOMContentLoaded", () => {
        const U = window.PR_UNIVERSE;
        const id = ${JSON.stringify(w.id)}, totalMins = ${w.readMinutes};
        const art = document.getElementById("post-article");
        let theme = localStorage.getItem("prlabs_reader_theme") || "dark";
        let fs = Number(localStorage.getItem("prlabs_reader_fs")) || 19.5;
        const applyPrefs = () => {
          document.body.setAttribute("data-reader-theme", theme);
          art.style.setProperty("--post-fs", fs + "px");
          document.querySelectorAll("[data-rtheme]").forEach(b => b.classList.toggle("active", b.dataset.rtheme === theme));
          localStorage.setItem("prlabs_reader_theme", theme);
          localStorage.setItem("prlabs_reader_fs", String(fs));
        };
        applyPrefs();
        document.querySelectorAll("[data-rtheme]").forEach(b => b.addEventListener("click", () => { theme = b.dataset.rtheme; applyPrefs(); }));
        document.getElementById("fs-down").addEventListener("click", () => { fs = Math.max(15, fs - 1.5); applyPrefs(); });
        document.getElementById("fs-up").addEventListener("click", () => { fs = Math.min(27, fs + 1.5); applyPrefs(); });
        document.getElementById("focus-btn").addEventListener("click", (e) => {
          const on = document.body.classList.toggle("focus-mode");
          e.target.classList.toggle("active", on);
          U.toast(U.t(on ? "toast_focus_on" : "toast_focus_off"));
        });

        const bar = document.getElementById("reading-progress");
        const rem = document.getElementById("rem-time");
        let lastPct = 0;
        const paintRem = () => {
          if (!rem) return;
          const left = Math.max(1, Math.ceil(totalMins * (1 - lastPct / 100)));
          rem.textContent = lastPct > 94 ? U.t("rd_done") : (U.getLang() === "ne" ? left + " मिनेट बाँकी" : left + "m left");
        };
        window.addEventListener("scroll", () => {
          const doc = document.documentElement;
          const pct = Math.min(100, Math.max(0, (doc.scrollTop / (doc.scrollHeight - doc.clientHeight || 1)) * 100));
          lastPct = pct; bar.style.width = pct + "%"; paintRem();
        }, { passive: true });
        paintRem();

        const ttsBtn = document.getElementById("tts-btn");
        let speaking = false;
        const syncTts = () => { if (ttsBtn) ttsBtn.textContent = speaking ? U.t("rd_stop") : U.t("rd_listen"); };
        if ("speechSynthesis" in window && ttsBtn) {
          ttsBtn.addEventListener("click", () => {
            if (speaking) { window.speechSynthesis.cancel(); speaking = false; ttsBtn.classList.remove("active"); syncTts(); return; }
            const visible = art.querySelector("[data-lang-block]:not([hidden])") || art;
            const ut = new SpeechSynthesisUtterance(visible.innerText.slice(0, 3500));
            ut.lang = U.getLang() === "ne" ? "ne-NP" : "en-US";
            ut.onend = () => { speaking = false; ttsBtn.classList.remove("active"); syncTts(); };
            window.speechSynthesis.speak(ut);
            speaking = true; ttsBtn.classList.add("active"); syncTts();
          });
          window.addEventListener("beforeunload", () => window.speechSynthesis.cancel());
        } else if (ttsBtn) { ttsBtn.style.display = "none"; }

        let bms = JSON.parse(localStorage.getItem("prlabs_bookmarks") || "[]");
        const bmBtn = document.getElementById("bm-btn");
        const syncBm = () => { const on = bms.includes(id); bmBtn.classList.toggle("active", on); bmBtn.textContent = U.t(on ? "rd_saved" : "rd_save"); };
        syncBm();
        bmBtn.addEventListener("click", () => {
          bms = bms.includes(id) ? bms.filter(x => x !== id) : [...bms, id];
          localStorage.setItem("prlabs_bookmarks", JSON.stringify(bms));
          syncBm();
          U.toast(U.t(bms.includes(id) ? "toast_saved" : "toast_unsaved"));
        });
        window.addEventListener("prlabs:langchange", () => { syncBm(); syncTts(); paintRem(); });

        if (window.PR_FEED) {
          window.PR_FEED.mountEngagement(document.getElementById("post-engagement"), {
            postId: id,
            title: ${JSON.stringify(w.title)},
            url: window.location.href,
            startOpen: true
          });
        }
        ${w.id === "madalvst-by-pk" ? MADAL_MINI_SCRIPT : ""}
      });
      </script>`
    });
  });
}

// ---------------------------------------------------------------------------
// 3A. BLOG ARCHIVE (blog/index.html) & 5 DEDICATED BLOG POSTS
// ---------------------------------------------------------------------------
const featuredBlog = blogPosts.find(w => w.id === "nepdate-patro") || blogPosts[0];
shell({
  file: "blog/index.html",
  title: "Blog — Articles & Digital Research | PR Chapagain Labs",
  desc: "In-depth blog posts by PR Chapagain on Nepali calendars (Bikram Sambat), Madal & MeroBaja VST plugins, browser tools, and HLS streaming — in English and Nepali.",
  keywords: "PR Chapagain blog, Nepali tech blog, NepDate Patro, Madal VST guide, MeroBaja Pro, CV Maker guide, MeroTube HLS",
  ogImg: "lab.jpg",
  active: "blog",
  jsonLd: [
    crumbJsonLd([["Home", "/"], ["Blog", "/blog/"]]),
    {
      "@type": "Blog",
      name: "PR Chapagain Labs Blog",
      url: `${BASE_URL}/blog/`,
      description: "In-depth articles and technical research by PR Chapagain.",
      inLanguage: ["en", "ne"],
      blogPost: blogPosts.map(w => ({
        "@type": "BlogPosting",
        headline: w.title,
        url: `${BASE_URL}/blog/${w.id}/`,
        datePublished: w.date || TODAY_ISO
      }))
    }
  ],
  content: `
  <section class="realm-hero">
    <div class="realm-bg" aria-hidden="true">
      <img src="../assets/img/thumbs/lab.jpg" alt="PR Chapagain Labs Blog" />
      <div class="realm-vignette"></div>
    </div>
    <div class="container">
      <span class="eyebrow" data-t="bl_eyebrow">Blog · Feed &amp; Articles</span>
      <h1 class="realm-hero-title" data-t="bl_title">Blog</h1>
      <p class="realm-hero-sub" data-t="bl_sub">In-depth guides on Nepali calendars, folk audio plugins, web utilities, and streaming — read, expand, like, comment &amp; share.</p>
    </div>
  </section>

  <section class="realm-body">
    <div class="container">
      <div class="toolbar" style="max-width:720px;margin:0 auto 1.35rem;">
        <div class="filter-bar">
          <button type="button" class="filter-btn active" id="b-view-feed" data-t="bl_feed">Feed</button>
          <button type="button" class="filter-btn" id="b-view-grid" data-t="bl_grid">Grid</button>
        </div>
        <div class="search-box">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input type="search" id="b-search" class="search-input" data-tp="bl_search_ph" placeholder="Search blog posts…" />
        </div>
      </div>

      <div class="fb-feed" id="b-feed">
        <div id="b-admin-slot" style="display:contents;"></div>
        ${blogPosts.map(w => {
          const previewEn = (w.html || "").replace(/<div class="article-toc">[\s\S]*?<\/div>/i, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 720);
          const previewNe = (w.htmlNe || "").replace(/<div class="article-toc">[\s\S]*?<\/div>/i, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 720);
          return `
        <article class="fb-card" data-post-id="${w.id}" data-post-title="${esc(w.title)}" data-search="${esc((w.title + " " + (w.titleNe || "") + " " + w.excerpt + " " + (w.excerptNe || "") + " " + w.date).toLowerCase())}">
          <div class="fb-head">
            <img class="fb-avatar" src="../assets/img/prlab/avatar.jpg" alt="PR Chapagain" />
            <div class="fb-head-meta">
              <div class="fb-author-line"><strong>PR Chapagain</strong></div>
              <div class="fb-sub-line">
                <span>${w.date}</span>
                <span>·</span>
                <span>${w.readMinutes} min</span>
                <span>·</span>
                <span class="kind-badge project" data-t="kind_project">Blog Post</span>
              </div>
            </div>
            <a href="./${w.id}/" class="fb-open-full" data-t="bl_open_full">Full Post →</a>
          </div>
          <div class="fb-body">
            <h2 class="fb-title"><a href="./${w.id}/" data-ne="${esc(w.titleNe || w.title)}">${esc(w.title)}</a></h2>
            <div class="fb-preview">
              <p data-ne="${esc(w.excerptNe || w.excerpt)}">${esc(w.excerpt)}</p>
            </div>
            <div class="fb-full" hidden>
              <p data-ne="${esc(previewNe || w.excerptNe || w.excerpt)}">${esc(previewEn || w.excerpt)}…</p>
              <a href="./${w.id}/" class="fb-read-more-link" data-t="bl_read">Read Blog Post →</a>
            </div>
            <button type="button" class="fb-seemore" data-t="bl_see_more">See more</button>
          </div>
          <a href="./${w.id}/" class="fb-media">
            <img src="../assets/img/thumbs/${imgNameFor(w)}" alt="${esc(w.title)}" loading="lazy" />
          </a>
          <div class="fb-eng-host"></div>
        </article>`;
        }).join("")}
      </div>
    </div>
  </section>`,
  extraScript: `<script>
  document.addEventListener("DOMContentLoaded", async () => {
    const U = window.PR_UNIVERSE;
    const F = window.PR_FEED;
    const feed = document.getElementById("b-feed");
    const adminSlot = document.getElementById("b-admin-slot");
    const btnFeed = document.getElementById("b-view-feed");
    const btnGrid = document.getElementById("b-view-grid");

    // Mount Like / Comment / Share / SVG icons on every built-in blog card
    feed.querySelectorAll(".fb-card[data-post-id]").forEach((card) => {
      const id = card.dataset.postId;
      const title = card.dataset.postTitle;
      const url = new URL("./" + id + "/", window.location.href).href;
      if (F) F.mountEngagement(card.querySelector(".fb-eng-host"), { postId: id, title, url, startOpen: false });

      const seeBtn = card.querySelector(".fb-seemore");
      const prev = card.querySelector(".fb-preview");
      const full = card.querySelector(".fb-full");
      if (seeBtn && prev && full) {
        const syncLbl = () => { seeBtn.textContent = U.t(full.hidden ? "bl_see_more" : "bl_see_less"); };
        seeBtn.addEventListener("click", () => {
          const open = full.hidden;
          full.hidden = !open;
          prev.hidden = open;
          syncLbl();
        });
        window.addEventListener("prlabs:langchange", syncLbl);
      }
    });

    // Inject dynamic posts published via /admin/
    if (F && adminSlot) {
      const renderDynamic = async () => {
        adminSlot.innerHTML = "";
        const posts = await F.loadPublishedFeedPosts();
        posts.filter(p => p.kind === "feed" || p.kind === "project" || !p.kind).forEach((p) => {
          adminSlot.appendChild(F.renderAdminFeedCard(p, "../"));
        });
      };
      await renderDynamic();
      window.addEventListener("prlabs:postschange", renderDynamic);
      window.addEventListener("prlabs:langchange", renderDynamic);
    }

    // Feed vs Grid view toggle
    const setMode = (grid) => {
      feed.classList.toggle("fb-grid-mode", grid);
      btnFeed?.classList.toggle("active", !grid);
      btnGrid?.classList.toggle("active", grid);
    };
    btnFeed?.addEventListener("click", () => setMode(false));
    btnGrid?.addEventListener("click", () => setMode(true));

    // Live search across built-in & admin posts
    document.getElementById("b-search")?.addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase();
      feed.querySelectorAll(".fb-card").forEach((c) => {
        c.style.display = (!q || (c.dataset.search || "").includes(q)) ? "" : "none";
      });
    });
  });
  </script>`
});

buildReadingRoom({
  list: blogPosts,
  folder: "blog",
  activeNav: "blog",
  backKey: "bl_back",
  backLabel: "← Back to Blog",
  prevKey: "bl_prev",
  prevLabel: "← Previous Blog Post",
  nextKey: "bl_next",
  nextLabel: "Next Blog Post →",
  sectionName: "Blog",
  baseCrumbName: "Blog"
});

// ---------------------------------------------------------------------------
// 3B. SAHITYA (writings/index.html) & STRICTLY 9 LITERARY WORKS ONLY
// ---------------------------------------------------------------------------
const featured = sahityaPosts.find(w => w.id === "sapana-ra-mera-ba") || sahityaPosts[0];
shell({
  file: "writings/index.html",
  title: "Sahitya — Nepali Stories, Poems & Muktaks | PR Chapagain Labs",
  desc: "Read PR Chapagain's original Nepali stories, poems, and muktaks — purely literary works with calm reading rooms and editorial context.",
  keywords: "Nepali stories, Nepali poems, Nepali muktak, Nepali sahitya, PR Chapagain writings, नेपाली कथा, नेपाली कविता, मुक्तक",
  ogImg: "writings.jpg",
  active: "writings",
  jsonLd: [
    crumbJsonLd([["Home", "/"], ["Sahitya", "/writings/"]]),
    {
      "@type": "CollectionPage",
      name: "Sahitya — PR Chapagain Labs",
      url: `${BASE_URL}/writings/`,
      description: "Collection of original Nepali stories, poems, and muktaks by PR Chapagain.",
      inLanguage: "ne",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: sahityaPosts.map((w, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${BASE_URL}/writings/${w.id}/`,
          name: w.title
        }))
      }
    }
  ],
  content: `
  <section class="realm-hero">
    <div class="realm-bg" aria-hidden="true">
      <img src="../assets/img/thumbs/writings.jpg" alt="Candlelit notebook overlooking starry hills" />
      <div class="realm-vignette"></div>
    </div>
    <div class="container">
      <span class="eyebrow" data-t="wr_eyebrow">साहित्य · Reading Room</span>
      <h1 class="realm-hero-title" data-t="wr_title">Sahitya</h1>
      <p class="realm-hero-sub" data-t="wr_sub">Original Nepali stories, poems, and muktaks — each in its own calm reading room with editorial notes.</p>
    </div>
  </section>

  <section class="realm-body">
    <div class="container">
      <a href="./${featured.id}/" class="featured-writing tilt-card">
        <div class="featured-writing-img"><img src="../assets/img/thumbs/${imgNameFor(featured)}" alt="${esc(featured.title)}" /></div>
        <div class="featured-writing-body">
          <span class="eyebrow" style="margin:0;"><span data-t="wr_featured">Featured Literary Work</span> · <span data-t="${kindKey[featured.kind]}">${esc(kindLabel[featured.kind])}</span></span>
          <h2 style="margin:0;font-family:var(--font-display);font-size:clamp(1.6rem,3vw,2.3rem);line-height:1.18;" data-ne="${esc(featured.titleNe || featured.title)}">${esc(featured.title)}</h2>
          <p style="margin:0;color:var(--text-secondary);font-size:0.96rem;" data-ne="${esc(featured.excerptNe || featured.excerpt)}">${esc(featured.excerpt)}</p>
          <span class="btn btn-gold btn-sm" style="align-self:flex-start;margin-top:0.5rem;" data-t="wr_open_room">Open Reading Room →</span>
        </div>
      </a>

      <div class="toolbar">
        <div class="filter-bar" id="w-filters">
          <button type="button" class="filter-btn active" data-kind="all" data-t="wr_all">All (${sahityaPosts.length})</button>
          <button type="button" class="filter-btn" data-kind="story" data-t="wr_story">Stories · कथा (4)</button>
          <button type="button" class="filter-btn" data-kind="poem" data-t="wr_poem">Poems · कविता (4)</button>
          <button type="button" class="filter-btn" data-kind="muktak" data-t="wr_muktak">Muktak · मुक्तक (1)</button>
          <button type="button" class="filter-btn" data-kind="saved"><span data-t="wr_saved">Saved</span> <span id="saved-cnt"></span></button>
        </div>
        <div style="display:flex;gap:0.5rem;align-items:center;flex-wrap:wrap;">
          <div class="search-box">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input type="search" id="w-search" class="search-input" data-tp="wr_search_ph" placeholder="Search stories, poems, or muktaks…" />
          </div>
          <button type="button" class="icon-btn" id="view-toggle" data-t="wr_list" title="Toggle Grid / List view">List</button>
        </div>
      </div>

      <div class="cards-grid" id="w-grid">
        ${sahityaPosts.map(w => `
          <a href="./${w.id}/" class="entry-card tilt-card reveal-up" data-kind="${w.kind}" data-id="${w.id}" data-search="${esc((w.title + " " + (w.titleNe || "") + " " + w.excerpt + " " + (w.excerptNe || "") + " " + w.date + " " + w.kind).toLowerCase())}">
            <div class="entry-thumb"><img src="../assets/img/thumbs/${imgNameFor(w)}" alt="${esc(w.title)}" /></div>
            <div class="entry-body">
              <div class="entry-meta">
                <span class="kind-badge ${w.kind}" data-t="${kindKey[w.kind]}">${esc(kindLabel[w.kind] || w.kind)}</span>
                <span>${w.date}</span>
                <span>· ${w.readMinutes} min</span>
              </div>
              <h3 class="entry-title" data-ne="${esc(w.titleNe || w.title)}">${esc(w.title)}</h3>
              <p class="entry-excerpt" data-ne="${esc(w.excerptNe || w.excerpt)}">${esc(w.excerpt)}</p>
              <div class="entry-foot"><span data-t="wr_enter">Read →</span><span class="mono" style="font-size:0.7rem;color:var(--gold-bright);" data-bm-badge="${w.id}"></span></div>
            </div>
          </a>`).join("")}
      </div>
    </div>
  </section>`,
  extraScript: `<script>
  document.addEventListener("DOMContentLoaded", () => {
    const U = window.PR_UNIVERSE;
    let kind = "all", q = "", listMode = false;
    const saved = JSON.parse(localStorage.getItem("prlabs_bookmarks") || "[]");
    document.getElementById("saved-cnt").textContent = saved.length ? "(" + saved.length + ")" : "";
    const paintSaved = () => saved.forEach(id => { const el = document.querySelector(\`[data-bm-badge="\${id}"]\`); if (el) el.textContent = U.t("wr_saved_badge"); });
    paintSaved();
    window.addEventListener("prlabs:langchange", () => {
      paintSaved();
      document.getElementById("view-toggle").textContent = listMode ? U.t("wr_grid") : U.t("wr_list");
    });

    const apply = () => {
      document.querySelectorAll("#w-grid .entry-card").forEach(c => {
        const matchKind = kind === "all" || (kind === "saved" ? saved.includes(c.dataset.id) : c.dataset.kind === kind);
        const matchQ = !q || c.dataset.search.includes(q);
        c.style.display = (matchKind && matchQ) ? "" : "none";
      });
    };
    document.querySelectorAll("#w-filters .filter-btn").forEach(b => b.addEventListener("click", () => {
      kind = b.dataset.kind;
      document.querySelectorAll("#w-filters .filter-btn").forEach(x => x.classList.toggle("active", x === b));
      apply();
    }));
    document.getElementById("w-search").addEventListener("input", (e) => { q = e.target.value.trim().toLowerCase(); apply(); });
    document.getElementById("view-toggle").addEventListener("click", (e) => {
      listMode = !listMode;
      document.getElementById("w-grid").classList.toggle("list-view", listMode);
      e.target.textContent = listMode ? U.t("wr_grid") : U.t("wr_list");
    });
  });
  </script>`
});

buildReadingRoom({
  list: sahityaPosts,
  folder: "writings",
  activeNav: "writings",
  backKey: "rd_back",
  backLabel: "← Back to Sahitya",
  prevKey: "rd_prev",
  prevLabel: "← Previous Literary Work",
  nextKey: "rd_next",
  nextLabel: "Next Literary Work →",
  sectionName: "Sahitya",
  baseCrumbName: "Sahitya"
});

// ---------------------------------------------------------------------------
// 5. EXPERIMENT LAB (lab/index.html)
// ---------------------------------------------------------------------------
shell({
  file: "lab/index.html",
  title: "Experiment Lab — Nepali Transliteration, Quote Studio, BS–AD & Panchang | PR Chapagain Labs",
  desc: "Interactive Nepali browser tools: live Roman-to-Devanagari transliteration, custom-photo HD Quote Card PNG generator, Bikram Sambat BS–AD converter, and Panchang sky explorer.",
  keywords: "Nepali transliteration, Roman to Nepali Unicode, Nepali quote card maker, BS to AD converter, Bikram Sambat calendar, Nepali Panchang, PR Chapagain Labs",
  ogImg: "lab.jpg",
  active: "lab",
  jsonLd: [
    crumbJsonLd([["Home", "/"], ["Digital Workbench", "/lab/"]]),
    {
      "@type": "WebApplication",
      name: "PR Chapagain Digital Workbench",
      url: `${BASE_URL}/lab/`,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      author: { "@id": `${BASE_URL}/#person` },
      description: "Suite of browser-based Nepali tools: Roman-to-Devanagari transliteration, HD Quote Card PNG Studio, BS–AD Converter, and Panchang Explorer."
    }
  ],
  content: `
  <section class="realm-hero">
    <div class="realm-bg" aria-hidden="true">
      <img src="../assets/img/thumbs/lab.jpg" alt="Brass armillary sphere and acoustic wave" />
      <div class="realm-vignette"></div>
    </div>
    <div class="container">
      <span class="eyebrow" data-t="lb_eyebrow">Interactive Nepali Tools</span>
      <h1 class="realm-hero-title" data-t="lb_title">The Experiment Lab</h1>
      <p class="realm-hero-sub" data-t="lb_sub">Hands-on Nepali digital tools running 100% locally inside your browser — private, instantaneous, and built for both mobile and desktop.</p>
    </div>
  </section>

  <section class="realm-body">
    <div class="container">
      <div class="lab-tabs" role="tablist">
        <button type="button" class="filter-btn active" data-ltab="translit" data-t="lb_tab_tr">Nepali Transliteration</button>
        <button type="button" class="filter-btn" data-ltab="quote" data-t="lb_tab_quote">HD Quote Card Studio (PNG)</button>
        <button type="button" class="filter-btn" data-ltab="calendar" data-t="lb_tab_cal">BS ↔ AD &amp; Nepal Time</button>
        <button type="button" class="filter-btn" data-ltab="panchang" data-t="lb_tab_pan">Panchang &amp; Sky</button>
      </div>

      <div class="rack-panel lab-panel active" id="lp-translit">
        <div class="two-col">
          <div>
            <label class="field-label" for="tr-in"><span data-t="lb_tr_in">Romanized Nepali Input</span><span class="mono" style="font-weight:400;color:var(--text-muted);" id="tr-stats">0 words</span></label>
            <textarea id="tr-in" class="wb-textarea">namaste, pr chapagain labs ko naya sansar ma swagat cha.</textarea>
          </div>
          <div>
            <label class="field-label" for="tr-out"><span data-t="lb_tr_out">Devanagari Unicode Output</span></label>
            <textarea id="tr-out" class="wb-textarea wb-output" readonly></textarea>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.75rem;margin-top:1rem;">
          <div style="display:flex;flex-wrap:wrap;gap:0.4rem;">
            <button type="button" class="filter-btn" data-sample="namaste nepal, mero desh sundar cha." data-t="lb_sample_1">Namaste</button>
            <button type="button" class="filter-btn" data-sample="merobaja ra madal ramro cha." data-t="lb_sample_2">MeroBaja</button>
            <button type="button" class="filter-btn" data-sample="prabidhi ra sahitya ko naya prayog." data-t="lb_sample_3">Tech &amp; Poetry</button>
          </div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            <button type="button" class="btn btn-glass btn-sm" id="tr-clear" data-t="lb_tr_clear">Clear</button>
            <button type="button" class="btn btn-glass btn-sm" id="tr-dl" data-t="lb_tr_dl">Download .txt</button>
            <button type="button" class="btn btn-gold btn-sm" id="tr-copy" data-t="lb_tr_copy">Copy Output</button>
          </div>
        </div>
        <div class="phonetic-grid">
          <div class="phonetic-chip"><span>ka / kha</span><strong>क / ख</strong></div>
          <div class="phonetic-chip"><span>ga / gha</span><strong>ग / घ</strong></div>
          <div class="phonetic-chip"><span>cha / chha</span><strong>च / छ</strong></div>
          <div class="phonetic-chip"><span>Ta / Tha</span><strong>ट / ठ</strong></div>
          <div class="phonetic-chip"><span>ta / tha</span><strong>त / थ</strong></div>
          <div class="phonetic-chip"><span>dha / na</span><strong>ध / न</strong></div>
          <div class="phonetic-chip"><span>ksh / gya</span><strong>क्ष / ज्ञ</strong></div>
          <div class="phonetic-chip"><span>aa / ee / oo</span><strong>आ / ई / ऊ</strong></div>
        </div>
      </div>

      <div class="rack-panel lab-panel" id="lp-quote">
        <div class="two-col" style="align-items:center;">
          <div>
            <label class="field-label" for="q-txt"><span data-t="lb_q_label">Quote, Muktak, or Lyric</span></label>
            <textarea id="q-txt" class="wb-textarea" style="min-height:115px;">झरी पर्दा सधैं घर बार्नु पर्छ गरिबले,
कैयौं दिनरात भोकै टार्नु पर्छ गरिबले।</textarea>
            <label class="field-label" for="q-auth" style="margin-top:0.85rem;"><span data-t="lb_q_attr">Attribution</span></label>
            <input id="q-auth" class="wb-input" value="PR Chapagain · Muktak" />
            <div class="fx-card" style="margin-top:0.85rem;">
              <div class="field-label"><span data-t="lb_q_fs">Font Size</span><span class="mono" id="q-fs-val">46px</span></div>
              <input type="range" id="q-fs" min="30" max="66" value="46" />
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-top:0.85rem;">
              <button type="button" class="filter-btn active" data-qs="midnight" data-t="lb_qt_midnight">Midnight Gold</button>
              <button type="button" class="filter-btn" data-qs="teal" data-t="lb_qt_teal">Alpine Teal</button>
              <button type="button" class="filter-btn" data-qs="dusk" data-t="lb_qt_dusk">Himalayan Dusk</button>
              <button type="button" class="filter-btn" data-qs="paper" data-t="lb_qt_paper">Parchment</button>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-top:0.6rem;align-items:center;">
              <button type="button" class="filter-btn active" data-ratio="16x10" data-t="lb_qr_16x10">16:10</button>
              <button type="button" class="filter-btn" data-ratio="1x1" data-t="lb_qr_1x1">1:1 Square</button>
              <button type="button" class="filter-btn" data-ratio="4x5" data-t="lb_qr_4x5">4:5 Story</button>
              <label class="file-upload-label"><span data-t="lb_q_upload">+ Upload Photo</span> <input type="file" id="q-bg-upload" accept="image/*" /></label>
              <button type="button" class="filter-btn" id="q-bg-clear" style="display:none;" data-t="lb_q_remove">Remove Photo</button>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-top:0.65rem;">
              <button type="button" class="filter-btn" data-qpreset="0">Muktak #1</button>
              <button type="button" class="filter-btn" data-qpreset="1">Muktak #2</button>
              <button type="button" class="filter-btn" data-qpreset="2">Labs Motto</button>
            </div>
            <button type="button" class="btn btn-gold btn-sm" id="q-dl" style="margin-top:1.1rem;" data-t="lb_q_dl">Download HD PNG ↓</button>
          </div>
          <div><canvas id="quote-canvas"></canvas></div>
        </div>
      </div>

      <div class="rack-panel lab-panel" id="lp-calendar">
        <p class="mono" data-npt-clock style="color:var(--gold-bright);margin-top:0;">Loading…</p>
        <div class="two-col">
          <div>
            <label class="field-label" for="ad-in"><span data-t="lb_cal_ad2bs">AD → Bikram Sambat</span></label>
            <input type="date" id="ad-in" class="wb-input" min="1943-04-14" max="2034-04-13" style="margin-bottom:0.85rem;" />
            <div class="converted-result" id="ad-res"></div>
          </div>
          <div>
            <label class="field-label"><span data-t="lb_cal_bs2ad">Bikram Sambat → AD</span></label>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0.5rem;margin-bottom:0.85rem;">
              <select id="bs-y" class="wb-select"></select>
              <select id="bs-m" class="wb-select"></select>
              <input id="bs-d" type="number" class="wb-input" min="1" max="32" value="1" />
            </div>
            <div class="converted-result" id="bs-res"></div>
          </div>
        </div>
      </div>

      <div class="rack-panel lab-panel" id="lp-panchang">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.8rem;margin-bottom:1.25rem;">
          <div style="display:flex;align-items:center;gap:0.65rem;flex-wrap:wrap;">
            <label for="astro-date" style="font-size:0.86rem;font-weight:600;color:var(--text-secondary);" data-t="lb_pan_date">Date:</label>
            <input type="date" id="astro-date" class="wb-input" style="width:auto;" />
          </div>
          <span class="mono" style="font-size:0.72rem;color:var(--text-muted);" data-t="lb_pan_ref">Kathmandu · 27.72°N, 85.32°E · Approximate Ephemeris</span>
        </div>
        <div class="panchang-grid">
          <div class="moon-box" id="p-moon"></div>
          <div class="astro-tiles" id="p-tiles"></div>
        </div>
      </div>
    </div>
  </section>`,
  extraScript: `<script>
  document.addEventListener("DOMContentLoaded", () => {
    const T = window.PR_LAB_TOOLS, U = window.PR_UNIVERSE;
    const qs = new URLSearchParams(location.search);
    const showTab = (name) => {
      document.querySelectorAll("[data-ltab]").forEach(b => b.classList.toggle("active", b.dataset.ltab === name));
      document.querySelectorAll(".lab-panel").forEach(p => p.classList.toggle("active", p.id === "lp-" + name));
      if (name === "quote") drawQ();
      if (name === "panchang") drawAstro();
    };
    document.querySelectorAll("[data-ltab]").forEach(b => b.addEventListener("click", () => showTab(b.dataset.ltab)));

    const ti = document.getElementById("tr-in"), to = document.getElementById("tr-out"), ts = document.getElementById("tr-stats");
    const runTr = () => {
      const res = T.transliterateText(ti.value); to.value = res;
      const wc = res.trim() ? res.trim().split(/\\s+/).length : 0;
      ts.textContent = U.getLang() === "ne" ? T.toNepaliDigits(wc) + " शब्द · " + T.toNepaliDigits(res.length) + " अक्षर" : wc + " words · " + res.length + " chars";
    };
    ti.addEventListener("input", runTr); runTr();
    document.querySelectorAll("[data-sample]").forEach(b => b.addEventListener("click", () => { ti.value = b.dataset.sample; runTr(); }));
    document.getElementById("tr-clear").addEventListener("click", () => { ti.value = ""; runTr(); });
    document.getElementById("tr-copy").addEventListener("click", () => U.copyText(to.value, U.t("toast_tr_copied")));
    document.getElementById("tr-dl").addEventListener("click", () => {
      const blob = new Blob([to.value], { type: "text/plain;charset=utf-8" });
      const a = document.createElement("a"); a.download = "nepali-unicode.txt"; a.href = URL.createObjectURL(blob); a.click();
    });

    let qStyle = "midnight", ratio = "16x10", customBgImg = null, qFs = 46;
    const qc = document.getElementById("quote-canvas"), qt = document.getElementById("q-txt"), qa = document.getElementById("q-auth");
    if (qs.get("text")) qt.value = qs.get("text");
    const presets = [
      ["झरी पर्दा सधैं घर बार्नु पर्छ गरिबले,\\nकैयौं दिनरात भोकै टार्नु पर्छ गरिबले।", "PR Chapagain · Muktak"],
      ["थाहा छ साथ छोडी गयौ र पनि,\\nवरिपरि खोज्छ नजर बर्सौं भयो।", "PR Chapagain · Muktak"],
      ["A world of digital experiments.\\nA personal archive of ideas, projects, and creative explorations.", "PR Chapagain Labs"]
    ];
    const palettes = {
      midnight: ["#070b14","#161e2e","#f4f6fa","#e8ae48","#8fa2bb"],
      teal: ["#061417","#123236","#f0faf9","#3cc5b6","#8fbcb8"],
      dusk: ["#1b2434","#3e2d34","#fff8ee","#f2bd6b","#d9c8bb"],
      paper: ["#f6efe0","#e7d9be","#241c13","#9b5a07","#665441"]
    };
    const dims = { "16x10": [1280, 800], "1x1": [1080, 1080], "4x5": [1080, 1350] };
    function drawQ() {
      const [W, H] = dims[ratio]; qc.width = W; qc.height = H;
      const g = qc.getContext("2d");
      const [c1, c2, ink, acc, sub] = palettes[qStyle];
      if (customBgImg) {
        const sc = Math.max(W / customBgImg.width, H / customBgImg.height);
        const dw = customBgImg.width * sc, dh = customBgImg.height * sc;
        g.drawImage(customBgImg, (W - dw) / 2, (H - dh) / 2, dw, dh);
        g.fillStyle = "rgba(5,7,11,0.58)"; g.fillRect(0, 0, W, H);
      } else {
        const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, c1); gr.addColorStop(1, c2);
        g.fillStyle = gr; g.fillRect(0, 0, W, H);
      }
      g.strokeStyle = acc; g.globalAlpha = 0.42; g.lineWidth = 3; g.strokeRect(48, 48, W - 96, H - 96); g.globalAlpha = 1;
      g.fillStyle = acc; g.font = "700 100px Georgia, serif"; g.fillText("“", 88, 165);
      g.fillStyle = customBgImg ? "#f5f7fa" : ink; g.font = "600 " + qFs + "px 'Noto Serif Devanagari', Georgia, serif";
      const lines = [];
      for (const rl of (qt.value || "").split("\\n")) {
        let cur = "";
        for (const w of rl.split(/\\s+/)) {
          const test = cur ? cur + " " + w : w;
          if (g.measureText(test).width > W - 220) { lines.push(cur); cur = w; } else cur = test;
        }
        if (cur) lines.push(cur);
      }
      const lh = Math.round(qFs * 1.56); g.textAlign = "center";
      let y = (H - lines.length * lh) / 2 + qFs * 0.55;
      for (const l of lines.slice(0, 9)) { g.fillText(l, W / 2, y); y += lh; }
      g.fillStyle = acc; g.font = "600 26px 'Outfit', sans-serif"; g.fillText("— " + (qa.value || "PR Chapagain"), W / 2, H - 135);
      g.fillStyle = customBgImg ? "#cbd5e1" : sub; g.font = "500 18px 'JetBrains Mono', monospace"; g.fillText("PR Chapagain Labs", W / 2, H - 86);
      g.textAlign = "left";
    }
    qt.addEventListener("input", drawQ); qa.addEventListener("input", drawQ);
    document.getElementById("q-fs").addEventListener("input", (e) => { qFs = Number(e.target.value); document.getElementById("q-fs-val").textContent = qFs + "px"; drawQ(); });
    document.querySelectorAll("[data-qs]").forEach(b => b.addEventListener("click", () => { qStyle = b.dataset.qs; document.querySelectorAll("[data-qs]").forEach(x=>x.classList.toggle("active",x===b)); drawQ(); }));
    document.querySelectorAll("[data-ratio]").forEach(b => b.addEventListener("click", () => { ratio = b.dataset.ratio; document.querySelectorAll("[data-ratio]").forEach(x=>x.classList.toggle("active",x===b)); drawQ(); }));
    document.querySelectorAll("[data-qpreset]").forEach(b => b.addEventListener("click", () => { const p = presets[Number(b.dataset.qpreset)]; if (p) { qt.value = p[0]; qa.value = p[1]; drawQ(); } }));
    document.getElementById("q-bg-upload").addEventListener("change", (e) => {
      const file = e.target.files?.[0]; if (!file) return;
      const reader = new FileReader();
      reader.onload = () => { const im = new Image(); im.onload = () => { customBgImg = im; document.getElementById("q-bg-clear").style.display = ""; drawQ(); }; im.src = reader.result; };
      reader.readAsDataURL(file);
    });
    document.getElementById("q-bg-clear").addEventListener("click", (e) => { customBgImg = null; e.target.style.display = "none"; drawQ(); });
    document.getElementById("q-dl").addEventListener("click", () => { drawQ(); const a = document.createElement("a"); a.download = "pr-chapagain-labs-quote.png"; a.href = qc.toDataURL("image/png"); a.click(); U.toast(U.t("toast_q_dl")); });
    drawQ();

    const adIn = document.getElementById("ad-in"), adRes = document.getElementById("ad-res");
    const bsY = document.getElementById("bs-y"), bsM = document.getElementById("bs-m"), bsD = document.getElementById("bs-d"), bsRes = document.getElementById("bs-res");
    for (let y = 2000; y <= 2090; y++) bsY.add(new Option(y + " BS", y));
    T.BS_MONTHS_EN.forEach((m, i) => bsM.add(new Option((i+1) + ". " + m + " (" + T.BS_MONTHS_NE[i] + ")", i+1)));
    const updAd = () => { const [y,m,d] = adIn.value.split("-").map(Number); const b = T.adToBs(y,m,d); adRes.innerHTML = b ? \`<span class="big-date">\${b.monthNameNe} \${T.toNepaliDigits(b.day)}, \${T.toNepaliDigits(b.year)}</span><small>\${b.weekdayEn} · \${b.monthNameEn} \${b.day}, \${b.year} BS</small>\` : "Out of range"; };
    const updBs = () => { const a = T.bsToAd(Number(bsY.value), Number(bsM.value), Number(bsD.value)||1); bsRes.innerHTML = a ? \`<span class="big-date">\${a.iso}</span><small>\${a.weekdayEn} AD</small>\` : "Invalid date"; };
    const n = T.getNepalNow(), iso = \`\${n.getUTCFullYear()}-\${String(n.getUTCMonth()+1).padStart(2,"0")}-\${String(n.getUTCDate()).padStart(2,"0")}\`;
    adIn.value = iso; updAd();
    const tb = T.adToBs(n.getUTCFullYear(), n.getUTCMonth()+1, n.getUTCDate());
    if (tb) { bsY.value = tb.year; bsM.value = tb.month; bsD.value = tb.day; updBs(); }
    adIn.addEventListener("change", updAd); bsY.addEventListener("change", updBs); bsM.addEventListener("change", updBs); bsD.addEventListener("input", updBs);

    const aDate = document.getElementById("astro-date"); aDate.value = iso;
    function drawAstro() {
      const val = aDate.value;
      const dt = (!val || val === iso) ? new Date() : new Date(val + "T06:00:00Z");
      const p = T.computePanchang(dt);
      document.getElementById("p-moon").innerHTML = T.renderMoonSvg(p.elongation) + \`<strong style="font-family:var(--font-display);">\${p.phaseLabel}</strong><small style="color:var(--text-secondary);">\${p.illumination}% \${U.t("lb_pan_illum")}</small>\`;
      document.getElementById("p-tiles").innerHTML = \`
        <div class="astro-tile"><span>\${U.t("lb_pan_tithi")}</span><strong>\${p.tithiName}</strong><small>\${p.paksha}</small></div>
        <div class="astro-tile"><span>\${U.t("lb_pan_nak")}</span><strong>\${p.nakshatra}</strong><small>\${U.t("lb_pan_nak_sub")}</small></div>
        <div class="astro-tile"><span>\${U.t("lb_pan_rashi")}</span><strong>\${p.rashi.split(" ")[0]}</strong><small>\${p.rashi}</small></div>
        <div class="astro-tile"><span>\${U.t("lb_pan_sun")}</span><strong>\${p.sunrise} / \${p.sunset}</strong><small>\${U.t("lb_pan_sun_sub")}</small></div>
        <div class="astro-tile"><span>\${U.t("lb_pan_jd")}</span><strong class="mono">\${p.jd}</strong><small>Ayanamsha \${p.ayanamsha}°</small></div>
        <div class="astro-tile"><span>\${U.t("lb_pan_sid")}</span><strong class="mono">\${p.sunSid}° / \${p.moonSid}°</strong><small>\${U.t("lb_pan_sid_sub")}</small></div>
      \`;
    }
    aDate.addEventListener("change", drawAstro); drawAstro();
    window.addEventListener("prlabs:langchange", () => { runTr(); drawAstro(); });

    if (qs.get("tab")) showTab(qs.get("tab"));
  });
  </script>`
});

// ---------------------------------------------------------------------------
// 6. PROJECT VAULT (projects/index.html) & 9 DEDICATED PROJECT PAGES
// ---------------------------------------------------------------------------
shell({
  file: "projects/index.html",
  title: "Project Vault & GitHub Repositories | PR Chapagain Labs",
  desc: "Explore all PR Chapagain projects and open-source GitHub repositories: Nepali Madal VST, MeroBaja Pro, NepDate, HisabKitab, CV Maker, MeroTube, Sabda Sansar, and Smart Transliteration.",
  keywords: "PR Chapagain GitHub, prchapagain projects, advancedmadal, merobaja, cv-maker, merotube, nepali-smart-transliteration, sabda-sansar, nepali-barnamala, HisabKitab, NepDate",
  ogImg: "projects.jpg",
  active: "projects",
  jsonLd: [
    crumbJsonLd([["Home", "/"], ["Digital Experiments", "/projects/"]]),
    {
      "@type": "CollectionPage",
      name: "Digital Experiments & Open-Source Shelf — PR Chapagain Labs",
      url: `${BASE_URL}/projects/`,
      description: "Curated digital experiments, Nepali audio VST/AU plugins, and open-source GitHub builds by PR Chapagain.",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: [
          ...projects.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: p.title,
            url: `${BASE_URL}/projects/${p.id}/`
          })),
          ...githubRepos.map((r, i) => ({
            "@type": "ListItem",
            position: projects.length + i + 1,
            name: `GitHub: ${r.name}`,
            url: r.url
          }))
        ]
      }
    }
  ],
  content: `
  <section class="realm-hero">
    <div class="realm-bg" aria-hidden="true">
      <img src="../assets/img/thumbs/projects.jpg" alt="Basalt gallery overlooking Himalayan twilight" />
      <div class="realm-vignette"></div>
    </div>
    <div class="container">
      <span class="eyebrow" data-t="pv_eyebrow">Experiments &amp; Builds</span>
      <h1 class="realm-hero-title" data-t="pv_title">The Project Vault</h1>
      <p class="realm-hero-sub" data-t="pv_sub">9 curated experiments preserved on brass plinths — click any project to enter its dedicated showcase page.</p>
    </div>
  </section>

  <section class="realm-body">
    <div class="container">
      <div class="stats-strip">
        <div class="stats-group">
          <div class="stat"><strong id="gh-repos">${githubRepos.length}</strong><span data-t="pv_repos">Public Repos</span></div>
          <div class="stat"><strong id="gh-stars">${githubRepos.reduce((a, b) => a + b.stars, 0)}</strong><span data-t="pv_stars">Stars</span></div>
          <div class="stat"><strong id="gh-forks">${githubRepos.reduce((a, b) => a + b.forks, 0)}</strong><span data-t="pv_forks">Forks</span></div>
        </div>
        <div class="lang-bar-wrap">
          <div class="lang-bar-track">
            <div style="width:45%;background:#e8ae48;" title="Web / JS"></div>
            <div style="width:22%;background:#3cc5b6;" title="Audio DSP"></div>
            <div style="width:18%;background:#50bfff;" title="TypeScript"></div>
            <div style="width:15%;background:#a8b3c4;" title="Other"></div>
          </div>
          <div class="lang-bar-legend">
            <span><i class="lang-dot" style="background:#e8ae48;"></i>JS / Web</span>
            <span><i class="lang-dot" style="background:#3cc5b6;"></i>Audio DSP</span>
            <span><i class="lang-dot" style="background:#50bfff;"></i>TypeScript</span>
            <span class="mono" id="gh-state" style="color:var(--teal);" data-t="pv_cached">Cached</span>
          </div>
        </div>
      </div>

      <div class="toolbar">
        <div class="filter-bar" id="p-filters">
          <button type="button" class="filter-btn active" data-cat="all" data-t="pv_all">All (${projects.length})</button>
          <button type="button" class="filter-btn" data-cat="audio" data-t="pv_audio">Audio VST</button>
          <button type="button" class="filter-btn" data-cat="tools" data-t="pv_tools">Tools &amp; Finance</button>
          <button type="button" class="filter-btn" data-cat="web" data-t="pv_web">Apps &amp; Media</button>
        </div>
        <a href="https://github.com/prchapagain?tab=repositories" target="_blank" rel="noopener noreferrer" class="btn btn-glass btn-sm" data-t="pv_gh_open_profile">Open GitHub Profile ↗</a>
      </div>

      <div class="cards-grid" id="p-grid">
        ${projects.map(p => {
          const liveHref = p.live ? (p.live.startsWith("/") ? ".." + p.live : p.live) : "";
          const liveExt = /^https?:/.test(liveHref);
          return `
          <article class="entry-card tilt-card reveal-up" data-cat="${p.cat}">
            <a href="./${p.id}/" class="entry-thumb entry-thumb-link"><img src="../assets/img/thumbs/${p.img}" alt="${esc(p.title)}" /></a>
            <div class="entry-body">
              <div class="entry-meta">
                <span class="kind-badge ${p.cat === "audio" ? "" : "story"}">${p.cat}</span>
                <span>${p.year} · ${esc(p.tech)}</span>
              </div>
              <h3 class="entry-title"><a href="./${p.id}/" data-ne="${esc(p.titleNe)}">${esc(p.title)}</a></h3>
              <p class="entry-excerpt" data-ne="${esc(p.descNe)}">${esc(p.desc)}</p>
              <div class="entry-actions">
                <a href="./${p.id}/" class="card-action primary" data-t="pv_view">Showcase →</a>
                ${p.repo ? `<a href="https://github.com/prchapagain/${p.repo}" target="_blank" rel="noopener noreferrer" class="card-action" data-t="pv_gh_btn">GitHub ↗</a>` : ""}
                ${liveHref ? `<a href="${liveHref}" ${liveExt ? 'target="_blank" rel="noopener noreferrer"' : ""} class="card-action" data-t="pv_live_btn">Live ↗</a>` : ""}
                <span class="entry-repo-meta" data-meta-repo="${p.repo}">${p.repo ? `★ ${p.stars} · ⑂ ${p.forks}` : `<span data-t="pv_featured">Featured</span>`}</span>
              </div>
            </div>
          </article>`;
        }).join("")}
      </div>

      <div class="gh-dir-section reveal-up" id="github-directory">
        <div class="gh-dir-head">
          <div>
            <span class="eyebrow" style="margin-bottom:0.2rem;" data-t="pv_gh_kicker">Complete Open-Source Index</span>
            <h2 data-t="pv_gh_title">All GitHub Repositories</h2>
            <p data-t="pv_gh_sub">Every public repository under @prchapagain — directly linked with live demos and auto-synced from the GitHub API.</p>
          </div>
          <a href="https://github.com/prchapagain" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">github.com/prchapagain ↗</a>
        </div>
        <div class="gh-dir-grid" id="gh-dir-grid">
          ${githubRepos.map(r => `
            <article class="gh-repo-card" data-gh-card="${r.name}">
              <div class="gh-repo-top">
                <a class="gh-repo-name" href="${r.url}" target="_blank" rel="noopener noreferrer">${esc(r.name)}</a>
                <span class="gh-badge ${r.fork ? "" : "orig"}" data-t="${r.fork ? "pv_gh_fork" : "pv_gh_orig"}">${r.fork ? "Fork" : "Original"}</span>
              </div>
              <p class="gh-repo-desc">${esc(r.desc)}</p>
              ${r.topics.length ? `<div class="gh-topic-row">${r.topics.slice(0, 4).map(tp => `<span class="gh-topic">${esc(tp)}</span>`).join("")}</div>` : ""}
              <div class="gh-repo-foot">
                <span class="gh-repo-meta">
                  <span><i class="lang-dot" style="background:${r.langColor};"></i>${esc(r.language)}</span>
                  <span data-gh-stats="${r.name}">★ ${r.stars} · ⑂ ${r.forks}</span>
                </span>
                <span class="gh-repo-links">
                  ${r.homepage ? `<a href="${r.homepage}" target="_blank" rel="noopener noreferrer" class="card-action" data-t="pv_gh_live">Live Demo ↗</a>` : ""}
                  <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="card-action primary" data-t="pv_gh_repo">Repository ↗</a>
                </span>
              </div>
            </article>`).join("")}
        </div>
      </div>
    </div>
  </section>`,
  extraScript: `<script>
  document.addEventListener("DOMContentLoaded", async () => {
    const U = window.PR_UNIVERSE;
    const LANG_COLORS = { JavaScript: "#e8ae48", TypeScript: "#50bfff", HTML: "#e06c75", CSS: "#6ea8fe", Shell: "#3cc5b6", Python: "#4e9a06", "C++": "#3cc5b6" };
    document.querySelectorAll("#p-filters .filter-btn").forEach(b => b.addEventListener("click", () => {
      const cat = b.dataset.cat;
      document.querySelectorAll("#p-filters .filter-btn").forEach(x => x.classList.toggle("active", x === b));
      document.querySelectorAll("#p-grid .entry-card").forEach(c => { c.style.display = (cat === "all" || c.dataset.cat === cat) ? "" : "none"; });
    }));
    try {
      const r = await fetch("https://api.github.com/users/prchapagain/repos?per_page=100&type=owner&sort=updated");
      if (!r.ok) return;
      const repos = await r.json();
      if (!Array.isArray(repos) || !repos.length) return;
      document.getElementById("gh-repos").textContent = repos.length;
      document.getElementById("gh-stars").textContent = repos.reduce((a, b) => a + (b.stargazers_count || 0), 0);
      document.getElementById("gh-forks").textContent = repos.reduce((a, b) => a + (b.forks_count || 0), 0);
      const stEl = document.getElementById("gh-state");
      if (stEl) stEl.textContent = U.t("pv_live");
      const dir = document.getElementById("gh-dir-grid");
      repos.forEach(rp => {
        const metaEl = document.querySelector(\`[data-meta-repo="\${rp.name}"]\`);
        if (metaEl) metaEl.textContent = \`★ \${rp.stargazers_count || 0} · ⑂ \${rp.forks_count || 0}\`;
        const statsEl = document.querySelector(\`[data-gh-stats="\${rp.name}"]\`);
        if (statsEl) statsEl.textContent = \`★ \${rp.stargazers_count || 0} · ⑂ \${rp.forks_count || 0}\`;
        if (dir && !dir.querySelector(\`[data-gh-card="\${rp.name}"]\`)) {
          const lang = rp.language || "Open Source";
          const color = LANG_COLORS[lang] || "#a8b3c4";
          const topics = Array.isArray(rp.topics) ? rp.topics.slice(0, 4) : [];
          const home = rp.homepage && /^https?:/.test(rp.homepage) ? rp.homepage : "";
          const card = document.createElement("article");
          card.className = "gh-repo-card";
          card.dataset.ghCard = rp.name;
          card.innerHTML = \`
            <div class="gh-repo-top">
              <a class="gh-repo-name" href="\${U.esc(rp.html_url)}" target="_blank" rel="noopener noreferrer">\${U.esc(rp.name)}</a>
              <span class="gh-badge \${rp.fork ? "" : "orig"}">\${rp.fork ? U.t("pv_gh_fork") : U.t("pv_gh_orig")}</span>
            </div>
            <p class="gh-repo-desc">\${U.esc(rp.description || "Open-source repository by PR Chapagain.")}</p>
            \${topics.length ? \`<div class="gh-topic-row">\${topics.map(t => \`<span class="gh-topic">\${U.esc(t)}</span>\`).join("")}</div>\` : ""}
            <div class="gh-repo-foot">
              <span class="gh-repo-meta">
                <span><i class="lang-dot" style="background:\${color};"></i>\${U.esc(lang)}</span>
                <span>★ \${rp.stargazers_count || 0} · ⑂ \${rp.forks_count || 0}</span>
              </span>
              <span class="gh-repo-links">
                \${home ? \`<a href="\${U.esc(home)}" target="_blank" rel="noopener noreferrer" class="card-action">\${U.t("pv_gh_live")}</a>\` : ""}
                <a href="\${U.esc(rp.html_url)}" target="_blank" rel="noopener noreferrer" class="card-action primary">\${U.t("pv_gh_repo")}</a>
              </span>
            </div>\`;
          dir.appendChild(card);
        }
      });
    } catch {}
  });
  </script>`
});

projects.forEach((p, idx) => {
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  const liveHref = p.live ? (p.live.startsWith("/") ? "../.." + p.live : p.live) : "";
  const srcHref = p.url.startsWith("./") ? "../.." + p.url.slice(1) : p.url;
  const isExt = /^https?:/.test(liveHref);
  const isSrcExt = /^https?:/.test(srcHref);
  const ghRepoUrl = p.repo ? `https://github.com/prchapagain/${p.repo}` : "";

  shell({
    file: `projects/${p.id}/index.html`,
    title: `${p.title} — Project Vault | PR Chapagain Labs`,
    desc: p.desc,
    keywords: `${p.title}, ${p.stack.join(", ")}, PR Chapagain, ${p.repo || "project"}, PR Chapagain Labs`,
    ogImg: p.img,
    active: "projects",
    jsonLd: [
      crumbJsonLd([["Home", "/"], ["Project Vault", "/projects/"], [p.title, `/projects/${p.id}/`]]),
      {
        "@type": "SoftwareApplication",
        name: p.title,
        description: p.desc,
        url: `${BASE_URL}/projects/${p.id}/`,
        applicationCategory: p.cat === "audio" ? "MultimediaApplication" : "UtilitiesApplication",
        operatingSystem: p.cat === "audio" ? "macOS, Windows, Web" : "Web, Cross-Platform",
        author: { "@id": `${BASE_URL}/#person` },
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        ...(ghRepoUrl ? { codeRepository: ghRepoUrl } : {})
      }
    ],
    content: `
    <section class="post-hero">
      <img class="post-hero-img" src="../../assets/img/thumbs/${p.img}" alt="${esc(p.title)}" />
      <div class="post-hero-grad"></div>
      <div class="container post-hero-inner">
        <a href="../" class="mono" style="font-size:0.76rem;color:var(--gold-bright);letter-spacing:0.1em;text-transform:uppercase;" data-t="pd_back">← Back to Project Vault</a>
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.65rem;margin-top:0.85rem;">
          <span class="kind-badge ${p.cat === "audio" ? "" : "story"}">${p.cat}</span>
          <span class="mono" style="font-size:0.76rem;color:rgba(244,246,250,0.82);">${p.year} · ${esc(p.tech)}</span>
        </div>
        <h1 class="post-title" data-ne="${esc(p.titleNe)}">${esc(p.title)}</h1>
      </div>
    </section>

    <section class="realm-body">
      <div class="container">
        <div class="project-detail-grid">
          <div class="rack-panel" style="margin:0;">
            <span class="eyebrow" style="margin-bottom:0.25rem;" data-t="pd_overview">Overview</span>
            <h2 style="margin:0 0 1rem;font-family:var(--font-display);font-size:1.55rem;"><span data-t="pd_about">About</span> <span data-ne="${esc(p.titleNe)}">${esc(p.title)}</span></h2>
            ${p.longDesc.map((txt, i) => `<p style="color:var(--text-secondary);line-height:1.78;margin:0 0 1rem;" data-ne="${esc(p.longDescNe[i] || txt)}">${esc(txt)}</p>`).join("")}
            <h3 style="margin:1.6rem 0 0.5rem;font-family:var(--font-display);font-size:1.1rem;" data-t="pd_highlights">Key Highlights</h3>
            <ul class="highlight-list">
              ${p.highlights.map((h, i) => `<li data-ne="${esc(p.highlightsNe[i] || h)}">${esc(h)}</li>`).join("")}
            </ul>
          </div>

          <div class="rack-panel" style="margin:0;">
            <span class="eyebrow" style="margin-bottom:0.25rem;" data-t="pd_stack">Stack &amp; Links</span>
            <div class="tech-pills">
              ${p.stack.map(st => `<span class="tech-pill">${esc(st)}</span>`).join("")}
            </div>
            <div style="display:flex;flex-direction:column;gap:0.6rem;margin-top:1.5rem;">
              ${liveHref ? `<a href="${liveHref}" ${isExt ? 'target="_blank" rel="noopener noreferrer"' : ""} class="btn btn-gold" style="width:100%;" data-t="${isExt ? "pd_open_live" : "pd_launch"}">${isExt ? "Open Live App ↗" : "Launch Experience →"}</a>` : ""}
              ${ghRepoUrl ? `<a href="${ghRepoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-glass" style="width:100%;" data-t="pd_source">View Source / Reference ↗</a>` : `<a href="${srcHref}" ${isSrcExt ? 'target="_blank" rel="noopener noreferrer"' : ""} class="btn btn-glass" style="width:100%;" data-t="${isSrcExt ? "pd_source" : "pd_docs"}">${isSrcExt ? "View Source / Reference ↗" : "Open Documentation →"}</a>`}
              ${p.essay ? `<a href="../../blog/${p.essay}/" class="btn btn-glass" style="width:100%;" data-t="pd_essay">Read Full Essay →</a>` : ""}
            </div>
            <div class="exp-share-row" aria-label="Share this experiment">
              <button type="button" class="tool-pill" data-exp-share="wa" data-t="rd_wa">WhatsApp</button>
              <button type="button" class="tool-pill" data-exp-share="fb" data-t="rd_fb">Facebook</button>
              <button type="button" class="tool-pill" data-exp-share="tg" data-t="rd_tg">Telegram</button>
              <button type="button" class="tool-pill" data-exp-share="copy" data-t="rd_link">Link</button>
            </div>
          </div>
        </div>

        ${p.id === "madal-vst" ? madalMiniHtml("../../") : ""}
        <div class="prev-next-grid" style="margin-top:2.25rem;">
          <a href="../${prev.id}/" class="pn-card">
            <img src="../../assets/img/thumbs/${prev.img}" alt="${esc(prev.title)}" />
            <span data-t="pd_prev">← Previous Experiment</span>
            <strong data-ne="${esc(prev.titleNe)}">${esc(prev.title)}</strong>
          </a>
          <a href="../${next.id}/" class="pn-card" style="text-align:right;align-items:flex-end;">
            <img src="../../assets/img/thumbs/${next.img}" alt="${esc(next.title)}" />
            <span data-t="pd_next">Next Experiment →</span>
            <strong data-ne="${esc(next.titleNe)}">${esc(next.title)}</strong>
          </a>
        </div>
      </div>
    </section>`,
    extraScript: `<script>
    document.addEventListener("DOMContentLoaded", () => {
      const U = window.PR_UNIVERSE;
      const title = ${JSON.stringify(p.title)};
      ${p.id === "madal-vst" ? MADAL_MINI_SCRIPT : ""}
      document.querySelectorAll("[data-exp-share]").forEach(btn => btn.addEventListener("click", () => {
        const k = btn.dataset.expShare;
        const url = window.location.href;
        if (k === "wa") window.open("https://wa.me/?text=" + encodeURIComponent(title + " — " + url), "_blank", "noopener");
        else if (k === "fb") window.open("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url), "_blank", "noopener");
        else if (k === "tg") window.open("https://t.me/share/url?url=" + encodeURIComponent(url) + "&text=" + encodeURIComponent(title), "_blank", "noopener");
        else U.copyText(url, U.t("toast_link_copied"));
      }));
    });
    </script>`
  });
});

// ---------------------------------------------------------------------------
// 7. THE CREATOR (about/index.html)
// ---------------------------------------------------------------------------
shell({
  file: "about/index.html",
  title: "Author’s Note — PR Chapagain | Writer & Digital Experimenter",
  desc: "Personal note, creative timeline, and crafts of PR Chapagain — Nepali writer, folk instrument creator, and digital experimenter.",
  keywords: "About PR Chapagain, PR Chapagain writer, Nepali story writer, folk VST creator, digital experimenter",
  ogImg: "about.jpg",
  active: "about",
  jsonLd: [
    crumbJsonLd([["Home", "/"], ["Author’s Note", "/about/"]]),
    {
      "@type": "ProfilePage",
      url: `${BASE_URL}/about/`,
      name: "Author’s Note — PR Chapagain",
      mainEntity: PERSON_LD
    }
  ],
  content: `
  <section class="realm-hero">
    <div class="realm-bg" aria-hidden="true">
      <img src="../assets/img/thumbs/about.jpg" alt="Twilight desk overlooking Himalayan ridges" />
      <div class="realm-vignette"></div>
    </div>
    <div class="container">
      <span class="eyebrow" data-t="ab_eyebrow">Author’s Note</span>
      <h1 class="realm-hero-title">PR Chapagain</h1>
      <p class="realm-hero-sub" data-t="ab_sub">A writer of Nepali stories &amp; poems who also digitizes folk instruments and builds small digital tools.</p>
    </div>
  </section>

  <section class="realm-body">
    <div class="container">
      <div class="two-col" style="align-items:start;">
        <div class="rack-panel">
          <div style="display:flex;align-items:center;gap:1.1rem;margin-bottom:1.25rem;">
            <img src="../assets/img/prlab/avatar.jpg" alt="PR Chapagain" style="width:76px;height:76px;border-radius:18px;border:2px solid var(--gold);" />
            <div>
              <h2 style="margin:0;font-family:var(--font-display);font-size:1.45rem;">PR Chapagain</h2>
              <span class="mono" style="font-size:0.78rem;color:var(--gold-bright);">@prchapagain · prchapagain.com.np</span>
            </div>
          </div>
          <p style="font-family:var(--font-literary);font-size:1.16rem;line-height:1.85;color:var(--text-secondary);" data-t="ab_bio">This is not a portfolio or a company page — it is my personal desk on the internet. Some nights I write a story, poem, or muktak. Other nights I tinker with folk percussion plugins, Bikram Sambat calendars, or tiny tools that make Nepali easier to read and type. PR Chapagain Labs keeps all those curiosities in one quiet place.</p>

          <div class="craft-grid">
            <div class="craft-card">
              <small data-t="craft_1_k">WORDS &amp; MEMORY</small>
              <h3 data-t="craft_1_t">Stories, Poetry &amp; Muktak</h3>
              <p data-t="craft_1_p">Quiet reflections, rural memories, and contemporary Nepali verse kept in atmospheric reading rooms.</p>
            </div>
            <div class="craft-card">
              <small data-t="craft_2_k">SOUND &amp; RHYTHM</small>
              <h3 data-t="craft_2_t">Folk Instruments &amp; VST</h3>
              <p data-t="craft_2_p">Preserving traditional Madal and Eastern tones through playable browser synths and desktop plugins.</p>
            </div>
            <div class="craft-card">
              <small data-t="craft_3_k">CURIOSITY &amp; CODE</small>
              <h3 data-t="craft_3_t">Small Digital Tools</h3>
              <p data-t="craft_3_p">Practical Nepali utilities — calendars, transliteration, local-first finance, and open-source experiments.</p>
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:0.65rem;margin-top:1.35rem;">
            <a href="../contact/" class="btn btn-gold btn-sm" data-t="ab_cta1">Write a Letter →</a>
            <a href="../projects/" class="btn btn-glass btn-sm" data-t="ab_cta2">Explore Experiments</a>
            <a href="https://github.com/prchapagain" target="_blank" rel="noopener noreferrer" class="btn btn-glass btn-sm">GitHub ↗</a>
          </div>
        </div>

        <div class="rack-panel">
          <span class="eyebrow" style="margin-bottom:0.25rem;" data-t="tl_kicker">Notebook Timeline</span>
          <h2 style="margin:0;font-family:var(--font-display);font-size:1.5rem;" data-t="tl_title">Words &amp; Experiments Over Time</h2>
          <div class="timeline">
            <div class="tl-item"><span class="tl-year">2023</span><h3 data-t="tl1_t">Sahitya Archive &amp; MeroTube</h3><p data-t="tl1_p">Published Nepali stories, poems, muktaks, and launched HTML5 streaming tools for Nepali FM &amp; TV channels.</p></div>
            <div class="tl-item"><span class="tl-year">2024 · EARLY</span><h3 data-t="tl2_t">Nepali Madal VST &amp; MeroBaja Pro</h3><p data-t="tl2_p">Digitized traditional Himalayan percussion and Eastern instruments into VST/AU studio plugins.</p></div>
            <div class="tl-item"><span class="tl-year">2024 · MID</span><h3 data-t="tl3_t">CV Maker &amp; PR Sabda Sansar</h3><p data-t="tl3_p">Built privacy-first browser resume tooling and cultural Bikram Sambat daily quote experiences.</p></div>
            <div class="tl-item"><span class="tl-year">2025 – 2026</span><h3 data-t="tl4_t">Smart Transliteration, HisabKitab &amp; Labs</h3><p data-t="tl4_p">Launched real-time Roman-to-Devanagari typing, local-first expense tracking, and unified every creation inside PR Chapagain Labs.</p></div>
          </div>
        </div>
      </div>
    </div>
  </section>`
});

// ---------------------------------------------------------------------------
// 8. LETTERS & SIGNAL (contact/index.html)
// ---------------------------------------------------------------------------
shell({
  file: "contact/index.html",
  title: "Letters & Signal — Contact PR Chapagain | PR Chapagain Labs",
  desc: "Write a letter or send a message to PR Chapagain via email, WhatsApp, Telegram, GitHub, Facebook, or Instagram.",
  keywords: "Contact PR Chapagain, PR Chapagain email, PR Chapagain WhatsApp, PR Chapagain Telegram, PR Chapagain GitHub",
  ogImg: "contact.jpg",
  active: "contact",
  jsonLd: [
    crumbJsonLd([["Home", "/"], ["Letters & Signal", "/contact/"]]),
    {
      "@type": "ContactPage",
      url: `${BASE_URL}/contact/`,
      name: "Letters & Signal — PR Chapagain",
      mainEntity: PERSON_LD
    }
  ],
  content: `
  <section class="realm-hero">
    <div class="realm-bg" aria-hidden="true">
      <img src="../assets/img/thumbs/contact.jpg" alt="Midnight observatory desk overlooking starry sky" />
      <div class="realm-vignette"></div>
    </div>
    <div class="container">
      <span class="eyebrow" data-t="ct_eyebrow">Write a Letter</span>
      <h1 class="realm-hero-title" data-t="ct_title">Signal Chamber</h1>
      <p class="realm-hero-sub" data-t="ct_sub">Have an idea, music collaboration, or want to talk about code, stories, or Nepali culture? Send a transmission — I read everything.</p>
    </div>
  </section>

  <section class="realm-body">
    <div class="container">
      <div class="two-col" style="align-items:start;">
        <div class="rack-panel">
          <h2 style="margin:0 0 1rem;font-family:var(--font-display);" data-t="ct_compose">Compose Direct Signal</h2>
          <div class="ct-tabs" role="tablist">
            <button type="button" class="ct-tab active" data-ct-tab="email" role="tab" aria-selected="true" data-t="ct_tab_email">Send Email</button>
            <button type="button" class="ct-tab" data-ct-tab="instant" role="tab" aria-selected="false" data-t="ct_tab_instant">WhatsApp / Telegram</button>
          </div>

          <form id="contact-form" class="ct-pane active" data-ct-pane="email" action="https://formspree.io/f/xkoqrdod" method="POST">
            <input type="hidden" name="_subject" value="New message from prchapagain.com.np" />
            <input type="text" name="_honey" style="display:none;" tabindex="-1" autocomplete="off" />
            <label class="field-label" for="f-name"><span data-t="ct_name">Your Name</span></label>
            <input id="f-name" name="name" required class="wb-input" data-tp="ct_name_ph" placeholder="e.g. Aarav" style="margin-bottom:0.85rem;" />
            <label class="field-label" for="f-email"><span data-t="ct_email">Email Address</span></label>
            <input id="f-email" name="email" type="email" required class="wb-input" data-tp="ct_email_ph" placeholder="you@example.com" style="margin-bottom:0.85rem;" />
            <label class="field-label" for="f-msg"><span data-t="ct_msg">Message</span></label>
            <textarea id="f-msg" name="message" required class="wb-textarea" data-tp="ct_msg_ph" placeholder="Say hello, share feedback, or propose an experiment…" style="margin-bottom:1.1rem;"></textarea>
            <button type="submit" id="f-submit" class="btn btn-gold btn-sm" data-t="ct_send_email">Send Email Signal →</button>
            <div id="f-status" class="form-status" role="status" aria-live="polite"></div>
          </form>

          <div class="ct-pane" data-ct-pane="instant">
            <label class="field-label" for="c-name"><span data-t="ct_name">Your Name</span></label>
            <input id="c-name" class="wb-input" data-tp="ct_name_ph" placeholder="e.g. Aarav" style="margin-bottom:0.9rem;" />
            <label class="field-label" for="c-msg"><span data-t="ct_msg">Message</span></label>
            <textarea id="c-msg" class="wb-textarea" data-tp="ct_msg_ph" placeholder="Say hello, share feedback, or propose an experiment…" style="margin-bottom:1.1rem;"></textarea>
            <div style="display:flex;flex-wrap:wrap;gap:0.6rem;">
              <button type="button" class="btn btn-gold btn-sm" id="c-wa" data-t="ct_wa">Send via WhatsApp ↗</button>
              <button type="button" class="btn btn-glass btn-sm" id="c-tg" data-t="ct_tg">Open Telegram ↗</button>
              <button type="button" class="btn btn-glass btn-sm" id="c-copy" data-t="ct_copy">Copy Message</button>
            </div>
          </div>
        </div>

        <div class="channel-grid">
          <a class="channel-card tilt-card" href="https://github.com/prchapagain" target="_blank" rel="noopener noreferrer"><small data-t="ch_code">CODE</small><strong>GitHub ↗</strong><p style="margin:0.25rem 0 0;font-size:0.84rem;color:var(--text-secondary);">@prchapagain</p></a>
          <a class="channel-card tilt-card" href="https://t.me/prchapagain" target="_blank" rel="noopener noreferrer"><small data-t="ch_direct">DIRECT</small><strong>Telegram ↗</strong><p style="margin:0.25rem 0 0;font-size:0.84rem;color:var(--text-secondary);">t.me/prchapagain</p></a>
          <a class="channel-card tilt-card" href="https://wa.me/9779817417650" target="_blank" rel="noopener noreferrer"><small data-t="ch_instant">INSTANT</small><strong>WhatsApp ↗</strong><p style="margin:0.25rem 0 0;font-size:0.84rem;color:var(--text-secondary);">Direct Chat</p></a>
          <a class="channel-card tilt-card" href="https://www.instagram.com/prchapagain_/" target="_blank" rel="noopener noreferrer"><small data-t="ch_visual">VISUAL</small><strong>Instagram ↗</strong><p style="margin:0.25rem 0 0;font-size:0.84rem;color:var(--text-secondary);">@prchapagain_</p></a>
          <a class="channel-card tilt-card" href="https://www.facebook.com/prchapagain/" target="_blank" rel="noopener noreferrer"><small data-t="ch_social">SOCIAL</small><strong>Facebook ↗</strong><p style="margin:0.25rem 0 0;font-size:0.84rem;color:var(--text-secondary);">/prchapagain</p></a>
          <a class="channel-card tilt-card" href="mailto:pharshucg@gmail.com"><small data-t="ch_email">EMAIL</small><strong>Email ↗</strong><p style="margin:0.25rem 0 0;font-size:0.84rem;color:var(--text-secondary);">pharshucg@gmail.com</p></a>
        </div>
      </div>
    </div>
  </section>`,
  extraScript: `<script>
  document.addEventListener("DOMContentLoaded", () => {
    const U = window.PR_UNIVERSE;
    document.querySelectorAll("[data-ct-tab]").forEach(btn => btn.addEventListener("click", () => {
      const target = btn.dataset.ctTab;
      document.querySelectorAll("[data-ct-tab]").forEach(b => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      document.querySelectorAll("[data-ct-pane]").forEach(p => p.classList.toggle("active", p.dataset.ctPane === target));
    }));

    const form = document.getElementById("contact-form");
    form?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const btn = document.getElementById("f-submit");
      const status = document.getElementById("f-status");
      btn.disabled = true;
      btn.textContent = U.t("ct_sending");
      status.className = "form-status";
      status.textContent = "";
      try {
        const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error("fail");
        status.className = "form-status success";
        status.textContent = U.t("ct_sent_ok");
        form.reset();
      } catch {
        status.className = "form-status error";
        status.textContent = U.t("ct_sent_err");
      } finally {
        btn.disabled = false;
        btn.textContent = U.t("ct_send_email");
      }
    });

    const buildMsg = () => {
      const n = document.getElementById("c-name").value.trim() || "Visitor";
      const m = document.getElementById("c-msg").value.trim() || "Hello PR Chapagain!";
      return "Hi PR Chapagain, I'm " + n + ": " + m;
    };
    document.getElementById("c-wa").addEventListener("click", () => {
      window.open("https://wa.me/9779817417650?text=" + encodeURIComponent(buildMsg()), "_blank", "noopener");
    });
    document.getElementById("c-tg").addEventListener("click", () => {
      U.copyText(buildMsg(), U.t("toast_tg_copied"));
      window.open("https://t.me/prchapagain", "_blank", "noopener");
    });
    document.getElementById("c-copy").addEventListener("click", () => U.copyText(buildMsg(), U.t("toast_msg_copied")));
  });
  </script>`
});

// ---------------------------------------------------------------------------
// 9. 404, Alias Redirects, sitemap.xml & robots.txt
// ---------------------------------------------------------------------------
shell({
  file: "404.html",
  title: "Lost in Space — 404 | PR Chapagain Labs",
  desc: "Return to the PR Chapagain Labs Gateway.",
  active: "home",
  noindex: true,
  content: `<section class="gateway"><div class="realm-bg"><img src="./assets/img/thumbs/gateway.jpg" alt="" /><div class="realm-vignette"></div></div><div class="container gateway-center"><span class="eyebrow" data-t="nf_eyebrow">Signal Lost · 404</span><h1 class="gateway-title" data-t="nf_title">Drifted off map</h1><p class="gateway-tagline" data-t="nf_sub">This coordinate doesn't exist in PR Chapagain Labs.</p><a href="./" class="btn btn-gold" data-t="nf_cta">Return to Gateway →</a></div></section>`
});

const aliases = [
  ["en.html", "./"], ["en/index.html", "../"], ["ne.html", "./"], ["ne/index.html", "../"],
  ["about.html", "./about/"], ["projects.html", "./projects/"], ["contact.html", "./contact/"],
  ["blog.html", "./blog/"], ...blogPosts.map(b => [`writings/${b.id}/index.html`, `../../blog/${b.id}/`]),
  ["search.html", "./writings/"], ["search/index.html", "../writings/"],
  ["archives.html", "./writings/"], ["archives/index.html", "../writings/"],
  ["post-list.html", "./writings/"], ["post-list/index.html", "../writings/"],
  ["links.html", "./contact/"], ["links/index.html", "../contact/"],
  ["sitemap.html", "./"], ["sitemap/index.html", "../"]
];
for (const [f, dest] of aliases) {
  fs.mkdirSync(path.dirname(f), { recursive: true });
  const canonDest = dest.startsWith("../") ? `${BASE_URL}/${dest.slice(3)}` : `${BASE_URL}/${dest.slice(2)}`;
  fs.writeFileSync(f, `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex, follow"><link rel="canonical" href="${canonDest}"><meta http-equiv="refresh" content="0;url=${dest}"><title>Redirecting — PR Chapagain Labs</title></head><body style="background:#05070b;color:#f4f6fa;font-family:sans-serif;display:grid;place-items:center;height:100vh;"><a href="${dest}" style="color:#e8ae48;">Enter PR Chapagain Labs →</a></body></html>`, "utf8");
}

const sitemapEntries = [
  { loc: `${BASE_URL}/`, priority: "1.0", changefreq: "weekly", lastmod: TODAY_ISO, img: "gateway.jpg", title: "PR Chapagain Labs — A World of Digital Experiments" },
  { loc: `${BASE_URL}/blog/`, priority: "0.95", changefreq: "weekly", lastmod: TODAY_ISO, img: "lab.jpg", title: "Blog — Articles & Digital Research" },
  { loc: `${BASE_URL}/writings/`, priority: "0.95", changefreq: "weekly", lastmod: TODAY_ISO, img: "writings.jpg", title: "Sahitya — Nepali Stories, Poems & Muktaks" },
  { loc: `${BASE_URL}/projects/`, priority: "0.9", changefreq: "weekly", lastmod: TODAY_ISO, img: "projects.jpg", title: "Digital Experiments & Open-Source Shelf" },
  { loc: `${BASE_URL}/lab/`, priority: "0.9", changefreq: "monthly", lastmod: TODAY_ISO, img: "lab.jpg", title: "Digital Workbench" },
  { loc: `${BASE_URL}/madal/`, priority: "0.85", changefreq: "monthly", lastmod: TODAY_ISO, img: "madal.jpg", title: "Virtual Madal Room" },
  { loc: `${BASE_URL}/about/`, priority: "0.8", changefreq: "monthly", lastmod: TODAY_ISO, img: "about.jpg", title: "About PR Chapagain" },
  { loc: `${BASE_URL}/contact/`, priority: "0.75", changefreq: "monthly", lastmod: TODAY_ISO, img: "contact.jpg", title: "Contact PR Chapagain" },
  { loc: `${BASE_URL}/hisabkitab/privacy.html`, priority: "0.5", changefreq: "yearly", lastmod: TODAY_ISO, img: "hisabkitab.jpg", title: "HisabKitab Privacy Policy" },
  ...blogPosts.map(w => ({ loc: `${BASE_URL}/blog/${w.id}/`, priority: "0.9", changefreq: "monthly", lastmod: w.date || TODAY_ISO, img: imgNameFor(w), title: w.title })),
  ...sahityaPosts.map(w => ({ loc: `${BASE_URL}/writings/${w.id}/`, priority: "0.85", changefreq: "yearly", lastmod: w.date || TODAY_ISO, img: imgNameFor(w), title: w.title })),
  ...projects.map(p => ({ loc: `${BASE_URL}/projects/${p.id}/`, priority: "0.85", changefreq: "monthly", lastmod: TODAY_ISO, img: p.img, title: p.title }))
];
fs.writeFileSync("robots.txt", `User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${BASE_URL}/sitemap.xml\n`, "utf8");
fs.writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${sitemapEntries.map(e => `  <url>\n    <loc>${e.loc}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n    <image:image>\n      <image:loc>${BASE_URL}/assets/img/thumbs/${e.img}</image:loc>\n      <image:title>${esc(e.title)}</image:title>\n    </image:image>\n  </url>`).join("\n")}\n</urlset>\n`, "utf8");

console.log(`Built OFFICIAL PR Chapagain Labs v4 for ${BASE_URL} (${writings.length} writings + ${projects.length} experiments + ${githubRepos.length} GitHub repos + 26 bespoke 1200x630 thumbnails)!`);
