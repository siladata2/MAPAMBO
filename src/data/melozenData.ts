import { DurationRate, Guest, PayoutToast, Testimonial } from '../types';

export const BRAND_NAME = 'NOXERATECH';
export const BRAND_TAGLINE = 'Connect • Chat • Belong';
export const REGISTRATION_URL = 'https://1vela.com/register?ref=NOXERATECH';
export const WHATSAPP_CHANNEL_URL =
  'https://whatsapp.com/channel/0029VbDxNLA5kg72wY4zyr2E';
export const SUPPORT_PHONE = '0610368925';
export const SUPPORT_PHONE_INTL = '255610368925';
export const ACTIVATION_FEE = 15000;

export const DURATION_RATES: DurationRate[] = [
  { id: '1m', label: '1 Min', seconds: 60, amount: 3500 },
  { id: '5m', label: '5 Min', seconds: 300, amount: 10000 },
  { id: '10m', label: '10 Min', seconds: 600, amount: 20000 },
  { id: '15m', label: '15 Min', seconds: 900, amount: 30000 },
  { id: '20m', label: '20 Min', seconds: 1200, amount: 45000 },
  { id: '30m', label: '30 Min', seconds: 1800, amount: 70000 },
  { id: '45m', label: '45 Min', seconds: 2700, amount: 110000 },
  { id: '1h', label: '1 hrs', seconds: 3600, amount: 150000 },
];

