export interface VideoAd {
  id: string;
  title: string;
  sponsor: string;
  category: string;
  youtubeId: string;
  durationSeconds: number;
  durationLabel: string;
  reward: number;
  description: string;
}

const AD_TEMPLATES: Omit<VideoAd, 'id' | 'durationSeconds' | 'durationLabel' | 'reward'>[] = [
  {
    title: 'Lipa kwa M-Pesa, Ushinde Jetour T2 — Vodacom Tanzania',
    sponsor: 'Vodacom M-Pesa',
    category: 'Vodacom',
    youtubeId: 'slh_lVKQgFo',
    description: 'Tazama tangazo rasmi la Vodacom kuhusu kulipa bili na huduma mbalimbali kwa M-Pesa.',
  },
  {
    title: 'Tigo sasa ni Yas & Tigo Pesa ni Mixx by Yas',
    sponsor: 'Yas & Mixx by Yas',
    category: 'Tigo / Yas',
    youtubeId: 'BWrT6nC009I',
    description: 'Tangazo la mabadiliko ya Tigo Tanzania kuwa Yas na Tigo Pesa kuwa Mixx by Yas.',
  },
  {
    title: 'Zigo Limeshuka — Zawadi na Ofa za Airtel Tanzania',
    sponsor: 'Airtel Tanzania',
    category: 'Airtel',
    youtubeId: 'isqUYEy4XzY',
    description: 'Tazama tangazo la promosheni ya Zigo Limeshuka kutoka mtandao wa Airtel Tanzania.',
  },
  {
    title: 'Vimba Kimilionea na HaloPesa — Halotel Tanzania',
    sponsor: 'Halotel HaloPesa',
    category: 'Halotel',
    youtubeId: 'Mz2GSZDTeBM',
    description: 'Fanya miamala na HaloPesa ushinde zawadi kabambe za msimu wa sikukuu.',
  },
  {
    title: 'Jisajili na Huduma ya TTCL Faiba Mlangoni Kwako (FTTH)',
    sponsor: 'TTCL Tanzania',
    category: 'TTCL',
    youtubeId: '3ToN4xYXKe0',
    description: 'Intaneti ya kasi ya nyuzi nyumbani na ofisini kutoka shirika la mawasiliano TTCL.',
  },
  {
    title: 'NMB Mkononi Patamu — Lipa kwa Scan QR Popote',
    sponsor: 'NMB Bank Tanzania',
    category: 'Benki & Biashara',
    youtubeId: 'sBRXQdAQ-fM',
    description: 'Fanya malipo ya haraka na salama kwa simu yako kupitia huduma ya NMB Mkononi.',
  },
  {
    title: 'Zaidi ya Malipo ni Shangwe — Lipa kwa M-Pesa',
    sponsor: 'Vodacom M-Pesa',
    category: 'Vodacom',
    youtubeId: '4tqwNLnR1tg',
    description: 'Furahia urahisi wa malipo ya kidijitali na zawadi za kila siku kupitia M-Pesa.',
  },
  {
    title: 'Miaka 10 ya Tigo Pesa — Jana, Leo na Kesho',
    sponsor: 'Tigo Pesa',
    category: 'Tigo / Yas',
    youtubeId: 'WyATI55M2Tw',
    description: 'Safari ya huduma za kifedha za Tigo Pesa katika kurahisisha maisha ya Watanzania.',
  },
  {
    title: 'Azam Pesa na NBC Bank Wazindua Huduma ya Jiwekee',
    sponsor: 'Azam Pesa & NBC',
    category: 'Benki & Biashara',
    youtubeId: 'VZETJuiuI4w',
    description: 'Ushirikiano wa Azam Pesa na benki ya NBC kuweka akiba na kukuza kipato chako.',
  },
  {
    title: 'Jiboost Float na Airtel Money Kamilisha Wakala',
    sponsor: 'Airtel Money',
    category: 'Airtel',
    youtubeId: 'DW9aWEYXjrE',
    description: 'Huduma maalum kwa mawakala wa Airtel Money kuongeza mtaji wa miamala haraka.',
  },
  {
    title: 'Uzinduzi wa Zaga to Zaga — Halotel Tanzania',
    sponsor: 'Halotel Tanzania',
    category: 'Halotel',
    youtubeId: 'C7iW9q1McYc',
    description: 'Tangazo jipya la ofa ya Zaga to Zaga yenye dakika, SMS na MB nyingi zaidi.',
  },
  {
    title: 'CRDB Bank — Mikopo kwa Wajasiriamali na Biashara Ndogo',
    sponsor: 'CRDB Bank',
    category: 'Benki & Biashara',
    youtubeId: 'aVp6qVOU_SU',
    description: 'Fursa za mikopo nafuu kwa wafanyabiashara wadogo na wanawake kutoka Benki ya CRDB.',
  },
  {
    title: 'Kila Mmoja Anaona Fursa — Vodacom Tanzania',
    sponsor: 'Vodacom Tanzania',
    category: 'Vodacom',
    youtubeId: '5QJ6ypleMLM',
    description: 'Jinsi mtandao wa Vodacom unavyowezesha biashara na vijana kufikia ndoto zao.',
  },
  {
    title: 'Welcome to Yas & Mixx by Yas Tanzania',
    sponsor: 'Yas Tanzania',
    category: 'Tigo / Yas',
    youtubeId: 'w5W_y1jSmgk',
    description: 'Karibu kwenye ulimwengu mpya wa kidijitali wa Yas na huduma za kifedha za Mixx by Yas.',
  },
  {
    title: 'T-Rusha: Simu Yako, Vocha Yako, Biashara Yako — TTCL',
    sponsor: 'TTCL T-Rusha',
    category: 'TTCL',
    youtubeId: 'Tv31tnxPRvU',
    description: 'Uza vocha na ongeza kipato chako kwa urahisi kupitia mfumo wa TTCL T-Rusha.',
  },
  {
    title: 'Azam Energy Drink — Nguvu ya Kufanikisha Kazi Zako',
    sponsor: 'Azam Bakhresa Group',
    category: 'Benki & Biashara',
    youtubeId: 'RFh6_G57CFc',
    description: 'Tangazo la kinywaji cha Azam Energy Drink kutoka kampuni ya Bakhresa Tanzania.',
  },
  {
    title: 'MyAirtel App — Tap Tu, Mambo Yameisha!',
    sponsor: 'Airtel Tanzania',
    category: 'Airtel',
    youtubeId: 'MVPa6Xw9dIU',
    description: 'Nunua vifurushi, tuma pesa na simamia akaunti yako kwa urahisi kwenye MyAirtel App.',
  },
  {
    title: 'Miaka 10 ya HaloPesa — Shangwe la Pwani',
    sponsor: 'HaloPesa Tanzania',
    category: 'Halotel',
    youtubeId: 'or8Vd8wF6SE',
    description: 'Maadhimisho ya miaka 10 ya huduma za kifedha za HaloPesa nchini Tanzania.',
  },
  {
    title: 'MeTL Group: Chapa ya Watu & Viwanda vya Tanzania',
    sponsor: 'MeTL Group Tanzania',
    category: 'Benki & Biashara',
    youtubeId: 'qJ61pNxMGSQ',
    description: 'Fahamu biashara na bidhaa za nyumbani za kampuni ya MeTL nchini Tanzania.',
  },
  {
    title: 'Kwanini Uhesabu Hela? Lipa Kidijitali na M-Pesa',
    sponsor: 'Vodacom M-Pesa',
    category: 'Vodacom',
    youtubeId: 'p0spDwQaH4c',
    description: 'Acha kuhangaika na chenji — lipa na pokea malipo ya biashara moja kwa moja kwa M-Pesa.',
  },
  {
    title: 'Jinsi ya Kutengeneza Mastercard ya Mixx by Yas',
    sponsor: 'Mixx by Yas',
    category: 'Tigo / Yas',
    youtubeId: 'WIh17-nPIuM',
    description: 'Maelekezo ya kupata kadi yako ya mtandaoni kupitia huduma ya Mixx by Yas.',
  },
  {
    title: 'Furahia Kasi ya 4G ya Airtel Tanzania Kila Mahali',
    sponsor: 'Airtel 4G',
    category: 'Airtel',
    youtubeId: 'T_CXgIgZwCs',
    description: 'Peruzi, tazama video na fanya biashara mtandaoni bila kukatika kwa kasi ya 4G.',
  },
  {
    title: 'NMB Tanzania — Mtu wa Ndani & Bima ya Gari',
    sponsor: 'NMB Bank',
    category: 'Benki & Biashara',
    youtubeId: 'tcE0FskKSkM',
    description: 'Pata bima ya chombo chako cha usafiri kwa haraka kupitia huduma za Benki ya NMB.',
  },
  {
    title: 'TTCL eSIM — Sajili Laini ya Kielektroniki Leo',
    sponsor: 'TTCL Corporation',
    category: 'TTCL',
    youtubeId: 'VfU6YV8OqWM',
    description: 'Tumia huduma ya kisasa ya eSIM kutoka TTCL bila kuhitaji kadi ya kawaida.',
  },
  {
    title: 'Get Your Halotel MiFi Router Now — Intaneti ya Kasi',
    sponsor: 'Halotel Tanzania',
    category: 'Halotel',
    youtubeId: '20k_IQccjfk',
    description: 'Unganisha vifaa vingi kwa wakati mmoja kupitia kifaa cha Halotel MiFi.',
  },
  {
    title: 'Tigo Tanzania — Mawasiliano Bora Nchini Kote',
    sponsor: 'Tigo Tanzania',
    category: 'Tigo / Yas',
    youtubeId: '7CtPAs3ijVE',
    description: 'Tangazo maalum la mtandao wa Tigo Tanzania kwa wateja wa mijini na vijijini.',
  },
  {
    title: 'Air Tanzania — The Wings of Kilimanjaro TV Advert',
    sponsor: 'Air Tanzania (ATCL)',
    category: 'Benki & Biashara',
    youtubeId: 'ylxVi_x8nF8',
    description: 'Tangazo la shirika la ndege la Tanzania na safari zake ndani na nje ya nchi.',
  },
  {
    title: 'Vodacom #ZaidiYaMtandao — Huduma Kwa Wateja',
    sponsor: 'Vodacom Tanzania',
    category: 'Vodacom',
    youtubeId: '_FHj7--czx0',
    description: 'Wafanyakazi wa huduma kwa wateja wa Vodacom wakionyesha ari ya kuhudumia taifa.',
  },
  {
    title: 'Mixx by Yas — Huduma ya Mikopo ya Haraka Bila Dhamana',
    sponsor: 'Mixx by Yas',
    category: 'Tigo / Yas',
    youtubeId: 'yry3t8xDGVY',
    description: 'Pata mkopo wa dharura moja kwa moja kwenye akaunti yako ya Mixx by Yas.',
  },
  {
    title: 'Bando Lisilo na Mipaka — Airtel Tanzania',
    sponsor: 'Airtel Tanzania',
    category: 'Airtel',
    youtubeId: '6fCycOwSysk',
    description: 'Fungua milango ya fursa za kidijitali kwa bando lenye kasi ya uhakika kutoka Airtel.',
  },
  {
    title: 'Halotel Back to School Bonanza — Vifaa na Ofa',
    sponsor: 'Halotel Tanzania',
    category: 'Halotel',
    youtubeId: '5Nbw08zGOjY',
    description: 'Ofa kabambe za simu na intaneti kwa wanafunzi na wazazi nchini Tanzania.',
  },
  {
    title: 'TTCL Mesh WiFi — Intaneti Imara Nyumba Nzima',
    sponsor: 'TTCL Faiba',
    category: 'TTCL',
    youtubeId: 'eWzGknYvhzo',
    description: 'Ongeza nguvu ya WiFi kila chumba nyumbani au ofisini kwa mfumo wa TTCL Mesh.',
  },
  {
    title: 'NMB Bank — Uzinduzi wa Bonge la Mpango',
    sponsor: 'NMB Bank Tanzania',
    category: 'Benki & Biashara',
    youtubeId: 'NYcEGk3Jb8Y',
    description: 'Kampeni ya Benki ya NMB kuhamasisha akiba na uwekezaji kwa Watanzania.',
  },
  {
    title: 'Tigo Pesa — Malipo ya Haraka na Salama',
    sponsor: 'Tigo Pesa',
    category: 'Tigo / Yas',
    youtubeId: 'ukMWvGH7t70',
    description: 'Tuma na pokea pesa kwa ndugu, jamaa na wafanyabiashara popote Tanzania.',
  },
  {
    title: 'Vodacom Msafara wa M-Pesa — Kilosa',
    sponsor: 'Vodacom Tanzania',
    category: 'Vodacom',
    youtubeId: 'Q4h5iA7dr3k',
    description: 'Timu ya Vodacom ikiwafikia wakazi wa Kilosa kwa huduma za M-Pesa na elimu ya fedha.',
  },
  {
    title: 'Zigo Limeshuka — Airtel Money Zawadi Kubwa',
    sponsor: 'Airtel Money',
    category: 'Airtel',
    youtubeId: '2HvAYAp_1Zw',
    description: 'Fanya miamala mingi zaidi ya Airtel Money ujishindie zawadi za fedha taslimu.',
  },
  {
    title: 'Wese Full Tenki — Miaka 10 ya HaloPesa',
    sponsor: 'HaloPesa Tanzania',
    category: 'Halotel',
    youtubeId: 'gmeQtF-M1xE',
    description: 'Washindi wa kampeni ya HaloPesa wakijinyakulia zawadi za mafuta na pesa.',
  },
  {
    title: 'NMBDirect — Suluhisho la Biashara Bila Makato',
    sponsor: 'NMB Bank Business',
    category: 'Benki & Biashara',
    youtubeId: 'ey_RH3KwDzI',
    description: 'Mfumo wa kidijitali kwa makampuni na wafanyabiashara kusimamia malipo yao.',
  },
  {
    title: 'TTCL — Tofauti ya Namba ya Huduma na Control Number',
    sponsor: 'TTCL Tanzania',
    category: 'TTCL',
    youtubeId: 'jS0NfhyEHdk',
    description: 'Elimu ya kidijitali kutoka TTCL kuhusu malipo salama ya serikali na huduma.',
  },
  {
    title: 'Start Your Success Journey with Yas Tanzania',
    sponsor: 'Yas Tanzania',
    category: 'Tigo / Yas',
    youtubeId: 'nXQxqb9he4Y',
    description: 'Anza safari yako ya mafanikio na mtandao wenye kasi wa Yas Tanzania.',
  },
  {
    title: 'Vodacom Msafara wa Biashara — Ifakara',
    sponsor: 'Vodacom Tanzania',
    category: 'Vodacom',
    youtubeId: 'mJd7RsTcHx0',
    description: 'Elimu ya huduma za Lipa kwa M-Pesa na intaneti ya kasi kwa wafanyabiashara Ifakara.',
  },
  {
    title: 'Dakika 100 na Zawadi Kupitia MyAirtel App',
    sponsor: 'Airtel Tanzania',
    category: 'Airtel',
    youtubeId: 'eCAr2_dxYhE',
    description: 'Pakua MyAirtel App leo upate dakika za bure na nafasi ya kushinda zawadi.',
  },
  {
    title: 'HaloPesa Yazindua Kampeni ya Vimba Kimilionea',
    sponsor: 'HaloPesa Tanzania',
    category: 'Halotel',
    youtubeId: 'ijDrhERaUGM',
    description: 'Jinsi ya kushiriki katika droo za kila wiki za HaloPesa na kushinda mamilioni.',
  },
  {
    title: 'Tigo Longa Longa — Ofa ya Maongezi Kila Siku',
    sponsor: 'Tigo Tanzania',
    category: 'Tigo / Yas',
    youtubeId: '3iG8FvGIGbo',
    description: 'Ongea muda mrefu na wapendwa wako kwa gharama nafuu zaidi nchini kote.',
  },
  {
    title: 'TTCL Faiba Awamu ya Pili — Kasi Zaidi Tanzania',
    sponsor: 'TTCL Faiba',
    category: 'TTCL',
    youtubeId: 'pVguwDccSHo',
    description: 'Upanuzi wa mtandao wa intaneti ya nyuzi kuunganisha mikoa na wilaya nyingi zaidi.',
  },
  {
    title: 'Vodacom Zaidi ya Mdundo — Dar & Coast',
    sponsor: 'Vodacom Tanzania',
    category: 'Vodacom',
    youtubeId: 'V693aW2XDEk',
    description: 'Timu ya Vodacom Dar es Salaam na Pwani katika kampeni ya Zaidi ya Mtandao.',
  },
  {
    title: 'Airtel Tanzania — Mtandao wa Kasi ya Kizazi Kipya',
    sponsor: 'Airtel Tanzania',
    category: 'Airtel',
    youtubeId: 'DNR7GoFDJM4',
    description: 'Pakua, tazama video na fanya kazi mtandaoni kwa kasi ya uhakika bila kukwama.',
  },
  {
    title: 'TTCL Bando Kubwa & Ofa ya Simu Kwa TZS 70,000',
    sponsor: 'TTCL Tanzania',
    category: 'TTCL',
    youtubeId: '8Qt73Lw2Oa8',
    description: 'Pata ofa maalum ya kifurushi cha bure na simu ya kisasa kupitia maduka ya TTCL.',
  },
  {
    title: 'NMB Bank — Tupo Karibu Yako Kila Hatua',
    sponsor: 'NMB Bank Tanzania',
    category: 'Benki & Biashara',
    youtubeId: 'pGp4NmwxnMg',
    description: 'Huduma za kibenki karibu na Watanzania mijini na vijijini kupitia mawakala.',
  },
  {
    title: 'TTCL Inakuunganisha na Ulimwengu wa Kidijitali',
    sponsor: 'TTCL Corporation',
    category: 'TTCL',
    youtubeId: 'mwuVUtrwXp4',
    description: 'Intaneti ya uhakika kwa maendeleo ya biashara, elimu na uchumi wa kidijitali.',
  },
];

const DURATION_REWARD_TIERS: Array<{
  durationSeconds: number;
  durationLabel: string;
  reward: number;
}> = [
  { durationSeconds: 30, durationLabel: '30 Sek', reward: 3000 },
  { durationSeconds: 35, durationLabel: '35 Sek', reward: 4000 },
  { durationSeconds: 40, durationLabel: '40 Sek', reward: 5500 },
  { durationSeconds: 45, durationLabel: '45 Sek', reward: 6500 },
  { durationSeconds: 50, durationLabel: '50 Sek', reward: 7500 },
  { durationSeconds: 55, durationLabel: '55 Sek', reward: 8800 },
  { durationSeconds: 60, durationLabel: '1 Dakika', reward: 10000 },
];

export const VIDEO_ADS: VideoAd[] = AD_TEMPLATES.map((item, idx) => {
  const tier = DURATION_REWARD_TIERS[idx % DURATION_REWARD_TIERS.length];
  return {
    id: `ad-${idx + 1}`,
    ...item,
    durationSeconds: tier.durationSeconds,
    durationLabel: tier.durationLabel,
    reward: tier.reward,
  };
});
