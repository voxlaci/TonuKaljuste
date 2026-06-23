const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const filterButtons = document.querySelectorAll("[data-filter]");
const recordingCards = document.querySelectorAll(".recording-card");
const languageButtons = document.querySelectorAll("[data-lang]");

const copy = {
  en: {
    title: "Tõnu Kaljuste | Conductor",
    metaDescription:
      "Official-style concept website for Tõnu Kaljuste, Estonian conductor, Grammy Award winner, founder of the Estonian Philharmonic Chamber Choir and Tallinn Chamber Orchestra.",
    ogTitle: "Tõnu Kaljuste | Music Begins in Silence",
    ogDescription:
      "A cinematic personal website concept for one of the defining artistic voices in contemporary choral and orchestral music.",
    navToggle: "Open navigation",
    brandLabel: "Tõnu Kaljuste home",
    languageLabel: "Language selector",
    imageAlt: {
      hero: "TV-style editorial portrait of Tõnu Kaljuste conducting",
      atmosphere: "A conductor silhouette between Baltic forest and concert hall light",
      discography: "A score, record, and headphones beside a dark Baltic forest window",
      rehearsal: "A conductor's hands and score during a chamber choir recording session",
    },
    nav: ["About", "Vision", "Legacy", "Discography", "Media", "Contact"],
    heroEyebrow: "Estonian conductor · Artistic director · Grammy Award winner",
    heroQuote: "“Music begins in silence.”",
    heroPrimary: "Explore Recordings",
    heroSecondary: "Professional Enquiries",
    heroHighlights: ["Founded EPCC", "Tallinn Chamber Orchestra", "Arvo Pärt · Adam's Lament"],
    aboutKicker: "About",
    aboutTitle: "A defining interpreter of contemporary choral and orchestral music.",
    aboutCopy: [
      "Tõnu Kaljuste is internationally regarded as one of the leading interpreters of contemporary choral and orchestral music. For more than four decades, he has shaped the global perception of Baltic music and the international presence of Estonian choral culture.",
      "His work is closely associated with Arvo Pärt, Veljo Tormis, Erkki-Sven Tüür, sacred repertoire, contemporary music, and the creation of artistic institutions that continue to influence musicians worldwide.",
    ],
    factsLabel: "Profile facts",
    facts: ["Born in Estonia", "Founded the Estonian Philharmonic Chamber Choir", "Best Choral Performance", "Extensive recording catalogue"],
    atmosphereKicker: "Silence and Landscape",
    atmosphereTitle: "The Baltic horizon behind the sound.",
    atmosphereCopy:
      "The visual language of the site connects Kaljuste's international artistic life with the forests, sea, choral memory and listening culture of Estonia.",
    visionKicker: "Artistic Vision",
    visionTitle: "Silence, sound, spirit, memory.",
    visionCopy:
      "Kaljuste's artistic identity lives where listening becomes responsibility: the human voice, sacred space, cultural memory, and the tension between tradition and innovation.",
    visionKeywordsLabel: "Artistic identity keywords",
    visionKeywords: ["Silence", "Sound", "Spirit", "Nature", "Listening", "Tradition", "Innovation", "Humanity", "Legacy"],
    legacyKicker: "Legacy",
    legacyTitle: "Founder, builder, international artistic leader.",
    legacyCards: [
      [
        "Estonian Philharmonic Chamber Choir",
        "Founder, artistic director, and chief conductor of one of the world's most acclaimed professional choirs, celebrated for contemporary repertoire, Nordic music, Arvo Pärt, and recording excellence.",
      ],
      [
        "Tallinn Chamber Orchestra",
        "Founder and artistic leader of one of Estonia's major orchestral institutions, connecting chamber precision with a broad contemporary and sacred repertoire.",
      ],
      [
        "International Leadership",
        "Former artistic director of the Swedish Radio Choir, Netherlands Chamber Choir, NDR Chor, and a frequent guest at major European, North American, and Asian stages.",
      ],
    ],
    repertoireKicker: "Repertoire",
    repertoireTitle: "A catalogue of living traditions.",
    repertoireItems: [
      "Contemporary Music",
      "Sacred Music",
      "Orthodox Music",
      "Baltic Music",
      "Nordic Music",
      "Choral-Orchestral Works",
      "A Cappella Repertoire",
      "Minimalism",
      "Modern Spiritual Music",
    ],
    composersLabel: "Associated composers",
    composers:
      "Arvo Pärt · Veljo Tormis · Erkki-Sven Tüür · Galina Grigorjeva · Alfred Schnittke · Sergei Rachmaninoff",
    discographyKicker: "Discography",
    discographyTitle: "Recordings as cultural architecture.",
    discographyCopy:
      "A featured discography module for ECM releases, Grammy milestones, and acclaimed choral recordings. Streaming links can be connected to the production catalogue.",
    filterLabel: "Recording filters",
    filters: ["All", "Grammy", "ECM", "Choral"],
    recordings: [
      ["ECM · Grammy", "Arvo Pärt: Adam's Lament", "Winner of the Grammy Award for Best Choral Performance.", "Request details"],
      ["ECM Catalogue", "Baltic and Nordic Sacred Music", "Selected recordings documenting contemporary spiritual repertoire and vocal culture.", "Catalogue enquiry"],
      ["Choral Legacy", "Estonian Philharmonic Chamber Choir", "Landmark interpretations with one of the world's most acclaimed professional choirs.", "Listen soon"],
      ["Contemporary", "Arvo Pärt and Living Composers", "Recordings that helped define the international sound of Baltic contemporary music.", "Press request"],
    ],
    mediaKicker: "Media · Masterclasses · Calendar",
    mediaTitle: "A living archive for festivals, press, and young conductors.",
    mediaCards: [
      ["", "Media", "Interviews, documentaries, podcasts, videos, press biography, and downloadable press materials."],
      ["", "Masterclasses", "Baltic choral tradition, Arvo Pärt interpretation, recording practice, programming, and cultural identity."],
      ["", "Calendar", "Upcoming appearances, guest conducting, festivals, and tour dates can be connected to a verified schedule feed."],
    ],
    contactKicker: "Contact",
    contactTitle: "Professional enquiries",
    contactCopy:
      "For guest conducting, festivals, masterclasses, recording projects, media, and professional representation.",
    formLabel: "Professional enquiry form",
    fields: ["Name", "Email", "Enquiry Type", "Message"],
    options: ["Guest Conducting", "Festival", "Masterclass", "Media", "Recording"],
    submit: "Prepare Enquiry",
    footer:
      "Concept website prototype · generated imagery is used as atmospheric layout artwork.",
    photoCredit: "Hero portrait stylized from the supplied reference photo.",
  },
  et: {
    title: "Tõnu Kaljuste | Dirigent",
    metaDescription:
      "Eesti- ja ingliskeelne kodulehe kontseptsioon Tõnu Kaljustele, Eesti dirigendile, Grammy laureaadile ning Eesti Filharmoonia Kammerkoori ja Tallinna Kammerorkestri asutajale.",
    ogTitle: "Tõnu Kaljuste | Muusika algab vaikusest",
    ogDescription:
      "Kinematograafiline isikliku kodulehe kontseptsioon ühele nüüdismuusika ja koorikultuuri mõjukamale kunstilisele häälele.",
    navToggle: "Ava menüü",
    brandLabel: "Tõnu Kaljuste avaleht",
    languageLabel: "Keelevalik",
    imageAlt: {
      hero: "Televisiooniliku stiiliga portree Tõnu Kaljustest dirigeerimas",
      atmosphere: "Dirigendi siluett Balti metsa ja kontserdisaali valguse vahel",
      discography: "Partituur, heliplaat ja kõrvaklapid tumeda Balti metsavaatega akna kõrval",
      rehearsal: "Dirigendi käed ja partituur kammerkoori salvestussessioonil",
    },
    nav: ["Tutvustus", "Nägemus", "Pärand", "Diskograafia", "Meedia", "Kontakt"],
    heroEyebrow: "Eesti dirigent · Kunstiline juht · Grammy laureaat",
    heroQuote: "“Muusika algab vaikusest.”",
    heroPrimary: "Tutvu salvestustega",
    heroSecondary: "Professionaalsed päringud",
    heroHighlights: ["EPCC asutaja", "Tallinna Kammerorkester", "Arvo Pärt · Adam's Lament"],
    aboutKicker: "Tutvustus",
    aboutTitle: "Nüüdisaegse koori- ja orkestrimuusika määrav tõlgendaja.",
    aboutCopy: [
      "Tõnu Kaljustet peetakse rahvusvaheliselt üheks juhtivaks nüüdisaegse koori- ja orkestrimuusika tõlgendajaks. Rohkem kui nelja aastakümne jooksul on ta kujundanud Balti muusika üleilmset kõlapilti ja Eesti koorikultuuri rahvusvahelist kohalolu.",
      "Tema loominguline töö on tihedalt seotud Arvo Pärdi, Veljo Tormise, Erkki-Sven Tüüri, vaimuliku repertuaari, nüüdismuusika ning kunstiliste institutsioonide rajamisega, mis mõjutavad muusikuid kogu maailmas.",
    ],
    factsLabel: "Profiili faktid",
    facts: ["Sündinud Eestis", "Asutas Eesti Filharmoonia Kammerkoori", "Parim kooriesitus", "Ulatuslik salvestuste kataloog"],
    atmosphereKicker: "Vaikus ja maastik",
    atmosphereTitle: "Balti horisont heli taga.",
    atmosphereCopy:
      "Lehe visuaalne keel seob Kaljuste rahvusvahelise kunstilise elu Eesti metsade, mere, koorimälu ja kuulamiskultuuriga.",
    visionKicker: "Kunstiline nägemus",
    visionTitle: "Vaikus, heli, vaim, mälu.",
    visionCopy:
      "Kaljuste kunstiline identiteet elab seal, kus kuulamisest saab vastutus: inimhääl, püha ruum, kultuurimälu ning traditsiooni ja uuenduse vaheline pinge.",
    visionKeywordsLabel: "Kunstilise identiteedi märksõnad",
    visionKeywords: ["Vaikus", "Heli", "Vaim", "Loodus", "Kuulamine", "Traditsioon", "Uuendus", "Inimlikkus", "Pärand"],
    legacyKicker: "Pärand",
    legacyTitle: "Asutaja, looja ja rahvusvaheline kunstiline juht.",
    legacyCards: [
      [
        "Eesti Filharmoonia Kammerkoor",
        "Maailma ühe hinnatuima professionaalse koori asutaja, kunstiline juht ja peadirigent. Koor on tuntud nüüdismuusika, Põhjala repertuaari, Arvo Pärdi loomingu ning salvestuste kõrge taseme poolest.",
      ],
      [
        "Tallinna Kammerorkester",
        "Ühe Eesti olulisema orkestriinstitutsiooni asutaja ja kunstiline eestvedaja, ühendades kammerliku täpsuse avara nüüdisaegse ja vaimuliku repertuaariga.",
      ],
      [
        "Rahvusvaheline juhtimine",
        "Endine Rootsi Raadio Koori, Hollandi Kammerkoori ja NDR Koori kunstiline juht ning sage külalisdirigent Euroopa, Põhja-Ameerika ja Aasia olulistel lavadel.",
      ],
    ],
    repertoireKicker: "Repertuaar",
    repertoireTitle: "Elavate traditsioonide kataloog.",
    repertoireItems: [
      "Nüüdismuusika",
      "Vaimulik muusika",
      "Õigeusu muusika",
      "Balti muusika",
      "Põhjala muusika",
      "Koori-orkestriteosed",
      "A cappella repertuaar",
      "Minimalism",
      "Kaasaegne spirituaalne muusika",
    ],
    composersLabel: "Seotud heliloojad",
    composers:
      "Arvo Pärt · Veljo Tormis · Erkki-Sven Tüür · Galina Grigorjeva · Alfred Schnittke · Sergei Rahmaninov",
    discographyKicker: "Diskograafia",
    discographyTitle: "Salvestused kui kultuuriline arhitektuur.",
    discographyCopy:
      "Esiletõstetud diskograafiamoodul ECMi väljaannetele, Grammy verstapostidele ja tunnustatud koorisalvestustele. Striimingulingid saab ühendada lõpliku kataloogiga.",
    filterLabel: "Salvestuste filtrid",
    filters: ["Kõik", "Grammy", "ECM", "Koorimuusika"],
    recordings: [
      ["ECM · Grammy", "Arvo Pärt: Adam's Lament", "Grammy auhinna võitja kategoorias Best Choral Performance.", "Küsi lisainfot"],
      ["ECMi kataloog", "Balti ja Põhjala vaimulik muusika", "Valitud salvestused nüüdisaegse vaimuliku repertuaari ja vokaalkultuuri dokumenteerimiseks.", "Kataloogi päring"],
      ["Kooripärand", "Eesti Filharmoonia Kammerkoor", "Tähenduslikud tõlgendused ühe maailma hinnatuima professionaalse kooriga.", "Kuula peagi"],
      ["Nüüdismuusika", "Arvo Pärt ja elavad heliloojad", "Salvestused, mis aitasid kujundada Balti nüüdismuusika rahvusvahelist kõla.", "Pressipäring"],
    ],
    mediaKicker: "Meedia · Meistriklassid · Kalender",
    mediaTitle: "Elav arhiiv festivalidele, ajakirjandusele ja noortele dirigentidele.",
    mediaCards: [
      ["", "Meedia", "Intervjuud, dokumentaalid, podcast'id, videod, pressibiograafia ja allalaaditavad pressimaterjalid."],
      ["", "Meistriklassid", "Balti kooritraditsioon, Arvo Pärdi tõlgendamine, salvestuspraktika, kavade koostamine ja kultuuriline identiteet."],
      ["", "Kalender", "Tulevased esinemised, külalisdirigeerimised, festivalid ja turneed saab siduda kinnitatud ajakavaga."],
    ],
    contactKicker: "Kontakt",
    contactTitle: "Professionaalsed päringud",
    contactCopy:
      "Külalisdirigeerimise, festivalide, meistriklasside, salvestusprojektide, meedia ja esindusega seotud päringud.",
    formLabel: "Professionaalse päringu vorm",
    fields: ["Nimi", "E-post", "Päringu tüüp", "Sõnum"],
    options: ["Külalisdirigeerimine", "Festival", "Meistriklass", "Meedia", "Salvestus"],
    submit: "Koosta päring",
    footer:
      "Kodulehe prototüüp · genereeritud pildid on kasutusel atmosfäärilise kujundusmaterjalina.",
    photoCredit: "Hero-portree on stiliseeritud esitatud lähtefoto põhjal.",
  },
};

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 12);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

