import fs from "node:fs";

const path = "data/pr_writings.json";
const writings = JSON.parse(fs.readFileSync(path, "utf8"));

// ===========================================================================
// 1. FIVE FULL-LENGTH RESEARCHED TECHNICAL & CULTURAL ESSAYS (1,000-1,350w each)
// ===========================================================================
const LONG_ESSAYS = {
  "nepdate-patro": `
<nav class="article-toc" aria-label="Article contents">
  <span class="article-toc-title">In This Deep Dive</span>
  <ol>
    <li><a href="#why-calm-calendar">Why Nepal Needed a Calmer, Ad-Free Calendar</a></li>
    <li><a href="#bs-mechanics">How Bikram Sambat Actually Works (And Why Conversion Is Hard)</a></li>
    <li><a href="#panchang-elements">Inside the Five Limbs of Panchang</a></li>
    <li><a href="#npt-offset">The UTC+5:45 Time Zone &amp; Astronomical Reference</a></li>
    <li><a href="#architecture">Engineering for Speed: Lookup Tables, Offline Mode &amp; Android</a></li>
    <li><a href="#festival-rules">Festivals, Tithis &amp; Regional Observances</a></li>
    <li><a href="#lessons">Design Principles &amp; What Comes Next</a></li>
  </ol>
</nav>

<h2 id="why-calm-calendar">1. Why Nepal Needed a Calmer, Ad-Free Calendar</h2>
<p>Open almost any popular Nepali calendar app or website today and the actual date is often buried beneath pop-up banners, flashing astrologer ads, clickbait headlines, and bloated tracking scripts. Yet a calendar is one of the most utilitarian tools a person opens every single day: checking a festival date, verifying a birth certificate in Bikram Sambat (BS), converting a contract deadline into Gregorian (AD), or confirming the sunrise window for a family ritual.</p>

<p><strong>NepDate Patro</strong> began as a straightforward response to that frustration. The goal was simple: build a fast, accurate, completely ad-free Nepali calendar ecosystem spanning the web and Android where the date, tithi, and cultural context are immediately readable without fighting the interface.</p>

<blockquote>“A calendar should feel like glancing at a clean wall chart in morning light — calm, instantaneous, and trustworthy enough that you never doubt whether a month has 30 or 32 days.”</blockquote>

<h2 id="bs-mechanics">2. How Bikram Sambat Actually Works (And Why Conversion Is Hard)</h2>
<p>Unlike the Gregorian (AD) calendar—where every month has a fixed length except February during leap years—the Nepali <strong>Bikram Sambat (BS)</strong> calendar is fundamentally solar-sidereal (<em>sauramasa</em>) in its civil month boundaries, anchored to the moment the Sun enters each sidereal zodiac sign (<em>Sankranti</em>). Because Earth’s orbit is slightly elliptical (moving faster near perihelion in January and slower near aphelion in July), the time the Sun spends in each 30° zodiac sector varies naturally throughout the year.</p>

<p>In practical engineering terms, that means BS months cannot be calculated with a trivial four-year leap rule. Depending on the year and the exact Sankranti instant measured in Nepal Standard Time:</p>

<div class="article-table-wrap">
  <table class="article-table">
    <thead>
      <tr>
        <th>Season / Month Group</th>
        <th>Typical BS Months</th>
        <th>Possible Day Range</th>
        <th>Astronomical Reason</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Spring – Monsoon</strong></td>
        <td>Baisakh, Jestha, Asar, Shrawan</td>
        <td>30 – 32 days</td>
        <td>Earth approaches aphelion (~July); Sun appears to move slower across the ecliptic.</td>
      </tr>
      <tr>
        <td><strong>Autumn Transition</strong></td>
        <td>Bhadra, Ashoj, Kartik</td>
        <td>29 – 31 days</td>
        <td>Intermediate orbital speed as Earth accelerates after aphelion.</td>
      </tr>
      <tr>
        <td><strong>Winter – Late Winter</strong></td>
        <td>Mangsir, Poush, Magh, Falgun</td>
        <td>29 – 30 days</td>
        <td>Earth approaches perihelion (~January); Sun crosses 30° sidereal arcs faster.</td>
      </tr>
      <tr>
        <td><strong>Equinox Return</strong></td>
        <td>Chaitra</td>
        <td>30 – 31 days</td>
        <td>Completes the sidereal solar cycle before Mesha Sankranti (Baisakh 1).</td>
      </tr>
    </tbody>
  </table>
</div>

<p>In addition, the civil year totals either <strong>365 or 366 days</strong> (occasionally producing a 32-day Asar or Jestha). That is why reliable Nepali date converters pair verified annual month-length lookup arrays (often covering BS 2000–2090+) with a strict reference anchor date—computing day offsets from that anchor rather than attempting fragile modulo math.</p>

<div class="article-callout">
  <strong>Try it inside this lab:</strong> Visit the <a href="../../lab/?tab=calendar">Digital Workbench BS ↔ AD Converter &amp; Panchang Explorer</a> to convert dates between BS 2000–2090 and AD live in the browser with zero server calls.
</div>

<h2 id="panchang-elements">3. Inside the Five Limbs of Panchang</h2>
<p>Civil dates tell you the day of the solar month, while cultural life across Nepal follows the <strong>Panchang</strong> (literally “five limbs”). Understanding those five astronomical quantities makes calendar design far more honest and accurate:</p>
<ul>
  <li><strong>Tithi (Lunar Day):</strong> Defined by every 12° of angular separation between the Moon and the Sun (<span class="mono">moonLon − sunLon</span>). Because the Moon’s speed fluctuates, a single tithi can last anywhere from roughly 19 to 26 hours—creating occasional <em>kshaya tithi</em> (skipped at sunrise) or <em>vriddhi tithi</em> (spanning two sunrises).</li>
  <li><strong>Vara (Weekday):</strong> The familiar seven-day solar cycle from Aitabar (Sunday) through Shanibar (Saturday).</li>
  <li><strong>Nakshatra (Lunar Mansion):</strong> The Moon’s position across 27 equal divisions of the sidereal zodiac (13°20′ each), from Ashwini to Revati.</li>
  <li><strong>Yoga:</strong> Calculated from the <em>sum</em> of sidereal solar and lunar longitudes divided into 27 segments of 13°20′.</li>
  <li><strong>Karana:</strong> Half of a tithi (6° angular separation), used primarily in traditional auspicious timing (<em>muhurta</em>).</li>
</ul>

<h2 id="npt-offset">4. The UTC+5:45 Time Zone &amp; Astronomical Reference</h2>
<p>Nepal Standard Time (<strong>NPT, UTC+05:45</strong>) is one of the rare quarter-hour time zones in the world, chosen in 1986 to match the local solar meridian near <strong>Gaurishankar / 86°15′E</strong>. Any calendar app that carelessly uses UTC midnight or India Standard Time (UTC+05:30, fifteen minutes behind) risks misclassifying a <em>tithi</em> or <em>Sankranti</em> boundary right around sunrise.</p>

<p>Because traditional Nepali observances anchor the civil day’s festival to the tithi prevailing at local sunrise (<em>udaya-tithi</em>), handling timezone math explicitly—converting UTC timestamps directly to <code>+05:45</code> without letting the browser’s OS locale distort the hour—prevents subtle off-by-one bugs for Nepalis living abroad in the US, Europe, Gulf states, Japan, or Australia.</p>

<h2 id="architecture">5. Engineering for Speed: Lookup Tables, Offline Mode &amp; Android</h2>
<p>Originally launched as a lightweight web experience at <a href="https://nepdate.khumnath.com.np" target="_blank" rel="noopener noreferrer">nepdate.khumnath.com.np</a>, NepDate proved that instant startup matters more than flashy widgets. Every interaction follows three architectural rules:</p>
<ul>
  <li><strong>Tiny Client-Side Core:</strong> Representing 90+ years of BS month lengths requires only a couple kilobytes of integer arrays—meaning conversion happens in microseconds offline with zero network dependency.</li>
  <li><strong>Offline-First Android Port:</strong> Moving from the web to a native Android application meant keeping sunrise, tithi, and month lookup logic entirely local to the device. No spinner while waiting on a remote API, minimal battery draw, and reliable access even on slow hill-region mobile connections.</li>
  <li><strong>Zero Dark Patterns:</strong> No interstitial video ads blocking today’s date, no excessive background permissions, and clean high-contrast typography readable outdoors and in dark night mode.</li>
</ul>

<h2 id="festival-rules">6. Festivals, Tithis &amp; Regional Observances</h2>
<p>One of the hardest non-technical problems in building a Nepali calendar is cultural nuance. National festivals like <strong>Bada Dashain</strong>, <strong>Tihar</strong>, and <strong>Chhath</strong> depend on lunar tithis combined with specific evening or afternoon windows (<em>Vijaya Dashami</em>, <em>Lakshmi Puja</em>, <em>Sandhya Arghya</em>). Regional jatras—such as Indra Jatra, Gai Jatra, Ghode Jatra, Maghe Sankranti, and Lhosar traditions—follow their own community calendars (including Nepal Sambat and lunar Tibetan-origin reckoning). Modeling each festival as structured metadata rather than hard-coded text makes future updates auditable and easy to verify against official Panchang publications.</p>

<h2 id="lessons">7. Design Principles &amp; What Comes Next</h2>
<p>Building NepDate reinforced a lesson that shapes everything in <strong>PR Chapagain Labs</strong>: respectful software respects both your time and your culture. Instead of stuffing twenty unrelated widgets onto one screen, focus on doing the core math cleanly, explaining the sky accurately, and giving the reader room to breathe.</p>
<p>Explore the live <a href="../../lab/?tab=calendar">BS ↔ AD Converter &amp; Panchang Explorer</a> inside the Digital Workbench, or browse the <a href="../../projects/nepdate-patro/">NepDate Patro showcase page</a>.</p>
`,

  "madalvst-by-pk": `
<nav class="article-toc" aria-label="Article contents">
  <span class="article-toc-title">In This Deep Dive</span>
  <ol>
    <li><a href="#heartbeat">Why the Madal Is the Heartbeat of Nepali Folk Music</a></li>
    <li><a href="#acoustics">Acoustic Anatomy: Wood, Parchment, and Khari Paste</a></li>
    <li><a href="#rhythms">Core Folk Rhythms &amp; Traditional Bol Notation</a></li>
    <li><a href="#sampling">Capturing Realism: Velocity Layers &amp; Round-Robin Sampling</a></li>
    <li><a href="#plugin-eng">Inside the VST3 / AU Plugin Architecture</a></li>
    <li><a href="#mixing">Mixing a Virtual Madal Inside Modern DAWs</a></li>
    <li><a href="#try-browser">Play It Right Now in Your Browser</a></li>
  </ol>
</nav>

<h2 id="heartbeat">1. Why the Madal Is the Heartbeat of Nepali Folk Music</h2>
<p>From hilltop <em>Dohori</em> evenings and monsoon <em>Asare</em> songs to wedding processions and festival <em>Deusi-Bhailo</em>, the <strong>Madal (मादल)</strong> anchors Nepali musical identity. Unlike uniform studio drum kits, a hand-crafted Madal breathes with organic pitch glides, subtle skin slap, and warm hollow-body resonance.</p>

<p>Yet for independent Nepali producers, composers, and diaspora musicians recording inside bedroom studios, capturing a real Madal cleanly is remarkably difficult. Low-end room modes muddle the bass head, condenser microphones bleed ambient traffic, and finding an experienced player on demand isn’t always possible. <strong>Nepali Madal VST</strong> (repository: <a href="https://github.com/prchapagain/advancedmadal" target="_blank" rel="noopener noreferrer">advancedmadal</a>) started with a preservation goal: make authentic, expressive Madal articulations playable inside any modern desktop DAW.</p>

<blockquote>“A digital folk instrument fails the moment every hit sounds identical. The soul of the Madal lives in tiny variations of finger tension, wrist angle, and air moving through seasoned wood.”</blockquote>

<h2 id="acoustics">2. Acoustic Anatomy: Wood, Parchment, and Khari Paste</h2>
<p>To synthesize or sample a Madal convincingly, you have to understand why it sounds unlike a western tom, djembe, or tabla:</p>
<ul>
  <li><strong>Hollow Barrel Body (काठ):</strong> Traditionally carved from dense, resonant hardwoods such as <em>Khamari</em>, <em>Uttis</em>, or jackfruit (<em>Katahār</em>), wider in the center and slightly tapered at each end. The cavity acts as a Helmholtz-like resonator boosting fundamental warmth around 90–180 Hz.</li>
  <li><strong>Dual Asymmetric Heads (दायाँ र बायाँ):</strong> The smaller right head (<em>dayāṅ</em> / treble) produces crisp, bright snaps and ringing melodic tones; the larger left head (<em>bayāṅ</em> / bass) delivers the deep earthy pulse that carries folk grooves.</li>
  <li><strong>The Khari Paste (खरी):</strong> A black circular tuning mass made traditionally from iron filings, rice paste, and soot applied cleanly to the center of both heads. Unlike uniform drum skins, this central mass concentrates harmonic overtones into near-harmonic ratios—giving the Madal its singing pitch rather than pure atonal noise.</li>
  <li><strong>Leather Strapping (तुना):</strong> Tensioned hide straps criss-cross the barrel horizontally, letting players fine-tune pitch by shifting tension before performances.</li>
</ul>

<h2 id="rhythms">3. Core Folk Rhythms &amp; Traditional Bol Notation</h2>
<p>Nepali percussionists learn and communicate patterns vocally through <strong>bols</strong> (syllabic drum mnemonics). Programming a virtual Madal feels authentic only when the groove respects natural accents and slight human swing—not rigid robotic quantization:</p>

<div class="article-table-wrap">
  <table class="article-table">
    <thead>
      <tr>
        <th>Rhythm (ताल)</th>
        <th>Meter / Feel</th>
        <th>Typical Tempo</th>
        <th>Representative Bol Pattern</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Jhyaure (झ्याउरे)</strong></td>
        <td>6/8 · Lillting folk bounce</td>
        <td>112 – 132 BPM</td>
        <td><em>Ghin – Ta – Dhin | Na – Kha – Ta</em></td>
      </tr>
      <tr>
        <td><strong>Keherwa (कहरवा)</strong></td>
        <td>4/4 · Steady driving groove</td>
        <td>96 – 120 BPM</td>
        <td><em>Dha – Ge – Na – Ti | Na – Ka – Dhi – Na</em></td>
      </tr>
      <tr>
        <td><strong>Dadra (दादरा)</strong></td>
        <td>3/4 · Flowing waltz pulse</td>
        <td>88 – 110 BPM</td>
        <td><em>Dha – Dhin – Na | Dha – Tun – Na</em></td>
      </tr>
      <tr>
        <td><strong>Tamang Selo (सेलो)</strong></td>
        <td>4/4 · Energetic syncopated lift</td>
        <td>118 – 138 BPM</td>
        <td><em>Dhin – Ta – Ta – Kha | Ghin – Tin – Dhin – Ta</em></td>
      </tr>
      <tr>
        <td><strong>Maruni (मारुनी)</strong></td>
        <td>2/4 / 4/4 · Ceremonial swing</td>
        <td>92 – 114 BPM</td>
        <td><em>Dha – Kha – Dhin – Na | Tin – Ta – Tun – Na</em></td>
      </tr>
    </tbody>
  </table>
</div>

<div class="article-callout">
  <strong>Try these patterns live:</strong> Open the <a href="../../madal/">Virtual Madal Room</a> to trigger all 8 synthesized strokes (<em>Ghin, Dhin, Dha, Ta, Na, Kha, Tin, Tun</em>), switch between Jhyaure, Keherwa, Dadra, Tamang Selo, and Maruni presets, dial Studio Reverb &amp; Folk Swing, and watch the live oscilloscope &amp; spectrum analyzer.
</div>

<h2 id="sampling">4. Capturing Realism: Velocity Layers &amp; Round-Robin Sampling</h2>
<p>The notorious “machine-gun effect” happens whenever a sampler plays the exact same audio clip repeatedly during fast rolls. To avoid lifeless patterns, authentic folk plugin sampling relies on two critical techniques:</p>
<ul>
  <li><strong>Velocity Layers:</strong> Recording each stroke (soft finger tap, medium palm strike, hard rim slap) separately across dynamic levels. Soft hits carry warm woody resonance; hard hits introduce brighter skin transients and slight natural pitch bloom.</li>
  <li><strong>Round-Robin Cycling:</strong> Capturing 3–6 subtle takes per stroke at identical loudness and rotating through them automatically. Even repeated eighth-note strokes breathe like a human wrist alternating pressure.</li>
  <li><strong>Clean Transient Editing:</strong> Trimming leading silence down to zero-crossing points ensures the MIDI trigger lands precisely on the musical grid inside FL Studio, Ableton Live, Logic Pro, or Cubase without sluggish pre-delay.</li>
</ul>

<h2 id="plugin-eng">5. Inside the VST3 / AU Plugin Architecture</h2>
<p>Modern plugin distribution spans two ecosystems: <strong>VST3</strong> (Windows &amp; macOS DAWs) and <strong>Audio Unit (AU)</strong> (macOS Logic Pro / GarageBand). Building around C++ / JUCE frameworks separates the real-time audio thread—where allocating memory or touching disk causes instant clicks and dropouts—from the graphical user interface thread.</p>
<p>Key engineering considerations for a lightweight Madal plugin include pre-buffering short attack headers in RAM, applying gentle velocity-mapped envelopes (attack, release, gain, pan), supporting scale/pitch fine-tuning so the drum locks musically to the song’s tonic key, and providing zero-latency direct playback for live MIDI keyboard triggering.</p>

<h2 id="mixing">6. Mixing a Virtual Madal Inside Modern DAWs</h2>
<p>Once your Madal pattern feels alive, tasteful processing helps it sit seamlessly beside acoustic guitars, bansuri, synths, or modern basslines:</p>
<ul>
  <li><strong>Carve Low-End Space:</strong> Apply a gentle high-pass filter around 50–65 Hz to remove sub-rumble while letting the fundamental body punch around 100–145 Hz breathe.</li>
  <li><strong>Reduce Boxiness Carefully:</strong> A subtle 2–3 dB cut around 320–450 Hz often opens clarity when pairing Madal with male vocals or acoustic strumming.</li>
  <li><strong>Keep Folk Swing Intact:</strong> Even on a grid-locked track, delaying off-beat treble taps by 5–12 milliseconds gives the pattern an unmistakable mountain lilt.</li>
  <li><strong>Short Room Space:</strong> Avoid giant cavernous hall reverbs on rapid folk rolls; a tight wooden-room reverb (0.6–1.1s decay) keeps every crisp <em>ta</em> and <em>kha</em> articulation intact.</li>
</ul>

<h2 id="try-browser">7. Play It Right Now in Your Browser</h2>
<p>Explore the open repository at <a href="https://github.com/prchapagain/advancedmadal" target="_blank" rel="noopener noreferrer">github.com/prchapagain/advancedmadal</a>, visit the <a href="../../projects/madal-vst/">Nepali Madal VST experiment page</a>, or jump straight into the <a href="../../madal/">Virtual Madal Room</a> to tap live beats directly on desktop or mobile.</p>
`,

  "merobaja-pro-vst": `
<nav class="article-toc" aria-label="Article contents">
  <span class="article-toc-title">In This Deep Dive</span>
  <ol>
    <li><a href="#gap">The Representation Gap in Global Music Software</a></li>
    <li><a href="#palette">Anatomy of the Himalayan &amp; Eastern Instrument Palette</a></li>
    <li><a href="#microtones">Microtones, Meend &amp; Expressive Articulation Beyond 12-TET</a></li>
    <li><a href="#cross-platform">Packaging Plugins Across macOS &amp; Windows</a></li>
    <li><a href="#workflow">Arrangement Recipes for Folk, Film &amp; Lo-Fi Fusion</a></li>
    <li><a href="#preservation">Digital Instruments as Living Cultural Archives</a></li>
  </ol>
</nav>

<h2 id="gap">1. The Representation Gap in Global Music Software</h2>
<p>Install almost any commercial music production suite and you instantly gain dozens of pristine orchestral strings, grand pianos, brass sections, and vintage analog synths—yet virtually zero authentic Nepali or Himalayan folk instruments. Composers scoring a mountain documentary, modern folk-pop track, or indie film often end up forced into generic stock “world flute” patches that miss the phrasing, ornamentation, and timbral warmth of actual South Asian playing traditions.</p>

<p><strong>MeroBaja Pro VST</strong> (repository: <a href="https://github.com/prchapagain/merobaja" target="_blank" rel="noopener noreferrer">merobaja</a>) exists to close that gap—bringing traditional Eastern and Nepali instrument textures into accessible, cross-platform VST and AU plugins designed for real everyday studio workflows on macOS and Windows.</p>

<blockquote>“When a composer has authentic folk instruments inside the same workflow as modern synths and drums, heritage stops feeling like a museum piece—it becomes living modern music.”</blockquote>

<h2 id="palette">2. Anatomy of the Himalayan &amp; Eastern Instrument Palette</h2>
<p>Traditional Nepali music balances three distinct sonic roles: earthy percussion, breath-driven melody, and resonant bowed/plucked drones. Combining them thoughtfully creates immediate sense of place without overloading a mix:</p>

<div class="article-table-wrap">
  <table class="article-table">
    <thead>
      <tr>
        <th>Sonic Role</th>
        <th>Traditional Instrument</th>
        <th>Signature Character</th>
        <th>Arrangement Tip</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Rhythm &amp; Pulse</strong></td>
        <td>Madal, Dholak, Tabla, Khaijadi</td>
        <td>Tuned skin resonance, slap dynamics</td>
        <td>Anchor tempo with tight bass hits; leave room for off-beat rolls.</td>
      </tr>
      <tr>
        <td><strong>Air &amp; Melody</strong></td>
        <td>Bansuri (bamboo flute)</td>
        <td>Breathy attack, liquid pitch glides</td>
        <td>Use legato phrasing and subtle breath swells rather than sharp block chords.</td>
      </tr>
      <tr>
        <td><strong>Soul &amp; Counterline</strong></td>
        <td>Sarangi, Tungna</td>
        <td>Vocal-like bow vibrato, sympathetic overtones</td>
        <td>Doubling a sparse folk line in unison with vocals creates instant warmth.</td>
      </tr>
      <tr>
        <td><strong>Harmony &amp; Drone</strong></td>
        <td>Harmonium, Tanpura drone</td>
        <td>Sustained reed warmth, shimmering tonic bed</td>
        <td>Keep sustained drones low in the mix to bind acoustic and electronic layers.</td>
      </tr>
    </tbody>
  </table>
</div>

<h2 id="microtones">3. Microtones, Meend &amp; Expressive Articulation Beyond 12-TET</h2>
<p>Western MIDI keyboards divide every octave into twelve equal steps (12-TET). That system excels for block harmony and chord progressions, yet Eastern melodies derive much of their emotional pull from what happens <em>between</em> piano keys:</p>
<ul>
  <li><strong>Meend (मींड / Glide):</strong> Smoothly sliding between notes rather than snapping cleanly from pitch A to pitch B—essential for authentic bansuri and sarangi lines.</li>
  <li><strong>Gamaka &amp; Kan Swar:</strong> Brief grace notes brushing an adjacent pitch just before resolving onto the target note, giving phrases vocal vulnerability.</li>
  <li><strong>Key-Switch &amp; Velocity Mapping:</strong> Routing modulation wheels (CC1) to vibrato depth or breath warmth, and pitch-bend ranges to ±2 semitones, unlocks far more realism than programming rigid flat MIDI notes.</li>
</ul>

<div class="article-callout">
  <strong>Hear the drone live:</strong> Click the musical note icon in the header anywhere on PR Chapagain Labs to toggle the continuous synthesized <strong>Ambient Himalayan Tanpura Drone</strong> while reading or exploring rhythms inside the <a href="../../madal/">Virtual Madal Room</a>.
</div>

<h2 id="cross-platform">4. Packaging Plugins Across macOS &amp; Windows</h2>
<p>Creating an instrument sound is only half the journey; musicians run diverse studio setups. Supporting both <strong>Windows (VST / VST3)</strong> and <strong>macOS (VST3 / AU)</strong> requires disciplined installer hygiene: predictable plugin scan paths, clear directory permissions, safe sample relocation so relocating libraries doesn’t trigger “missing samples” errors, and careful Apple code-signing/gatekeeper guidance for modern macOS hosts.</p>

<h2 id="workflow">5. Arrangement Recipes for Folk, Film &amp; Lo-Fi Fusion</h2>
<p>Eastern virtual instruments shine well beyond traditional genres:</p>
<ul>
  <li><strong>Modern Acoustic / Folk-Pop:</strong> Pair warm finger-picked guitar chords with a lightly swung Madal groove and a single restrained bansuri call-and-response phrase entering only in the chorus.</li>
  <li><strong>Atmospheric Film Scoring:</strong> Layer a soft tanpura drone beneath bowed strings, adding sparse pitched percussion hits soaked in short plate reverb to evoke vast mountain silence.</li>
  <li><strong>Lo-Fi / Chillhop Beats:</strong> Blend mellow dusty electric piano chords with low-passed bansuri motifs and gentle acoustic rim slaps for an unmistakably Himalayan late-night study mood.</li>
</ul>

<h2 id="preservation">6. Digital Instruments as Living Cultural Archives</h2>
<p>Every recorded sample of an authentic bamboo flute, folk drum, or bowed sarangi acts as a small time capsule of craftsmanship. Even as plugin technology evolves, preserving these timbres for younger creators ensures Nepali musical vocabulary stays playful, remixable, and present in tomorrow’s songs. Explore the repository at <a href="https://github.com/prchapagain/merobaja" target="_blank" rel="noopener noreferrer">github.com/prchapagain/merobaja</a> and the <a href="../../projects/merobaja-pro/">MeroBaja Pro experiment page</a>.</p>
`,

  "cv-maker": `
<nav class="article-toc" aria-label="Article contents">
  <span class="article-toc-title">In This Deep Dive</span>
  <ol>
    <li><a href="#problem">The Problem With “Free” Cloud Resume Builders</a></li>
    <li><a href="#privacy-arch">Privacy-First Architecture: Browser Storage &amp; JSON Backups</a></li>
    <li><a href="#templates">Choosing the Right Template: Modern, Executive, Minimal &amp; Banner</a></li>
    <li><a href="#ats-vs-design">ATS Readability vs Visual Design Balance</a></li>
    <li><a href="#pdf-export">Vector PDF vs Raster PNG Export Explained</a></li>
    <li><a href="#checklist">Practical CV Checklist for Nepali &amp; Global Applicants</a></li>
  </ol>
</nav>

<h2 id="problem">1. The Problem With “Free” Cloud Resume Builders</h2>
<p>Anyone who has searched for a “free CV maker” knows the familiar trap: spend 45 minutes carefully typing your education, job history, skills, and references—only to hit <em>Download PDF</em> and run straight into a mandatory account sign-up wall, blurred preview, or recurring subscription fee. Worse, those platforms upload sensitive personal details (phone numbers, addresses, employment records) onto third-party marketing databases.</p>

<p><strong>CV Maker</strong> (repository: <a href="https://github.com/prchapagain/cv-maker" target="_blank" rel="noopener noreferrer">cv-maker</a>) takes the opposite approach: <strong>100% client-side HTML, CSS, and JavaScript</strong>. No login, no hidden watermarks, no remote database storing your personal history—just open, write, customize, and export immediately.</p>

<blockquote>“A resume holds your entire career story and contact details. You shouldn’t have to surrender your privacy—or pay a monthly subscription—just to save a clean two-page PDF.”</blockquote>

<h2 id="privacy-arch">2. Privacy-First Architecture: Browser Storage &amp; JSON Backups</h2>
<p>Running an entire resume studio locally inside the browser keeps architecture delightfully transparent and reliable:</p>
<ul>
  <li><strong>Instant Auto-Save via <code>localStorage</code>:</strong> Every keystroke updates both the live preview canvas and local browser storage immediately—so an accidental refresh never wipes out your afternoon’s work.</li>
  <li><strong>Portable JSON Backup &amp; Restore:</strong> Because browser storage belongs to a single device, exporting your resume as a lightweight <code>.json</code> snapshot lets you save versioned backups (e.g., <em>developer-cv.json</em> vs <em>teaching-cv.json</em>) and move seamlessly between phone, laptop, and cyber cafe browsers.</li>
  <li><strong>Zero Server Exposure:</strong> Your personal photo, address, and work references never leave your machine unless you intentionally share the exported PDF file with an employer.</li>
</ul>

<div class="article-callout">
  <strong>Try it right now:</strong> Launch the live browser app at <a href="https://prchapagain.github.io/cv-maker/" target="_blank" rel="noopener noreferrer">prchapagain.github.io/cv-maker/</a> or explore notes inside the <a href="../../projects/cv-maker/">CV Maker experiment page</a>.
</div>

<h2 id="templates">3. Choosing the Right Template: Modern, Executive, Minimal &amp; Banner</h2>
<p>Good layout serves the reader—a busy recruiter typically spends just seconds scanning for role fit, recent experience, and clear contact details. CV Maker includes four distinct templates crafted around real hiring contexts:</p>

<div class="article-table-wrap">
  <table class="article-table">
    <thead>
      <tr>
        <th>Template</th>
        <th>Visual Personality</th>
        <th>Best Suited For</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Modern</strong></td>
        <td>Clean two-column balance with crisp accent headers</td>
        <td>Tech, design, digital media, startups, and multidisciplinary roles</td>
      </tr>
      <tr>
        <td><strong>Executive</strong></td>
        <td>Authoritative, symmetrical, structured hierarchy</td>
        <td>Management, banking, NGOs, engineering leads, senior positions</td>
      </tr>
      <tr>
        <td><strong>Minimal</strong></td>
        <td>Generous whitespace, crisp typography, ultra-scannable</td>
        <td>Academic applications, global remote jobs, ATS-heavy portals</td>
      </tr>
      <tr>
        <td><strong>Banner</strong></td>
        <td>Distinct header ribbon with confident personal branding</td>
        <td>Creative portfolios, freelancers, marketing, client-facing roles</td>
      </tr>
    </tbody>
  </table>
</div>

<h2 id="ats-vs-design">4. ATS Readability vs Visual Design Balance</h2>
<p>Many international employers pass incoming applications through <strong>Applicant Tracking Systems (ATS)</strong> before a human reads them. Excessive nested graphics, text baked into images, or chaotic column orders confuse those parsers. Three simple practices keep a designed CV both attractive to humans and friendly to machines:</p>
<ul>
  <li>Use clear, standard section titles (<em>Experience</em>, <em>Education</em>, <em>Skills</em>, <em>Projects</em>).</li>
  <li>Avoid rating skills with arbitrary percentage bars (e.g., “Python: 85%”)—list concrete tools, outputs, and real projects instead.</li>
  <li>Keep fonts clean and readable at 9.5–11 pt body size with strong dark-on-white contrast for printing.</li>
</ul>

<h2 id="pdf-export">5. Vector PDF vs Raster PNG Export Explained</h2>
<p>Why does the export method matter? A <strong>vector PDF</strong> preserves real selectable text—meaning recruiters can copy your email, search keywords, and print at razor-sharp clarity regardless of zoom level. A <strong>high-resolution PNG</strong> excels when sharing a quick visual preview over WhatsApp, Messenger, or social posts where mobile apps render images inline instantly. Supporting both formats directly inside the browser removes the need for external converter websites.</p>

<h2 id="checklist">6. Practical CV Checklist for Nepali &amp; Global Applicants</h2>
<ol>
  <li><strong>Tailor the top 3 lines:</strong> Replace generic “hardworking team player” summaries with what you actually build, manage, or write.</li>
  <li><strong>Lead bullets with outcomes:</strong> Describe what improved, shipped, saved, or reached readers—not just daily duties.</li>
  <li><strong>Verify links &amp; dates:</strong> Test every GitHub, portfolio, or LinkedIn link and ensure phone numbers include <code>+977</code> for international applications.</li>
  <li><strong>Keep length tight:</strong> One crisp page for early-career roles; two well-paced pages maximum for extensive experience.</li>
  <li><strong>Save a clean filename:</strong> Use <code>Firstname-Lastname-CV.pdf</code> rather than <code>final_new_2.pdf</code>.</li>
</ol>
<p>Explore the full open-source code at <a href="https://github.com/prchapagain/cv-maker" target="_blank" rel="noopener noreferrer">github.com/prchapagain/cv-maker</a>.</p>
`,

  "fm-player": `
<nav class="article-toc" aria-label="Article contents">
  <span class="article-toc-title">In This Deep Dive</span>
  <ol>
    <li><a href="#diaspora">Why Live Radio &amp; TV Still Matter to the Nepali Diaspora</a></li>
    <li><a href="#hls">How Browser Streaming Works: HLS (.m3u8) &amp; Adaptive Bitrate</a></li>
    <li><a href="#videojs">Inside MeroTube’s HTML5 &amp; Video.js Architecture</a></li>
    <li><a href="#real-world">Real-World Stream Reliability: CORS, Mobile Audio &amp; Fallbacks</a></li>
    <li><a href="#ux-design">Designing a Calm, One-Tap Channel Experience</a></li>
    <li><a href="#explore">Try MeroTube &amp; Inspect the Code</a></li>
  </ol>
</nav>

<h2 id="diaspora">1. Why Live Radio &amp; TV Still Matter to the Nepali Diaspora</h2>
<p>For millions of Nepalis living, studying, or working far from home, a familiar voice reading morning news or playing evening <em>Lok Dohori</em> does more than pass time—it compresses distance. Long before social video feeds dominated smartphones, rural hill homes gathered around battery-powered radios for the news chime and folk broadcasts. Even today, tuning in to a Nepali FM station or live television channel straight from a browser keeps a living thread connected to home.</p>

<p><strong>MeroTube &amp; Nepali FM Radio Player</strong> (repository: <a href="https://github.com/prchapagain/merotube" target="_blank" rel="noopener noreferrer">merotube</a>) explores a simple promise: <strong>zero installs, zero clutter, instant playback across desktop and mobile browsers</strong>.</p>

<blockquote>“Hearing a live Nepali radio broadcast while cooking dinner thousands of miles away turns an ordinary browser tab into a window straight back home.”</blockquote>

<h2 id="hls">2. How Browser Streaming Works: HLS (.m3u8) &amp; Adaptive Bitrate</h2>
<p>Unlike downloading a static MP4 video, live radio and television arrive continuously via <strong>HLS (HTTP Live Streaming)</strong>. Instead of one giant unending file, the streaming server slices live audio/video into tiny segments (usually 2–6 seconds each) indexed by a plain-text playlist file ending in <code>.m3u8</code>.</p>

<div class="article-table-wrap">
  <table class="article-table">
    <thead>
      <tr>
        <th>Streaming Layer</th>
        <th>What It Does</th>
        <th>Why It Matters for Listeners</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Master Playlist (<code>.m3u8</code>)</strong></td>
        <td>Lists available quality streams (e.g., 360p, 720p, audio-only)</td>
        <td>Lets the player drop quality smoothly on weak mobile data instead of freezing.</td>
      </tr>
      <tr>
        <td><strong>Media Segments (<code>.ts</code> / <code>.m4s</code>)</strong></td>
        <td>Short sequential chunks served over regular HTTPS/CDN</td>
        <td>Works cleanly through everyday Wi-Fi, office, and cellular networks.</td>
      </tr>
      <tr>
        <td><strong>Client Buffer</strong></td>
        <td>Holds a few seconds of upcoming chunks in memory</td>
        <td>Absorbs brief signal dips without cutting off mid-sentence.</td>
      </tr>
      <tr>
        <td><strong>Browser Engine (Video.js)</strong></td>
        <td>Wraps native Safari HLS and MSE-based playback on Chrome/Firefox</td>
        <td>Delivers consistent controls across Android, iOS, Windows, and macOS.</td>
      </tr>
    </tbody>
  </table>
</div>

<h2 id="videojs">3. Inside MeroTube’s HTML5 &amp; Video.js Architecture</h2>
<p>Apple Safari supports HLS natively inside the HTML5 <code>&lt;video&gt;</code> element, while Chromium-based browsers and Firefox rely on JavaScript Media Source Extensions (MSE). Pairing lightweight vanilla HTML/CSS/JavaScript with <strong>Video.js</strong> bridges both environments behind one responsive player interface.</p>
<p>Keeping the application purely static—without heavy backend transcoding servers—means the channel guide loads almost instantaneously even on low-end smartphones, deploys cleanly on GitHub Pages, and remains effortless for contributors to maintain as public broadcast URLs change over time.</p>

<div class="article-callout">
  <strong>Open the live player:</strong> Visit <a href="https://prchapagain.github.io/merotube/" target="_blank" rel="noopener noreferrer">prchapagain.github.io/merotube/</a> or view project notes inside the <a href="../../projects/merotube/">MeroTube experiment page</a>.
</div>

<h2 id="real-world">4. Real-World Stream Reliability: CORS, Mobile Audio &amp; Fallbacks</h2>
<p>Building a web-based live stream aggregator quickly reveals edge cases you never see with local video files:</p>
<ul>
  <li><strong>CORS Headers:</strong> Modern browsers block JavaScript players from reading playlists hosted on servers that omit <code>Access-Control-Allow-Origin</code> headers—requiring careful testing of every stream source directly inside target browsers.</li>
  <li><strong>Mixed-Content Blocking:</strong> HTTPS websites cannot silently load older insecure <code>http://</code> Icecast/Shoutcast radio relays; modern streams must route over HTTPS to avoid browser security rejections.</li>
  <li><strong>Autoplay Policies:</strong> Mobile Safari and Chrome block unmuted autoplay until a listener taps explicitly. Providing crisp, large play/channel controls ensures the very first tap starts playback cleanly.</li>
  <li><strong>Stream Link Drift:</strong> Public broadcasters rotate CDN tokens and endpoints periodically, making clear active-channel feedback and graceful error messaging essential rather than leaving listeners staring at an infinite spinner.</li>
</ul>

<h2 id="ux-design">5. Designing a Calm, One-Tap Channel Experience</h2>
<p>Whether someone opens MeroTube for breaking news, cricket commentary, a Nepali movie, or quiet background radio while working, navigation should disappear into the background: clearly grouped channel lists, obvious active playback highlighting, fast switching without full page reloads, and dark twilight colors comfortable during late-night listening.</p>

<h2 id="explore">6. Try MeroTube &amp; Inspect the Code</h2>
<p>Browse the source code, topics, and live deployment at <a href="https://github.com/prchapagain/merotube" target="_blank" rel="noopener noreferrer">github.com/prchapagain/merotube</a>, or read the companion nostalgic poem <a href="../../writings/yauta-samachar/"><em>Yauta Samachar</em></a> about growing up listening to the evening radio news.</p>
`
};

