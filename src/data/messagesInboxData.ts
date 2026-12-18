export type NetworkThreadKey = 'mpesa' | 'mixx' | 'airtelmoney' | 'halopesa';

export interface ThreadMessageEntry {
  time: string;
  text: string;
  isNewUnread?: boolean;
}

export interface ThreadDayGroup {
  type?: string;
  label: string;
  entries: ThreadMessageEntry[];
}

export interface InboxRowItem {
  id: string;
  sender: string;
  date: string;
  status: string;
  networkThreadKey?: NetworkThreadKey;
  carrierTag?: string;
  isNonReplyable?: boolean;
  text: string;
}

export interface NetworkThreadState {
  balance: number;
  appendedDays: ThreadDayGroup[];
  unreadCount: number;
  latestPreview: {
    date: string;
    text: string;
    timestamp: number;
  } | null;
}

export interface MessagesPersistentState {
  lastActiveDate: string;
  threads: Record<NetworkThreadKey, NetworkThreadState>;
}

export interface IncomingSmsNotification {
  id: string;
  sender: string;
  carrierTag: string;
  text: string;
  timeLabel: string;
}

export const MESSAGES_STORAGE_KEY = 'noxeratech_messages_state_v3';

export const INITIAL_THREAD_BALANCES: Record<NetworkThreadKey, number> = {
  mpesa: 877566.0,
  mixx: 145200.0,
  airtelmoney: 50639.0,
  halopesa: 82450.0,
};

export const NETWORK_THREAD_META: Record<
  NetworkThreadKey,
  { sender: string; carrierTag: string; serviceLabel: string }
> = {
  mpesa: {
    sender: 'M-PESA',
    carrierTag: 'Vodacom TZ',
    serviceLabel: 'M-Pesa',
  },
  mixx: {
    sender: 'Mixx by Yas',
    carrierTag: 'Yas TZ',
    serviceLabel: 'Mixx by Yas',
  },
  airtelmoney: {
    sender: 'AirtelMoney',
    carrierTag: 'Airtel TZ',
    serviceLabel: 'Airtel Money',
  },
  halopesa: {
    sender: 'HaloPesa',
    carrierTag: 'Halotel TZ',
    serviceLabel: 'HaloPesa',
  },
};

export const MESSAGE_BUBBLE_BADGE_SVG =
  "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'><defs><linearGradient id='g1' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%232563eb'/><stop offset='100%' stop-color='%233b82f6'/></linearGradient><linearGradient id='g2' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%2360a5fa'/><stop offset='100%' stop-color='%23818cf8'/></linearGradient></defs><rect x='10' y='14' width='98' height='98' rx='26' fill='%23f1f5f9' stroke='%23cbd5e1' stroke-width='3'/><path d='M36 36 C24 36 18 44 18 55 C18 65 25 72 35 73 L32 82 L44 74 L74 74 C85 74 92 66 92 55 C92 44 85 36 73 36 Z' fill='url(%23g1)'/><path d='M44 46 C31 46 24 54 24 65 C24 75 31 82 41 83 L38 93 L51 84 L82 84 C94 84 101 76 101 65 C101 54 94 46 82 46 Z' fill='url(%23g2)'/></svg>";

const MONTHS_EN = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const MONTHS_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];
const DAYS_EN = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function getTodayDateStamp(d: Date = new Date()): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

export function format24HourShort(dateObj: Date): string {
  return `${pad2(dateObj.getHours())}:${pad2(dateObj.getMinutes())}`;
}

export function format24HourTime(dateObj: Date): string {
  return `${pad2(dateObj.getHours())}:${pad2(dateObj.getMinutes())}:${pad2(dateObj.getSeconds())}`;
}

export function formatSlashDate4Year(dateObj: Date): string {
  return `${pad2(dateObj.getDate())}/${pad2(dateObj.getMonth() + 1)}/${dateObj.getFullYear()}`;
}