navToggle?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    header.classList.remove("nav-open");
    navToggle?.setAttribute("aria-expanded", "false");
  }
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter ?? "all";

    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    recordingCards.forEach((card) => {
      const categories = card.dataset.category ?? "";
      card.classList.toggle("is-hidden", filter !== "all" && !categories.includes(filter));
    });
  });
});

function setText(selector, value) {
  const element = document.querySelector(selector);
  if (element) element.textContent = value;
}

function setList(selector, values) {
  document.querySelectorAll(selector).forEach((element, index) => {
    if (values[index] !== undefined) element.textContent = values[index];
  });
}

function setCards(selector, cards) {
  document.querySelectorAll(selector).forEach((card, index) => {
    const content = cards[index];
    if (!content) return;
    const [label, title, body, link] = content;
    if (label !== undefined) card.querySelector("span")?.replaceChildren(document.createTextNode(label));
    if (title !== undefined) card.querySelector("h3")?.replaceChildren(document.createTextNode(title));
    if (body !== undefined) card.querySelector("p")?.replaceChildren(document.createTextNode(body));
    if (link !== undefined) card.querySelector("a")?.replaceChildren(document.createTextNode(link));
  });
}

function setMeta(name, content) {
  const element = document.querySelector(`meta[name="${name}"]`);
  if (element) element.setAttribute("content", content);
}