// ===========================================================================
// 2. LITERARY READING NOTES FOR ALL 9 ORIGINAL POEMS, MUKTAKS & STORIES
//    (PR Chapagain's exact original text in `html` stays 100% UNTOUCHED!)
// ===========================================================================
const LITERARY_NOTES = {
  "sapana-ra-mera-ba": `
<span class="reading-notes-kicker">Editorial Reading Notes · साहित्यिक सन्दर्भ र विश्लेषण</span>
<h2>सपना, मौनता र बाको संघर्षको कथा</h2>
<p><strong>विषयवस्तु र भाव:</strong> “सपना र मेरा बा” नेपाली युवापुस्ताको भित्री बेचैनी र बाबु–छोराबीचको कहिल्यै नभनिने गहिरो प्रेमको संवेदनशील चित्रण हो। कथाको सुरुवात सुनसान रातमा बालिएको चुरोटको धुवाँ र १० रुपैयाँको प्रतीकात्मक दहनबाट हुन्छ—जसले खाली रित्तिँदै गएको आत्मसमीक्षा र भोलिको अनिश्चितता दुवैलाई एउटै दृश्यमा बाँधिदिन्छ।</p>
<h3>बिम्ब, प्रतीक र कथा-शिल्प</h3>
<ul>
  <li><strong>रात र धुवाँको प्रतीक:</strong> एकान्त रातमा उड्ने धुवाँ न केवल तनावको संकेत हो, बरु समय, उमेर र नपुगेका सपनाहरू बिस्तारै जल्दै गएको अनुभूतिको दृश्य रूपक हो।</li>
  <li><strong>बाले नबोलेका शब्दहरू:</strong> नेपाली समाजमा बा पात्र प्रायः कडा वा मौन देखिन्छन्, तर उनको हर निर्णय, पसिना र सन्तानप्रतिको चिन्तामा गहिरो वात्सल्य लुकेको हुन्छ।</li>
  <li><strong>आत्मकथात्मक स्वाभाविकता:</strong> कथाको सरल बोलचाल शैलीले पाठकलाई कुनै साहित्यिक कृति पढिरहेको भन्दा नजिकै बसेर साथीको मनको कुरा सुनिरहेको अनुभूति दिलाउँछ।</li>
</ul>
<h3>English Reader’s Context</h3>
<p><em>Sapana RA Mera BA</em> is a candid, intimate Nepali reflection on late-night self-doubt, adulthood pressures, and the unspoken emotional weight carried between a son and his father. Rather than dramatic plot twists, its power comes from honesty, sensory stillness, and quiet recognition that every Nepali household understands.</p>
`,

  "sachhai-samjhinnau-malai": `
<span class="reading-notes-kicker">Editorial Reading Notes · साहित्यिक सन्दर्भ र विश्लेषण</span>
<h2>विछोड, स्मृति र अनुत्तरित प्रश्नको कविता</h2>
<p><strong>विषयवस्तु र भाव:</strong> “साँच्चै सम्झिन्नौ मलाई?” शीर्षककै प्रश्नबाट सुरु हुने यो कविता प्रेमपछि बाँकी रहने एकतर्फी प्रतीक्षा र मधुर पीडाको गीत हो। कविताले आरोप लगाउँदैन, बरु कोमल गुनासो गर्छ—मानिस टाढा गए पनि साँझको जुन, बादल, बाडुल्की र एकान्त क्षणहरूमा ऊ कतै न कतै फर्केर आउँछ कि भन्ने झिनो आशा यसमा धड्किरहन्छ।</p>
<h3>बिम्ब, प्रतीक र लय</h3>
<ul>
  <li><strong>जुन र बादलको दृश्य:</strong> “राती अबेर बादलहरूसँग रमाएको जुन एक्लै हेर्दा” पंक्तिले उज्यालो र अँध्यारोबीचको एक्लोपनलाई सहजै आँखाअगाडि उभ्याइदिन्छ।</li>
  <li><strong>लोक-विश्वासको प्रयोग:</strong> <em>बाडुल्की लाग्नु</em> (कसैले सम्झेको जनविश्वास) र <em>मन्दिरमा खुसी माग्नु</em> जस्ता परिचित सांस्कृतिक सन्दर्भले कवितालाई नेपाली हृदयसँग तुरुन्त जोड्छ।</li>
  <li><strong>आवृत्ति (Repetition) को शिल्प:</strong> “साँच्चै सम्झिन्नौ मलाई?” प्रश्न बारम्बार दोहोरिँदा कवितामा गीतको जस्तो आन्तरिक लय र भावुक गहिराइ निर्माण हुन्छ।</li>
</ul>
<h3>English Reader’s Context</h3>
<p>This tender Nepali free-verse poem centers on a single recurring question—<em>“Do you truly not remember me?”</em>—woven through everyday cultural motifs like gazing at a cloud-veiled moon, quiet moments at the temple, and the folklore belief that hiccups mean someone is thinking of you.</p>
`,

  "timi-a-poetry-by-prchapagain": `
<span class="reading-notes-kicker">Editorial Reading Notes · साहित्यिक सन्दर्भ र विश्लेषण</span>
<h2>जिम्मेवारी, साझेदारी र परिपक्व प्रेमको कविता</h2>
<p><strong>विषयवस्तु र भाव:</strong> रोमान्टिक कल्पनामात्र होइन, जीवनको वास्तविक कठिनाइबीच टिक्ने प्रेम कस्तो हुन्छ भन्ने सन्देश “तिमी” कविताले दिन्छ। यहाँ कवि प्रेमिकासँग झुटो स्वर्गको वाचा गर्दैनन्; बरु अभाव, दूरी, रिस र जिम्मेवारी स्वीकार्दै सँगै हिँड्ने साहस व्यक्त गर्छन्।</p>
<h3>प्रमुख रूपक र शिल्प</h3>
<ul>
  <li><strong>रथका दुई पाङ्ग्रा:</strong> “एउटै रथका २ पाङ्ग्रा पनि त वर पर छ” पंक्तिले दूरीले सम्बन्ध कमजोर पार्दैन, बरु सन्तुलन र जिम्मेवारीका लागि स्थान चाहिन्छ भन्ने दार्शनिक अर्थ बोक्छ।</li>
  <li><strong>अग्नि र खरानीको बिम्ब:</strong> अन्तिम दुई पंक्ति—“तिम्रो रिसमा जलेर म खरानी बनुँला, तिमी अगुल्टो ठोस्दै गर ल!”—मा प्रेमप्रतिको पूर्ण समर्पणसँगै हल्का व्यङ्ग्य र स्नेहको अनौठो मिश्रण छ।</li>
  <li><strong>परिस्थिति र यथार्थबोध:</strong> “एक भोक बिर्सेर पनि एक छाकले दिन टारौला” ले नेपाली मध्यमवर्गीय/संघर्षशील जीवनको इमानदार यथार्थ उजागर गर्छ।</li>
</ul>
<h3>English Reader’s Context</h3>
<p><em>TIMI</em> moves beyond idealistic romance toward grounded partnership. Using the classic metaphor of two wheels pulling the same chariot across difficult terrain, the speaker promises endurance, shared scarcity, and quiet affection even when anger or distance enters the room.</p>
`,

  "yauta-samachar": `
<span class="reading-notes-kicker">Editorial Reading Notes · साहित्यिक सन्दर्भ र विश्लेषण</span>
<h2>बाल्यकालको रेडियो र आजको तीतो समाचार</h2>
<p><strong>विषयवस्तु र भाव:</strong> “एउटा समाचार” थोरै शब्दमा विशाल सांस्कृतिक र सामाजिक झट्का दिने शक्तिशाली आधुनिक नेपाली कविता हो। सुरुवाती पंक्तिहरूमा नेपाली घर–आँगनमा घुम्टोसहित सजाएर राखिने पुरानो रेडियो, “सिमाली छायाँमा बसी…” को लोक–सङ्केत र बाको मस्काइले पाठकलाई मीठो बाल्यकालमा फर्काउँछ। तर कविताको उत्तरार्द्धले त्यो न्यानो सम्झनालाई तुरुन्त आजको कटु यथार्थसँग ठोक्काइदिन्छ।</p>
<h3>संरचना र सामाजिक चेतना</h3>
<ul>
  <li><strong>दुई कालखण्डको विरोधाभास:</strong> हिजोको <em>समाचार</em> आशा, रमाइलो र आँगनको नाच (“छम्म छम्म”) सँग जोडिएको थियो; आजको <em>समाचार</em> अन्याय, राज्यको लाचारी र पीडासँग ठोक्किएको छ।</li>
  <li><strong>सशक्त मौनता:</strong> “मेरा बा आजभोलि कान सुन्दैनन्, र पनि समाचारको सार प्रस्ट बुझ्छन्”—यो एक पंक्तिले देशको दोहोरिरहने सामाजिक पीडाबारे हजार शब्दभन्दा गहिरो व्यङ्ग्य गर्छ।</li>
  <li><strong>जनजीवनको बोली:</strong> <em>दैलो</em>, <em>खड्करी</em>, <em>आँगन</em> र <em>ब्याट्रीवाला रेडियो</em> जस्ता शब्दले कवितालाई गाउँको माटोसँग जीवन्त राखेका छन्।</li>
</ul>
<h3>English Reader’s Context</h3>
<p><em>Yauta Samachar</em> begins as a warm childhood memory—a cloth-draped vintage transistor radio playing folk tunes while a child dances across the courtyard for his father—before turning sharply into devastating social commentary about recurring injustice and institutional failure in contemporary Nepal.</p>
`,

  "muktak-sangraha": `
<span class="reading-notes-kicker">Editorial Reading Notes · साहित्यिक सन्दर्भ र विश्लेषण</span>
<h2>नेपाली मुक्तक परम्परा र सामाजिक यथार्थ</h2>
<p><strong>विधाको पृष्ठभूमि:</strong> नेपाली साहित्यमा <strong>मुक्तक</strong> चार पंक्तिको यस्तो संक्षिप्त, धारिलो काव्य रूप हो जहाँ पहिलो दुई पंक्तिले पृष्ठभूमि बनाउँछन्, तेस्रो पंक्तिले मोड लिन्छ, र चौथो पंक्तिले पाठकलाई चकित पार्ने चोटिलो भाव (<em>प्रभाव / पंच</em>) दिन्छ।</p>
<h3>विषयगत विविधता</h3>
<ul>
  <li><strong>गरिबी र सामाजिक प्रश्न (मुक्तक १):</strong> झरी पर्दा चुहिने छानो र दुई छाकको प्रश्नले वर्गीय असमानतामाथि सीधै मौन समाजलाई कटघरामा उभ्याउँछ।</li>
  <li><strong>सम्बन्ध र विश्वासघात (मुक्तक २):</strong> सिन्दुर र चुरा जस्ता पवित्र प्रतीकहरूभित्र लुकेको शंकाको चित्रणले आधुनिक सम्बन्धका जटिलतालाई तीखो भाषामा देखाउँछ।</li>
  <li><strong>वैदेशिक पलायन र आमाको मुस्कान (मुक्तक ३ र ४):</strong> चुहिएको छानो छाउने र आमाको आँसुमा मुस्कान भर्ने सपना बोकेर हिँड्ने लाखौं नेपाली युवाहरूको साझा पीडा यस संग्रहमा झल्किन्छ।</li>
</ul>
<h3>English Reader’s Context</h3>
<p>The Nepali <em>muktak</em> is a crisp four-line quatrain celebrated for its tight rhythm and sharp final turn. This collection weaves together social realism, economic hardship, fragile trust, and the emotional cost of labor migration through vivid, concise imagery.</p>
`,

  "chhimeki-premika": `
<span class="reading-notes-kicker">Editorial Reading Notes · साहित्यिक सन्दर्भ र विश्लेषण</span>
<h2>एकतर्फी प्रेम, किशोर कल्पना र मीठो विडम्बना</h2>
<p><strong>विषयवस्तु र भाव:</strong> “छिमेकी प्रेमिका” युवावस्थाको त्यस्तो निर्दोष र मनोरञ्जक अनुभव हो जहाँ नबोलीकनै आँखा–आँखाको हेराइ, बार्दलीको मुस्कान र साना जिस्काइलाई मनले पूरा प्रेमकथा बनाइसक्छ। कविले आफ्नै कल्पनाको कोमल आत्म-व्यङ्ग्य गर्दै एकतर्फी प्रेमको सौन्दर्य र अचानक आउने झट्कालाई हल्का हाँसोमिश्रित भावमा उतारेका छन्।</p>
<h3>पात्र-चित्रण र नाटकीय मोड</h3>
<ul>
  <li><strong>बार्दलीको दृश्य:</strong> पारम्परिक नेपाली बस्तीमा बार्दली प्रेम, जिज्ञासा र मौन संवादको परिचित रंगमञ्च रहिआएको छ।</li>
  <li><strong>स्नेहपूर्ण संवाद:</strong> “गजडी लत्तु भनी जिस्काउने” र “राम्रो बन न भनी सम्झाउने” विवरणले पात्र ‘फकिरा’ लाई वास्तविक, जीवन्त र आत्मीय बनाउँछ।</li>
  <li><strong>विडम्बनापूर्ण अन्त्य:</strong> अन्तिम दुई पंक्तिमा उनले आफ्नै प्रेमीको घर हिँडेको बताएपछि कविताको सम्पूर्ण कल्पना महल एकै क्षणमा हाँसो र मीठो पीडासहित भत्किन्छ।</li>
</ul>
<h3>English Reader’s Context</h3>
<p>Playful and self-deprecating, <em>Chhimeki Premika</em> captures the unmistakable comedy and quiet sting of teenage one-sided affection—building an entire imagined kingdom out of hallway glances and friendly teasing, only to gently shatter it in the final twist.</p>
`,

  "cihanko-haso": `
<span class="reading-notes-kicker">Editorial Reading Notes · साहित्यिक सन्दर्भ र विश्लेषण</span>
<h2>अन्धकार, मनोदशा र जीवन-संघर्षको लामो कथा</h2>
<p><strong>विषयवस्तु र भाव:</strong> “चिहानको हाँसो” संग्रहकै सबैभन्दा लामो र मनोवैज्ञानिक रूपमा जटिल कथा हो। कथावाचकले कुनै आदर्श नायकको मुखुण्डो लगाउँदैनन्—बरु कुलतको बेचैनी, एक्लोपन, आत्मग्लानि र समाजले हेर्ने दृष्टिबीच फसेको मानिसको भित्री संसारलाई निडर इमानदारीका साथ खोल्छन्।</p>
<h3>कथानक र मनोवैज्ञानिक पक्ष</h3>
<ul>
  <li><strong>अस्थिर मनको गति:</strong> कथाको सुरुवाती भागमा छिटो हिँड्ने पाइला, काँप्ने शरीर र अधुरो सन्तुष्टिले मानसिक अस्थिरतालाई भाषाकै गतिमा अनुभूत गराउँछ।</li>
  <li><strong>शीर्षकको विरोधाभास:</strong> “चिहानको हाँसो” शीर्षक स्वयं जीवन र शून्यता, बाहिरी मुस्कान र भित्री खालिपनबीचको गहिरो द्वन्द्वको प्रतीक हो।</li>
  <li><strong>यथार्थवादी साहित्यिक साहस:</strong> नेपाली युवा लेखनमा असफलता, लत र भित्री संघर्षबारे यति खुलस्त आत्म-अवलोकन दुर्लभ मानिन्छ, जसले पाठकलाई निर्णय गर्नभन्दा बुझ्न प्रेरित गर्छ।</li>
</ul>
<h3>English Reader’s Context</h3>
<p>The longest piece in the archive, <em>Cihanko Haso</em> is an unflinching psychological narrative exploring restlessness, substance dependency, isolation, and quiet self-examination. Its paradoxical title—literally “laughter of the grave”—frames the tension between outward bravado and inner emptiness.</p>
`,

  "sathiko-date-story-by-prchapagain": `
<span class="reading-notes-kicker">Editorial Reading Notes · साहित्यिक सन्दर्भ र विश्लेषण</span>
<h2>मित्रता, नयाँ वर्ष र पहाडी ठट्टाको रमाइलो कथा</h2>
<p><strong>विषयवस्तु र भाव:</strong> “साथीको डेट” गम्भीर कविता–कथाहरूबीच ताजा हावाजस्तै आउने रमाइलो, आत्मीय र मित्रताले भरिएको कथा हो। चैत्रको अन्तिम दिनको असिनापानी, राती अबेरसम्म फोनको घण्टीमा साथीलाई जिस्काउने बानी र नयाँ वर्षको मेलाको प्रतीक्षाले हरेक पाठकलाई आफ्नै किशोर–मित्रताका दिन सम्झाइदिन्छ।</p>
<h3>कथा-शिल्प र जीवन्तता</h3>
<ul>
  <li><strong>प्राकृतिक मौसमको पृष्ठभूमि:</strong> “चैत्रको अन्तिम दिन” को असिनापानी र चिसो साँझले कथालाई तुरुन्तै नेपाली गाउँ–बस्तीको वास्तविक ऋतुसँग जोड्छ।</li>
  <li><strong>स्वाभाविक संवाद:</strong> साथीहरूबीचको ठट्टा, इसारा र हाँसोको भाषा यति स्वाभाविक छ कि पढ्दापढ्दै आफ्नै टोलको साथी समूह याद आउँछ।</li>
  <li><strong>हल्का र आत्मीय गति:</strong> प्रेम कथाभन्दा पनि यो कथा साँचो मित्रताको उत्साह र सामूहिक रमाइलोको दस्तावेज हो।</li>
</ul>
<h3>English Reader’s Context</h3>
<p>Lighthearted and warmly nostalgic, <em>Sathiko Date</em> celebrates Nepali youth friendship—complete with Chaitra hailstorms, hushed late-night phone calls, relentless teasing among friends, and the anticipation of meeting someone special at the New Year fair.</p>
`,

  "seti-bhauju-story": `
<span class="reading-notes-kicker">Editorial Reading Notes · साहित्यिक सन्दर्भ र विश्लेषण</span>
<h2>चौतारोको प्रतीक्षा र वैदेशिक पलायनको त्रासदी</h2>
<p><strong>विषयवस्तु र भाव:</strong> “सेती भाउजू” समकालीन नेपाली ग्रामीण समाजको सबैभन्दा मर्मस्पर्शी वास्तविकता—वैदेशिक रोजगार, अधुरो पर्खाइ र “बाकसमा फर्किने” पीडाको हृदयविदारक कथा हो। गाउँको चौतारामा उभिएर “खुसी किन्न गएका” श्रीमान्को बाटो हेर्ने भाउजूको मौन आशा नै यस कथाको आत्मा हो।</p>
<h3>प्रतीक र नेपाली समाजको चित्र</h3>
<ul>
  <li><strong>चौतारोको बिम्ब:</strong> परम्परागत रूपमा थकाइ मार्ने र खबर आदान–प्रदान गर्ने गाउँको चौतारो यस कथामा अनन्त प्रतीक्षा र आशा–निराशाको सिमाना बनेर उभिन्छ।</li>
  <li><strong>बेमौसमी झरी:</strong> नोभेम्बर महिनाको असामान्य झरी र चुहिरहेको छानो मुनि किताब पढिरहेको बालक प्रदीपेको दृश्यले आउन लागेको अशुभ खबरको वातावरणलाई गहिरो बनाउँछ।</li>
  <li><strong>छोटो तर बज्रपात गर्ने संवाद:</strong> महेश्वर काकाको एउटै वाक्य—<em>“साइलो बाकस मा फर्कियो”</em>—नेपाली साहित्यमा पलायनको सबैभन्दा कटु र साझा पीडालाई एउटै सासमा संक्षेप गरिदिन्छ।</li>
</ul>
<h3>English Reader’s Context</h3>
<p><em>Seti Bhauju</em> is a devastatingly quiet portrait of labor migration’s human cost in rural Nepal. Anchored around the village <em>chautara</em>—where a wife watches the winding hill trail for years telling her young son his father went “to buy happiness”—the story culminates in a single heartbreaking sentence familiar across too many Himalayan villages.</p>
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

console.log("=== EXPANDING PR CHAPAGAIN LABS BLOGS ===");
for (const w of writings) {
  const before = countWords(w.html);
  if (LONG_ESSAYS[w.id]) {
    w.html = LONG_ESSAYS[w.id].trim();
    w.notesHtml = "";
    // Update excerpt to crisp opening line without HTML
    w.excerpt = w.html.replace(/<nav[\s\S]*?<\/nav>/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 175) + "…";
  } else if (LITERARY_NOTES[w.id]) {
    // Keep original poem/muktak/story `html` 100% untouched!
    w.notesHtml = LITERARY_NOTES[w.id].trim();
  }
  const totalWords = countWords(w.html) + countWords(w.notesHtml || "");
  w.wordCount = totalWords;
  w.readMinutes = Math.max(2, Math.ceil(totalWords / 185));
  console.log(`${w.id.padEnd(36)} | ${w.kind.padEnd(7)} | ${String(before).padStart(4)}w → ${String(totalWords).padStart(4)}w | ${w.readMinutes} min`);
}

fs.writeFileSync(path, JSON.stringify(writings, null, 2) + "\n", "utf8");
console.log("Saved expanded articles to", path);
