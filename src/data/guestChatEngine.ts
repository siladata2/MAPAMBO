import { Guest } from '../types';

export type PendingTopic =
  | null
  | 'name'
  | 'city'
  | 'day'
  | 'food'
  | 'work'
  | 'music'
  | 'swahili_morning'
  | 'swahili_thanks'
  | 'swahili_day'
  | 'swahili_polite'
  | 'swahili_slang'
  | 'weekend';

export interface GuestChatState {
  userName: string | null;
  userCity: string | null;
  pendingTopic: PendingTopic;
  usedIds: Set<string>;
  askedTopics: Set<string>;
  turnCount: number;
}

export function createInitialGuestChatState(): GuestChatState {
  return {
    userName: null,
    userCity: null,
    pendingTopic: 'name',
    usedIds: new Set<string>(),
    askedTopics: new Set<string>(['name']),
    turnCount: 0,
  };
}

interface CountryFlavor {
  city: string;
  weatherNote: string;
  food: string;
  funFact: string;
}

const COUNTRY_FLAVORS: Record<string, CountryFlavor> = {
  Marekani: {
    city: 'Chicago',
    weatherNote: 'huku kuna baridi kidogo leo',
    food: 'burger na tacos',
    funFact: 'watu wengi huku hawajui hata jinsi ya kutamka "habari"',
  },
  Uingereza: {
    city: 'Manchester',
    weatherNote: 'mvua inanyesha kidogo kama kawaida ya huku',
    food: 'fish and chips',
    funFact: 'huku chai ni jambo kubwa sana kila asubuhi',
  },
  Ujerumani: {
    city: 'Berlin',
    weatherNote: 'kuna mawingu tu na upepo wa baridi',
    food: 'mikate ya huku na sausage',
    funFact: 'napenda sana jinsi Kiswahili kinavyosikika kwa upole',
  },
  Ufaransa: {
    city: 'Lyon',
    weatherNote: 'hali ya hewa ni poa leo, si baridi sana',
    food: 'croissant na pasta',
    funFact: 'nimekuwa nikitamani kujifunza lugha ya Afrika Mashariki muda mrefu',
  },
  Kanada: {
    city: 'Toronto',
    weatherNote: 'huku baridi huwa kali sana kipindi hiki',
    food: 'pancakes na soup ya moto',
    funFact: 'watu wa huku ni wapole sana kama Watanzania nilivyosikia',
  },
  Uholanzi: {
    city: 'Utrecht',
    weatherNote: 'upepo ni mwingi kidogo leo',
    food: 'mikate na jibini',
    funFact: 'watu wengi huku tunapenda kuendesha baiskeli kila siku',
  },
  Uswidi: {
    city: 'Gothenburg',
    weatherNote: 'giza linaingia mapema sana huku',
    food: 'samaki na viazi',
    funFact: 'naota siku moja kuona jua la Zanzibar kwa macho yangu',
  },
  Norway: {
    city: 'Oslo',
    weatherNote: 'baridi imekolea kweli huku leo',
    food: 'salmon na supu',
    funFact: 'nataka sana kufika Serengeti na Zanzibar nikimaliza likizo',
  },
  Australia: {
    city: 'Melbourne',
    weatherNote: 'huku kuna jua zuri leo, nice sana',
    food: 'nyama ya kuchoma (BBQ)',
    funFact: 'tuna fukwe nzuri ila nasikia za Zanzibar ni next level',
  },
  Uhispania: {
    city: 'Valencia',
    weatherNote: 'jua linawaka vizuri leo huku',
    food: 'paella na wali wa samaki',
    funFact: 'sisi huku tunapenda sana kuongea na kucheka na marafiki',
  },
  Italia: {
    city: 'Milan',
    weatherNote: 'hewa ni safi leo, baridi ya wastani',
    food: 'pasta na pizza ya kawaida',
    funFact: 'muziki na chakula ni vitu ninavyopenda zaidi maishani',
  },
  Uswisi: {
    city: 'Zurich',
    weatherNote: 'kuna baridi safi na milima inaonekana vizuri',
    food: 'jibini na chocolate',
    funFact: 'nafurahi sana kupata rafiki wa kuchati naye kwa Kiswahili',
  },
};

const DEFAULT_FLAVOR: CountryFlavor = {
  city: 'mjini',
  weatherNote: 'hali ya hewa huku ni nzuri tu leo',
  food: 'pasta na wali',
  funFact: 'napenda sana kujifunza tamaduni mpya na lugha ya Kiswahili',
};