export function formatSlashDate2Year(dateObj: Date): string {
  return `${pad2(dateObj.getDate())}/${pad2(dateObj.getMonth() + 1)}/${String(dateObj.getFullYear()).slice(-2)}`;
}

export function formatDayDividerLabel(dateObj: Date): string {
  return `${DAYS_EN[dateObj.getDay()]}, ${MONTHS_EN[dateObj.getMonth()]} ${dateObj.getDate()}`;
}

export function formatShortMonthDay(dateObj: Date): string {
  return `${MONTHS_SHORT[dateObj.getMonth()]} ${dateObj.getDate()}`;
}

export function formatNumberComma(num: number): string {
  return Number(num).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function generateTxCode(threadKey: NetworkThreadKey): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const prefix =
    threadKey === 'mpesa'
      ? 'DKNE'
      : threadKey === 'airtelmoney'
        ? 'PP2612'
        : threadKey === 'mixx'
          ? 'YX2612'
          : 'HP2612';
  let code = prefix;
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export function resolveNetworkThreadKey(networkName: string): NetworkThreadKey {
  if (networkName.includes('Airtel')) return 'airtelmoney';
  if (networkName.includes('Tigo') || networkName.includes('Mixx')) return 'mixx';
  if (networkName.includes('Halo')) return 'halopesa';
  return 'mpesa';
}

export const BASE_THREAD_MESSAGES: Record<NetworkThreadKey, ThreadDayGroup[]> = {
  mpesa: [
    {
      type: 'day',
      label: 'Saturday, December 12',
      entries: [
        {
          time: '15:03',
          text: 'DKIM23H0MP imethibitishwa, umelipwa Tsh1,000.00 kutoka kwa 922750 - TIPS-AIRTELMONEY tarehe 12/12/26 saa 15:03 Salio la M-Pesa ni Tsh1,260.00',
        },
        {
          time: '15:04',
          text: 'DKIM23GUS7 Imethibitishwa. Tsh1,000.00 imetumwa kwa LUKU kwenye akaunti namba 37216427775 tarehe 12/12/26 saa 15:04 Ada Jumla Tsh20.00 (M-Pesa Ada Tsh20.00 + TOZO ya Serikali Tsh0.00). Salio lako la M-Pesa ni Tsh240.00.',
        },
        {
          time: '21:26',
          text: 'DKIM23H7XE Imethibitishwa. Tsh1,000.00 imetumwa kwa VODACOM-BUNDLES tarehe 12/12/26 saa 21:26. Salio lako la M-Pesa ni Tsh240.00.',
        },
      ],
    },
    {
      type: 'day',
      label: 'Monday, December 14',
      entries: [
        {
          time: '02:52',
          text: 'DKJM23H3Z3 imethibitishwa, umelipwa Tsh30,000.00 kutoka kwa 922749 - TIPS-Mixx By Yas tarehe 14/12/26 saa 02:52 Salio la M-Pesa ni Tsh30,240.00',
        },
        {
          time: '03:12',
          text: 'DKJM23H736 Imethibitishwa Salio lako ni Tsh240.00 tarehe 14/12/26, 03:11. Tuma au pokea pesa kutoka nchi zaidi ya 200. Dunia kijiji na M-Pesa.',
        },
      ],
    },
    {
      type: 'day',
      label: 'Tuesday, December 15',
      entries: [
        {
          time: '17:17',
          text: 'DKKM23I41K imethibitishwa, umelipwa Tsh3,500.00 kutoka kwa 922750 - TIPS-AIRTELMONEY tarehe 15/12/26 saa 17:17 Salio la M-Pesa ni Tsh3,588.00',
        },
        {
          time: '17:18',
          text: 'DKKM23I5IV Imethibitishwa. Tsh3,500.00 imetumwa kwa M-pesa Visa Card kwenye akaunti namba 255722709455 tarehe 15/12/26 saa 17:18 Ada Jumla Tsh0.00 (M-Pesa Ada Tsh0.00 + TOZO ya Serikali Tsh0.00). Salio lako la M-Pesa ni Tsh88.00.',
        },
      ],
    },
    {
      type: 'day',
      label: 'Wednesday, December 16',
      entries: [
        {
          time: '12:45',
          text: 'DKLM23IOF1 imethibitishwa, umelipwa Tsh15,000.00 kutoka kwa 922750 - TIPS-AIRTELMONEY tarehe 16/12/26 saa 12:45 Salio la M-Pesa ni Tsh15,088.00',
        },
        {
          time: '12:49',
          text: 'DKLM23IRGE Imethibitishwa. Tsh1,000.00 imetumwa kwa VODACOM-BUNDLES tarehe 16/12/26 saa 12:49. Salio lako la M-Pesa ni Tsh877,566.00.',
        },
      ],
    },
  ],
  mixx: [
    {
      type: 'day',
      label: 'Monday, December 14',
      entries: [
        {
          time: '11:20',
          text: 'YX2412A881 Imethibitishwa. Umetuma TSh 15,000.00 kwenda 255714229018 - RASHIDI JUMA tarehe 14/12/26 saa 11:20. Ada TSh 350.00. Salio jipya la Mixx by Yas ni TSh 145,200.00.',
        },
      ],
    },
  ],
  airtelmoney: [
    {
      type: 'day',
      label: 'Saturday, December 12',
      entries: [
        {
          time: '16:18',
          text: 'Paid 17,000 TSh to VODALIPA TNQR.LIPA DEVID FIDE. Till 54620800, Fee TSH 1000.00. Balance 50,639.00 TSH.',
        },
      ],
    },
  ],
  halopesa: [
    {
      type: 'day',
      label: 'Sunday, December 13',
      entries: [
        {
          time: '16:15',
          text: 'HP2412K19B Imethibitishwa. Umepokea TSh 25,000.00 kutoka kwa 255621884310 - SALMA BAKARI tarehe 13/12/26 saa 16:15. Salio lako jipya la HaloPesa ni TSh 82,450.00.',
        },
      ],
    },
  ],
};

export const BASE_INBOX_ROWS: InboxRowItem[] = [
  {
    id: 'mpesa',
    sender: 'M-PESA',
    date: 'Dec 16',
    status: '',
    networkThreadKey: 'mpesa',
    carrierTag: 'Vodacom TZ',
    isNonReplyable: true,
    text: 'DKLM23IRGE Imethibitishwa. Tsh1,000.00 imetumwa kwa VODACOM-BUNDLES tarehe 16/12/26 saa 12:49. Salio lako la M-Pesa ni Tsh877,566.00.',
  },
  {
    id: 'halotel',
    sender: 'Halotel',
    date: 'Dec 16',
    status: '',
    carrierTag: 'Halotel TZ',
    isNonReplyable: true,
    text: 'Mpendwa Mteja mwenye namba 0613000580 Salio Kuu: Tsh0 Bila kuisha muda Gawia: + MB5099 hadi 28/12/2026',
  },
  {
    id: 'vodataarifa',
    sender: 'VodaTaarifa',
    date: 'Dec 16',
    status: '',
    carrierTag: 'Vodacom TZ',
    isNonReplyable: true,
    text: 'Ndugu mteja, kifurushi chako cha Internet SUPA Tsh.2500 kimekwisha muda wake. Piga *149*01# kununua kifurushi kipya.',
  },
  {
    id: 'draft1',
    sender: '0799 458 372',
    date: 'Dec 15',
    status: 'Draft',
    text: 'HABARI NITAJI MSAADA',
  },
  {
    id: 'num1',
    sender: '+255 722 709 455',
    date: 'Dec 15',
    status: '',
    text: 'HABARI 👋 NAOMBA MSADA 🙏',
  },
  {
    id: '15460',
    sender: '15460',
    date: 'Dec 15',
    status: '',
    carrierTag: 'Vodacom TZ',
    isNonReplyable: true,
    text: 'Simba si timu tu, ni fahari na utambulisho! Sikiliza simulizi na stori za Wekundu wa Msimbazi kupitia Simba Mastory!',
  },
  {
    id: 'mixx',
    sender: 'Mixx by Yas',
    date: 'Dec 14',
    status: '',
    networkThreadKey: 'mixx',
    carrierTag: 'Yas TZ',
    isNonReplyable: true,
    text: 'YX2412A881 Imethibitishwa. Umetuma TSh 15,000.00 kwenda 255714229018 - RASHIDI JUMA tarehe 14/12/26 saa 11:20. Salio jipya ni TSh 145,200.00.',
  },
  {
    id: '15577',
    sender: '15577',
    date: 'Dec 14',
    status: '',
    carrierTag: 'Vodacom TZ',
    isNonReplyable: true,
    text: 'Burudani ya Lake Zone kwenye simu yako! Weka wimbo wa "NALHI NANI" BURE kwa SIKU 3 za mwanzo! (TSh 30/siku).',
  },
  {
    id: 'mpesacard',
    sender: 'M-Pesa Card',
    date: 'Dec 14',
    status: '',
    carrierTag: 'Vodacom TZ',
    isNonReplyable: true,
    text: 'MPesa card transaction for TSH3491.6200 with NAME-CHEAP.COM* YLXYEI +13233752822 US.',
  },
  {
    id: 'halopesa',
    sender: 'HaloPesa',
    date: 'Dec 13',
    status: '',
    networkThreadKey: 'halopesa',
    carrierTag: 'Halotel TZ',
    isNonReplyable: true,
    text: 'HP2412K19B Imethibitishwa. Umepokea TSh 25,000.00 kutoka kwa 255621884310 - SALMA BAKARI tarehe 13/12/26. Salio lako jipya ni TSh 82,450.00.',
  },
  {
    id: 'luku',
    sender: 'LUKU',
    date: 'Dec 13',
    status: '',
    carrierTag: 'Vodacom TZ',
    isNonReplyable: true,
    text: '37216427775 9002263221504390530 2.8KWH 4311 9445 8006 8036 0843 Cost 819.68 VAT 18% 147.53 EWURA.',
  },
  {
    id: 'failed1',
    sender: '0660 344 484',
    date: 'Dec 13',
    status: 'Failed',
    text: 'HABARI 👋 NIMEMALIZA KULIPIA TZS 13,000. TAFADHAL THIBITISHA MALIPO YANGU',
  },
  {
    id: 'airtelmoney',
    sender: 'AirtelMoney',
    date: 'Dec 12',
    status: '',
    networkThreadKey: 'airtelmoney',
    carrierTag: 'Airtel TZ',
    isNonReplyable: true,
    text: 'Paid 17,000 TSh to VODALIPA TNQR.LIPA DEVID FIDE. Till 54620800, Fee TSH 1000.00. Balance 50,639.00 TSH.',
  },
  {
    id: '15031',
    sender: '15031',
    date: 'Dec 12',
    status: '',
    carrierTag: 'Vodacom TZ',
    isNonReplyable: true,
    text: 'Habari, Salio lako halitoshi! Jibu "YES" kwenye SMS hii kupata mkopo wa muda wa maongezi mpaka Tsh 1200.',
  },
  {
    id: 'airtel',
    sender: 'Airtel',
    date: 'Dec 11',
    status: '',
    carrierTag: 'Airtel TZ',
    isNonReplyable: true,
    text: 'Kifurushi chako cha intaneti kimekwisha, hutoweza kuperuzi kwa kutumia muda wa maongezi.',
  },
  {
    id: 'airtelcaps',
    sender: 'AIRTEL',
    date: 'Dec 11',
    status: '',
    carrierTag: 'Airtel TZ',
    isNonReplyable: true,
    text: 'Habari TABU BUKINDU, namba yako ni : 0660344484 1. Salio: Tshs 0 2. OFA: Dak24 (Airtel-Airtel) mpaka 31-12-2026.',
  },
  {
    id: 'num2',
    sender: '+255 612 305 995',
    date: 'Dec 10',
    status: '',
    text: 'Sawa kaka tutawasiliana baadaye.',
  },
  {
    id: 'num3',
    sender: '+255 686 617 623',
    date: 'Dec 9',
    status: '',
    text: 'Tayari umeiona',
  },
  {
    id: 'num4',
    sender: '+255 743 258 109',
    date: 'Dec 7',
    status: '',
    text: 'Nitumie taarifa ukishakamilisha muamala.',
  },
  {
    id: 'num5',
    sender: '+255 791 448 391',
    date: 'Dec 5',
    status: '',
    text: 'Poa nimepata.',
  },
  {
    id: 'num6',
    sender: '+255 620 568 489',
    date: 'Dec 3',
    status: '',
    text: 'Ujumbe umepokelewa.',
  },
];

function createEmptyThreadState(key: NetworkThreadKey): NetworkThreadState {
  return {
    balance: INITIAL_THREAD_BALANCES[key],
    appendedDays: [],
    unreadCount: 0,
    latestPreview: null,
  };
}

function createInitialThreads(): Record<NetworkThreadKey, NetworkThreadState> {
  return {
    mpesa: createEmptyThreadState('mpesa'),
    mixx: createEmptyThreadState('mixx'),
    airtelmoney: createEmptyThreadState('airtelmoney'),
    halopesa: createEmptyThreadState('halopesa'),
  };
}

function normalize12hTo24hText(str: string): string {
  return str.replace(/\b(\d{1,2}):(\d{2})\s*(AM|PM)\b/gi, (_, hStr: string, mStr: string, ap: string) => {
    let h = parseInt(hStr, 10);
    const upper = ap.toUpperCase();
    if (upper === 'PM' && h < 12) h += 12;
    if (upper === 'AM' && h === 12) h = 0;
    return `${pad2(h)}:${mStr}`;
  });
}

function sanitizeThreadState(
  raw: unknown,
  key: NetworkThreadKey
): NetworkThreadState {
  if (!raw || typeof raw !== 'object') return createEmptyThreadState(key);
  const obj = raw as Record<string, unknown>;
  const balance =
    typeof obj.balance === 'number' && Number.isFinite(obj.balance)
      ? obj.balance
      : INITIAL_THREAD_BALANCES[key];
  const appendedDays = Array.isArray(obj.appendedDays)
    ? (obj.appendedDays as ThreadDayGroup[]).map((group) => ({
        ...group,
        entries: Array.isArray(group.entries)
          ? group.entries.map((entry) => ({
              ...entry,
              time:
                typeof entry.time === 'string'
                  ? normalize12hTo24hText(entry.time)
                  : entry.time,
              text:
                typeof entry.text === 'string'
                  ? normalize12hTo24hText(entry.text)
                  : entry.text,
            }))
          : [],
      }))
    : [];
  const unreadCount =
    typeof obj.unreadCount === 'number' && obj.unreadCount >= 0
      ? obj.unreadCount
      : 0;
  const rawPreview = obj.latestPreview as
    | { date?: unknown; text?: unknown; timestamp?: unknown }
    | null
    | undefined;
  const latestPreview =
    rawPreview &&
    typeof rawPreview.date === 'string' &&
    typeof rawPreview.text === 'string'
      ? {
          date: rawPreview.date,
          text: normalize12hTo24hText(rawPreview.text),
          timestamp:
            typeof rawPreview.timestamp === 'number' ? rawPreview.timestamp : 0,
        }
      : null;

  return {
    balance,
    appendedDays,
    unreadCount,
    latestPreview,
  };
}

export function loadMessagesPersistentState(): MessagesPersistentState {
  const now = new Date();
  const todayStamp = getTodayDateStamp(now);

  try {
    const raw = localStorage.getItem(MESSAGES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<MessagesPersistentState>;
      const rawThreads = (parsed.threads || {}) as Partial<
        Record<NetworkThreadKey, unknown>
      >;
      return {
        lastActiveDate: todayStamp,
        threads: {
          mpesa: sanitizeThreadState(rawThreads.mpesa, 'mpesa'),
          mixx: sanitizeThreadState(rawThreads.mixx, 'mixx'),
          airtelmoney: sanitizeThreadState(rawThreads.airtelmoney, 'airtelmoney'),
          halopesa: sanitizeThreadState(rawThreads.halopesa, 'halopesa'),
        },
      };
    }
  } catch {
    // Ignore parse/storage errors
  }

  return {
    lastActiveDate: todayStamp,
    threads: createInitialThreads(),
  };
}

export function getTotalUnreadMessagesCount(
  state: MessagesPersistentState
): number {
  return (
    state.threads.mpesa.unreadCount +
    state.threads.mixx.unreadCount +
    state.threads.airtelmoney.unreadCount +
    state.threads.halopesa.unreadCount
  );
}

export function appendNetworkWithdrawalSmsToState(
  prev: MessagesPersistentState,
  amount: number,
  networkName: string,
  txDateObj: Date = new Date()
): {
  nextState: MessagesPersistentState;
  notification: IncomingSmsNotification;
} {
  const threadKey = resolveNetworkThreadKey(networkName);
  const meta = NETWORK_THREAD_META[threadKey];
  const currentThread = prev.threads[threadKey];

  const numericAmount = Number(amount);
  const code = generateTxCode(threadKey);
  const dayLabel = formatDayDividerLabel(txDateObj);
  const date4 = formatSlashDate4Year(txDateObj);
  const date2 = formatSlashDate2Year(txDateObj);
  const time24 = format24HourTime(txDateObj);
  const time24Short = format24HourShort(txDateObj);
  const shortDate = formatShortMonthDay(txDateObj);

  const nextBalance = Number(
    (Number(currentThread.balance) + numericAmount).toFixed(2)
  );
  const formattedAmt = formatNumberComma(numericAmount);
  const formattedBal = formatNumberComma(nextBalance);

  const balanceAccountName =
    threadKey === 'airtelmoney'
      ? 'Airtel Money'
      : threadKey === 'mixx'
        ? 'Mixx by Yas'
        : threadKey === 'halopesa'
          ? 'HaloPesa'
          : 'M-Pesa';

  const paidSmsText = `${code} imethibitishwa, umelipwa Tsh${formattedAmt} kutoka kwa 922749 - TIPS-Mixx By Yas tarehe ${date2} saa ${time24Short} Salio la ${balanceAccountName} ni Tsh${formattedBal}`;
  const receivedSmsText = `${code} imethibitishwa. Umepokea Tshs ${formattedAmt} kutoka MIXX BY YAS : 25570208373 - NOXERA TECHNOLOGY tarehe ${date4} saa ${time24}.`;

  const nextDays = currentThread.appendedDays.map((d) => ({
    ...d,
    entries: d.entries.map((entry) => ({ ...entry, isNewUnread: false })),
  }));

  let targetDay = nextDays.find((d) => d.label === dayLabel);
  if (!targetDay) {
    targetDay = { label: dayLabel, entries: [] };
    nextDays.push(targetDay);
  }

  targetDay.entries.push({
    time: time24Short,
    text: paidSmsText,
    isNewUnread: true,
  });
  targetDay.entries.push({
    time: time24Short,
    text: receivedSmsText,
    isNewUnread: false,
  });

  const nextState: MessagesPersistentState = {
    lastActiveDate: getTodayDateStamp(txDateObj),
    threads: {
      ...prev.threads,
      [threadKey]: {
        balance: nextBalance,
        appendedDays: nextDays,
        unreadCount: currentThread.unreadCount + 2,
        latestPreview: {
          date: shortDate,
          text: receivedSmsText,
          timestamp: txDateObj.getTime(),
        },
      },
    },
  };

  const notification: IncomingSmsNotification = {
    id: `${threadKey}-${code}-${txDateObj.getTime()}`,
    sender: meta.sender,
    carrierTag: meta.carrierTag,
    text: receivedSmsText,
    timeLabel: time24Short,
  };

  return { nextState, notification };
}