function setOg(property, content) {
  const element = document.querySelector(`meta[property="${property}"]`);
  if (element) element.setAttribute("content", content);
}

function applyLanguage(language) {
  const text = copy[language] ?? copy.en;

  document.documentElement.lang = language;
  document.title = text.title;
  setMeta("description", text.metaDescription);
  setOg("og:title", text.ogTitle);
  setOg("og:description", text.ogDescription);

  document.querySelector(".brand")?.setAttribute("aria-label", text.brandLabel);
  document.querySelector(".language-switch")?.setAttribute("aria-label", text.languageLabel);
  navToggle?.setAttribute("aria-label", text.navToggle);
  document.querySelector(".hero")?.querySelector("img")?.setAttribute("alt", text.imageAlt.hero);
  document.querySelector(".atmosphere-image img")?.setAttribute("alt", text.imageAlt.atmosphere);
  document.querySelector(".image-panel img")?.setAttribute("alt", text.imageAlt.discography);
  document.querySelector(".media-image img")?.setAttribute("alt", text.imageAlt.rehearsal);

  setList(".site-nav a", text.nav);
  setText(".hero .eyebrow", text.heroEyebrow);
  setText(".hero-quote", text.heroQuote);
  setText(".hero-actions .primary", text.heroPrimary);
  setText(".hero-actions .secondary", text.heroSecondary);
  setList(".hero-index span", text.heroHighlights);

  setText("#about .section-kicker", text.aboutKicker);
  setText("#about-title", text.aboutTitle);
  setList(".intro-copy p", text.aboutCopy);
  document.querySelector(".facts-strip")?.setAttribute("aria-label", text.factsLabel);
  setList(".facts-strip span", text.facts);

  setText(".atmosphere-section .section-kicker", text.atmosphereKicker);
  setText("#atmosphere-title", text.atmosphereTitle);
  setText(".atmosphere-copy p", text.atmosphereCopy);

  setText("#vision .section-kicker", text.visionKicker);
  setText("#vision-title", text.visionTitle);
  setText(".text-panel p", text.visionCopy);
  document.querySelector(".word-cloud")?.setAttribute("aria-label", text.visionKeywordsLabel);
  setList(".word-cloud span", text.visionKeywords);

  setText("#legacy .section-kicker", text.legacyKicker);
  setText("#legacy-title", text.legacyTitle);
  setCards(".legacy-grid article", text.legacyCards);

  setText(".repertoire-section .section-kicker", text.repertoireKicker);
  setText("#repertoire-title", text.repertoireTitle);
  setList(".repertoire-grid span", text.repertoireItems);
  setText(".composer-line strong", text.composersLabel);
  setText(".composer-line span", text.composers);

  setText("#discography .section-kicker", text.discographyKicker);
  setText("#discography-title", text.discographyTitle);
  setText(".recordings-section .section-heading p", text.discographyCopy);
  document.querySelector(".filter-bar")?.setAttribute("aria-label", text.filterLabel);
  setList(".filter-button", text.filters);
  setCards(".recording-card", text.recordings);

  setText("#media .section-kicker", text.mediaKicker);
  setText("#media-title", text.mediaTitle);
  setCards(".media-list article", text.mediaCards);

  setText("#contact .section-kicker", text.contactKicker);
  setText("#contact-title", text.contactTitle);
  setText(".contact-section > div p", text.contactCopy);
  document.querySelector(".contact-form")?.setAttribute("aria-label", text.formLabel);
  setList(".contact-form label span", text.fields);
  setList(".contact-form option", text.options);
  setText(".contact-form .button", text.submit);

  setText(".site-footer p:nth-child(2)", text.footer);
  setText(".photo-credit", text.photoCredit);

  languageButtons.forEach((button) => {
    const isActive = button.dataset.lang === language;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  localStorage.setItem("tonuKaljusteLanguage", language);
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.lang ?? "en");
  });
});

applyLanguage(localStorage.getItem("tonuKaljusteLanguage") || "en");
