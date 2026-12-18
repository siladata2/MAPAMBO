export interface FundishaLesson {
  id: string;
  type: 'SAUTI';
  q: string;
  prompt: string;
  audioText: string;
  answers: string[];
  correct: string;
}

interface RawLesson {
  id: string;
  type?: string;
  q?: string;
  prompt?: string;
  audioText?: string;
  spoken?: string;
  answers?: string[];
  correct?: string;
}

const RAW_LESSONS: RawLesson[] = [
  { id: 'a1', audioText: 'Leo ni siku ya Jumatano.', answers: ['leo ni siku ya jumatano', 'leo ni jumatano'], correct: 'Leo ni siku ya Jumatano.' },
  { id: 'a2', audioText: 'Ninapenda kujifunza Kiswahili.', answers: ['ninapenda kujifunza kiswahili', 'napenda kujifunza kiswahili'], correct: 'Ninapenda kujifunza Kiswahili.' },
  { id: 'a3', audioText: 'Watoto wanacheza uwanjani.', answers: ['watoto wanacheza uwanjani'], correct: 'Watoto wanacheza uwanjani.' },
  { id: 'a4', audioText: 'Tafadhali nisaidie kufungua mlango.', answers: ['tafadhali nisaidie kufungua mlango'], correct: 'Tafadhali nisaidie kufungua mlango.' },
  { id: 'a5', audioText: 'Tutaonana kesho asubuhi.', answers: ['tutaonana kesho asubuhi'], correct: 'Tutaonana kesho asubuhi.' },
  { id: 's1', answers: ['mimi ninapenda kujifunza kiswahili'], correct: 'Mimi ninapenda kujifunza Kiswahili.' },
  { id: 's2', answers: ['habari za asubuhi', 'asubuhi njema'], correct: 'Habari za asubuhi.' },
  { id: 's3', answers: ['watoto wanacheza uwanjani'], correct: 'Watoto wanacheza uwanjani.' },
  { id: 's4', answers: ['asante sana'], correct: 'Asante sana.' },
  { id: 's5', answers: ['sisi tunaenda sokoni', 'sisi twende sokoni'], correct: 'Sisi tunaenda sokoni.' },
  { id: 's6', answers: ['ninajifunza kiswahili', 'mimi ninajifunza kiswahili'], correct: 'Ninajifunza Kiswahili.' },
  { id: 's7', answers: ['yeye anapika chakula'], correct: 'Yeye anapika chakula.' },
  { id: 's8', answers: ['unaenda wapi', 'unakwenda wapi'], correct: 'Unaenda wapi?' },
  { id: 's9', answers: ['miti imekua mirefu'], correct: 'Miti imekua mirefu.' },
  { id: 's10', answers: ['tutaonana kesho', 'tuonane kesho'], correct: 'Tutaonana kesho.' },
  { id: 'v1', spoken: 'habari za leo' },
  { id: 'v2', spoken: 'asante sana' },
  { id: 'v3', spoken: 'karibu tanzania' },
  { id: 's11', answers: ['mimi ninaenda shuleni', 'ninaenda shuleni'], correct: 'Mimi ninaenda shuleni.' },
  { id: 's12', answers: ['wao wanasoma vitabu', 'wanasoma vitabu'], correct: 'Wao wanasoma vitabu.' },
  { id: 's13', answers: ['wewe unakula chakula', 'unakula chakula'], correct: 'Wewe unakula chakula.' },
  { id: 's14', answers: ['sisi tunacheza mpira', 'tunacheza mpira'], correct: 'Sisi tunacheza mpira.' },
  { id: 's15', answers: ['yeye anapenda muziki', 'anapenda muziki'], correct: 'Yeye anapenda muziki.' },
  { id: 's16', answers: ['nyumba hii ni kubwa'], correct: 'Nyumba hii ni kubwa.' },
  { id: 's17', answers: ['kitabu hiki ni kizuri'], correct: 'Kitabu hiki ni kizuri.' },
  { id: 's18', answers: ['magari haya ni mapya'], correct: 'Magari haya ni mapya.' },
  { id: 's19', answers: ['mwalimu ameingia darasani'], correct: 'Mwalimu ameingia darasani.' },
  { id: 's20', answers: ['wanafunzi wamefika mapema'], correct: 'Wanafunzi wamefika mapema.' },
  { id: 's21', answers: ['maji haya ni safi'], correct: 'Maji haya ni safi.' },
  { id: 's22', answers: ['kiti hiki kimevunjika'], correct: 'Kiti hiki kimevunjika.' },
  { id: 's23', answers: ['habari yako', 'hujambo', 'unaendeleaje'], correct: 'Habari yako?' },
  { id: 's24', answers: ['ninaipenda tanzania', 'mimi ninaipenda tanzania', 'naipenda tanzania'], correct: 'Ninaipenda Tanzania.' },
  { id: 's25', answers: ['tafadhali nisaidie', 'naomba unisaidie'], correct: 'Tafadhali nisaidie.' },
  { id: 's26', answers: ['nina njaa', 'mimi nina njaa'], correct: 'Nina njaa.' },
  { id: 's27', answers: ['hospitali iko wapi', 'hospitali ipo wapi'], correct: 'Hospitali iko wapi?' },
  { id: 's28', answers: ['usiku mwema', 'lala salama'], correct: 'Usiku mwema.' },
  { id: 's29', answers: ['karibu tanzania', 'karibuni tanzania'], correct: 'Karibu Tanzania.' },
  { id: 's30', answers: ['jina lako nani', 'unaitwa nani', 'jina lako ni nani'], correct: 'Unaitwa nani?' },
  { id: 's31', answers: ['ninaenda nyumbani', 'ninakwenda nyumbani', 'mimi ninaenda nyumbani'], correct: 'Ninaenda nyumbani.' },
  { id: 's32', answers: ['watoto wanacheza'], correct: 'Watoto wanacheza.' },
  { id: 's33', answers: ['tutaonana baadaye', 'tuonane baadaye'], correct: 'Tutaonana baadaye.' },
  { id: 's34', answers: ['asante kwa msaada wako', 'nakushukuru kwa msaada wako'], correct: 'Asante kwa msaada wako.' },
  { id: 's35', answers: ['ninazungumza kiswahili', 'naongea kiswahili', 'ninaongea kiswahili'], correct: 'Ninazungumza Kiswahili.' },
  { id: 's36', answers: ['fungua mlango'], correct: 'Fungua mlango.' },
  { id: 's37', answers: ['leo ni jumatano'], correct: 'Leo ni Jumatano.' },
  { id: 's38', answers: ['nahitaji maji', 'ninahitaji maji', 'ninaomba maji'], correct: 'Nahitaji maji.' },
  { id: 'a6', audioText: 'Nimeamka mapema leo asubuhi.', answers: ['nimeamka mapema leo asubuhi'], correct: 'Nimeamka mapema leo asubuhi.' },
  { id: 'a7', audioText: 'Mama anapika chakula jikoni.', answers: ['mama anapika chakula jikoni'], correct: 'Mama anapika chakula jikoni.' },
  { id: 'a8', audioText: 'Baba amenunua matunda sokoni.', answers: ['baba amenunua matunda sokoni'], correct: 'Baba amenunua matunda sokoni.' },
  { id: 'a9', audioText: 'Dada yangu anasoma kitabu.', answers: ['dada yangu anasoma kitabu'], correct: 'Dada yangu anasoma kitabu.' },
  { id: 'a10', audioText: 'Tafadhali nifungulie dirisha.', answers: ['tafadhali nifungulie dirisha'], correct: 'Tafadhali nifungulie dirisha.' },
  { id: 'a11', audioText: 'Kesho tutakwenda shuleni.', answers: ['kesho tutakwenda shuleni'], correct: 'Kesho tutakwenda shuleni.' },
  { id: 'a12', audioText: 'Mvua imenyesha usiku kucha.', answers: ['mvua imenyesha usiku kucha'], correct: 'Mvua imenyesha usiku kucha.' },
  { id: 'a13', audioText: 'Jua linawaka sana mchana.', answers: ['jua linawaka sana mchana'], correct: 'Jua linawaka sana mchana.' },
  { id: 'a14', audioText: 'Ninahitaji glasi ya maji.', answers: ['ninahitaji glasi ya maji'], correct: 'Ninahitaji glasi ya maji.' },
  { id: 'a15', audioText: 'Watoto wanacheza kwenye bustani.', answers: ['watoto wanacheza kwenye bustani'], correct: 'Watoto wanacheza kwenye bustani.' },
  { id: 'a16', audioText: 'Rafiki yangu amefika nyumbani.', answers: ['rafiki yangu amefika nyumbani'], correct: 'Rafiki yangu amefika nyumbani.' },
  { id: 'a17', audioText: 'Nimepoteza kalamu yangu.', answers: ['nimepoteza kalamu yangu'], correct: 'Nimepoteza kalamu yangu.' },
  { id: 'a18', audioText: 'Tunaenda kutembelea bibi.', answers: ['tunaenda kutembelea bibi'], correct: 'Tunaenda kutembelea bibi.' },
  { id: 'a19', audioText: 'Mwalimu anaandika ubaoni.', answers: ['mwalimu anaandika ubaoni'], correct: 'Mwalimu anaandika ubaoni.' },
  { id: 'a20', audioText: 'Wanafunzi wamesimama kwenye foleni.', answers: ['wanafunzi wamesimama kwenye foleni'], correct: 'Wanafunzi wamesimama kwenye foleni.' },
  { id: 'a21', audioText: 'Samaki wanaogelea majini.', answers: ['samaki wanaogelea majini'], correct: 'Samaki wanaogelea majini.' },
  { id: 'a22', audioText: 'Ndege wanaruka angani.', answers: ['ndege wanaruka angani'], correct: 'Ndege wanaruka angani.' },
  { id: 'a23', audioText: 'Mbwa amelala chini ya meza.', answers: ['mbwa amelala chini ya meza'], correct: 'Mbwa amelala chini ya meza.' },
  { id: 'a24', audioText: 'Paka amekaa karibu na mlango.', answers: ['paka amekaa karibu na mlango'], correct: 'Paka amekaa karibu na mlango.' },
  { id: 'a25', audioText: 'Tafadhali zima taa ya chumbani.', answers: ['tafadhali zima taa ya chumbani'], correct: 'Tafadhali zima taa ya chumbani.' },
  { id: 'a26', audioText: 'Nimevaa shati jeupe leo.', answers: ['nimevaa shati jeupe leo'], correct: 'Nimevaa shati jeupe leo.' },
  { id: 'a27', audioText: 'Kaka yangu anaendesha baiskeli.', answers: ['kaka yangu anaendesha baiskeli'], correct: 'Kaka yangu anaendesha baiskeli.' },
  { id: 'a28', audioText: 'Gari limesimama pembeni ya barabara.', answers: ['gari limesimama pembeni ya barabara'], correct: 'Gari limesimama pembeni ya barabara.' },
  { id: 'a29', audioText: 'Nataka kununua mkate mmoja.', answers: ['nataka kununua mkate mmoja'], correct: 'Nataka kununua mkate mmoja.' },
  { id: 'a30', audioText: 'Hali ya hewa ni nzuri leo.', answers: ['hali ya hewa ni nzuri leo'], correct: 'Hali ya hewa ni nzuri leo.' },
  { id: 'a31', audioText: 'Tutakutana kesho jioni.', answers: ['tutakutana kesho jioni'], correct: 'Tutakutana kesho jioni.' },
  { id: 'a32', audioText: 'Ninafurahia kujifunza maneno mapya.', answers: ['ninafurahia kujifunza maneno mapya'], correct: 'Ninafurahia kujifunza maneno mapya.' },
  { id: 'a33', audioText: 'Usisahau kufunga mlango.', answers: ['usisahau kufunga mlango'], correct: 'Usisahau kufunga mlango.' },
  { id: 'a34', audioText: 'Tafadhali ongea polepole kidogo.', answers: ['tafadhali ongea polepole kidogo'], correct: 'Tafadhali ongea polepole kidogo.' },
  { id: 'a35', audioText: 'Sijaelewa swali la mwisho.', answers: ['sijaelewa swali la mwisho'], correct: 'Sijaelewa swali la mwisho.' },
  { id: 'a36', audioText: 'Ningependa kujua jina lako.', answers: ['ningependa kujua jina lako'], correct: 'Ningependa kujua jina lako.' },
  { id: 'a37', audioText: 'Nimekamilisha kazi yangu ya leo.', answers: ['nimekamilisha kazi yangu ya leo'], correct: 'Nimekamilisha kazi yangu ya leo.' },
  { id: 'a38', audioText: 'Bibi anasimulia hadithi nzuri.', answers: ['bibi anasimulia hadithi nzuri'], correct: 'Bibi anasimulia hadithi nzuri.' },
  { id: 'a39', audioText: 'Shangazi amepanda maua bustanini.', answers: ['shangazi amepanda maua bustanini'], correct: 'Shangazi amepanda maua bustanini.' },
  { id: 'a40', audioText: 'Tunahitaji kusafisha darasa letu.', answers: ['tunahitaji kusafisha darasa letu'], correct: 'Tunahitaji kusafisha darasa letu.' },
  { id: 'a41', audioText: 'Leo nimechelewa kufika kazini.', answers: ['leo nimechelewa kufika kazini'], correct: 'Leo nimechelewa kufika kazini.' },
  { id: 'a42', audioText: 'Kikombe kimeanguka sakafuni.', answers: ['kikombe kimeanguka sakafuni'], correct: 'Kikombe kimeanguka sakafuni.' },
  { id: 'a43', audioText: 'Wageni wamewasili mchana huu.', answers: ['wageni wamewasili mchana huu'], correct: 'Wageni wamewasili mchana huu.' },
  { id: 'a44', audioText: 'Tafadhali kaa kwenye kiti hiki.', answers: ['tafadhali kaa kwenye kiti hiki'], correct: 'Tafadhali kaa kwenye kiti hiki.' },
  { id: 'a45', audioText: 'Ninatafuta simu yangu mezani.', answers: ['ninatafuta simu yangu mezani'], correct: 'Ninatafuta simu yangu mezani.' },
  { id: 'a46', audioText: 'Kila mtu anaweza kujifunza.', answers: ['kila mtu anaweza kujifunza'], correct: 'Kila mtu anaweza kujifunza.' },
  { id: 'a47', audioText: 'Mto unapita karibu na kijiji.', answers: ['mto unapita karibu na kijiji'], correct: 'Mto unapita karibu na kijiji.' },
  { id: 'a48', audioText: 'Wakulima wanavuna mahindi shambani.', answers: ['wakulima wanavuna mahindi shambani'], correct: 'Wakulima wanavuna mahindi shambani.' },
  { id: 'a49', audioText: 'Nimeweka nguo kwenye kabati.', answers: ['nimeweka nguo kwenye kabati'], correct: 'Nimeweka nguo kwenye kabati.' },
  { id: 'a50', audioText: 'Tunahitaji kuheshimiana kila siku.', answers: ['tunahitaji kuheshimiana kila siku'], correct: 'Tunahitaji kuheshimiana kila siku.' },
  { id: 'a51', audioText: 'Daktari anamhudumia mgonjwa.', answers: ['daktari anamhudumia mgonjwa'], correct: 'Daktari anamhudumia mgonjwa.' },
  { id: 'a52', audioText: 'Muuguzi amefungua mlango wa hospitali.', answers: ['muuguzi amefungua mlango wa hospitali'], correct: 'Muuguzi amefungua mlango wa hospitali.' },
  { id: 'a53', audioText: 'Soko linafunguliwa mapema asubuhi.', answers: ['soko linafunguliwa mapema asubuhi'], correct: 'Soko linafunguliwa mapema asubuhi.' },
  { id: 'a54', audioText: 'Ninapenda kusikiliza muziki wa taratibu.', answers: ['ninapenda kusikiliza muziki wa taratibu'], correct: 'Ninapenda kusikiliza muziki wa taratibu.' },
  { id: 'a55', audioText: 'Tutaondoka baada ya chakula.', answers: ['tutaondoka baada ya chakula'], correct: 'Tutaondoka baada ya chakula.' },
  { id: 'a56', audioText: 'Mtoto anacheka kwa furaha.', answers: ['mtoto anacheka kwa furaha'], correct: 'Mtoto anacheka kwa furaha.' },
  { id: 'a57', audioText: 'Tafadhali rudisha kitabu maktabani.', answers: ['tafadhali rudisha kitabu maktabani'], correct: 'Tafadhali rudisha kitabu maktabani.' },
  { id: 'a58', audioText: 'Nimeona upinde wa mvua angani.', answers: ['nimeona upinde wa mvua angani'], correct: 'Nimeona upinde wa mvua angani.' },
  { id: 'a59', audioText: 'Tutaanza mazoezi baada ya mapumziko.', answers: ['tutaanza mazoezi baada ya mapumziko'], correct: 'Tutaanza mazoezi baada ya mapumziko.' },
];

