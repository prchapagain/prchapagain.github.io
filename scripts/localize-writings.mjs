import fs from "node:fs";

const path = "data/pr_writings.json";
const writings = JSON.parse(fs.readFileSync(path, "utf8"));

const META = {
  "nepdate-patro": {
    title: "NepDate Patro: A Comprehensive Nepali Calendar",
    titleNe: "नेपडेट पात्रो: वेब र एन्ड्रोइडका लागि नेपाली पात्रो",
    excerpt: "A fast, clean, and ad-free Bikram Sambat calendar spanning web and Android — exploring BS astronomy, Panchang limbs, and offline conversion.",
    excerptNe: "वेब र एन्ड्रोइडका लागि छिटो, सफा र विज्ञापन-मुक्त बिक्रम सम्बत् पात्रो — मिति रूपान्तरण, पञ्चाङ्ग र अफलाइन प्रविधिको विस्तृत अध्ययन।"
  },
  "cv-maker": {
    title: "CV Maker: Privacy-First Browser Resume Builder",
    titleNe: "सीभी मेकर: ब्राउजरमै सुरक्षित बायोडाटा बनाउने उपकरण",
    excerpt: "How pure HTML, CSS, and localStorage replace paywalled cloud resume builders with instant live preview, JSON backups, and vector PDF export.",
    excerptNe: "कुनै खाता वा शुल्क बिना ब्राउजरमै सुरक्षित रूपमा व्यावसायिक बायोडाटा बनाउने, JSON ब्याकअप राख्ने र PDF डाउनलोड गर्ने विस्तृत गाइड।"
  },
  "sapana-ra-mera-ba": {
    title: "Sapana Ra Mera Ba",
    titleNe: "सपना र मेरा बा",
    excerpt: "A candid late-night Nepali story reflecting on dreams, restless youth, and a father’s unspoken love and sacrifice.",
    excerptNe: "सुनसान रातको बेचैनी, अधुरा सपना र बाबु–छोराबीचको कहिल्यै नभनिने गहिरो प्रेम र संघर्षको कथा।"
  },
  "sachhai-samjhinnau-malai": {
    title: "Sachhai Samjhinnau Malai?",
    titleNe: "साँच्चै सम्झिन्नौ मलाई?",
    excerpt: "A tender Nepali love poem woven with cloud-veiled moonlight, quiet longing, and unanswered questions after parting.",
    excerptNe: "विछोडपछि बाँकी रहने मधुर पीडा, जुन–बादल र स्मृतिमा कोरिएको कोमल नेपाली प्रेम कविता।"
  },
  "merobaja-pro-vst": {
    title: "MeroBaja Pro VST: Eastern Virtual Instruments",
    titleNe: "मेरोबाजा प्रो VST: हिमाली र पूर्वीय बाजाको संग्रह",
    excerpt: "Bringing traditional Himalayan and Eastern instruments — Madal, Bansuri, Sarangi, and drones — into modern macOS and Windows studios.",
    excerptNe: "मादल, बाँसुरी, सारङ्गी र पूर्वीय वाद्ययन्त्रहरूलाई आधुनिक macOS र Windows संगीत स्टुडियोमा ल्याउने विस्तृत लेख।"
  },
  "madalvst-by-pk": {
    title: "Nepali Madal VST: Digitizing the National Drum",
    titleNe: "नेपाली मादल VST: राष्ट्रिय बाजाको डिजिटल रूप",
    excerpt: "Acoustic anatomy of the Madal, traditional folk rhythms (Jhyaure, Keherwa, Dadra, Selo, Maruni), velocity sampling, and DAW mixing tips.",
    excerptNe: "मादलको बनोट, झ्याउरे–कहरवा–दादरा–सेलो–मारुनी ताल, राउन्ड-रोबिन स्याम्प्लिङ र स्टुडियो मिक्सिङको पूर्ण अध्ययन।"
  },
  "fm-player": {
    title: "MeroTube & Nepali FM Radio Player",
    titleNe: "मेरोट्युब र नेपाली एफएम रेडियो प्लेयर",
    excerpt: "How HLS (.m3u8) adaptive streaming and Video.js connect the global Nepali diaspora to live television, movies, and radio from any browser.",
    excerptNe: "HLS स्ट्रिमिङ र Video.js प्रविधिबाट विश्वभरिका नेपालीहरूलाई प्रत्यक्ष टिभी, चलचित्र र एफएम रेडियोसँग जोड्ने अनुभव।"
  },
  "timi-a-poetry-by-prchapagain": {
    title: "Timi",
    titleNe: "तिमी",
    excerpt: "A grounded Nepali poem about patience, responsibility, and walking together like two wheels of the same chariot.",
    excerptNe: "अभाव, दूरी र जिम्मेवारीबीच पनि सँगै हिँड्ने परिपक्व प्रेम र साझेदारीको नेपाली कविता।"
  },
  "yauta-samachar": {
    title: "Yauta Samachar",
    titleNe: "एउटा समाचार",
    excerpt: "From childhood dancing beside a vintage radio to sharp social reflection on the news echoing through contemporary Nepal.",
    excerptNe: "बाल्यकालको पुरानो रेडियोको सम्झनाबाट आजको नेपाली समाज र समाचारको तीतो यथार्थमा पुग्ने सशक्त कविता।"
  },
  "muktak-sangraha": {
    title: "Muktak Sangraha",
    titleNe: "मुक्तक संग्रह",
    excerpt: "A curated collection of crisp four-line Nepali muktaks exploring poverty, fragile trust, mothers’ hopes, and migration.",
    excerptNe: "गरिबी, सम्बन्ध, आमाको मुस्कान र वैदेशिक पलायनको यथार्थ बोल्ने चोटिला नेपाली मुक्तकहरूको संग्रह।"
  },
  "chhimeki-premika": {
    title: "Chhimeki Premika",
    titleNe: "छिमेकी प्रेमिका",
    excerpt: "A playful, ironic Nepali poem about one-sided teenage affection, balcony glances, and a bittersweet final twist.",
    excerptNe: "बार्दलीका मुस्कान, एकतर्फी किशोर प्रेम र मीठो विडम्बनामा टुङ्गिने रमाइलो नेपाली कविता।"
  },
  "cihanko-haso": {
    title: "Cihan Ko Haso",
    titleNe: "चिहानको हाँसो",
    excerpt: "An unflinching long-form Nepali story exploring restlessness, isolation, habit, and raw inner reflection.",
    excerptNe: "एक्लोपन, बेचैनी, कुलत र भित्री आत्मसमीक्षाको निडर मनोवैज्ञानिक नेपाली कथा।"
  },
  "sathiko-date-story-by-prchapagain": {
    title: "Sathiko Date",
    titleNe: "साथीको डेट",
    excerpt: "A lighthearted Nepali story of Chaitra hailstorms, late-night teasing among friends, and New Year fair anticipation.",
    excerptNe: "चैत्रको असिनापानी, साथीभाइबीचको ठट्टा र नयाँ वर्षको मेलाको रमाइलो कथा।"
  },
  "seti-bhauju-story": {
    title: "Seti Bhauju",
    titleNe: "सेती भाउजू",
    excerpt: "A poignant Nepali village story centered on a chautara, endless waiting, and the human cost of foreign labor migration.",
    excerptNe: "गाउँको चौतारो, अनन्त पर्खाइ र वैदेशिक रोजगारको मर्मस्पर्शी त्रासदी बोकेको नेपाली कथा।"
  }
};