const KNOWN_CITIES: Array<{ pattern: RegExp; display: string; reaction: string }> = [
  {
    pattern: /\b(dar|dar es salaam|dsm|bongo|kariakoo|kinondoni|ilala|temeke|ubungo|mbezi|kigamboni|sinza|masaki)\b/i,
    display: 'Dar es Salaam',
    reaction: 'Wow, Dar es Salaam! Nasikia jiji hilo lina pilikapilika nyingi na chakula kitamu sana.',
  },
  {
    pattern: /\b(zanzibar|unguja|pemba|stone town|nungwi|paje)\b/i,
    display: 'Zanzibar',
    reaction: 'Ooh Zanzibar! Huko ndiko ninakotamani sana kutembelea, fukwe zake ni nzuri mno.',
  },
  {
    pattern: /\b(arusha|njiro|sakina|karatu|manyara)\b/i,
    display: 'Arusha',
    reaction: 'Nice, Arusha! Nasikia hali ya hewa huko ni poa sana na ni karibu na mbuga za wanyama.',
  },
  {
    pattern: /\b(mwanza|rock city|nyamagana|ilemela)\b/i,
    display: 'Mwanza',
    reaction: 'Ooh Mwanza, mji wa mawe! Nasikia Ziwa Victoria lina mandhari nzuri sana.',
  },
  {
    pattern: /\b(dodoma|dom)\b/i,
    display: 'Dodoma',
    reaction: 'Cool, Dodoma! Mji mkuu wa Tanzania, nasikia siku hizi unakua haraka sana.',
  },
  {
    pattern: /\b(mbeya|kyela|tukuyu)\b/i,
    display: 'Mbeya',
    reaction: 'Nice, Mbeya! Nasikia huko kuna baridi kidogo na chakula kingi kizuri.',
  },
  {
    pattern: /\b(tanga|lushoto|pangani)\b/i,
    display: 'Tanga',
    reaction: 'Ooh Tanga! Nasikia Kiswahili cha Tanga na pwani kinasikika kwa utamu sana.',
  },
  {
    pattern: /\b(moshi|kilimanjaro|marangu)\b/i,
    display: 'Moshi',
    reaction: 'Wow, Moshi! Lazima inapendeza sana kuamka asubuhi na kuona Mlima Kilimanjaro.',
  },
  {
    pattern: /\b(morogoro|moro)\b/i,
    display: 'Morogoro',
    reaction: 'Nice, Morogoro! Nasikia kuna milima mizuri na mazingira ya kijani sana.',
  },
  {
    pattern: /\b(iringa|njombe|songea|ruvuma|kigoma|tabora|shinyanga|singida|mtwara|lindi|bukoba|kagera|mara|musoma|sumbawanga|rukwa|katavi|geita|simiyu|pwani|kibaha|bagamoyo)\b/i,
    display: 'mkoani',
    reaction: 'Nice sana! Napenda kujua zaidi kuhusu maisha ya mji wenu huko Tanzania.',
  },
  {
    pattern: /\b(nairobi|mombasa|kisumu|kenya)\b/i,
    display: 'Kenya',
    reaction: 'Ooh poa sana! Kenya na Tanzania wote mna Kiswahili kizuri, nafurahi kuchati nawe.',
  },
  {
    pattern: /\b(kampala|uganda|kigali|rwanda)\b/i,
    display: 'Afrika Mashariki',
    reaction: 'Nice! Kumbe tuko na rafiki kutoka Afrika Mashariki hapa, karibu sana.',
  },
];

const STOP_NAME_WORDS = new Set([
  'mambo', 'vipi', 'poa', 'safi', 'nzuri', 'mzima', 'habari', 'salama', 'hujambo',
  'sijambo', 'hey', 'hi', 'hello', 'yes', 'no', 'ndio', 'ndiyo', 'hapana', 'sawa',
  'okay', 'ok', 'asante', 'thanks', 'karibu', 'shikamoo', 'marahaba', 'niaje', 'sasa',
  'leo', 'jana', 'kesho', 'mimi', 'wewe', 'yeye', 'sisi', 'nyinyi', 'nina', 'niko',
  'natoka', 'naishi', 'nimekaa', 'unaitwa', 'unatoka', 'unaishi', 'unajua', 'bado',
  'kabisa', 'sana', 'kidogo', 'vizuri', 'mbaya', 'fresh', 'cool', 'nice', 'wow',
  'haha', 'hehe', 'lol', 'good', 'morning', 'evening', 'afternoon', 'night', 'dar',
  'arusha', 'mwanza', 'zanzibar', 'dodoma', 'tanga', 'moshi', 'mbeya', 'morogoro',
  'tanzania', 'kenya', 'ugali', 'pilau', 'wali', 'chipsi', 'chapati', 'chai', 'maji',
  'kazi', 'shule', 'chuo', 'biashara', 'mwalimu', 'mwanafunzi', 'samahani', 'pole',
]);

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s']/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getGuestFlavor(guest: Guest): CountryFlavor {
  return COUNTRY_FLAVORS[guest.country] ?? DEFAULT_FLAVOR;
}