export const FUNDISHA_LESSONS: FundishaLesson[] = RAW_LESSONS.map((t) => {
  const audioText = t.audioText || t.correct || t.spoken || '';
  const correct = t.spoken
    ? audioText.charAt(0).toUpperCase() + audioText.slice(1) + '.'
    : t.correct || audioText;
  const answers = t.spoken ? [audioText] : t.answers || [norm(correct)];

  return {
    id: t.id,
    type: 'SAUTI',
    q: 'Sikiliza sauti kisha andika ulichosikia.',
    prompt: t.prompt || 'Andika sentensi sahihi',
    audioText,
    answers,
    correct,
  };
});

export const EQUIVALENT_ANSWERS: Record<string, string[]> = {
  s1: ['ninapenda kujifunza kiswahili', 'napenda kujifunza kiswahili', 'mimi napenda kujifunza kiswahili'],
  s2: ['habari za leo asubuhi', 'nakutakia asubuhi njema', 'asubuhi njema kwako'],
  s3: ['watoto wanaendelea kucheza uwanjani'],
  s4: ['ahsante sana', 'nakushukuru sana', 'shukrani nyingi', 'ahsante mno', 'asante mno'],
  s5: ['tunaenda sokoni', 'sisi tunakwenda sokoni', 'tunakwenda sokoni'],
  s6: ['ninaendelea kujifunza kiswahili', 'mimi ninaendelea kujifunza kiswahili', 'ninajifunza lugha ya kiswahili', 'najifunza kiswahili'],
  s7: ['anapika chakula', 'yeye anaandaa chakula'],
  s8: ['unaelekea wapi', 'unakwenda upande gani', 'unakoenda ni wapi'],
  s9: ['miti imekuwa mirefu', 'miti imekua na kuwa mirefu'],
  s10: ['tukutane kesho', 'tutaonana siku ya kesho'],
  s23: ['habari za kwako', 'hali yako ikoje', 'ukoje', 'habari yako wewe'],
  s24: ['naipenda nchi ya tanzania', 'mimi naipenda nchi ya tanzania', 'napenda tanzania', 'ninaipenda nchi ya tanzania'],
  s25: ['naomba msaada wako tafadhali', 'naomba unisaidie tafadhali', 'tafadhali unaweza kunisaidia', 'naomba msaada'],
  s26: ['nahitaji chakula', 'ninahitaji chakula', 'nataka chakula', 'nimeona njaa', 'nina njaa sana'],
  s27: ['hospitali ipo sehemu gani', 'hospitali inapatikana wapi', 'naweza kupata hospitali wapi'],
  s28: ['nakutakia usiku mwema', 'ulale salama', 'lala vizuri', 'usiku mzuri'],
  s29: ['tunawakaribisha tanzania', 'unakaribishwa tanzania', 'karibuni nchini tanzania', 'karibu nchini tanzania'],
  s30: ['unaitwaje', 'naweza kujua jina lako', 'jina lako ni lipi'],
  s31: ['naelekea nyumbani', 'mimi naelekea nyumbani', 'nakwenda nyumbani', 'naenda nyumbani'],
  s32: ['watoto wanajichezea', 'watoto wanafanya mchezo', 'watoto wanashiriki mchezo'],
  s33: ['tutaonana tena baadaye', 'tukutane baadaye', 'tutaonana baadae'],
  s34: ['ahsante kwa msaada wako', 'nashukuru kwa msaada wako', 'ninakushukuru kwa kunisaidia', 'asante kwa kunisaidia'],
  s35: [
    'ninaweza kuzungumza kiswahili',
    'naweza kuzungumza kiswahili',
    'naweza kuongea kiswahili',
    'ninaweza kuongea kiswahili',
    'najua kuongea kiswahili',
    'najua kuzungumza kiswahili',
    'nina uwezo wa kuzungumza kiswahili',
    'nina uwezo wa kuongea kiswahili',
    'mimi ninaweza kuzungumza kiswahili',
    'mimi naweza kuongea kiswahili',
    'naweza kuongea kiswahili vizuri',
  ],
  s36: ['tafadhali fungua mlango', 'naomba ufungue mlango', 'ufungue mlango tafadhali'],
  s37: ['siku ya leo ni jumatano', 'leo ni siku ya jumatano'],
  s38: ['nina uhitaji wa maji', 'nahitaji kunywa maji', 'naomba maji', 'naomba unipe maji'],
};