// Full, readable Nepali translations for the 5 English technical/project essays
const NE_ESSAYS = {
  "nepdate-patro": `
<h2>१. शान्त र विज्ञापन-मुक्त नेपाली पात्रोको आवश्यकता</h2>
<p>आजकाल अधिकांश नेपाली पात्रो एप वा वेबसाइट खोल्दा आजको मिति खोज्नै कठिन हुन्छ—पप-अप विज्ञापन, चम्किने ब्यानर र अनावश्यक समाचारले मुख्य स्क्रिन भरिएको हुन्छ। जबकि पात्रो हरेक दिन प्रयोग गरिने सरल साधन हो: चाडपर्व हेर्न, बिक्रम सम्बत् (BS) र ईस्वी सम्बत् (AD) मिति रूपान्तरण गर्न, वा सूर्योदय र तिथिको समय जान्न।</p>
<p><strong>नेपडेट पात्रो (NepDate Patro)</strong> यही असहजताको सरल समाधानका रूपमा जन्मियो—वेब र एन्ड्रोइड दुवैमा छिटो, सटीक र पूर्ण रूपमा विज्ञापन-मुक्त नेपाली पात्रो अनुभव।</p>
<blockquote>“पात्रो बिहानको उज्यालोमा भित्ते पात्रो हेरेजस्तै शान्त, तत्काल खुल्ने र भरपर्दो हुनुपर्छ।”</blockquote>

<h2>२. बिक्रम सम्बत् कसरी काम गर्छ?</h2>
<p>ईस्वी सम्बत् (AD) का महिनाहरू प्रायः निश्चित दिनका हुन्छन्, तर नेपाली <strong>बिक्रम सम्बत् (BS)</strong> सौर–निरयण गणना (संक्रान्ति) मा आधारित हुन्छ। सूर्यको वरिपरि पृथ्वीको कक्ष दीर्घवृत्ताकार भएकाले असार–साउनतिर सूर्य ढिलो हिँडेको देखिन्छ र महिना ३०–३२ दिनसम्म पुग्छ; मंसिर–पुस–माघतिर छिटो पार हुने भएकाले महिना प्रायः २९–३० दिनका हुन्छन्।</p>
<div class="article-table-wrap">
  <table class="article-table">
    <thead><tr><th>मौसम / महिना समूह</th><th>बिक्रम सम्बत् महिना</th><th>दिन संख्या</th><th>कारण</th></tr></thead>
    <tbody>
      <tr><td><strong>वसन्त – वर्षा</strong></td><td>वैशाख, जेठ, असार, साउन</td><td>३० – ३२ दिन</td><td>पृथ्वी सूर्यबाट टाढा हुने समय; गति तुलनात्मक रूपमा ढिलो।</td></tr>
      <tr><td><strong>शरद्</strong></td><td>भदौ, असोज, कात्तिक</td><td>२९ – ३१ दिन</td><td>मध्यम कक्षीय गति।</td></tr>
      <tr><td><strong>शिशिर</strong></td><td>मंसिर, पुस, माघ, फागुन</td><td>२९ – ३० दिन</td><td>पृथ्वी सूर्यको नजिक; संक्रान्ति छिटो बदलिन्छ।</td></tr>
      <tr><td><strong>चैत</strong></td><td>चैत</td><td>३० – ३१ दिन</td><td>मेष संक्रान्ति (वैशाख १) अघिको चक्र पूरा।</td></tr>
    </tbody>
  </table>
</div>
<div class="article-callout">
  <strong>प्रत्यक्ष प्रयोग गर्नुहोस्:</strong> यसै वेबसाइटको <a href="../../lab/?tab=calendar">डिजिटल कार्यशालामा रहेको BS ↔ AD र पञ्चाङ्ग उपकरण</a> बाट बिक्रम सम्बत् २०००–२०९० बीचको मिति तुरुन्तै रूपान्तरण गर्न सक्नुहुन्छ।
</div>

<h2>३. पञ्चाङ्गका पाँच अङ्ग</h2>
<ul>
  <li><strong>तिथि:</strong> सूर्य र चन्द्रमाबीचको प्रत्येक १२° को कोणीय दूरीमा एक तिथि बदलिन्छ (करिब १९–२६ घण्टा)।</li>
  <li><strong>वार:</strong> आइतबारदेखि शनिबारसम्मको सात दिने चक्र।</li>
  <li><strong>नक्षत्र:</strong> चन्द्रमा अवस्थित २७ बराबर खण्डहरू (अश्विनीदेखि रेवतीसम्म)।</li>
  <li><strong>योग:</strong> सूर्य र चन्द्रमाको निरयण देशान्तरको योगफलबाट गणना हुने २७ योग।</li>
  <li><strong>करण:</strong> एक तिथिको आधा भाग (६° कोणीय दूरी), विशेषगरी शुभ साइत हेर्न प्रयोग हुने।</li>
</ul>

<h2>४. नेपालको समय क्षेत्र (UTC+5:45) र अफलाइन आर्किटेक्चर</h2>
<p>नेपालको मानक समय (<strong>UTC+05:45</strong>) गौरीशङ्कर हिमालको देशान्तरमा आधारित छ। विदेशमा रहेका नेपालीहरूले पनि सही उदय-तिथि र चाडपर्व देखून् भन्नका लागि ब्राउजरको स्थानीय समयलाई सिधै <code>+05:45</code> मा रूपान्तरण गर्नु अनिवार्य हुन्छ।</p>
<p>नेपडेटको मुख्य ९०+ वर्षे BS महिना-लम्बाइ डेटा केही किलोबाइटमै अट्छ—त्यसैले वेबमा होस् वा एन्ड्रोइड एपमा, इन्टरनेट बिना नै माइक्रोसेकेन्डमै मिति रूपान्तरण हुन्छ र ब्याट्री कम खपत हुन्छ।</p>
<p>प्रत्यक्ष वेब अनुभव हेर्नुहोस्: <a href="https://nepdate.khumnath.com.np" target="_blank" rel="noopener noreferrer">nepdate.khumnath.com.np</a> वा <a href="../../projects/nepdate-patro/">नेपडेट प्रयोग पृष्ठ</a>।</p>
`,

  "madalvst-by-pk": `
<h2>१. नेपाली लोक संगीतको धड्कन: मादल</h2>
<p>दोहोरी साँझ, असारे भाका, विवाह वा देउसी–भैलो—<strong>मादल</strong> नेपाली संगीतको मूल पहिचान हो। तर सामान्य घर वा कोठाको स्टुडियोमा असली मादल सफासँग रेकर्ड गर्न कठिन हुन्छ। यही समस्या समाधान गर्न र नेपालको राष्ट्रिय बाजाको मौलिक ध्वनि आधुनिक DAW (FL Studio, Ableton, Logic Pro) मा सुरक्षित राख्न <strong>नेपाली मादल VST</strong> (<a href="https://github.com/prchapagain/advancedmadal" target="_blank" rel="noopener noreferrer">advancedmadal</a>) निर्माण गरिएको हो।</p>
<blockquote>“डिजिटल लोक बाजा त्यतिबेला मात्र जीवन्त सुनिन्छ जब हरेक प्रहारमा औँलाको दबाब र काठको प्राकृतिक गुञ्जनको सूक्ष्म फरक कायम रहन्छ।”</blockquote>

<h2>२. मादलको ध्वनि संरचना</h2>
<ul>
  <li><strong>खमार वा उत्तिसको काठ:</strong> बीचमा फराकिलो र दुई छेउमा साँघुरो भित्री खोक्रोले ९०–१८० Hz को न्यानो गहिराइ दिन्छ।</li>
  <li><strong>दायाँ र बायाँ पुर्दा:</strong> सानो दायाँ भागले तीखो, स्पष्ट र गुञ्जयमान बोल निकाल्छ भने ठूलो बायाँ भागले गहिरो ताल थाम्छ।</li>
  <li><strong>खरी:</strong> छालाको बीचमा लगाइने कालो खरीले मादललाई साधारण ड्रमभन्दा फरक सुरिलो ध्वनि दिन्छ।</li>
</ul>

<h2>३. प्रमुख नेपाली ताल र बोलहरू</h2>
<div class="article-table-wrap">
  <table class="article-table">
    <thead><tr><th>ताल</th><th>मात्रा / लय</th><th>सामान्य गति</th><th>नमूना बोल</th></tr></thead>
    <tbody>
      <tr><td><strong>झ्याउरे</strong></td><td>६/८ · चञ्चल लोक लय</td><td>११२ – १३२ BPM</td><td><em>घिन् – ता – धिन् | ना – खा – ता</em></td></tr>
      <tr><td><strong>कहरवा</strong></td><td>४/४ · स्थिर र बलियो चाल</td><td>९६ – १२० BPM</td><td><em>धा – गे – ना – ति | ना – क – धि – ना</em></td></tr>
      <tr><td><strong>दादरा</strong></td><td>३/४ · मीठो बग्ने ताल</td><td>८८ – ११० BPM</td><td><em>धा – धिन् – ना | धा – तुन् – ना</em></td></tr>
      <tr><td><strong>तामाङ सेलो</strong></td><td>४/४ · ऊर्जावान् उफ्रने लय</td><td>११८ – १३८ BPM</td><td><em>धिन् – ता – ता – खा | घिन् – तिन् – धिन् – ता</em></td></tr>
      <tr><td><strong>मारुनी</strong></td><td>२/४ · पारम्परिक झ्याली लय</td><td>९२ – ११४ BPM</td><td><em>धा – खा – धिन् – ना | तिन् – ता – तुन् – ना</em></td></tr>
    </tbody>
  </table>
</div>
<div class="article-callout">
  <strong>अहिले नै बजाउनुहोस्:</strong> <a href="../../madal/">भर्चुअल मादल कक्ष</a> मा ८ वटै बोल बजाउनुहोस्, रिभर्ब र लोक स्विङ मिलाउनुहोस् र झ्याउरे, कहरवा, दादरा, सेलो तथा मारुनी ताल प्रत्यक्ष सुन्नुहोस्।
</div>

<h2>४. भेलोसिटी लेयर, राउन्ड-रोबिन र मिक्सिङ</h2>
<p>एउटै ध्वनि लगातार दोहोरिँदा मेसिनजस्तो कृत्रिम सुनिन्छ। त्यसैले <strong>भेलोसिटी लेयर</strong> (नरमदेखि कडा प्रहारसम्म फरक रेकर्डिङ) र <strong>राउन्ड-रोबिन</strong> (एउटै बोलका ३–६ फरक टेक पालैपालो बज्ने प्रविधि) प्रयोग गरिन्छ।</p>
<ul>
  <li>५०–६५ Hz मुनि हल्का हाई-पास फिल्टर लगाएर अनावश्यक भारीपन हटाउनुहोस्।</li>
  <li>३२०–४५० Hz तिर २–३ dB घटाएमा स्वर र गितारसँग मादल सफासँग बस्छ।</li>
  <li>लामो हल रिभर्बको सट्टा छोटो कोठाको रिभर्ब (०.६–१.१ सेकेन्ड) प्रयोग गर्नुहोस् ताकि बोलको स्पष्टता कायम रहोस्।</li>
</ul>
<p>खुला रिपोजिटरी: <a href="https://github.com/prchapagain/advancedmadal" target="_blank" rel="noopener noreferrer">github.com/prchapagain/advancedmadal</a>।</p>
`,

  "merobaja-pro-vst": `
<h2>१. विश्व संगीत सफ्टवेयरमा हिमाली बाजाको अभाव</h2>
<p>आधुनिक संगीत उत्पादन सफ्टवेयरमा पियानो, गितार र अर्केस्ट्राका हजारौँ ध्वनि पाइन्छन्, तर प्रामाणिक नेपाली र हिमाली लोक बाजाहरू विरलै भेटिन्छन्। <strong>मेरोबाजा प्रो VST</strong> (<a href="https://github.com/prchapagain/merobaja" target="_blank" rel="noopener noreferrer">merobaja</a>) ले यही कमीलाई पूर्ति गर्दै macOS र Windows दुवैका लागि नेपाली र पूर्वीय वाद्ययन्त्रहरू उपलब्ध गराउँछ।</p>
<blockquote>“जब परम्परागत बाजा आधुनिक स्टुडियोमा सहजै उपलब्ध हुन्छ, संस्कृति संग्रहालयमा सीमित रहँदैन — यो आजको जीवन्त संगीत बन्छ।”</blockquote>

<h2>२. हिमाली र पूर्वीय ध्वनि संरचना</h2>
<div class="article-table-wrap">
  <table class="article-table">
    <thead><tr><th>भूमिका</th><th>परम्परागत बाजा</th><th>मुख्य विशेषता</th><th>प्रयोग सुझाव</th></tr></thead>
    <tbody>
      <tr><td><strong>ताल र लय</strong></td><td>मादल, ढोलक, तबला, खैँजडी</td><td>खरीको सुर र हातको गतिशीलता</td><td>गितार वा बेससँगै हल्का स्विङ राखेर बजाउनुहोस्।</td></tr>
      <tr><td><strong>धुन र श्वास</strong></td><td>बाँसुरी</td><td>मधुर श्वास र मिन्ड (ग्लाइड)</td><td>एक्लै कोमल धुन र कल-एन्ड-रेस्पोन्समा उत्तम सुनिन्छ।</td></tr>
      <tr><td><strong>भाव र प्रतिध्वनि</strong></td><td>सारङ्गी, टुङ्ना</td><td>आवाजजस्तै कम्पन र मार्मिकता</td><td>गायनसँग मिल्दो सानो पंक्तिमा गहिरो प्रभाव दिन्छ।</td></tr>
      <tr><td><strong>आधार सुर</strong></td><td>हार्मोनियम, तानपुरा ड्रोन</td><td>निरन्तर गुञ्जिने आधार स्वर</td><td>मिश्रणमा हल्का राखेमा सबै बाजा एकबद्ध सुनिन्छन्।</td></tr>
    </tbody>
  </table>
</div>

<h2>३. मिन्ड, गमक र आधुनिक संगीतमा प्रयोग</h2>
<p>पश्चिमी १२-नोट किबोर्डभन्दा बाहिर पूर्वीय संगीतको सौन्दर्य दुई स्वरबीचको कोमल बहाव (<strong>मिन्ड</strong> र <strong>कण स्वर</strong>) मा लुकेको हुन्छ। पिच-बेन्ड र मोड्युलेसन ह्विलको हल्का प्रयोगले बाँसुरी र सारङ्गीलाई मानव स्वरजस्तै सजीव बनाउँछ।</p>
<p>लोक-पप, वृत्तचित्र/चलचित्रको पृष्ठभूमि संगीत वा रात्रिकालीन लो-फाई बिट्समा तानपुरा ड्रोन, कोमल बाँसुरी र मादलको मिश्रणले तत्काल हिमाली अनुभूति सिर्जना गर्छ।</p>
<p>स्रोत रिपोजिटरी: <a href="https://github.com/prchapagain/merobaja" target="_blank" rel="noopener noreferrer">github.com/prchapagain/merobaja</a> र <a href="../../projects/merobaja-pro/">मेरोबाजा प्रो प्रयोग पृष्ठ</a>।</p>
`,

  "cv-maker": `
<h2>१. ‘निःशुल्क’ क्लाउड सीभी मेकरहरूको समस्या</h2>
<p>धेरै अनलाइन बायोडाटा वेबसाइटमा ४५ मिनेट लगाएर विवरण भरेपछि <em>Download PDF</em> थिच्दा खाता खोल्न वा शुल्क तिर्न भनिन्छ। अझ तपाईंको फोन नम्बर, ठेगाना र अनुभव तेस्रो पक्षको सर्भरमा भण्डारण हुन्छ।</p>
<p><strong>सीभी मेकर</strong> (<a href="https://github.com/prchapagain/cv-maker" target="_blank" rel="noopener noreferrer">cv-maker</a>) पूर्ण रूपमा <strong>ब्राउजरमै (HTML, CSS, JavaScript)</strong> चल्छ—कुनै लगइन छैन, कुनै वाटरमार्क छैन, र तपाईंको व्यक्तिगत डेटा कहिल्यै बाहिर सर्भरमा अपलोड हुँदैन।</p>
<blockquote>“तपाईंको बायोडाटामा तपाईंको सम्पूर्ण व्यक्तिगत इतिहास हुन्छ। एउटा सफा PDF डाउनलोड गर्न गोपनीयता गुमाउन वा मासिक शुल्क तिर्न पर्दैन।”</blockquote>

<h2>२. गोपनीयता-पहिलो आर्किटेक्चर</h2>
<ul>
  <li><strong>अटो-सेभ (<code>localStorage</code>):</strong> लेख्दै गर्दा सबै विवरण ब्राउजरमै सुरक्षित रहन्छन्।</li>
  <li><strong>JSON ब्याकअप:</strong> आफ्नो सीभीलाई सानो <code>.json</code> फाइलमा सेभ गरेर मोबाइल, ल्यापटप वा अर्को डिभाइसमा सजिलै खोल्न सकिन्छ।</li>
  <li><strong>तुरुन्त PDF र PNG एक्सपोर्ट:</strong> भेक्टर PDF मा टेक्स्ट कपी/सर्च गर्न मिल्छ; PNG WhatsApp वा सामाजिक सञ्जालमा छिटो पठाउन उपयोगी हुन्छ।</li>
</ul>
<div class="article-callout">
  <strong>अहिले नै प्रयास गर्नुहोस्:</strong> <a href="https://prchapagain.github.io/cv-maker/" target="_blank" rel="noopener noreferrer">prchapagain.github.io/cv-maker/</a> खोलेर सीधै ब्राउजरमा आफ्नो सीभी तयार गर्नुहोस्।
</div>

<h2>३. चार व्यावसायिक टेम्पलेट छनोट</h2>
<div class="article-table-wrap">
  <table class="article-table">
    <thead><tr><th>टेम्पलेट</th><th>शैली</th><th>उपयुक्त क्षेत्र</th></tr></thead>
    <tbody>
      <tr><td><strong>Modern</strong></td><td>दुई-स्तम्भ सफा सन्तुलन</td><td>टेक्नोलोजी, डिजाइन, मिडिया र स्टार्टअप</td></tr>
      <tr><td><strong>Executive</strong></td><td>गम्भीर र सुव्यवस्थित संरचना</td><td>बैंकिङ, व्यवस्थापन, गैरसरकारी संस्था र वरिष्ठ पद</td></tr>
      <tr><td><strong>Minimal</strong></td><td>प्रशस्त खाली ठाउँ र स्पष्ट अक्षर</td><td>शैक्षिक आवेदन, अन्तर्राष्ट्रिय रिमोट काम र ATS प्रणाली</td></tr>
      <tr><td><strong>Banner</strong></td><td>आकर्षक शीर्षक पट्टी</td><td>रचनात्मक काम, फ्रिलान्सर र मार्केटिङ</td></tr>
    </tbody>
  </table>
</div>

<h2>४. राम्रो सीभीका लागि ५ उपयोगी बुँदा</h2>
<ol>
  <li>माथिका ३ हरफमा आफूले वास्तवमा के काम गर्नुभएको छ, त्यो स्पष्ट लेख्नुहोस्।</li>
  <li>कामको सूची मात्र होइन, नतिजा र उपलब्धि उल्लेख गर्नुहोस्।</li>
  <li>सबै लिङ्क, इमेल र अन्तर्राष्ट्रिय फोन कोड (<code>+977</code>) जाँच गर्नुहोस्।</li>
  <li>नयाँ आवेदकका लागि १ पृष्ठ र अनुभवीका लागि अधिकतम २ पृष्ठ पर्याप्त हुन्छ।</li>
  <li>फाइल नाम सफा राख्नुहोस्: जस्तै <code>Ram-Thapa-CV.pdf</code>।</li>
</ol>
<p>स्रोत कोड: <a href="https://github.com/prchapagain/cv-maker" target="_blank" rel="noopener noreferrer">github.com/prchapagain/cv-maker</a>।</p>
`,

  "fm-player": `
<h2>१. प्रवासमा नेपाली रेडियो र टिभीको महत्त्व</h2>
<p>घरबाट हजारौँ किलोमिटर टाढा काम वा अध्ययन गरिरहेका लाखौँ नेपालीका लागि आफ्नै भाषाको समाचार र लोकगीत सुन्ने क्षण भावनात्मक रूपमा घरसँग जोडिने पुल हो। <strong>मेरोट्युब र नेपाली एफएम प्लेयर</strong> (<a href="https://github.com/prchapagain/merotube" target="_blank" rel="noopener noreferrer">merotube</a>) को लक्ष्य सरल छ: <strong>कुनै एप इन्स्टल नगरी मोबाइल वा डेस्कटप ब्राउजरबाटै सिधै नेपाली टिभी, चलचित्र र एफएम सुन्न–हेर्न मिल्ने</strong>।</p>
<blockquote>“बेलुका खाना बनाउँदा ब्राउजरमै नेपाली रेडियोको परिचित आवाज बज्दा दूरी एकै क्षणमा छोटिन्छ।”</blockquote>

<h2>२. ब्राउजर स्ट्रिमिङ (HLS .m3u8) कसरी काम गर्छ?</h2>
<div class="article-table-wrap">
  <table class="article-table">
    <thead><tr><th>तह (Layer)</th><th>काम</th><th>श्रोता/दर्शकलाई फाइदा</th></tr></thead>
    <tbody>
      <tr><td><strong>मास्टर प्लेलिस्ट (<code>.m3u8</code>)</strong></td><td>उपलब्ध क्वालिटी सूची (360p, 720p, अडियो)</td><td>कमजोर नेटवर्कमा पनि नअड्किने गरी गुणस्तर स्वतः समायोजन हुन्छ।</td></tr>
      <tr><td><strong>सानो खण्ड (Segments)</strong></td><td>प्रत्यक्ष प्रसारणलाई २–६ सेकेन्डका टुक्रामा पठाउने</td><td>सामान्य Wi-Fi र मोबाइल डेटा दुवैमा छिटो खुल्छ।</td></tr>
      <tr><td><strong>Video.js प्लेयर</strong></td><td>Safari र Chrome/Firefox दुवैमा HLS प्लेब्याक</td><td>सबै उपकरणमा एउटै सहज नियन्त्रण।</td></tr>
    </tbody>
  </table>
</div>
<div class="article-callout">
  <strong>लाइभ खोल्नुहोस्:</strong> <a href="https://prchapagain.github.io/merotube/" target="_blank" rel="noopener noreferrer">prchapagain.github.io/merotube/</a> मा गएर सिधै ब्राउजरबाट स्ट्रिम अनुभव गर्नुहोस्।
</div>

<h2>३. वास्तविक चुनौती र सरल डिजाइन</h2>
<ul>
  <li><strong>CORS र HTTPS:</strong> आधुनिक ब्राउजरमा सुरक्षित HTTPS स्ट्रिम मात्र चल्छ र सर्भरले अनुमति हेडर पठाउनुपर्छ।</li>
  <li><strong>मोबाइल अटोप्ले:</strong> मोबाइल ब्राउजरमा श्रोताले एक पटक ट्याप गरेपछि मात्र आवाज चालू हुन्छ, त्यसैले ठूला र स्पष्ट बटनहरू राखिएका छन्।</li>
  <li><strong>सफा रात्रिकालीन अनुभव:</strong> राती सुत्नुअघि रेडियो वा समाचार सुन्दा आँखालाई आराम दिने गाढा थिम।</li>
</ul>
<p>स्रोत कोड: <a href="https://github.com/prchapagain/merotube" target="_blank" rel="noopener noreferrer">github.com/prchapagain/merotube</a>। सँगै बाल्यकालको रेडियो सम्झना समेटिएको कविता <a href="../../writings/yauta-samachar/"><em>एउटा समाचार</em></a> पनि पढ्नुहोस्।</p>
`
};

const countWords = (html) =>
  String(html || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean).length;

for (const w of writings) {
  if (META[w.id]) {
    w.title = META[w.id].title;
    w.titleNe = META[w.id].titleNe;
    w.excerpt = META[w.id].excerpt;
    w.excerptNe = META[w.id].excerptNe;
  }
  if (NE_ESSAYS[w.id]) {
    w.htmlNe = NE_ESSAYS[w.id].trim();
  }
  // Keep accurate wordCount/readMinutes based on primary article + reading notes
  const totalWords = countWords(w.html) + countWords(w.notesHtml || "");
  w.wordCount = totalWords;
  w.readMinutes = Math.max(2, Math.ceil(totalWords / 185));
}

fs.writeFileSync(path, JSON.stringify(writings, null, 2) + "\n", "utf8");
console.log("Updated all 14 writings with clean bilingual EN/NE titles, excerpts & full Nepali essay bodies!");
writings.forEach(w => console.log(`- ${w.id.padEnd(35)} | ${w.title} || ${w.titleNe} | htmlNe=${!!w.htmlNe}`));