export const GUESTS: Guest[] = [
  {
    id: 'liam',
    name: 'Liam',
    age: 34,
    country: 'Marekani',
    flag: '🇺🇸',
    amount: 30000,
    durationLabel: '15 Min',
    isOnline: false,
    statusText: 'Atakuwa online baada ya saa 2',
    avatarUrl: '/src/assets/images/guest_liam.jpg',
    avatarTone: { bg: '#263859', accent: '#991b1b', hair: '#78350f', skin: '#f3d2b3' },
  },
  {
    id: 'sophia',
    name: 'Sophia',
    age: 38,
    country: 'Uingereza',
    flag: '🇬🇧',
    amount: 30000,
    durationLabel: '15 Min',
    isOnline: true,
    statusText: 'Online',
    avatarUrl: '/src/assets/images/guest_sophia_1797510386475.jpg',
    avatarTone: { bg: '#1e3a5f', accent: '#475569', hair: '#1e293b', skin: '#ecc8aa' },
  },
  {
    id: 'olivia',
    name: 'Olivia',
    age: 22,
    country: 'Ujerumani',
    flag: '🇩🇪',
    amount: 80000,
    durationLabel: '1 hrs',
    isOnline: true,
    statusText: 'Online',
    avatarUrl: '/src/assets/images/guest_olivia_1797510388250.jpg',
    avatarTone: { bg: '#1d4e4e', accent: '#e2e8f0', hair: '#92400e', skin: '#f5d6b8' },
  },
  {
    id: 'lucas',
    name: 'Lucas',
    age: 24,
    country: 'Ufaransa',
    flag: '🇫🇷',
    amount: 30000,
    durationLabel: '15 Min',
    isOnline: true,
    statusText: 'Online',
    avatarUrl: '/src/assets/images/guest_lucas.jpg',
    avatarTone: { bg: '#312e81', accent: '#0f172a', hair: '#18181b', skin: '#f1cfb0' },
  },
  {
    id: 'charlotte',
    name: 'Charlotte',
    age: 28,
    country: 'Kanada',
    flag: '🇨🇦',
    amount: 37000,
    durationLabel: '20 Min',
    isOnline: false,
    statusText: 'Alitoka online saa 1 zilizopita',
    avatarUrl: '/src/assets/images/guest_charlotte.jpg',
    avatarTone: { bg: '#2e3b4e', accent: '#0ea5e9', hair: '#451a03', skin: '#e8be9e' },
  },
  {
    id: 'noah',
    name: 'Noah',
    age: 26,
    country: 'Uholanzi',
    flag: '🇳🇱',
    amount: 37000,
    durationLabel: '20 Min',
    isOnline: false,
    statusText: 'Alitoka online saa 2 zilizopita',
    avatarUrl: '/src/assets/images/guest_noah.jpg',
    avatarTone: { bg: '#3f2e56', accent: '#f43f5e', hair: '#b45309', skin: '#f7dec8' },
  },
  {
    id: 'isabella',
    name: 'Isabella',
    age: 34,
    country: 'Uswidi',
    flag: '🇸🇪',
    amount: 80000,
    durationLabel: '1 hrs',
    isOnline: false,
    statusText: 'Alitoka online dakika 35 zilizopita',
    avatarUrl: '/src/assets/images/guest_isabella.jpg',
    avatarTone: { bg: '#1e4058', accent: '#14b8a6', hair: '#ca8a04', skin: '#f5d9c0' },
  },
  {
    id: 'henrik',
    name: 'Henrik',
    age: 36,
    country: 'Norway',
    flag: '🇳🇴',
    amount: 110000,
    durationLabel: '1 hrs 30 Min',
    isOnline: false,
    statusText: 'Alitoka online saa 2 zilizopita',
    avatarUrl: '/src/assets/images/guest_henrik.jpg',
    avatarTone: { bg: '#293241', accent: '#f59e0b', hair: '#7c2d12', skin: '#f0cbb0' },
  },
  {
    id: 'laura',
    name: 'Laura',
    age: 35,
    country: 'Australia',
    flag: '🇦🇺',
    amount: 30000,
    durationLabel: '15 Min',
    isOnline: false,
    statusText: 'Atakuwa online baada ya dakika 31',
    avatarUrl: '/src/assets/images/guest_laura.jpg',
    avatarTone: { bg: '#1b4332', accent: '#10b981', hair: '#3f2e18', skin: '#e5b899' },
  },
  {
    id: 'mateo',
    name: 'Mateo',
    age: 38,
    country: 'Uhispania',
    flag: '🇪🇸',
    amount: 30000,
    durationLabel: '15 Min',
    isOnline: false,
    statusText: 'Alitoka online saa 1 zilizopita',
    avatarUrl: '/src/assets/images/guest_mateo.jpg',
    avatarTone: { bg: '#3b2c35', accent: '#fb7185', hair: '#1c1917', skin: '#deb089' },
  },
  {
    id: 'elena',
    name: 'Elena',
    age: 28,
    country: 'Italia',
    flag: '🇮🇹',
    amount: 60000,
    durationLabel: '45 Min',
    isOnline: true,
    statusText: 'Online',
    avatarUrl: '/src/assets/images/guest_elena.jpg',
    avatarTone: { bg: '#253c52', accent: '#38bdf8', hair: '#292524', skin: '#ecc29f' },
  },
  {
    id: 'jonas',
    name: 'Jonas',
    age: 35,
    country: 'Uswisi',
    flag: '🇨🇭',
    amount: 95000,
    durationLabel: '1 hrs',
    isOnline: false,
    statusText: 'Atakuwa online baada ya dakika 38',
    avatarUrl: '/src/assets/images/guest_jonas.jpg',
    avatarTone: { bg: '#312e4a', accent: '#a78bfa', hair: '#92400e', skin: '#f3d4b8' },
  },
  {
    id: 'julia',
    name: 'Julia',
    age: 28,
    country: 'Marekani',
    flag: '🇺🇸',
    amount: 20000,
    durationLabel: '10 Min',
    isOnline: false,
    statusText: 'Atakuwa online baada ya saa 2',
    avatarUrl: '/src/assets/images/guest_julia.jpg',
    avatarTone: { bg: '#1e3a4c', accent: '#22d3ee', hair: '#1f2937', skin: '#e8c1a0' },
  },
  {
    id: 'anna',
    name: 'Anna',
    age: 37,
    country: 'Uingereza',
    flag: '🇬🇧',
    amount: 30000,
    durationLabel: '15 Min',
    isOnline: true,
    statusText: 'Online',
    avatarUrl: '/src/assets/images/guest_anna_1797510386411.jpg',
    avatarTone: { bg: '#27403e', accent: '#f8fafc', hair: '#713f12', skin: '#f3d0b5' },
  },
  {
    id: 'julian',
    name: 'Julian',
    age: 27,
    country: 'Ujerumani',
    flag: '🇩🇪',
    amount: 12000,
    durationLabel: '5 Min',
    isOnline: true,
    statusText: 'Online',
    avatarUrl: '/src/assets/images/guest_julian.jpg',
    avatarTone: { bg: '#243b30', accent: '#cbd5e1', hair: '#854d0e', skin: '#f2d3b8' },
  },
  {
    id: 'lucy',
    name: 'Lucy',
    age: 37,
    country: 'Ufaransa',
    flag: '🇫🇷',
    amount: 80000,
    durationLabel: '1 hrs',
    isOnline: true,
    statusText: 'Online',
    avatarUrl: '/src/assets/images/guest_lucy.jpg',
    avatarTone: { bg: '#1f2f46', accent: '#60a5fa', hair: '#111827', skin: '#ecc7a8' },
  },
  {
    id: 'ethan',
    name: 'Ethan',
    age: 29,
    country: 'Kanada',
    flag: '🇨🇦',
    amount: 20000,
    durationLabel: '10 Min',
    isOnline: true,
    statusText: 'Online',
    avatarUrl: '/src/assets/images/guest_ethan.jpg',
    avatarTone: { bg: '#3b2e4a', accent: '#c084fc', hair: '#3b2f2f', skin: '#e6ba98' },
  },
  {
    id: 'zoe',
    name: 'Zoe',
    age: 35,
    country: 'Uswidi',
    flag: '🇸🇪',
    amount: 12000,
    durationLabel: '5 Min',
    isOnline: true,
    statusText: 'Online',
    avatarUrl: '/src/assets/images/guest_zoe.jpg',
    avatarTone: { bg: '#1a3847', accent: '#2dd4bf', hair: '#d97706', skin: '#f6dcc4' },
  },
  {
    id: 'oliver',
    name: 'Oliver',
    age: 31,
    country: 'Norway',
    flag: '🇳🇴',
    amount: 45000,
    durationLabel: '30 Min',
    isOnline: true,
    statusText: 'Online',
    avatarUrl: '/src/assets/images/guest_oliver.jpg',
    avatarTone: { bg: '#2d334a', accent: '#fbbf24', hair: '#57534e', skin: '#ecc3a1' },
  },
  {
    id: 'freya',
    name: 'Freya',
    age: 37,
    country: 'Uhispania',
    flag: '🇪🇸',
    amount: 150000,
    durationLabel: '2 hrs',
    isOnline: true,
    statusText: 'Online',
    avatarUrl: '/src/assets/images/guest_freya.jpg',
    avatarTone: { bg: '#2e2b42', accent: '#34d399', hair: '#292524', skin: '#e5b791' },
  },
  {
    id: 'marco',
    name: 'Marco',
    age: 30,
    country: 'Italia',
    flag: '🇮🇹',
    amount: 45000,
    durationLabel: '30 Min',
    isOnline: true,
    statusText: 'Online',
    avatarUrl: '/src/assets/images/guest_marco.jpg',
    avatarTone: { bg: '#233b4d', accent: '#38bdf8', hair: '#451a03', skin: '#f1ccb0' },
  },
  {
    id: 'maya',
    name: 'Maya',
    age: 22,
    country: 'Uswisi',
    flag: '🇨🇭',
    amount: 110000,
    durationLabel: '1 hrs 30 Min',
    isOnline: true,
    statusText: 'Online',
    avatarUrl: '/src/assets/images/guest_maya.jpg',
    avatarTone: { bg: '#2c3e50', accent: '#f472b6', hair: '#1e1b18', skin: '#e3b38f' },
  },
  {
    id: 'daniel',
    name: 'Daniel',
    age: 33,
    country: 'Marekani',
    flag: '🇺🇸',
    amount: 95000,
    durationLabel: '1 hrs',
    isOnline: true,
    statusText: 'Online',
    avatarUrl: '/src/assets/images/guest_daniel.jpg',
    avatarTone: { bg: '#1e3a34', accent: '#4ade80', hair: '#78350f', skin: '#f4d3b8' },
  },
  {
    id: 'sara',
    name: 'Sara',
    age: 36,
    country: 'Uingereza',
    flag: '🇬🇧',
    amount: 80000,
    durationLabel: '1 hrs',
    isOnline: true,
    statusText: 'Online',
    avatarUrl: '/src/assets/images/guest_sara.jpg',
    avatarTone: { bg: '#332d48', accent: '#818cf8', hair: '#3f2e21', skin: '#ecc4a4' },
  },
  {
    id: 'ryan',
    name: 'Ryan',
    age: 28,
    country: 'Kanada',
    flag: '🇨🇦',
    amount: 20000,
    durationLabel: '10 Min',
    isOnline: true,
    statusText: 'Online',
    avatarUrl: '/src/assets/images/guest_ryan.jpg',
    avatarTone: { bg: '#263f4a', accent: '#22d3ee', hair: '#9a3412', skin: '#f5d7bd' },
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Fatuma S.',
    city: 'Tanga',
    quote:
      'Nilianza kwa mzaha, leo nalipwa kila siku. Malipo huingia haraka kwenye M-Pesa yangu.',
  },
  {
    id: 't2',
    name: 'Emmanuel K.',
    city: 'Morogoro',
    quote:
      'Kuchati na wageni ni rahisi na kufurahisha. Nimeshatoa zaidi ya TZS 400,000.',
  },
  {
    id: 't3',
    name: 'Zaituni A.',
    city: 'Zanzibar',
    quote:
      'Customer care wanajibu haraka sana. Nashukuru NOXERATECH kwa kuniongezea kipato.',
  },
  {
    id: 't4',
    name: 'Deo M.',
    city: 'Kigoma',
    quote:
      'App ni nyepesi na inafanya kazi hata kwa bando kidogo. Napendekeza kwa kila mtu.',
  },
];