export function norm(v: string): string {
  return v
    .toLocaleLowerCase('sw')
    .trim()
    .replace(/[.!?,“”"]/g, '')
    .replace(/\s+/g, ' ');
}

export function isEquivalentAnswer(t: FundishaLesson, value: string): boolean {
  const answer = norm(value);
  if (!answer) return false;
  const variants = [...t.answers, ...(EQUIVALENT_ANSWERS[t.id] || []), t.audioText, t.correct];
  if (variants.some((a) => norm(a) === answer)) return true;
  if (variants.some((a) => norm(a).replace(/^mimi /, '') === answer.replace(/^mimi /, ''))) {
    return true;
  }
  return false;
}

export function rewardAmount(t: FundishaLesson): number {
  const n = parseInt(t.id.replace(/\D/g, ''), 10) || 1;
  return 1850 + ((n * 173 + t.type.length * 47) % 1001);
}

export const FUNDISHA_GUIDE_SCRIPT =
  'Karibu! Hili ni jukwaa la NOXERATECH, ambapo unasaidia kuboresha uelewa wa akili bandia katika lugha ya Kiswahili. Ili kuanza, chagua zoezi lolote linalopatikana, bonyeza Fungua, kisha Sikiliza Sauti. Sikiliza kwa makini na uandike maneno uliyoyasikia. Ukimaliza, bonyeza Thibitisha Jibu. Kila kazi ina kiasi cha malipo kinachoonyeshwa. Kila ukimaliza kazi, pesa huongezeka moja kwa moja kwenye salio lako na unaweza kutoa muda wowote. Ukihitaji msaada, bonyeza Huduma kwa Wateja. Asante kwa kutumia NOXERATECH!';

export const SAMPLE_COMMUNITY: [string, string][] = [
  ['@Amina254', 'Mwanzoni nilikuwa sielewi hizi kazi za sauti ila sasa nimeanza kuzoea 😂'],
  ['@Juma_k', 'Dah hii ya kuandika unachosikia imenichanganya leo, nimekosea mara mbili.'],
  ['@Ney_p', 'Mimi nimependa mfumo ila muongeze kazi nyingine nyingi zaidi jamani.'],
  ['@Baraka07', 'Hivi kazi ikikamilika inarudi tena baada ya saa 24 au? Mwenye kujua anijibu.'],
  ['@Gracey_m', 'Leo nimejaribu kazi kadhaa, kuna maneno mengine nilikuwa siyajui kabisa.'],
  ['@Kelvin_jr', 'Mimi sauti inasikika vizuri tu, shida ni kuandika haraka 😂😂'],
  ['@Rehema_22', 'App iko poa ila kuna muda nikibonyeza sauti inachelewa kidogo, sijui ni network.'],
];

export const SAMPLE_WITHDRAWALS: [string, number][] = [
  ['061****834', 2369],
  ['071****985', 2035],
  ['061****350', 2481],
  ['068****130', 2752],
  ['065****756', 1850],
  ['069****599', 2641],
  ['071****633', 2023],
  ['069****278', 2505],
  ['074****213', 2390],
  ['062****105', 2780],
  ['067****967', 1950],
  ['069****495', 2685],
  ['061****834', 2215],
  ['071****985', 2530],
  ['061****350', 1875],
  ['068****130', 2450],
  ['065****756', 2710],
  ['069****599', 2120],
  ['071****633', 2840],
  ['069****278', 1985],
  ['074****213', 3150],
  ['062****105', 4280],
  ['067****967', 6750],
  ['069****495', 9250],
  ['061****834', 13850],
  ['071****985', 18790],
  ['061****350', 23500],
  ['068****130', 32950],
  ['065****756', 48750],
  ['069****599', 76500],
];
