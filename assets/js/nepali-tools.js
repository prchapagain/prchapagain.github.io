/* ==========================================================================
   PR Chapagain Lab — Nepali Live Tools Engine
   1. Smart Romanized Nepali -> Devanagari Unicode Transliteration
   2. Bikram Sambat (BS 2000–2090) <-> Gregorian (AD) Converter
   3. Live Nepal Standard Time (UTC+5:45) Clock
   4. Quick Solar-Lunar Panchang Explorer (Tithi, Paksha, Nakshatra, Moon SVG)
   ========================================================================== */

(function () {
  "use strict";

  // ------------------------------------------------------------------------
  // 1. Smart Romanized -> Devanagari Transliteration Engine
  // ------------------------------------------------------------------------
  const DICT_WORDS = {
    namaste: "नमस्ते",
    namaskar: "नमस्कार",
    nepal: "नेपाल",
    nepali: "नेपाली",
    kathmandu: "काठमाडौँ",
    pokhara: "पोखरा",
    galyang: "गल्याङ्ग",
    syangja: "स्याङ्जा",
    samjhana: "सम्झना",
    merobaja: "मेरोबाजा",
    himalaya: "हिमालय",
    himal: "हिमाल",
    sagarmatha: "सगरमाथा",
    sanskriti: "संस्कृति",
    shubha: "शुभ",
    kaakh: "काख",
    chapagain: "चापागाईं",
    pr: "पीआर",
    lab: "ल्याब",
    swagat: "स्वागत",
    dhanyabad: "धन्यवाद",
    dhanyabaad: "धन्यवाद",
    kripaya: "कृपया",
    bikas: "विकास",
    prabidhi: "प्रविधि",
    bigyan: "विज्ञान",
    vigyan: "विज्ञान",
    surya: "सूर्य",
    siddhanta: "सिद्धान्त",
    panchang: "पञ्चाङ्ग",
    patro: "पात्रो",
    bikram: "बिक्रम",
    sambat: "सम्बत्",
    madal: "मादल",
    sangeet: "संगीत",
    baja: "बाजा",
    sansar: "संसार",
    sabda: "शब्द",
    barnamala: "वर्णमाला",
    tapai: "तपाईं",
    tapaai: "तपाईं",
    timro: "तिम्रो",
    hamro: "हाम्रो",
    mero: "मेरो",
    kasto: "कस्तो",
    cha: "छ",
    chha: "छ",
    hunuhunchha: "हुनुहुन्छ",
    hunchha: "हुन्छ",
    ramro: "राम्रो",
    sathi: "साथी",
    saathi: "साथी",
    aaja: "आज",
    bholi: "भोलि",
    hijo: "हिजो",
    samaya: "समय",
    din: "दिन",
    raat: "रात",
    ghara: "घर",
    ghar: "घर",
    paani: "पानी",
    pani: "पानी",
    desh: "देश",
    bhasha: "भाषा",
    sahitya: "साहित्य",
    gyan: "ज्ञान",
    shakti: "शक्ति",
    shanti: "शान्ति",
    satya: "सत्य",
    prem: "प्रेम",
    khusi: "खुसी",
    khushi: "खुसी",
    dharti: "धर्ती",
    aakash: "आकाश",
    chandra: "चन्द्र",
    nakshatra: "नक्षत्र",
    tithi: "तिथि",
    miti: "मिति",
    yo: "यो",
    tyo: "त्यो",
    pani: "पनि",
    tara: "तर",
    ra: "र",
    ani: "अनि",
    ko: "को",
    ka: "का",
    ki: "की",
    ma: "मा",
    le: "ले",
    lai: "लाई",
    bata: "बाट",
    sanga: "सँग",
    haru: "हरू"
  };

  const CONSONANTS = [
    ["chha", "छ"], ["chh", "छ"], ["ksh", "क्ष"], ["gya", "ज्ञ"], ["gy", "ज्ञ"],
    ["shr", "श्र"], ["kh", "ख"], ["gh", "घ"], ["ng", "ङ"], ["ch", "च"],
    ["jh", "झ"], ["yn", "ञ"], ["tr", "त्र"], ["Th", "ठ"], ["Dh", "ढ"],
    ["th", "थ"], ["dh", "ध"], ["ph", "फ"], ["bh", "भ"], ["sh", "श"],
    ["Sh", "ष"], ["T", "ट"], ["D", "ड"], ["N", "ण"], ["R", "र"],
    ["k", "क"], ["g", "ग"], ["c", "च"], ["j", "ज"], ["t", "त"],
    ["d", "द"], ["n", "न"], ["p", "प"], ["f", "फ"], ["b", "ब"],
    ["m", "म"], ["y", "य"], ["r", "र"], ["l", "ल"], ["v", "व"],
    ["w", "व"], ["s", "स"], ["h", "ह"], ["z", "ज"], ["x", "क्स"], ["q", "क"]
  ];

  const VOWELS_IND = [
    ["aa", "आ"], ["ee", "ई"], ["ii", "ई"], ["oo", "ऊ"], ["uu", "ऊ"],
    ["ai", "ऐ"], ["au", "औ"], ["ou", "औ"], ["ri", "ऋ"],
    ["a", "अ"], ["A", "आ"], ["i", "इ"], ["I", "ई"], ["u", "उ"],
    ["U", "ऊ"], ["e", "ए"], ["o", "ओ"]
  ];

  const VOWELS_DEP = [
    ["aa", "ा"], ["ee", "ी"], ["ii", "ी"], ["oo", "ू"], ["uu", "ू"],
    ["ai", "ै"], ["au", "ौ"], ["ou", "ौ"], ["ri", "ृ"],
    ["a", ""], ["A", "ा"], ["i", "ि"], ["I", "ी"], ["u", "ु"],
    ["U", "ू"], ["e", "े"], ["o", "ो"]
  ];

  const NE_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

  function toNepaliDigits(val) {
    return String(val).replace(/\d/g, (d) => NE_DIGITS[Number(d)]);
  }

  function transliterateWord(word) {
    if (!word) return "";
    // Preserve punctuation prefix/suffix
    const match = word.match(/^([^A-Za-z0-9]*)([A-Za-z0-9']+)([^A-Za-z0-9]*)$/);
    if (!match) {
      return word.replace(/\./g, "।").replace(/\d/g, (d) => NE_DIGITS[Number(d)]);
    }
    const [, pre, core, postRaw] = match;
    const post = postRaw.replace(/\./g, "।");
    const lower = core.toLowerCase();

    if (/^\d+$/.test(core)) {
      return pre + toNepaliDigits(core) + post;
    }
    if (DICT_WORDS[lower]) {
      return pre + DICT_WORDS[lower] + post;
    }

    let out = "";
    let i = 0;
    const len = core.length;

    while (i < len) {
      // Chandrabindu / Anusvara hints
      if (core[i] === "*" || core[i] === "~") {
        out += "ँ";
        i++;
        continue;
      }
      if (core[i] === "M") {
        out += "ं";
        i++;
        continue;
      }
      // Try consonant match first
      let cMatch = null;
      for (const [lat, dev] of CONSONANTS) {
        if (core.startsWith(lat, i)) {
          cMatch = [lat, dev];
          break;
        }
      }
      if (!cMatch) {
        for (const [lat, dev] of CONSONANTS) {
          if (lower.startsWith(lat.toLowerCase(), i) && lat === lat.toLowerCase()) {
            cMatch = [lat, dev];
            break;
          }
        }
      }
      if (cMatch) {
        const [lat, dev] = cMatch;
        i += lat.length;
        // Handle nasal 'n' before consonant -> anusvara inside words occasionally
        // Check dependent vowel
        let vMatch = null;
        for (const [vLat, vDep] of VOWELS_DEP) {
          if (core.startsWith(vLat, i) || (vLat === vLat.toLowerCase() && lower.startsWith(vLat, i))) {
            vMatch = [vLat, vDep];
            break;
          }
        }
        if (vMatch) {
          out += dev + vMatch[1];
          i += vMatch[0].length;
        } else if (i < len && /[a-zA-Z]/.test(core[i])) {
          // Inherent halanta for consonant cluster
          out += dev + "्";
        } else {
          // Final consonant (no trailing schwa in Nepali typing)
          out += dev;
        }
        continue;
      }

      // Independent vowel
      let ivMatch = null;
      for (const [vLat, vInd] of VOWELS_IND) {
        if (core.startsWith(vLat, i) || (vLat === vLat.toLowerCase() && lower.startsWith(vLat, i))) {
          ivMatch = [vLat, vInd];
          break;
        }
      }
      if (ivMatch) {
        out += ivMatch[1];
        i += ivMatch[0].length;
        continue;
      }

      out += core[i];
      i++;
    }

    return pre + out + post;
  }

  function transliterateText(input) {
    if (!input) return "";
    return input
      .split(/(\s+)/)
      .map((token) => (/^\s+$/.test(token) ? token : transliterateWord(token)))
      .join("");
  }

  // ------------------------------------------------------------------------
  // 2. Bikram Sambat (BS 2000–2090) <-> Gregorian (AD) Lookup Table
  // Anchor: BS 2000-01-01 == AD 1943-04-14
  // ------------------------------------------------------------------------
  const BS_MONTH_DAYS = {
    2000:[30,32,31,32,31,30,30,30,29,30,29,31],2001:[31,31,32,31,31,31,30,29,30,29,30,30],
    2002:[31,31,32,32,31,30,30,29,30,29,30,30],2003:[31,32,31,32,31,30,30,30,29,29,30,31],
    2004:[30,32,31,32,31,30,30,30,29,30,29,31],2005:[31,31,32,31,31,31,30,29,30,29,30,30],
    2006:[31,31,32,32,31,30,30,29,30,29,30,30],2007:[31,32,31,32,31,30,30,30,29,29,30,31],
    2008:[31,31,31,32,31,31,29,30,30,29,29,31],2009:[31,31,32,31,31,31,30,29,30,29,30,30],
    2010:[31,31,32,32,31,30,30,29,30,29,30,30],2011:[31,32,31,32,31,30,30,30,29,29,30,31],
    2012:[31,31,31,32,31,31,29,30,30,29,30,30],2013:[31,31,32,31,31,31,30,29,30,29,30,30],
    2014:[31,31,32,32,31,30,30,29,30,29,30,30],2015:[31,32,31,32,31,30,30,30,29,29,30,31],
    2016:[31,31,31,32,31,31,29,30,30,29,30,30],2017:[31,31,32,31,31,31,30,29,30,29,30,30],
    2018:[31,32,31,32,31,30,30,29,30,29,30,30],2019:[31,32,31,32,31,30,30,30,29,30,29,31],
    2020:[31,31,31,32,31,31,30,29,30,29,30,30],2021:[31,31,32,31,31,31,30,29,30,29,30,30],
    2022:[31,32,31,32,31,30,30,30,29,29,30,30],2023:[31,32,31,32,31,30,30,30,29,30,29,31],
    2024:[31,31,31,32,31,31,30,29,30,29,30,30],2025:[31,31,32,31,31,31,30,29,30,29,30,30],
    2026:[31,32,31,32,31,30,30,30,29,29,30,31],2027:[30,32,31,32,31,30,30,30,29,30,29,31],
    2028:[31,31,32,31,31,31,30,29,30,29,30,30],2029:[31,31,32,31,32,30,30,29,30,29,30,30],
    2030:[31,32,31,32,31,30,30,30,29,29,30,31],2031:[30,32,31,32,31,30,30,30,29,30,29,31],
    2032:[31,31,32,31,31,31,30,29,30,29,30,30],2033:[31,31,32,32,31,30,30,29,30,29,30,30],
    2034:[31,32,31,32,31,30,30,30,29,29,30,31],2035:[30,32,31,32,31,31,29,30,30,29,29,31],
    2036:[31,31,32,31,31,31,30,29,30,29,30,30],2037:[31,31,32,32,31,30,30,29,30,29,30,30],
    2038:[31,32,31,32,31,30,30,30,29,29,30,31],2039:[31,31,31,32,31,31,29,30,30,29,30,30],
    2040:[31,31,32,31,31,31,30,29,30,29,30,30],2041:[31,31,32,32,31,30,30,29,30,29,30,30],
    2042:[31,32,31,32,31,30,30,30,29,29,30,31],2043:[31,31,31,32,31,31,29,30,30,29,30,30],
    2044:[31,31,32,31,31,31,30,29,30,29,30,30],2045:[31,32,31,32,31,30,30,29,30,29,30,30],
    2046:[31,32,31,32,31,30,30,30,29,29,30,31],2047:[31,31,31,32,31,31,30,29,30,29,30,30],
    2048:[31,31,32,31,31,31,30,29,30,29,30,30],2049:[31,32,31,32,31,30,30,30,29,29,30,30],
    2050:[31,32,31,32,31,30,30,30,29,30,29,31],2051:[31,31,31,32,31,31,30,29,30,29,30,30],
    2052:[31,31,32,31,31,31,30,29,30,29,30,30],2053:[31,32,31,32,31,30,30,30,29,29,30,30],
    2054:[31,32,31,32,31,30,30,30,29,30,29,31],2055:[31,31,32,31,31,31,30,29,30,29,30,30],
    2056:[31,31,32,31,32,30,30,29,30,29,30,30],2057:[31,32,31,32,31,30,30,30,29,29,30,31],
    2058:[30,32,31,32,31,30,30,30,29,30,29,31],2059:[31,31,32,31,31,31,30,29,30,29,30,30],
    2060:[31,31,32,32,31,30,30,29,30,29,30,30],2061:[31,32,31,32,31,30,30,30,29,29,30,31],
    2062:[30,32,31,32,31,31,29,30,29,30,29,31],2063:[31,31,32,31,31,31,30,29,30,29,30,30],
    2064:[31,31,32,32,31,30,30,29,30,29,30,30],2065:[31,32,31,32,31,30,30,30,29,29,30,31],
    2066:[31,31,31,32,31,31,29,30,30,29,29,31],2067:[31,31,32,31,31,31,30,29,30,29,30,30],
    2068:[31,31,32,32,31,30,30,29,30,29,30,30],2069:[31,32,31,32,31,30,30,30,29,29,30,31],
    2070:[31,31,31,32,31,31,29,30,30,29,30,30],2071:[31,31,32,31,31,31,30,29,30,29,30,30],
    2072:[31,32,31,32,31,30,30,29,30,29,30,30],2073:[31,32,31,32,31,30,30,30,29,29,30,31],
    2074:[31,31,31,32,31,31,30,29,30,29,30,30],2075:[31,31,32,31,31,31,30,29,30,29,30,30],
    2076:[31,32,31,32,31,30,30,30,29,29,30,30],2077:[31,32,31,32,31,30,30,30,29,30,29,31],
    2078:[31,31,31,32,31,31,30,29,30,29,30,30],2079:[31,31,32,31,31,31,30,29,30,29,30,30],
    2080:[31,32,31,32,31,30,30,30,29,29,30,30],2081:[31,31,32,32,31,30,30,30,29,30,30,30],
    2082:[30,32,31,32,31,30,30,30,29,30,30,30],2083:[31,31,32,31,31,31,30,29,30,29,30,30],
    2084:[31,31,32,31,31,30,30,30,29,30,30,30],2085:[31,32,31,32,30,31,30,30,29,30,30,30],
    2086:[30,32,31,32,31,30,30,30,29,30,30,30],2087:[31,31,32,31,31,31,30,30,29,30,30,30],
    2088:[30,31,32,32,30,31,30,30,29,30,30,30],2089:[30,32,31,32,31,30,30,30,29,30,30,30],
    2090:[30,32,31,32,31,30,30,30,29,30,30,30]
  };

  const BS_MONTHS_EN = [
    "Baishakh", "Jestha", "Ashadh", "Shrawan", "Bhadra", "Ashwin",
    "Kartik", "Mangsir", "Poush", "Magh", "Falgun", "Chaitra"
  ];
  const BS_MONTHS_NE = [
    "वैशाख", "जेठ", "असार", "साउन", "भदौ", "असोज",
    "कात्तिक", "मंसिर", "पुस", "माघ", "फागुन", "चैत"
  ];
  const WEEKDAYS_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const WEEKDAYS_NE = ["आइतबार", "सोमबार", "मंगलबार", "बुधबार", "बिहिबार", "शुक्रबार", "शनिबार"];

  const REF_AD_UTC = Date.UTC(1943, 3, 14); // 1943-04-14 == BS 2000-01-01
  const MS_PER_DAY = 86400000;

  function adToBs(year, month, day) {
    const targetUtc = Date.UTC(year, month - 1, day);
    let diffDays = Math.round((targetUtc - REF_AD_UTC) / MS_PER_DAY);
    if (diffDays < 0) return null;

    let bsY = 2000;
    while (bsY <= 2090) {
      const mDays = BS_MONTH_DAYS[bsY];
      const yTotal = mDays.reduce((a, b) => a + b, 0);
      if (diffDays < yTotal) {
        let bsM = 0;
        while (bsM < 12 && diffDays >= mDays[bsM]) {
          diffDays -= mDays[bsM];
          bsM++;
        }
        const weekday = new Date(targetUtc).getUTCDay();
        return {
          year: bsY,
          month: bsM + 1,
          day: diffDays + 1,
          monthNameEn: BS_MONTHS_EN[bsM],
          monthNameNe: BS_MONTHS_NE[bsM],
          weekdayEn: WEEKDAYS_EN[weekday],
          weekdayNe: WEEKDAYS_NE[weekday]
        };
      }
      diffDays -= yTotal;
      bsY++;
    }
    return null;
  }

  function bsToAd(bsY, bsM, bsD) {
    if (!BS_MONTH_DAYS[bsY] || bsM < 1 || bsM > 12) return null;
    const maxD = BS_MONTH_DAYS[bsY][bsM - 1];
    if (bsD < 1 || bsD > maxD) return null;

    let days = 0;
    for (let y = 2000; y < bsY; y++) {
      days += BS_MONTH_DAYS[y].reduce((a, b) => a + b, 0);
    }
    for (let m = 0; m < bsM - 1; m++) {
      days += BS_MONTH_DAYS[bsY][m];
    }
    days += bsD - 1;

    const dt = new Date(REF_AD_UTC + days * MS_PER_DAY);
    const weekday = dt.getUTCDay();
    return {
      year: dt.getUTCFullYear(),
      month: dt.getUTCMonth() + 1,
      day: dt.getUTCDate(),
      weekdayEn: WEEKDAYS_EN[weekday],
      weekdayNe: WEEKDAYS_NE[weekday],
      iso: dt.toISOString().slice(0, 10)
    };
  }

  function getNepalNow() {
    const now = new Date();
    // Asia/Kathmandu is strictly UTC+05:45 (no DST)
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    return new Date(utcMs + (5 * 60 + 45) * 60000);
  }

  // ------------------------------------------------------------------------
  // 3. Approximate Vedic Panchang & Solar-Lunar Astronomy Engine
  // (Inspired by classical Surya Siddhanta / mean-plus-equation-of-center)
  // ------------------------------------------------------------------------
  const TITHI_NAMES = [
    "Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami",
    "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami",
    "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Purnima",
    "Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami",
    "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami",
    "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Amavasya"
  ];

  const NAKSHATRA_NAMES = [
    "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra",
    "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni", "Uttara Phalguni",
    "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshtha",
    "Mula", "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishta", "Shatabhisha",
    "Purva Bhadrapada", "Uttara Bhadrapada", "Revati"
  ];

  const RASHI_NAMES = [
    "Mesha (Aries)", "Vrishabha (Taurus)", "Mithuna (Gemini)", "Karka (Cancer)",
    "Simha (Leo)", "Kanya (Virgo)", "Tula (Libra)", "Vrishchika (Scorpio)",
    "Dhanu (Sagittarius)", "Makara (Capricorn)", "Kumbha (Aquarius)", "Meena (Pisces)"
  ];

  function norm360(deg) {
    return ((deg % 360) + 360) % 360;
  }

  function toRad(deg) {
    return (deg * Math.PI) / 180;
  }

  function julianDay(dateObj) {
    return dateObj.getTime() / 86400000 + 2440587.5;
  }

  function computePanchang(dateObj) {
    const jd = julianDay(dateObj);
    const d = jd - 2451545.0; // Days since J2000.0

    // Tropical solar longitude (low-precision astronomical formula, ~0.01 deg)
    const g = norm360(357.529 + 0.98560028 * d);
    const q = norm360(280.459 + 0.98564736 * d);
    const sunTrop = norm360(q + 1.915 * Math.sin(toRad(g)) + 0.020 * Math.sin(toRad(2 * g)));

    // Tropical lunar longitude (~0.3 deg)
    const lM = norm360(218.316 + 13.176396 * d);
    const mM = norm360(134.963 + 13.064993 * d);
    const fM = norm360(93.272 + 13.229350 * d);
    const moonTrop = norm360(
      lM + 6.289 * Math.sin(toRad(mM))
      + 1.274 * Math.sin(toRad(2 * (lM - q) - mM))
      + 0.658 * Math.sin(toRad(2 * (lM - q)))
      - 0.186 * Math.sin(toRad(g))
    );

    // Lahiri Ayanamsha approximation (~23.85° at J2000 + 50.29"/yr)
    const yearsSince2000 = d / 365.25;
    const ayanamsha = 23.853 + yearsSince2000 * 0.013969;

    const sunSid = norm360(sunTrop - ayanamsha);
    const moonSid = norm360(moonTrop - ayanamsha);

    const elongation = norm360(moonTrop - sunTrop);
    const tithiIndex = Math.floor(elongation / 12);
    const paksha = tithiIndex < 15 ? "Shukla Paksha (Waxing)" : "Krishna Paksha (Waning)";
    const tithiName = TITHI_NAMES[tithiIndex];
    const nakshatraIndex = Math.floor(moonSid / (360 / 27));
    const rashiIndex = Math.floor(sunSid / 30);

    const illumination = Math.round(((1 - Math.cos(toRad(elongation))) / 2) * 100);
    let phaseLabel = "Waxing Crescent";
    if (elongation < 15 || elongation > 345) phaseLabel = "New Moon (Amavasya)";
    else if (elongation < 75) phaseLabel = "Waxing Crescent";
    else if (elongation < 105) phaseLabel = "First Quarter";
    else if (elongation < 165) phaseLabel = "Waxing Gibbous";
    else if (elongation < 195) phaseLabel = "Full Moon (Purnima)";
    else if (elongation < 255) phaseLabel = "Waning Gibbous";
    else if (elongation < 285) phaseLabel = "Last Quarter";
    else phaseLabel = "Waning Crescent";

    // Approximate Kathmandu sunrise/sunset (27.7172 N, 85.3240 E, UTC+5:45)
    const dayOfYear = Math.floor((Date.UTC(dateObj.getUTCFullYear(), dateObj.getUTCMonth(), dateObj.getUTCDate()) - Date.UTC(dateObj.getUTCFullYear(), 0, 0)) / MS_PER_DAY);
    const decl = 23.44 * Math.sin(toRad((360 / 365) * (dayOfYear - 81)));
    const latRad = toRad(27.7172);
    const declRad = toRad(decl);
    const cosH = Math.max(-1, Math.min(1, -Math.tan(latRad) * Math.tan(declRad)));
    const daylightHrs = (2 * Math.acos(cosH) * 180) / Math.PI / 15;
    // Local solar noon offset for Kathmandu longitude 85.324°E vs NPT 86.25°E = +3.7 min
    const b = toRad((360 / 364) * (dayOfYear - 81));
    const eotMin = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
    const solarNoonHrs = 12 + (86.25 - 85.324) / 15 - eotMin / 60;

    function fmtHrs(h) {
      const hh = Math.floor(h);
      const mm = Math.round((h - hh) * 60);
      const adjH = mm === 60 ? hh + 1 : hh;
      const adjM = mm === 60 ? 0 : mm;
      return `${String(adjH).padStart(2, "0")}:${String(adjM).padStart(2, "0")}`;
    }

    return {
      jd: jd.toFixed(2),
      ayanamsha: ayanamsha.toFixed(2),
      sunSid: sunSid.toFixed(2),
      moonSid: moonSid.toFixed(2),
      elongation,
      illumination,
      phaseLabel,
      paksha,
      tithiName,
      tithiNum: (tithiIndex % 15) + 1,
      nakshatra: NAKSHATRA_NAMES[nakshatraIndex],
      rashi: RASHI_NAMES[rashiIndex],
      sunrise: fmtHrs(solarNoonHrs - daylightHrs / 2),
      sunset: fmtHrs(solarNoonHrs + daylightHrs / 2)
    };
  }

  function renderMoonSvg(elongation) {
    const rad = toRad(elongation);
    const cx = 60, cy = 60, r = 46;
    const isWaxing = elongation <= 180;
    const k = Math.cos(rad);
    const rx = Math.abs(k) * r;
    const sweepOuter = isWaxing ? 1 : 0;
    let sweepInner;
    if (isWaxing) {
      sweepInner = k > 0 ? 0 : 1;
    } else {
      sweepInner = k > 0 ? 1 : 0;
    }
    const litPath = `M ${cx} ${cy - r} A ${r} ${r} 0 0 ${sweepOuter} ${cx} ${cy + r} A ${rx} ${r} 0 0 ${sweepInner} ${cx} ${cy - r} Z`;
    return `
      <svg class="moon-svg" viewBox="0 0 120 120" role="img" aria-label="Lunar illumination phase">
        <defs>
          <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#f5ce83" stop-opacity="0.32" />
            <stop offset="100%" stop-color="#f5ce83" stop-opacity="0" />
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="56" fill="url(#moonGlow)" />
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="#1a2230" stroke="rgba(226,174,83,0.32)" stroke-width="1.2" />
        <path d="${litPath}" fill="#e8c37a" />
      </svg>
    `;
  }

  window.PR_LAB_TOOLS = {
    transliterateText,
    toNepaliDigits,
    adToBs,
    bsToAd,
    getNepalNow,
    computePanchang,
    renderMoonSvg,
    BS_MONTHS_EN,
    BS_MONTHS_NE,
    BS_MONTH_DAYS
  };
})();