export const TOAST_PAYOUTS: PayoutToast[] = [
  {
    name: 'Juma Ally',
    city: 'Dar es Salaam',
    amount: 85000,
    timeAgo: 'Dakika 4 zilizopita',
  },
  {
    name: 'Amina Hassan',
    city: 'Arusha',
    amount: 45000,
    timeAgo: 'Dakika 2 zilizopita',
  },
  {
    name: 'Baraka John',
    city: 'Mwanza',
    amount: 110000,
    timeAgo: 'Dakika 6 zilizopita',
  },
  {
    name: 'Neema Peter',
    city: 'Dodoma',
    amount: 30000,
    timeAgo: 'Dakika 1 iliyopita',
  },
  {
    name: 'Salum Omar',
    city: 'Zanzibar',
    amount: 70000,
    timeAgo: 'Dakika 5 zilizopita',
  },
];

export function createGuestIntroMessage(guest: Guest): string {
  const intros = [
    `Mambo! Mimi ni ${guest.name} kutoka ${guest.country}. Nimefurahi sana kukutana nawe hapa. Kabla hatujaanza, nikuite nani?`,
    `Habari yako! Naitwa ${guest.name}, natoka ${guest.country}. Nice to meet you! Wewe unaitwa nani mwenzangu?`,
    `Hey! Mimi ni ${guest.name} wa ${guest.country}. Najifunza Kiswahili kidogo kidogo, nafurahi kupata mtu wa kuchati naye. Jina lako ni nani?`,
    `Salama? Naitwa ${guest.name} kutoka ${guest.country}. Vipi siku yako leo? Naomba unifahamishe jina lako.`,
    `Hujambo! Mimi ni ${guest.name}, natokea ${guest.country}. Karibu tuongee kidogo leo. Kwanza kabisa, nikuite jina gani?`,
  ];
  const seed = guest.name.length + guest.age + Math.floor(Math.random() * intros.length);
  return intros[seed % intros.length];
}