function pickUnique(
  state: GuestChatState,
  candidates: Array<{ id: string; text: () => string }>
): string | null {
  const fresh = candidates.filter((c) => !state.usedIds.has(c.id));
  if (fresh.length === 0) return null;
  const chosen = fresh[Math.floor(Math.random() * fresh.length)];
  state.usedIds.add(chosen.id);
  return chosen.text();
}

function tryExtractName(raw: string, pendingTopic: PendingTopic): string | null {
  const explicitMatch = raw.match(
    /(?:mimi\s+naitwa|mimi\s+ni|naitwa|jina\s+langu\s+ni|jina\s+langu|jina\s+ni|niite|unaweza\s+kuniita|my\s+name\s+is|call\s+me|i\s*am|i'm|im)\s+([A-Za-zÀ-ÿ'-]{2,20})/i
  );
  if (explicitMatch?.[1]) {
    const candidate = explicitMatch[1].trim();
    if (!STOP_NAME_WORDS.has(candidate.toLowerCase())) {
      return candidate.charAt(0).toUpperCase() + candidate.slice(1).toLowerCase();
    }
  }

  if (pendingTopic === 'name') {
    const words = raw
      .replace(/[^\p{L}\s'-]/gu, ' ')
      .trim()
      .split(/\s+/)
      .filter((w) => w.length >= 2 && w.length <= 18);

    // Pick first word that isn't a common greeting/stopword
    const shortMessage = words.length <= 4;
    if (shortMessage) {
      for (const word of words) {
        const lower = word.toLowerCase();
        if (!STOP_NAME_WORDS.has(lower)) {
          return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
        }
      }
    }
  }

  return null;
}

function detectCity(raw: string): { display: string; reaction: string } | null {
  for (const entry of KNOWN_CITIES) {
    if (entry.pattern.test(raw)) {
      return { display: entry.display, reaction: entry.reaction };
    }
  }
  return null;
}

function getNextTopicPrompt(
  guest: Guest,
  state: GuestChatState
): { text: string; pending: PendingTopic } {
  const flavor = getGuestFlavor(guest);

  const topics: Array<{
    key: string;
    pending: PendingTopic;
    text: string;
  }> = [
    {
      key: 'city',
      pending: 'city',
      text: 'Wewe unaishi mkoa gani hapo Tanzania?',
    },
    {
      key: 'day',
      pending: 'day',
      text: 'Vipi siku yako inaendaje leo?',
    },
    {
      key: 'swahili_morning',
      pending: 'swahili_morning',
      text: 'Eti, nikikutana na mtu asubuhi Tanzania, bora niseme "Habari za asubuhi" au kuna salamu ya mtaani zaidi?',
    },
    {
      key: 'food',
      pending: 'food',
      text: 'Eti leo umekula nini? Mimi nimesikia sana kuhusu pilau na ugali wa Tanzania.',
    },
    {
      key: 'swahili_thanks',
      pending: 'swahili_thanks',
      text: 'Hivi kuna tofauti gani kati ya kusema "Asante" na "Nashukuru sana"? Naomba unielekeze kidogo.',
    },
    {
      key: 'work',
      pending: 'work',
      text: 'Wewe unajishughulisha na kazi gani au bado unasoma?',
    },
    {
      key: 'swahili_day',
      pending: 'swahili_day',
      text: 'Mtu akitaka kumuuliza rafiki yake "siku yako imeendaje" kwa Kiswahili cha kawaida anasemaje?',
    },
    {
      key: 'music',
      pending: 'music',
      text: 'Unapenda muziki wa aina gani? Mimi huwa nasikiliza Bongo Flava kidogo, beat zake ni cool sana.',
    },
    {
      key: 'swahili_polite',
      pending: 'swahili_polite',
      text: 'Nikitaka kumwambia mtu "tafadhali" kwa heshima zaidi Tanzania, ninatumia neno lipi?',
    },
    {
      key: 'weekend',
      pending: 'weekend',
      text: 'Ukiwa huna kazi au uko free, huwa unapenda kufanya nini?',
    },
    {
      key: 'travel',
      pending: 'swahili_slang',
      text: `Huku ${flavor.city} ${flavor.weatherNote}. Eti huko kwenu kuna neno gani la mtaani ambalo kila mtu analipenda sasa hivi?`,
    },
  ];

  const available = topics.filter((t) => !state.askedTopics.has(t.key));
  if (available.length > 0) {
    const next = available[0];
    state.askedTopics.add(next.key);
    return { text: next.text, pending: next.pending };
  }

  // After all planned topics, cycle naturally without feeling repetitive
  const extras: Array<{ id: string; text: string; pending: PendingTopic }> = [
    {
      id: 'extra_1',
      text: 'Naendelea kufurahia sana kuchati nawe. Ungependa nifanye mazoezi ya neno gani jipya sasa?',
      pending: 'swahili_slang',
    },
    {
      id: 'extra_2',
      text: `Eti huko kwenu hali ya hewa ikoje sasa? Huku ${guest.country} ${flavor.weatherNote}.`,
      pending: 'day',
    },
    {
      id: 'extra_3',
      text: 'Siku nikija Tanzania utanitembeza wapi kwanza? Nataka kuona maisha halisi ya mtaani!',
      pending: null,
    },
    {
      id: 'extra_4',
      text: 'Thanks kwa kuwa mvumilivu kunifundisha. Kuna msemo wowote wa Kiswahili unaoupenda sana?',
      pending: 'swahili_slang',
    },
  ];

  for (const ex of extras) {
    if (!state.usedIds.has(ex.id)) {
      state.usedIds.add(ex.id);
      return { text: ex.text, pending: ex.pending };
    }
  }

  return {
    text: 'Mazungumzo yetu ni mazuri sana. Niambie kitu kingine kuhusu siku yako leo.',
    pending: null,
  };
}

export function createGuestIntroMessages(guest: Guest): string[] {
  const intros = [
    `Mambo! Mimi ni ${guest.name} kutoka ${guest.country}. Nimefurahi sana kukutana nawe hapa. Kabla hatujaanza, nikuite nani?`,
    `Habari yako! Naitwa ${guest.name}, natoka ${guest.country}. Nice to meet you! Wewe unaitwa nani mwenzangu?`,
    `Hey! Mimi ni ${guest.name} wa ${guest.country}. Najifunza Kiswahili kidogo kidogo, nafurahi kupata mtu wa kuchati naye. Jina lako ni nani?`,
    `Salama? Naitwa ${guest.name} kutoka ${guest.country}. Vipi hali yako leo? Kwanza kabisa, nikuite jina gani?`,
    `Hujambo! Mimi ni ${guest.name}, natokea ${guest.country}. Karibu tuongee leo. Jina lako ni nani rafiki?`,
  ];
  const idx = (guest.name.length + guest.age + Math.floor(Math.random() * intros.length)) % intros.length;
  return [intros[idx]];
}

export function generateHumanGuestReply(
  guest: Guest,
  userRawText: string,
  state: GuestChatState
): string {
  state.turnCount += 1;
  const raw = userRawText.trim();
  const norm = normalize(raw);
  const flavor = getGuestFlavor(guest);
  const prevPending = state.pendingTopic;

  // Capture name and city if mentioned
  const detectedName = !state.userName ? tryExtractName(raw, prevPending) : null;
  if (detectedName) {
    state.userName = detectedName;
  }

  const detectedCity = detectCity(raw);
  if (detectedCity) {
    state.userCity = detectedCity.display;
    state.askedTopics.add('city');
  }

  const nameRef = state.userName ? `, ${state.userName}` : '';
  const followUp = () => {
    const next = getNextTopicPrompt(guest, state);
    state.pendingTopic = next.pending;
    return next.text;
  };

  // Mark topics proactively when the user volunteers them so we never re-ask
  const foodExplicit =
    /\b(umekula|nimekula|chakula|ugali|pilau|wali|chipsi|chips|mayai|nyama|choma|biryani|chapati|ndizi|maharage|samaki|supu|chai|kahawa|mtori|makande|kuku|mshikaki|mandazi|kitumbua)\b/i.test(
      norm
    );
  const workExplicit =
    /\b(mwanafunzi|nasoma|chuo|shule|kazi|biashara|duka|fundi|dereva|muuguzi|daktari|mwalimu|engineer|uhandisi|nafanya|hustle)\b/i.test(
      norm
    );
  const musicExplicit =
    /\b(muziki|bongo|flava|diamond|harmonize|alikiba|rayvanny|zuchu|mbosso|nandy|mpira|simba|yanga|azamu|soka|football|movie|filamu|tamthilia|kusoma|kuogelea|gym|michezo)\b/i.test(
      norm
    );
  const teachingExplicit =
    /\b(bora kusema|unasema|tunasema|maana yake|inamaanisha|inatumika|asubuhi njema|mambo vipi|nashukuru|tafadhali|samahani|karibu|siku yako|imeendaje|tofauti ni|tunatumia|niseme)\b/i.test(
      norm
    );

  if (foodExplicit) state.askedTopics.add('food');
  if (workExplicit) state.askedTopics.add('work');
  if (musicExplicit) state.askedTopics.add('music');
  if (
    prevPending === 'swahili_morning' ||
    prevPending === 'swahili_thanks' ||
    prevPending === 'swahili_day' ||
    prevPending === 'swahili_polite' ||
    prevPending === 'swahili_slang'
  ) {
    state.askedTopics.add(prevPending);
  }

  // 1. User asks if the guest is a bot / AI
  if (/\b(bot|ai|robot|robboti|mashine|programu|mtu kweli|binadamu kweli|fake)\b/i.test(norm)) {
    const reply = pickUnique(state, [
      {
        id: 'bot_1',
        text: () => `Haha hapana bwana${nameRef}, mimi ni ${guest.name} halisi kabisa kutoka ${guest.country}! Labda najitahidi mno kuandika Kiswahili kizuri. ${followUp()}`,
      },
      {
        id: 'bot_2',
        text: () => `Hehe no worries, mimi ni mtu kweli kabisa! Nimekuwa nikijizoesha Kiswahili kwa muda sasa. ${followUp()}`,
      },
    ]);
    if (reply) return reply;
  }

  // 2. User asks guest's name
  if (/(unaitwa nani|jina lako|who are you|your name)/i.test(norm)) {
    return `Naitwa ${guest.name} kutoka ${guest.country}. ${
      state.userName
        ? `Na wewe ni ${state.userName}, sijakosea?`
        : 'Na wewe unaitwa nani?'
    }`;
  }

  // 3. User asks guest's age
  if (/(umri gani|miaka mingapi|una miaka|how old)/i.test(norm)) {
    const next = followUp();
    return `Mimi nina miaka ${guest.age}. Kwa hiyo bado nina nguvu nyingi za kujifunza Kiswahili! ${next}`;
  }

  // 4. User asks where guest is from
  if (/(unatoka wapi|nchi gani|unaishi wapi|where are you from|upande gani)/i.test(norm)) {
    const next = state.userCity ? followUp() : 'Wewe je, uko mkoa gani hapo Tanzania?';
    if (!state.userCity) state.pendingTopic = 'city';
    return `Natoka ${guest.country}, sehemu za ${flavor.city}. ${flavor.weatherNote.charAt(0).toUpperCase() + flavor.weatherNote.slice(1)}. ${next}`;
  }

  // 5. User asks how guest knows Swahili so well
  if (/(unajua kiswahili|unaelewa kiswahili|mbona unajua|umejifunzaje|where did you learn)/i.test(norm)) {
    const reply = pickUnique(state, [
      {
        id: 'know_sw_1',
        text: () => `Haha thanks${nameRef}! Nimekuwa nikijifunza kidogo kidogo kwa kuchati na watu wa Tanzania na kusikiliza muziki wenu. Bado nakosea sometimes.`,
      },
      {
        id: 'know_sw_2',
        text: () => `Sio vizuri sana bado, ila najitahidi! Napenda sana jinsi Kiswahili kinavyosikika. ${followUp()}`,
      },
    ]);
    if (reply) return reply;
  }

  // 6. User asks about guest's job / activity right now
  if (/(unafanya kazi gani|kazi yako|unasoma|what do you do|unafanya nini sasa|uko wapi sasa)/i.test(norm)) {
    const reply = pickUnique(state, [
      {
        id: 'work_1',
        text: () => `Kwa sasa niko nyumbani tu huku ${flavor.city} nimepumzika baada ya kazi. Napenda pia kazi za online na kusafiri. ${followUp()}`,
      },
      {
        id: 'work_2',
        text: () => `Mimi najishughulisha na kazi za ofisini na design kidogo, muda wangu wa mapumziko ndio najifunza Kiswahili hapa. ${followUp()}`,
      },
    ]);
    if (reply) return reply;
  }

  // 7. User asks about visiting Tanzania
  if (/(utakuja tanzania|umetembelea|karibu tanzania|fika tanzania|zanzibar lini|come to tanzania)/i.test(norm)) {
    const reply = pickUnique(state, [
      {
        id: 'visit_1',
        text: () => `Asante sana${nameRef}! Kweli natamani sana kuja Tanzania na Zanzibar mwaka huu, nataka nipate marafiki kabla sijafika. ${followUp()}`,
      },
      {
        id: 'visit_2',
        text: () => `Sure, ni ndoto yangu kubwa kutembelea Tanzania! Nasikia wakarimu sana huko. Nikija nitaomba unielekeze sehemu nzuri za chakula.`,
      },
    ]);
    if (reply) return reply;
  }

  // 8. Just introduced their name!
  if (detectedName) {
    const introReplies = [
      {
        id: 'got_name_1',
        text: () => `Nice to meet you, ${detectedName}! Nimefurahi sana kukufahamu. ${
          detectedCity ? detectedCity.reaction + ' ' : ''
        }${followUp()}`,
      },
      {
        id: 'got_name_2',
        text: () => `Jina zuri sana, ${detectedName}! Karibu tuongee. ${
          detectedCity ? detectedCity.reaction + ' ' : ''
        }${followUp()}`,
      },
      {
        id: 'got_name_3',
        text: () => `Okay ${detectedName}, nimelikumbuka jina lako sasa! ${
          detectedCity ? detectedCity.reaction + ' ' : ''
        }${followUp()}`,
      },
    ];
    const chosen = pickUnique(state, introReplies);
    if (chosen) return chosen;
  }

  // 9. User mentioned a city
  if (detectedCity) {
    const extra = followUp();
    return `${detectedCity.reaction} ${extra}`;
  }

  // 10. Swahili teaching replies (checked before greetings so "bora kusema habari za asubuhi" isn't treated as a greeting!)
  if (
    teachingExplicit ||
    prevPending === 'swahili_morning' ||
    prevPending === 'swahili_thanks' ||
    prevPending === 'swahili_day' ||
    prevPending === 'swahili_polite' ||
    prevPending === 'swahili_slang'
  ) {
    // Only capture as teaching if the user isn't asking a completely different topic (food/work/music/bot)
    if (!workExplicit && !foodExplicit && !musicExplicit && !/\b(mambo|vipi|niaje|hujambo|salama)\b/i.test(norm)) {
      const tReply = pickUnique(state, [
        {
          id: 'teach_1',
          text: () => `Aha, nimekupata vizuri sasa${nameRef}! Unanifundisha kwa njia rahisi sana, thanks. ${followUp()}`,
        },
        {
          id: 'teach_2',
          text: () => `Wow, okay hiyo nimeiandika kichwani! Nikisema hivyo mbele ya watu watashangaa Kiswahili changu kimekuwa kizuri. ${followUp()}`,
        },
        {
          id: 'teach_3',
          text: () => `Nice, asante kwa maelezo hayo mazuri! Napenda sana jinsi unavyonisaidia kuelewa matumizi halisi ya kila siku. ${followUp()}`,
        },
        {
          id: 'teach_4',
          text: () => `Sawa kabisa, kumbe ni rahisi hivyo! Kiswahili kina maneno yenye heshima sana. ${followUp()}`,
        },
      ]);
      if (tReply) return tReply;
    }
  }

  // 11. Explicit work/study replies (checked before stale pending food topic)
  if (workExplicit) {
    state.pendingTopic = null;
    const wReply = pickUnique(state, [
      {
        id: 'work_resp_1',
        text: () => `Safi sana${nameRef}, nakupa heshima kwa bidii yako! Kila kitu kizuri kinataka juhudi. ${followUp()}`,
      },
      {
        id: 'work_resp_2',
        text: () => `Ooh nice, hiyo ni hatua nzuri sana! Unapenda unachokifanya au unatamani kujaribu kitu kingine baadaye?`,
      },
    ]);
    if (wReply) return wReply;
  }

  // 12. Explicit food mentions or asks about food
  if (foodExplicit) {
    state.pendingTopic = null;
    if (/umekula/i.test(norm)) {
      return `Yeah, nimekula ${flavor.food} kidogo mapema leo! Huku ${guest.country} ni chakula cha kawaida sana. Wewe je, umeshakula?`;
    }
    const fReply = pickUnique(state, [
      {
        id: 'food_1',
        text: () => `Wow, hiyo inasikika tamu sana${nameRef}! Mimi huku ${guest.country} nakula zaidi ${flavor.food}, ila natamani sana kuonja chakula cha Tanzania. ${followUp()}`,
      },
      {
        id: 'food_2',
        text: () => `Ooh nice! Napenda sana vyakula vyenye ladha nzuri. Siku nikija Tanzania lazima unipeleke nikala hicho chakula. ${followUp()}`,
      },
    ]);
    if (fReply) return fReply;
  }

  // 13. Music / hobbies / sports
  if (musicExplicit || prevPending === 'music') {
    state.pendingTopic = null;
    const mReply = pickUnique(state, [
      {
        id: 'music_1',
        text: () => `Haha nice taste${nameRef}! Nyimbo za Tanzania zina vibe ya ajabu sana hata kama bado sijaelewa maneno yote. ${followUp()}`,
      },
      {
        id: 'music_2',
        text: () => `Cool sana! Napenda watu wanaofurahia muziki na michezo. Unanipendekezea wimbo gani mzuri wa Kiswahili niusikilize leo?`,
      },
    ]);
    if (mReply) return mReply;
  }

  // 14. Greetings (mambo, vipi, habari, shikamoo, hujambo, salama, niaje, za asubuhi...)
  const isGreeting =
    /\b(mambo|vipi|habari|hujambo|salama|niaje|oyaa|oya|sasa|shikamoo|mambo vipi|za asubuhi|za mchana|za jioni|za leo|uko poa|mzima|habari yako|habari gani|hey|hi|hello|good morning|good afternoon|good evening)\b/i.test(
      norm
    );

  if (isGreeting) {
    if (/\bshikamoo\b/i.test(norm)) {
      return `Marahaba${nameRef}! Haha hiyo nimeijifunza, si ndiyo jibu sahihi la shikamoo? ${followUp()}`;
    }
    if (/\bhujambo\b/i.test(norm)) {
      return `Sijambo kabisa${nameRef}! Asante kwa kuuliza. ${followUp()}`;
    }
    const gReply = pickUnique(state, [
      {
        id: 'greet_1',
        text: () => `Poa sana${nameRef}! Huku ${flavor.city} kila kitu kiko safi tu. ${
          state.turnCount <= 2 ? followUp() : 'Wewe je, siku yako ikoje leo?'
        }`,
      },
      {
        id: 'greet_2',
        text: () => `Safi kabisa${nameRef}, niko vizuri sana leo! Thanks kwa kuuliza. ${
          state.turnCount <= 2 ? followUp() : 'Unaendeleaje na mambo yako?'
        }`,
      },
      {
        id: 'greet_3',
        text: () => `Mzima kabisa${nameRef}! ${flavor.weatherNote.charAt(0).toUpperCase() + flavor.weatherNote.slice(1)}. ${
          state.turnCount <= 2 ? followUp() : 'Wewe uko poa?'
        }`,
      },
    ]);
    if (gReply) return gReply;
  }

  // 14b. Pending work or food fallback when user gives a short reply right after being asked
  if (prevPending === 'work') {
    state.pendingTopic = null;
    return `Safi sana${nameRef}! Kila hatua ya maisha ina thamani yake. ${followUp()}`;
  }
  if (prevPending === 'food') {
    state.pendingTopic = null;
    return `Ooh nice${nameRef}! Chakula kizuri huwa kinaboresha siku kabisa. ${followUp()}`;
  }

  // 15. Laughter / humor
  if (/(haha|hehe|hihi|lol|lmao|😂|🤣|😅|unacheka|mzaha|utani)/i.test(raw)) {
    const lReply = pickUnique(state, [
      {
        id: 'laugh_1',
        text: () => `Haha napenda kucheka nawe${nameRef}! Una vibe nzuri sana leo. ${followUp()}`,
      },
      {
        id: 'laugh_2',
        text: () => `Hehe kweli kabisa! Kuchati na mtu mchangamfu kama wewe kunafurahisha mno. ${followUp()}`,
      },
    ]);
    if (lReply) return lReply;
  }

  // 16. Thanks / apology / pole
  if (/\b(asante|nashukuru|shukrani|thanks|thank you|thx)\b/i.test(norm)) {
    const thReply = pickUnique(state, [
      {
        id: 'thanks_1',
        text: () => `Karibu sana${nameRef}! Hakuna shida kabisa, no worries. ${followUp()}`,
      },
      {
        id: 'thanks_2',
        text: () => `Karibu tena! Nami pia nakushukuru kwa muda wako mzuri leo.`,
      },
    ]);
    if (thReply) return thReply;
  }

  if (/\b(samahani|pole|sorry|nisamehe)\b/i.test(norm)) {
    return `Usijali kabisa${nameRef}, hakuna shida! Kila kitu kiko sawa. Tuendelee tu kuongea. ${followUp()}`;
  }

  // 17. Compliments / friendly warmth
  if (/\b(mzuri|umependeza|mrembo|handsome|cute|beautiful|nice|smart|nakupenda|rafiki mzuri|mkarimu|upo vizuri)\b/i.test(norm)) {
    const cReply = pickUnique(state, [
      {
        id: 'comp_1',
        text: () => `Aww asante sana${nameRef}, umenifanya nitabasamu! Wewe pia ni mtu mwema na mchangamfu sana. ${followUp()}`,
      },
      {
        id: 'comp_2',
        text: () => `Haha thanks${nameRef}! Maneno yako yanapendeza sana. Nafurahi kuwa rafiki yako hapa. ${followUp()}`,
      },
    ]);
    if (cReply) return cReply;
  }

  // 18. Questions about money / account / activation
  if (/\b(pesa|malipo|salio|toa pesa|activation|active|ada|kiasi|shilingi|tzs|m-?pesa|tigo|airtel)\b/i.test(norm)) {
    return `Haha mimi hapa niko tu kwa ajili ya kuchati na kujifunza Kiswahili nawe${nameRef}! Kuhusu masuala ya malipo unaweza kuangalia kwenye mfumo au huduma kwa wateja. Tuendelee na mazungumzo yetu.`;
  }

  // 19. Weather / time mentions
  if (/\b(baridi|joto|mvua|jua|upepo|usiku|mchana|asubuhi|jioni|hali ya hewa|weather)\b/i.test(norm)) {
    return `Ooh naelewa! Huku ${flavor.city} ${flavor.weatherNote}. Napenda sana hali ya hewa ya joto ya Tanzania. ${followUp()}`;
  }

  // 20. Replies to "day" or short positive/negative replies
  if (prevPending === 'day') {
    state.pendingTopic = null;
    if (/\b(mbaya|sio poa|sio nzuri|nimechoka|mgumu|shida|bize|busy|stress|kazi nyingi)\b/i.test(norm)) {
      return `Pole sana${nameRef}! Siku nyingine huwa nzito kidogo, ila naona sasa unaweza kupumzika kidogo tukichati. ${followUp()}`;
    }
    return `Poa sana kusikia hivyo${nameRef}! Nafurahi siku yako inaenda vizuri leo. ${followUp()}`;
  }

  // 21. User asks a general question ending with "?"
  if (raw.includes('?')) {
    const qReply = pickUnique(state, [
      {
        id: 'q_1',
        text: () => `Swali zuri sana${nameRef}! Huku ${guest.country} ${flavor.funFact}. Wewe unaonaje kuhusu hilo?`,
      },
      {
        id: 'q_2',
        text: () => `Yeah, kwa upande wangu napenda vitu rahisi na vya kirafiki tu — hasa kuchati, kujifunza Kiswahili na kusafiri. Wewe je?`,
      },
      {
        id: 'q_3',
        text: () => `Hmm, kiukweli inategemea na siku${nameRef}, ila leo najisikia vizuri sana kuongea nawe! ${followUp()}`,
      },
    ]);
    if (qReply) return qReply;
  }

  // 22. Short affirmations (poa, sawa, ndio, ok, vizuri...)
  if (norm.split(' ').length <= 3 && /^(poa|sawa|ndio|ndiyo|hapana|ok|okay|safi|vizuri|nzuri|fresh|cool|nice|yeah|yes|no|bado|kweli|kabisa|haswa)/i.test(norm)) {
    const aReply = pickUnique(state, [
      {
        id: 'aff_1',
        text: () => `Sawa kabisa${nameRef}! ${followUp()}`,
      },
      {
        id: 'aff_2',
        text: () => `Okay cool! Nafurahia sana mazungumzo yetu. ${followUp()}`,
      },
      {
        id: 'aff_3',
        text: () => `Poa sana${nameRef}! ${followUp()}`,
      },
    ]);
    if (aReply) return aReply;
  }

  // 23. Thoughtful, natural human fallback reacting to longer text
  const wordCount = norm.split(' ').filter(Boolean).length;
  const fallbackCandidates =
    wordCount >= 5
      ? [
          {
            id: 'fb_long_1',
            text: () => `Yeah, nimekupata vizuri${nameRef}! Inapendeza sana kusikia mtazamo wako. ${followUp()}`,
          },
          {
            id: 'fb_long_2',
            text: () => `Ooh kweli kabisa! Napenda jinsi unavyoeleza mambo kwa uwazi hivyo, inanisaidia pia kuelewa Kiswahili cha kawaida. ${followUp()}`,
          },
          {
            id: 'fb_long_3',
            text: () => `Nice, asante kwa kushare hilo nami${nameRef}! Mazungumzo yetu yanazidi kuwa mazuri. ${followUp()}`,
          },
        ]
      : [
          {
            id: 'fb_short_1',
            text: () => `Haha okay${nameRef}, nimeelewa! ${followUp()}`,
          },
          {
            id: 'fb_short_2',
            text: () => `Nice sana${nameRef}! ${followUp()}`,
          },
          {
            id: 'fb_short_3',
            text: () => `Sawa, nimekusoma! ${followUp()}`,
          },
        ];

  return (
    pickUnique(state, fallbackCandidates) ??
    `Yeah, nimekusikia${nameRef}. ${followUp()}`
  );
}