export const GUEST_CHAT_REPLIES: string[] = [
  'Nimefurahi sana kukufahamu! Hivi nikikutana na mtu asubuhi Tanzania, niseme "Habari za asubuhi" au kuna salamu ya kawaida zaidi?',
  'Wow, Kiswahili kinasikika vizuri sana. Eti neno "Nashukuru sana" linatumika zaidi wakati gani?',
  'Okay, nimeelewa! Mwaka huu napanga kutembelea Tanzania na Zanzibar, kwa hiyo nataka kujizoesha kuongea Kiswahili vizuri.',
  'Haha unanifundisha vizuri sana, thanks! Mtu akitaka kumuuliza mwenzake siku yake imeendaje anasemaje?',
  'Nice, hiyo ni rahisi kukumbuka. Eti nikitaka kusema "tafadhali" kwa heshima zaidi ninaongeza neno gani?',
  'Asante sana rafiki yangu! Mazungumzo yetu yamenifurahisha leo. Ungependa tufanye mazoezi ya maneno gani mengine?',
  'Poa sana, nimejifunza kitu kipya leo. Tuendelee kuchati kidogo zaidi.',
];

export function formatTZS(value: number): string {
  return `TZS ${value.toLocaleString('en-US')}`;
}

export function generateReceiptId(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  const yy = String(now.getFullYear()).slice(-2);
  const mm = pad(now.getMonth() + 1);
  const dd = pad(now.getDate());
  const hh = pad(now.getHours());
  const min = pad(now.getMinutes());
  const ss = pad(now.getSeconds());
  return `NXT${yy}${mm}${dd}${hh}${min}${ss}`;
}

export function formatReceiptDate(date: Date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  const yyyy = date.getFullYear();
  const mm = pad(date.getMonth() + 1);
  const dd = pad(date.getDate());
  const hh = pad(date.getHours());
  const min = pad(date.getMinutes());
  const ss = pad(date.getSeconds());
  return `${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}`;
}
