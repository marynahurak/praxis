// «Компаратор» — Praxis · Інструмент 03.
// Довідник ЗАЯВЛЕНИХ виробниками характеристик компонентів протезів верхньої кінцівки.
// Правила даних (не порушувати):
//   1. Кожне значення має джерело (`src`) — ідентифікатор із SOURCES; дата звернення — у SOURCES.
//   2. Якщо в документації значення немає — `null` (на сторінці: «не вказано»). Нічого не оцінюємо самі.
//   3. Умови вимірювання (розмір, зап’ястя, хват) пишемо поруч зі значенням.
//   4. Розбіжності в документах виробника — у DISCREPANCIES і в `flag` клітинки.
//   5. Жодних рейтингів, фото, логотипів, цін; порядок — алфавітний.
// Зміни даних → оновити META.version / META.updated і CHANGELOG (схема MAJOR.MINOR.PATCH, як в атласі).

export type Lang = 'uk' | 'en';
export type L = { uk: string; en: string };
const b = (uk: string, en: string): L => ({ uk, en });

export const META = {
  version: '1.5.0',
  updated: '2026-12-07',
  accessed: '2026-12-04',
  status: b('бета', 'beta'),
};

export const CHANGELOG: { v: string; date: string; text: L }[] = [
  {
    v: '1.5.0',
    date: '2026-12-07',
    text: b(
      'Нова категорія «Плечові шарніри»: 6 позицій — Ottobock 12S4, 12S7, MovoShoulder Swing 12S6; College Park AXIS з механічним і з електронним замком; Fillauer (Hosmer) Shoulder Flexion Abduction Joint. 2 розбіжності в документах виробників. Піктограми категорій.',
      'New category ‘Shoulder joints’: 6 entries – Ottobock 12S4, 12S7, MovoShoulder Swing 12S6; College Park AXIS with a mechanical and with an electronic lock; Fillauer (Hosmer) Shoulder Flexion Abduction Joint. 2 discrepancies in manufacturer documents. Category pictograms.',
    ),
  },
  {
    v: '1.4.0',
    date: '2026-12-04',
    text: b(
      'Нова категорія «Ліктьові шарніри»: 9 ліктів із механічним згинанням (Ottobock ErgoArm 12K42 / 12K44 / 12K50; Fillauer Hosmer E-50, E-200, серія E-400, Motion Arm Hybrid; Steeper Espire Classic / Classic Plus, Hybrid) і 5 з електроприводом (Ottobock DynamicArm, DynamicArm Plus; Steeper Espire Pro; Fillauer Motion E2, Utah Arm U3 / U3+). 5 розбіжностей у документах виробників.',
      'New category ‘Elbows’: 9 elbows with mechanical flexion (Ottobock ErgoArm 12K42 / 12K44 / 12K50; Fillauer Hosmer E-50, E-200, E-400 series, Motion Arm Hybrid; Steeper Espire Classic / Classic Plus, Hybrid) and 5 powered (Ottobock DynamicArm, DynamicArm Plus; Steeper Espire Pro; Fillauer Motion E2, Utah Arm U3 / U3+). 5 discrepancies in manufacturer documents.',
    ),
  },
  {
    v: '1.3.0',
    date: '2026-12-04',
    text: b(
      'Нова категорія «Ротатори зап’ястя» (пілот — електричні): Ottobock AxonRotation 9S503 і 10S17, Össur i-Limb Wrist, Fillauer MC ProWrist і MC Standard (Motor Direct). Поле «Будівельна довжина» з умовами вимірювання; 4 розбіжності в документах виробників.',
      'New category ‘Wrist rotators’ (pilot: electric): Ottobock AxonRotation 9S503 and 10S17, Össur i-Limb Wrist, Fillauer MC ProWrist and MC Standard (Motor Direct). ‘Build length’ field specifying what was measured; 4 discrepancies in manufacturer documents.',
    ),
  },
  {
    v: '1.2.0',
    date: '2026-12-04',
    text: b(
      'Нова категорія «Керування та електроди»: 5 систем керування (Coapt, Fillauer, Ottobock) і 6 електродів / електродних систем. Сумісність показано лише як заявлено виробником. Steeper — у черзі (немає документа на сайті виробника).',
      'New category ‘Control & electrodes’: 5 control systems (Coapt, Fillauer, Ottobock) and 6 electrodes / electrode systems. Compatibility shown only as declared by the manufacturer. Steeper queued (no document on the manufacturer’s site).',
    ),
  },
  {
    v: '1.1.0',
    date: '2026-12-04',
    text: b(
      'Додано: bebionic, Michelangelo (8E500) і michelangelo (8E5) від Ottobock; i-Limb Access; Esper Hand 1; дитячо-юнацьку VINCENTyoung3+. Для Esper Hand 1 і 2 використано PDF виробника, надані фахівцям. Уточнено хвати й поворот великого пальця для i-Limb Quantum та Ultra. Нові розбіжності — у розділі 06.',
      'Added: Ottobock bebionic, Michelangelo (8E500) and michelangelo (8E5); i-Limb Access; Esper Hand 1; the paediatric/youth VINCENTyoung3+. Manufacturer PDFs supplied to clinicians were used for Esper Hand 1 and 2. Grips and thumb rotation refined for i-Limb Quantum and Ultra. New discrepancies in section 06.',
    ),
  },
  {
    v: '1.0.0',
    date: '2026-12-04',
    text: b(
      'Перша версія. Категорія «Кисті»: 7 моделей, 45 варіантів комплектації. Дані — з документації виробників (одна модель — з бази REHADAT). Розділ розбіжностей у документах виробників.',
      'First release. ‘Hands’ category: 7 models, 45 configurations. Data from manufacturer documentation (one model from the REHADAT database). Section on discrepancies within manufacturer documents.',
    ),
  },
];

export type SrcKind = 'mfr-doc' | 'mfr-web' | 'distributor' | 'database';
export interface Source {
  id: string;
  text: string;
  url: string;
  kind: SrcKind;
}

// Порядок = нумерація [n] на сторінці.
export const SOURCES: Source[] = [
  { id: 'covvi-tm', kind: 'mfr-doc', text: 'COVVI Ltd. The COVVI Hand – Technical Manual. CV-000918-TC, Revision 8.', url: 'https://www.covvi.com/wp-content/uploads/documents/Technical-Manual-UK.pdf' },
  { id: 'covvi-web', kind: 'mfr-web', text: 'COVVI Ltd. COVVI Hand – Technical Specifications (web page).', url: 'https://www.covvi.com/covvi-hand/product-overview/' },
  { id: 'covvi-br', kind: 'mfr-doc', text: 'COVVI Ltd. COVVI Hand – Sales Brochure. CV-000916-SL, Revision 6.', url: 'https://www.covvi.com/wp-content/uploads/documents/Sales-Brochure-UK.pdf' },
  { id: 'esper-eh1-pdf', kind: 'mfr-doc', text: 'Esper Bionics. Esper Hand – Technical information (PDF, 3 pp.; the manufacturer’s file name marks it as needing an update). Manufacturer document supplied to clinicians; not published online.', url: '' },
  { id: 'esper-eh2-pdf', kind: 'mfr-doc', text: 'Esper Bionics. Esper Hand 2 – Technical information (PDF, 3 pp., December 2025). Manufacturer document supplied to clinicians; not published online.', url: '' },
  { id: 'esper-spec', kind: 'mfr-web', text: 'Esper Bionics. Esper Hand 2 Technical Specifications (web page, 27 Jul 2026).', url: 'https://www.esperbionics.com/blog/esper-hand-2-technical-specifications' },
  { id: 'ossur-cat', kind: 'mfr-doc', text: 'Össur. i-Limb Quantum – catalogue pages, Össur Touch Solutions (en-US).', url: 'https://media.ossur.com/ossur-dam/image/upload/product-documents-global/i-Limb_Quantum_Catalog_en-us.pdf' },
  { id: 'ossur-tm', kind: 'mfr-doc', text: 'Össur. i-Limb Hand – Technical Manual (i-Limb Quantum, i-Limb Ultra, i-Limb Access).', url: 'https://media.ossur.com/ossur-dam/image/upload/pi-documents-global/1401_002_4.pdf' },
  { id: 'ossur-br', kind: 'mfr-doc', text: 'Össur. i-Limb Quantum – brochure.', url: 'https://res.cloudinary.com/ossur/image/upload/v1587451738/documents/Documents-ZA/i-limb_quantum_brochure.pdf' },
  { id: 'ossur-acc-cat', kind: 'mfr-doc', text: 'Össur. i-Limb Access – catalogue pages, Össur Touch Solutions (PN20239, en-GB).', url: 'https://media.ossur.com/ossur-dam/image/upload/product-documents-global/i-Limb_Access_gb_en_PN20239.pdf' },
  { id: 'ossur-acc-web', kind: 'mfr-web', text: 'Össur. i-Limb Access – product page (general information).', url: 'https://ossur.com/sl-si/prosthetics/arms/i-limb-access' },
  { id: 'ossur-book', kind: 'mfr-doc', text: 'Össur (Touch Bionics). Reimbursement Support Booklet, P-800289 (i-Limb range: grips, thumb rotation).', url: 'https://res.cloudinary.com/ossur/image/upload/v1600176772/documents/AU/Reimbursement-Resources/Touch-Bionics-Reimbursement-Support-Booklet-Digital-P-800289.pdf' },
  { id: 'ossur-tc', kind: 'mfr-doc', text: 'Össur. Touch Care – Terms and Conditions (en-US, 2023).', url: 'https://media.ossur.com/ossur-dam/image/upload/v1684347638/product-documents-global/Touch_Care_Terms_And_Conditions_en-us_23.pdf' },
  { id: 'taska-spec', kind: 'mfr-doc', text: 'TASKA Prosthetics. TASKA CX – Specifications Sheet. Doc. 200-30-133 EN H (08-2026).', url: 'https://www.taskaprosthetics.com/documents/304/133_EN_H_CX_A4_Specs_Sheet_W.pdf' },
  { id: 'taska-spec-e', kind: 'mfr-doc', text: 'TASKA Prosthetics. TASKA CX – Specifications Sheet. Doc. 200-30-133 EN E (11-2025), earlier revision.', url: 'https://www.taskaprosthetics.com/documents/172/133_EN_E_CX_A4_Specs_Sheet_W.pdf' },
  { id: 'taska-cmp', kind: 'mfr-web', text: 'TASKA Prosthetics. Compare TASKA Hands (web page).', url: 'https://taskaprosthetics.com/products/compare' },
  { id: 'ob-beb72', kind: 'mfr-web', text: 'Ottobock. bebionic Hand EQD / Short Wrist / Flex (8E70, 8E71, 8E72) – professional product page (en-US).', url: 'https://www.ottobock.com/en-us/b2b-product/8E72' },
  { id: 'ob-beb70', kind: 'mfr-web', text: 'Ottobock. bebionic Hand (8E70) – professional product page (en-US): sizes and features.', url: 'https://www.ottobock.com/en-us/b2b-product/8E70' },
  { id: 'ob-m500', kind: 'mfr-web', text: 'Ottobock. Michelangelo hand 8E500 – product data table.', url: 'https://www.ottobock.com/en-lk/product/8E500-60921' },
  { id: 'ob-m500-b2b', kind: 'mfr-web', text: 'Ottobock. Michelangelo Hand 8E500 – professional product page (en-CA): overview and scope of delivery.', url: 'https://www.ottobock.com/en-ca/b2b-product/8E500' },
  { id: 'ob-m500-fr', kind: 'mfr-web', text: 'Ottobock. Michelangelo hand 8E500 – product page (thumb, hand positions).', url: 'https://www.ottobock.com/fr/product/8E500' },
  { id: 'ob-m5', kind: 'mfr-web', text: 'Ottobock. michelangelo 8E5 – product page and product data table (en-IN; documents labelled ‘Michelangelo hand 2’).', url: 'https://www.ottobock.com/en-in/product/8E5-106825' },
  { id: 'rehadat-v5', kind: 'database', text: 'REHADAT (via EASTIN). VINCENTevolution5 – product entry, electric hand prosthesis.', url: 'https://www.eastin.eu/ar/searches/products/detail/database-rehadat/id-tec_137415.0' },
  { id: 'vincent-otw', kind: 'mfr-web', text: 'Vincent Systems GmbH. VINCENTevolution5 – exhibitor product page, OTWorld (manufacturer text).', url: 'https://www.ot-world.com/exhibitors-products/product/otworld/6030/2670' },
  { id: 'vincent-y3', kind: 'mfr-web', text: 'Vincent Systems GmbH. VINCENTyoung3+ – product page with technical data.', url: 'https://www.vincentsystems.de/en/vincentyoung3' },
  { id: 'vincent-y3-otw', kind: 'mfr-web', text: 'Vincent Systems GmbH. VINCENTyoung3+ – exhibitor product page, OTWorld (manufacturer text).', url: 'https://www.ot-world.com/exhibitors-products/product/otworld/6030/2674' },
  { id: 'aether-ug', kind: 'mfr-doc', text: 'Aether Biomedical. Zeus V2 Bionic Hand – User Guide, Version 4.0 (2026-03-18).', url: 'https://7842652.fs1.hubspotusercontent-na1.net/hubfs/7842652/User%20Guide%20Zeus%20V2%20Bionic%20Hand%20v4%20EN_PT_ES_UA_PL_DE_IT_NO_RU%20A5.pdf' },
  { id: 'aether-web', kind: 'mfr-web', text: 'Aether Biomedical. Zeus bionic hand – V2 (web page).', url: 'https://www.aetherbiomedical.com/zeus-hand' },
  { id: 'aether-ifu-s', kind: 'mfr-doc', text: 'Aether Biomedical. Zeus Bionic Hand Small – Instruction for Use, v2 (25.09.2023).', url: 'https://www.aetherbiomedical.com/hubfs/Instruction%20for%20use_Zeus%20S_v2_25092023_EN.docx.pdf' },
  { id: 'aether-blog', kind: 'mfr-web', text: 'Aether Biomedical. Common Myths About Bionic Hands (web page; Zeus V1 vs V2 specifications).', url: 'https://www.aetherbiomedical.com/blog/myths-bionic-hands' },
  { id: 'fillauer-zeus', kind: 'distributor', text: 'Fillauer (distributor). Zeus Hand with Flexion Wrist (web page).', url: 'https://fillauer.com/product/zeus-hand-with-flexion-wrist/' },
];

// ------------------------------------------------------------------ hands
export type WristCat = 'qd' | 'flex' | 'lp' | 'na';
export interface Variant {
  size: string;
  wrist: string | L; // як називає виробник
  cat: WristCat;
  mass: number; // г, як заявлено (без рукавички, якщо не вказано інше)
  src: string[];
}
export interface Cell {
  t: L | null; // null → «не вказано»
  src?: string[];
  flag?: L; // попередження/розбіжність
}
export type FieldKey =
  | 'sizes' | 'wrists' | 'mass' | 'length' | 'opening' | 'grips' | 'force' | 'speed' | 'loads'
  | 'thumb' | 'touch' | 'feedback' | 'ip' | 'voltage' | 'temp' | 'warranty' | 'app';

export interface Product {
  id: string;
  name: string;
  maker: string;
  note?: L;
  massRange?: { min: number; max: number; src: string[]; note: L }; // коли варіантів немає
  variants: Variant[];
  cells: Partial<Record<FieldKey, Cell>>;
}

const NS = null; // «не вказано»

export const HANDS: Product[] = [
  {
    id: 'bebionic',
    name: 'bebionic',
    maker: 'Ottobock (8E70 / 8E71 / 8E72)',
    note: b('Маса для Short і Flexion — приблизна (≈) за даними виробника. Великого розміру в чинній лінійці немає.', 'Masses for Short and Flexion are approximate (≈) per manufacturer. No large size in the current range.'),
    variants: [
      { size: 'S (7¼″)', wrist: 'EQD (8E70)', cat: 'qd', mass: 433, src: ['ob-beb72'] },
      { size: 'S (7¼″)', wrist: 'Short Wrist (8E71), ≈', cat: 'lp', mass: 402, src: ['ob-beb72'] },
      { size: 'S (7¼″)', wrist: 'Flexion Wrist (8E72), ≈', cat: 'flex', mass: 504, src: ['ob-beb72'] },
      { size: 'M (7¾″)', wrist: 'EQD (8E70)', cat: 'qd', mass: 616, src: ['ob-beb72'] },
      { size: 'M (7¾″)', wrist: 'Short Wrist (8E71), ≈', cat: 'lp', mass: 588, src: ['ob-beb72'] },
      { size: 'M (7¾″)', wrist: 'Flexion Wrist (8E72), ≈', cat: 'flex', mass: 689, src: ['ob-beb72'] },
    ],
    cells: {
      sizes: { t: b('S (7¼″), M (7¾″)', 'S (7¼″), M (7¾″)'), src: ['ob-beb70'] },
      wrists: { t: b('EQD (8E70); Short Wrist (8E71); Flexion Wrist (8E72) — 5 положень фіксації з кроком 20°', 'EQD (8E70); Short Wrist (8E71); Flexion Wrist (8E72) – 5 locking positions in 20° increments'), src: ['ob-beb72'] },
      mass: { t: b('Для Short і Flexion — приблизно', 'Short and Flexion approximate'), src: ['ob-beb72'] },
      length: { t: NS },
      opening: { t: b('75 мм (між вказівним і опозиційним великим пальцем)', '75 mm (index finger to opposed thumb)'), src: ['ob-beb72'] },
      grips: { t: b('14 хватів і положень кисті; до 8 запрограмованих одночасно', '14 grip patterns and hand positions; up to 8 programmed at once'), src: ['ob-beb72', 'ob-beb70'] },
      force: { t: b('Триточковий 36 Н; ключовий 26 Н (силовий не вказано)', 'Tripod 36 N; key 26 N (power grip not stated)'), src: ['ob-beb72'] },
      speed: { t: NS },
      loads: { t: b('Один палець 32 Н; поперечно на палець 44 Н; на шасі 500 Н; великий палець 40 Н; закрита кисть (сумка) «34,17 lbf / 40 Н»', 'Single finger 32 N; transverse on finger 44 N; chassis 500 N; thumb 40 N; closed hand (bag) ‘34.17 lbf / 40 N’'), src: ['ob-beb72'], flag: b('34,17 lbf ≈ 152 Н, а не 40 Н; інші рядки таблиці узгоджені між lbf і Н.', '34.17 lbf ≈ 152 N, not 40 N; the other rows agree between lbf and N.') },
      thumb: { t: b('Ні: механічний Smart Thumb (позиціонується вручну, далі підлаштовується під хват)', 'No: mechanical Smart Thumb (positioned manually, then adapts to the grip)'), src: ['ob-beb72'] },
      touch: { t: NS },
      feedback: { t: NS },
      ip: { t: NS },
      voltage: { t: NS },
      temp: { t: NS },
      warranty: { t: b('2 роки; розширення до 5 років. Термін служби — 5 років', '2 years; extendable to 5 years. Service life 5 years'), src: ['ob-beb72'] },
      app: { t: b('bebalance+ (Bluetooth через донгл, донгл не входить у комплект)', 'bebalance+ (Bluetooth via dongle; dongle not included)'), src: ['ob-beb72'] },
    },
  },
  {
    id: 'covvi',
    name: 'COVVI Hand',
    maker: 'COVVI Ltd (UK)',
    variants: [
      { size: 'S', wrist: 'Flex Wrist', cat: 'flex', mass: 647, src: ['covvi-tm', 'covvi-web'] },
      { size: 'M', wrist: 'Flex Wrist', cat: 'flex', mass: 672, src: ['covvi-tm', 'covvi-web'] },
      { size: 'L', wrist: 'Flex Wrist', cat: 'flex', mass: 703, src: ['covvi-tm', 'covvi-web'] },
      { size: 'S', wrist: 'Straight Wrist', cat: 'qd', mass: 598, src: ['covvi-tm'] },
      { size: 'M', wrist: 'Straight Wrist', cat: 'qd', mass: 624, src: ['covvi-tm'] },
      { size: 'L', wrist: 'Straight Wrist', cat: 'qd', mass: 655, src: ['covvi-tm'] },
      { size: 'S', wrist: 'Friction Wrist', cat: 'lp', mass: 570, src: ['covvi-tm'] },
      { size: 'M', wrist: 'Friction Wrist', cat: 'lp', mass: 593, src: ['covvi-tm'] },
      { size: 'L', wrist: 'Friction Wrist', cat: 'lp', mass: 620, src: ['covvi-tm'] },
    ],
    cells: {
      sizes: { t: b('S, M, L', 'S, M, L'), src: ['covvi-tm'] },
      wrists: { t: b('Flex Wrist (EQD + згинання/розгинання 27° з фіксацією); Straight Wrist (EQD, статичне); Friction Wrist (вбудовується в куксоприймач, без EQD)', 'Flex Wrist (EQD + 27° flexion/extension, lockable); Straight Wrist (EQD, static); Friction Wrist (built into the socket, no EQD)'), src: ['covvi-tm'] },
      mass: { t: b('±5 г за даними виробника', '±5 g per manufacturer'), src: ['covvi-tm'] },
      length: { t: b('Від кінчика середнього пальця до основи: Flex 168 / 179 / 189 мм; Straight і Friction 163 / 174 / 184 мм (S / M / L)', 'Middle fingertip to base: Flex 168 / 179 / 189 mm; Straight and Friction 163 / 174 / 184 mm (S / M / L)'), src: ['covvi-tm'] },
      opening: { t: b('86 / 92 / 100 мм (триточковий хват; S / M / L)', '86 / 92 / 100 mm (tripod grip; S / M / L)'), src: ['covvi-web'] },
      grips: { t: b('14 стандартних (7 з опозицією, 7 без) + бібліотека власних хватів (до 6 одночасно); 4 таблиці по ≤ 6 хватів', '14 standard (7 opposed, 7 non-opposed) + library of user grips (up to 6 at once); 4 tables of ≤ 6 grips'), src: ['covvi-tm'] },
      force: { t: b('Силовий 90 Н; триточковий 35 Н; ключовий 22 Н', 'Power 90 N; tripod 35 N; key 22 N'), src: ['covvi-tm', 'covvi-web'] },
      speed: { t: b('Від повного розкриття до хвату: триточковий 0,4 с; ключовий 0,6 с; силовий 0,8 с', 'Full open to grip: tripod 0.4 s; key 0.6 s; power 0.8 s'), src: ['covvi-tm'], flag: b('На сайті виробника: «0,6 с від повного розкриття до закриття» без уточнення хвату.', 'Manufacturer website: ‘0.6 s full open to full close’ without specifying the grip.') },
      loads: { t: b('Над кісточками (вгору) 90 кг; підйом на пальцях 30 кг; на один палець 16 кг', 'Over the knuckles (upwards) 90 kg; lifting across the fingers 30 kg; single finger 16 kg'), src: ['covvi-web'] },
      thumb: { t: b('Так, поворот з електроприводом (автоматичне перемикання між опозиційною і неопозиційною позиціями)', 'Yes, powered rotation (switches automatically between opposed and non-opposed)'), src: ['covvi-br'] },
      touch: { t: b('Вказівний палець', 'Index finger'), src: ['covvi-br'] },
      feedback: { t: NS },
      ip: { t: b('IP44 (бризки; не занурювати)', 'IP44 (splashes; do not submerge)'), src: ['covvi-tm', 'covvi-web'] },
      voltage: { t: b('7–8,4 В DC', '7–8.4 V DC'), src: ['covvi-web'] },
      temp: { t: NS },
      warranty: { t: b('24 міс. (кисть), 3 міс. (рукавичка); розширення до 36 або 60 міс.', '24 months (hand), 3 months (glove); extension to 36 or 60 months'), src: ['covvi-tm'] },
      app: { t: b('COVVI Go', 'COVVI Go'), src: ['covvi-tm'] },
    },
  },
  {
    id: 'esper1',
    name: 'Esper Hand 1',
    maker: 'Esper Bionics',
    note: b('Дані — з PDF виробника, який сам виробник позначив як такий, що потребує оновлення. Маси й сили хвату збігаються з Esper Hand 2 — використовуйте з обережністю. Лінійні розміри й навантаження в документі — лише в дюймах і фунтах.', 'Data are from a manufacturer PDF that the manufacturer itself marks as needing an update. Masses and grip forces coincide with Esper Hand 2 – use with caution. Lengths and loads are given only in inches and pounds.'),
    variants: [
      { size: 'S', wrist: 'SWC (Low Profile)', cat: 'lp', mass: 425, src: ['esper-eh1-pdf'] },
      { size: 'S', wrist: 'QDW', cat: 'qd', mass: 460, src: ['esper-eh1-pdf'] },
      { size: 'L', wrist: 'SWC (Low Profile)', cat: 'lp', mass: 576, src: ['esper-eh1-pdf'] },
      { size: 'L', wrist: 'QDW', cat: 'qd', mass: 611, src: ['esper-eh1-pdf'] },
    ],
    cells: {
      sizes: { t: b('S, L', 'S, L'), src: ['esper-eh1-pdf'] },
      wrists: { t: b('Esper QDW; стандартне QDW; низькопрофільне SWC; згинальне з Esper QDW; опція з ротатором. Ротація: QDW — безмежна, SWC — 350°', 'Esper QDW; standard QDW; low-profile SWC; flexion wrist with Esper QDW; rotator option. Rotation: QDW unlimited, SWC 350°'), src: ['esper-eh1-pdf'] },
      mass: { t: b('Кисть + зап’ястя', 'Hand + wrist'), src: ['esper-eh1-pdf'] },
      length: { t: b('Загальна довжина кисті 7,20″ / 7,68″; з QDW 8,19″ / 8,66″; з SWC 7,48″ / 7,95″ (S / L)', 'Overall hand length 7.20″ / 7.68″; with QDW 8.19″ / 8.66″; with SWC 7.48″ / 7.95″ (S / L)'), src: ['esper-eh1-pdf'] },
      opening: { t: b('3,08″ / 3,94″ (S / L)', '3.08″ / 3.94″ (S / L)'), src: ['esper-eh1-pdf'] },
      grips: { t: b('Кількість не вказано; «необмежено» власних хватів', 'Count not stated; ‘unlimited’ custom grips'), src: ['esper-eh1-pdf'] },
      force: { t: b('S / L: щипковий 6 / 12 Н; триточковий 10 / 16 Н; силовий (кулак) 15 / 30 Н; ключовий 4 / 9 Н', 'S / L: precision pinch 6 / 12 N; tripod 10 / 16 N; power (fist) 15 / 30 N; key 4 / 9 N'), src: ['esper-eh1-pdf'] },
      speed: { t: b('Від розкриття до повного силового хвату 0,99 с', 'Open to full power grip 0.99 s'), src: ['esper-eh1-pdf'] },
      loads: { t: b('Статичне 66 / 70 lb; динамічне 44 / 55 lb; натиск через кісточки 66 lb; палець (динамічно) 22 lb; розгинання кінчика пальця 4,4 lb (S / L)', 'Static 66 / 70 lb; dynamic 44 / 55 lb; push-down through knuckles 66 lb; finger (dynamic) 22 lb; fingertip extension 4.4 lb (S / L)'), src: ['esper-eh1-pdf'] },
      thumb: { t: b('Моторизована опозиція; пасивне перепозиціонування великого пальця', 'Powered opposition; passive thumb repositioning'), src: ['esper-eh1-pdf'] },
      touch: { t: b('Усі пальці', 'All fingers'), src: ['esper-eh1-pdf'] },
      feedback: { t: NS },
      ip: { t: b('IP34 (без рукавички)', 'IP34 (without glove)'), src: ['esper-eh1-pdf'] },
      voltage: { t: b('6–8,4 В (номінал 7,4 В); макс. струм 8 А', '6–8.4 V (7.4 V nominal); max current 8 A'), src: ['esper-eh1-pdf'] },
      temp: { t: b('−20…+40 °C', '−20…+40 °C'), src: ['esper-eh1-pdf'] },
      warranty: { t: b('24 міс.; є розширені варіанти', '24 months; extended options available'), src: ['esper-eh1-pdf'] },
      app: { t: b('Мобільний застосунок (Bluetooth); назву не вказано', 'Mobile app (Bluetooth); name not stated'), src: ['esper-eh1-pdf'] },
    },
  },
  {
    id: 'esper2',
    name: 'Esper Hand 2',
    maker: 'Esper Bionics',
    variants: [
      { size: 'S', wrist: 'SWC (Low Profile)', cat: 'lp', mass: 425, src: ['esper-spec'] },
      { size: 'S', wrist: 'QDW', cat: 'qd', mass: 460, src: ['esper-spec'] },
      { size: 'L', wrist: 'SWC (Low Profile)', cat: 'lp', mass: 576, src: ['esper-spec'] },
      { size: 'L', wrist: 'QDW', cat: 'qd', mass: 611, src: ['esper-spec'] },
    ],
    cells: {
      sizes: { t: b('S, L', 'S, L'), src: ['esper-spec'] },
      wrists: { t: b('Esper QDW; стандартне QDW; низькопрофільне SWC; Flexion Wrist — у розробці', 'Esper QDW; standard QDW; Low Profile SWC; Flexion Wrist – in development'), src: ['esper-spec'] },
      mass: { t: b('Кисть + зап’ястя', 'Hand + wrist'), src: ['esper-spec'] },
      length: { t: b('Загальна довжина кисті 183 / 195 мм; з QDW 208 / 220 мм; з SWC 190 / 204 мм (S / L)', 'Overall hand length 183 / 195 mm; with QDW 208 / 220 mm; with SWC 190 / 204 mm (S / L)'), src: ['esper-spec'] },
      opening: { t: b('78 / 100 мм (S / L)', '78 / 100 mm (S / L)'), src: ['esper-spec'] },
      grips: { t: b('8 стандартних + до 24 власних у Esper+; до 6 активних (Basic Kit)', '8 standard + up to 24 custom in Esper+; up to 6 active (Basic Kit)'), src: ['esper-spec'], flag: b('У PDF виробника (грудень 2025): «необмежена кількість власних хватів».', 'Manufacturer PDF (December 2025): ‘unlimited custom grips’.') },
      force: { t: b('S / L: силовий (кулак) 15 / 30 Н; щипковий 6 / 12 Н; триточковий 10 / 16 Н; ключовий 4 / 9 Н. Режим Power Grip: «пляшка» 57 / 112 Н (внутрішній протокол випробувань виробника)', 'S / L: power (fist) 15 / 30 N; precision pinch 6 / 12 N; tripod 10 / 16 N; key 4 / 9 N. Power Grip mode: bottle 57 / 112 N (manufacturer’s internal test report)'), src: ['esper-spec'] },
      speed: { t: b('Від розкриття до повного силового хвату 0,99 с', 'Open to full power grip 0.99 s'), src: ['esper-spec'] },
      loads: { t: b('Статичне перенесення 30 / 35 кг; динамічне 20 / 25 кг; натиск через кісточки 30 кг; один палець (динамічно) 10 кг (S / L)', 'Static carry 30 / 35 kg; dynamic 20 / 25 kg; push-down through knuckles 30 kg; single finger (dynamic) 10 kg (S / L)'), src: ['esper-spec'] },
      thumb: { t: b('Так: 2 ступені свободи, моторизоване відведення/приведення (сайт); у PDF — моторизована опозиція, пасивне перепозиціонування', 'Yes: 2 DOF, motorised abduction/adduction (website); PDF – powered opposition, passive repositioning'), src: ['esper-spec', 'esper-eh2-pdf'] },
      touch: { t: b('Чотири пальці, крім великого', 'Four fingers, not the thumb'), src: ['esper-spec'], flag: b('У PDF виробника (грудень 2025): «усі пальці сумісні із сенсорним екраном».', 'Manufacturer PDF (December 2025): ‘all fingers touchscreen compatible’.') },
      feedback: { t: NS },
      ip: { t: b('IPX5 (без рукавички; не для занурення)', 'IPX5 (without glove; not for submersion)'), src: ['esper-spec', 'esper-eh2-pdf'] },
      voltage: { t: b('6–8,4 В (номінал 7,4 В)', '6–8.4 V (7.4 V nominal)'), src: ['esper-spec'] },
      temp: { t: b('−20…+40 °C', '−20…+40 °C'), src: ['esper-spec'] },
      warranty: { t: b('24 міс.; є розширені варіанти', '24 months; extended options available'), src: ['esper-spec', 'esper-eh2-pdf'] },
      app: { t: b('Esper+', 'Esper+'), src: ['esper-spec'] },
    },
  },
  {
    id: 'ilimb-a',
    name: 'i-Limb Access',
    maker: 'Össur',
    variants: (
      [
        ['XS', 432, 392, 532, 427],
        ['S', 468, 428, 568, 463],
        ['M/L', 478, 438, 578, 473],
      ] as [string, number, number, number, number][]
    ).flatMap(([size, qwd, wd, flex, fr]) => [
      { size, wrist: 'QWD', cat: 'qd' as WristCat, mass: qwd, src: ['ossur-tm', 'ossur-acc-cat'] },
      { size, wrist: 'WD', cat: 'lp' as WristCat, mass: wd, src: ['ossur-tm'] },
      { size, wrist: 'Flexion', cat: 'flex' as WristCat, mass: flex, src: ['ossur-tm', 'ossur-acc-cat'] },
      { size, wrist: 'Friction', cat: 'lp' as WristCat, mass: fr, src: ['ossur-tm', 'ossur-acc-cat'] },
    ]),
    cells: {
      sizes: { t: b('XS, S, M, L (титанові пальці — опція для S, M, L)', 'XS, S, M, L (titanium digits optional for S, M, L)'), src: ['ossur-acc-cat'] },
      wrists: { t: b('QWD, WD, Flexion, Friction', 'QWD, WD, Flexion, Friction'), src: ['ossur-tm', 'ossur-acc-cat'] },
      mass: { t: b('Однакова для M і L; титанові пальці додають 30 г', 'Same for M and L; titanium digits add 30 g'), src: ['ossur-tm'] },
      length: { t: NS },
      opening: { t: NS },
      grips: { t: b('12 автоматизованих', '12 automated'), src: ['ossur-acc-cat', 'ossur-tm'] },
      force: { t: NS },
      speed: { t: b('0,8 с (загальне значення в посібнику для кистей i-Limb)', '0.8 s (general value in the i-Limb manual)'), src: ['ossur-tm'] },
      loads: { t: b('Палець 32 кг (S–L); титанові пальці збільшують навантаження для перенесення на 50%', 'Finger 32 kg (S–L); titanium digits increase carry load by 50%'), src: ['ossur-tm', 'ossur-acc-cat'] },
      thumb: { t: b('Ні: великий палець повертається вручну', 'No: manually rotatable thumb'), src: ['ossur-acc-web', 'ossur-book'] },
      touch: { t: b('Так (Touch Screen)', 'Yes (Touch Screen)'), src: ['ossur-acc-web'] },
      feedback: { t: NS },
      ip: { t: b('IP22 (бризки; не занурювати)', 'IP22 (splashes; do not submerge)'), src: ['ossur-tm'] },
      voltage: { t: b('7,4 В (номінал)', '7.4 V (nominal)'), src: ['ossur-acc-cat'] },
      temp: { t: b('0…+40 °C', '0…+40 °C'), src: ['ossur-tm'] },
      warranty: { t: b('24–60 міс. залежно від пакета Touch Care', '24–60 months depending on the Touch Care package'), src: ['ossur-tc'] },
      app: { t: b('My i-Limb; Biosim', 'My i-Limb; Biosim'), src: ['ossur-acc-cat'] },
    },
  },
  {
    id: 'ilimb-q',
    name: 'i-Limb Quantum',
    maker: 'Össur',
    variants: (
      [
        ['XS', 472, 432, 572, 467],
        ['S', 542, 502, 642, 537],
        ['M/L', 558, 518, 658, 553],
      ] as [string, number, number, number, number][]
    ).flatMap(([size, qwd, wd, flex, fr]) => [
      { size, wrist: 'QWD', cat: 'qd' as WristCat, mass: qwd, src: ['ossur-cat', 'ossur-tm'] },
      { size, wrist: 'WD', cat: 'lp' as WristCat, mass: wd, src: ['ossur-cat', 'ossur-tm'] },
      { size, wrist: 'Flexion', cat: 'flex' as WristCat, mass: flex, src: ['ossur-cat', 'ossur-tm'] },
      { size, wrist: 'Friction', cat: 'lp' as WristCat, mass: fr, src: ['ossur-cat', 'ossur-tm'] },
    ]),
    cells: {
      sizes: { t: b('XS, S, M, L (титанові пальці — лише S, M, L)', 'XS, S, M, L (titanium digits only S, M, L)'), src: ['ossur-cat'] },
      wrists: { t: b('QWD, WD, Flexion, Friction', 'QWD, WD, Flexion, Friction'), src: ['ossur-cat'] },
      mass: { t: b('Однакова для M і L', 'Same for M and L'), src: ['ossur-cat', 'ossur-tm'] },
      length: { t: NS },
      opening: { t: NS },
      grips: { t: b('24 запрограмовані + до 12 власних (My Grips) — разом до 36', '24 pre-programmed + up to 12 custom (My Grips) – up to 36 in total'), src: ['ossur-br', 'ossur-cat'] },
      force: { t: b('Абсолютне значення не вказано; функції Vari-grip і Speed Boost — до +30% сили та швидкості', 'No absolute value stated; Vari-grip and Speed Boost – up to +30% force and speed'), src: ['ossur-cat'] },
      speed: { t: b('Від повного розкриття до закриття 0,8 с', 'Full open to full close 0.8 s'), src: ['ossur-tm'] },
      loads: { t: b('Кисть (статично) 40 кг (XS) / 90 кг (S–L); палець 20 кг (XS) / 48 кг (S–L)', 'Hand (static) 40 kg (XS) / 90 kg (S–L); finger 20 kg (XS) / 48 kg (S–L)'), src: ['ossur-cat'], flag: b('У технічному посібнику для XS надруковано «220 кг / 44 lb»; у каталозі — 20 кг / 44 lb.', 'The technical manual prints ‘220 kg / 44 lb’ for XS; the catalogue gives 20 kg / 44 lb.') },
      thumb: { t: b('Так, електронний поворот із ручним перемиканням', 'Yes, electronic rotation with manual override'), src: ['ossur-cat'] },
      touch: { t: b('Кінчик вказівного пальця', 'Index fingertip'), src: ['ossur-br'] },
      feedback: { t: NS },
      ip: { t: b('IP22 (бризки; не занурювати)', 'IP22 (splashes; do not submerge)'), src: ['ossur-tm'] },
      voltage: { t: b('6–8,4 В (номінал 7,4 В)', '6–8.4 V (7.4 V nominal)'), src: ['ossur-tm'] },
      temp: { t: b('0…+40 °C', '0…+40 °C'), src: ['ossur-tm'] },
      warranty: { t: b('24–60 міс. залежно від пакета Touch Care', '24–60 months depending on the Touch Care package'), src: ['ossur-tc'] },
      app: { t: b('My i-Limb; Biosim', 'My i-Limb; Biosim'), src: ['ossur-cat'] },
    },
  },
  {
    id: 'ilimb-u',
    name: 'i-Limb Ultra',
    maker: 'Össur',
    variants: (
      [
        ['XS', 472, 432, 572, 467],
        ['S', 512, 472, 612, 507],
        ['M/L', 528, 488, 628, 523],
      ] as [string, number, number, number, number][]
    ).flatMap(([size, qwd, wd, flex, fr]) => [
      { size, wrist: 'QWD', cat: 'qd' as WristCat, mass: qwd, src: ['ossur-tm'] },
      { size, wrist: 'WD', cat: 'lp' as WristCat, mass: wd, src: ['ossur-tm'] },
      { size, wrist: 'Flexion', cat: 'flex' as WristCat, mass: flex, src: ['ossur-tm'] },
      { size, wrist: 'Friction', cat: 'lp' as WristCat, mass: fr, src: ['ossur-tm'] },
    ]),
    cells: {
      sizes: { t: b('XS, S, M, L', 'XS, S, M, L'), src: ['ossur-tm'] },
      wrists: { t: b('QWD, WD, Flexion, Friction', 'QWD, WD, Flexion, Friction'), src: ['ossur-tm'] },
      mass: { t: b('Титанові пальці додають 30 г', 'Titanium digits add 30 g'), src: ['ossur-tm'] },
      length: { t: NS },
      opening: { t: NS },
      grips: { t: b('18 автоматизованих', '18 automated'), src: ['ossur-tm'] },
      force: { t: NS },
      speed: { t: b('0,8 с (загальне значення в посібнику для кистей i-Limb)', '0.8 s (general value in the i-Limb manual)'), src: ['ossur-tm'] },
      loads: { t: b('Кисть (статично) 40 кг (XS) / 90 кг (S–L); палець 32 кг (S–L)', 'Hand (static) 40 kg (XS) / 90 kg (S–L); finger 32 kg (S–L)'), src: ['ossur-tm'] },
      thumb: { t: b('Так, поворот з електроприводом (ручний поворот також можливий)', 'Yes, powered rotation (manual rotation also possible)'), src: ['ossur-book'] },
      touch: { t: NS },
      feedback: { t: NS },
      ip: { t: b('IP22 (бризки; не занурювати)', 'IP22 (splashes; do not submerge)'), src: ['ossur-tm'] },
      voltage: { t: b('6–8,4 В (номінал 7,4 В)', '6–8.4 V (7.4 V nominal)'), src: ['ossur-tm'] },
      temp: { t: b('0…+40 °C', '0…+40 °C'), src: ['ossur-tm'] },
      warranty: { t: b('24–60 міс. залежно від пакета Touch Care', '24–60 months depending on the Touch Care package'), src: ['ossur-tc'] },
      app: { t: NS },
    },
  },
  {
    id: 'mich500',
    name: 'Michelangelo (8E500)',
    maker: 'Ottobock · AxonBus',
    note: b('Інтегрований згинальний шарнір зап’ястя (гнучкий режим AxonWrist). Для якої комплектації вказано масу, не зазначено.', 'Integrated flexion wrist joint (AxonWrist flexible mode). The configuration for the stated mass is not specified.'),
    variants: [{ size: '7¾″', wrist: b('не вказано', 'not stated'), cat: 'na', mass: 510, src: ['ob-m500'] }],
    cells: {
      sizes: { t: b('Один розмір: 7¾″', 'One size: 7¾″'), src: ['ob-m500'] },
      wrists: { t: b('Інтегроване згинання зап’ястя; підходить для транскарпального, трансрадіального й трансгумерального рівнів', 'Integrated wrist flexion; for transcarpal, transradial and transhumeral fittings'), src: ['ob-m500-b2b'] },
      mass: { t: b('Конфігурацію зап’ястя не вказано', 'Wrist configuration not stated'), src: ['ob-m500'] },
      length: { t: NS },
      opening: { t: b('120 мм', '120 mm'), src: ['ob-m500'] },
      grips: { t: b('7 положень кисті / хватів', '7 hand positions / grips'), src: ['ob-m500-fr'] },
      force: { t: b('Опозиційний режим 70 Н; нейтральний режим 15 Н', 'Opposition mode 70 N; neutral mode 15 N'), src: ['ob-m500'] },
      speed: { t: b('Швидкість хвату 325 мм/с', 'Grip speed 325 mm/s'), src: ['ob-m500'] },
      loads: { t: NS },
      thumb: { t: b('Так, великий палець із приводом, позиціонується окремо м’язовими сигналами', 'Yes, powered thumb positioned separately by muscle signals'), src: ['ob-m500-fr'] },
      touch: { t: NS },
      feedback: { t: NS },
      ip: { t: NS },
      voltage: { t: b('11,1 В', '11.1 V'), src: ['ob-m500'] },
      temp: { t: b('−10…+60 °C', '−10…+60 °C'), src: ['ob-m500'] },
      warranty: { t: NS, flag: b('У комплекті поставки згадано опцію «третій рік розширеної гарантії»; базовий строк явно не вказано.', 'The scope of delivery mentions a ‘third year extended warranty’ option; the base term is not stated explicitly.') },
      app: { t: b('AxonSoft (ПК) через Bionic Link PC', 'AxonSoft (PC) via Bionic Link PC'), src: ['ob-m500-b2b'] },
    },
  },
  {
    id: 'mich5',
    name: 'michelangelo (8E5)',
    maker: 'Ottobock',
    note: b('Документи на сторінці виробника підписано «Michelangelo hand 2». Керування — myosmart plus (до 8 електродів) або myosmart.', 'Documents on the manufacturer page are labelled ‘Michelangelo hand 2’. Control: myosmart plus (up to 8 electrodes) or myosmart.'),
    variants: [
      { size: 'S', wrist: b('не вказано', 'not stated'), cat: 'na', mass: 390, src: ['ob-m5'] },
      { size: 'M', wrist: b('не вказано', 'not stated'), cat: 'na', mass: 410, src: ['ob-m5'] },
    ],
    cells: {
      sizes: { t: b('S, M', 'S, M'), src: ['ob-m5'] },
      wrists: { t: b('4 модульні зап’ястя; можливе поєднання з демпфованим згинанням', '4 modular wrists; can be combined with a damped flexion wrist'), src: ['ob-m5'] },
      mass: { t: b('390 / 410 г (S / M); комплектацію зап’ястя не вказано', '390 / 410 g (S / M); wrist configuration not stated'), src: ['ob-m5'] },
      length: { t: NS },
      opening: { t: b('100 / 110 мм (S / M)', '100 / 110 mm (S / M)'), src: ['ob-m5'] },
      grips: { t: b('Кількість не вказано; режими: латеральний, опозиційний, нейтральний', 'Count not stated; modes: lateral, opposition, neutral'), src: ['ob-m5'] },
      force: { t: b('Опозиційний ≈ 70 Н; латеральний ≈ 58 Н', 'Opposition ≈ 70 N; lateral ≈ 58 N'), src: ['ob-m5'] },
      speed: { t: NS },
      loads: { t: NS },
      thumb: { t: NS },
      touch: { t: NS },
      feedback: { t: NS },
      ip: { t: b('IP67 — лише до краю рукавички й за неушкодженої рукавички', 'IP67 – only up to the glove edge and with an intact glove'), src: ['ob-m5'] },
      voltage: { t: b('6,5–8,4 В', '6.5–8.4 V'), src: ['ob-m5'] },
      temp: { t: NS },
      warranty: { t: NS },
      app: { t: b('connectgrip (iOS, Android)', 'connectgrip (iOS, Android)'), src: ['ob-m5'] },
    },
  },
  {
    id: 'taska-cx',
    name: 'TASKA CX',
    maker: 'TASKA Prosthetics (NZ)',
    note: b('Згинання зап’ястя вбудоване в усі варіанти (фіксація 25° згинання, 15° розгинання).', 'Wrist flexion is built into every variant (locks at 25° flexion, 15° extension).'),
    variants: [
      { size: 'S (7¼″)', wrist: 'QDW', cat: 'qd', mass: 471, src: ['taska-spec'] },
      { size: 'S (7¼″)', wrist: 'LP', cat: 'lp', mass: 430, src: ['taska-spec'] },
      { size: 'M (7¾″)', wrist: 'QDW', cat: 'qd', mass: 533, src: ['taska-spec'] },
      { size: 'M (7¾″)', wrist: 'LP', cat: 'lp', mass: 481, src: ['taska-spec'] },
    ],
    cells: {
      sizes: { t: b('S (7¼″), M (7¾″)', 'S (7¼″), M (7¾″)'), src: ['taska-spec'] },
      wrists: { t: b('QDW (безмежна ротація); LP (ротація 300°); вбудоване згинання — фіксація 25° / розгинання 15°', 'QDW (unlimited rotation); LP (300° rotation); built-in flexion – locks at 25° / extension 15°'), src: ['taska-spec'] },
      mass: { t: b('Кисть із зап’ястям відповідного типу', 'Hand with the given wrist'), src: ['taska-spec'] },
      length: { t: b('Довжина кисті: S 172 (QDW) / 168 (LP) мм; M 180 / 176 мм', 'Hand length: S 172 (QDW) / 168 (LP) mm; M 180 / 176 mm'), src: ['taska-spec'] },
      opening: { t: b('100 / 110 мм (S / M)', '100 / 110 mm (S / M)'), src: ['taska-spec'] },
      grips: { t: b('18 запрограмованих + 5 слотів для власних', '18 pre-programmed + 5 custom slots'), src: ['taska-cmp'] },
      force: { t: b('Великий палець до 29 Н; палець до 23 Н', 'Thumb up to 29 N; finger up to 23 N'), src: ['taska-spec'] },
      speed: { t: b('Палець 0,7 с (120°/с); великий палець 0,52 с; ротатор великого пальця 0,55 с', 'Finger 0.7 s (120°/s); thumb 0.52 s; thumb rotator 0.55 s'), src: ['taska-spec'] },
      loads: { t: b('Максимальне навантаження для перенесення 25 кг', 'Maximum carry load 25 kg'), src: ['taska-spec'], flag: b('Попередня ревізія специфікації (E, 11-2025) і сторінка порівняння на сайті: 20 кг.', 'Earlier spec revision (E, 11-2025) and the website comparison page: 20 kg.') },
      thumb: { t: b('Так, моторизований', 'Yes, motorised'), src: ['taska-cmp'] },
      touch: { t: b('Усі пальці, включно з великим (ємнісні)', 'All digits, including the thumb (capacitive)'), src: ['taska-spec-e', 'taska-cmp'] },
      feedback: { t: NS },
      ip: { t: b('IP67', 'IP67'), src: ['taska-spec'] },
      voltage: { t: b('7,4 В (номінал)', '7.4 V (nominal)'), src: ['taska-spec'] },
      temp: { t: b('−10…+45 °C', '−10…+45 °C'), src: ['taska-spec'] },
      warranty: { t: b('2 роки; розширення до 5 років', '2 years; extendable to 5 years'), src: ['taska-spec'] },
      app: { t: b('MyTASKA', 'MyTASKA'), src: ['taska-spec'] },
    },
  },
  {
    id: 'vincent5',
    name: 'VINCENTevolution5',
    maker: 'Vincent Systems GmbH (DE)',
    note: b('Технічну специфікацію виробника (PDF) отримати не вдалося; дані — з бази REHADAT і тексту виробника на OTWorld. Нижча впевненість.', 'The manufacturer’s specification PDF could not be retrieved; data are from the REHADAT database and the manufacturer’s OTWorld text. Lower confidence.'),
    massRange: { min: 400, max: 594, src: ['rehadat-v5'], note: b('400–594 г залежно від розміру й моделі; варіанти не деталізовано', '400–594 g depending on size and model; configurations not itemised') },
    variants: [],
    cells: {
      sizes: { t: b('5 розмірів (назви не вказано)', '5 sizes (names not stated)'), src: ['rehadat-v5', 'vincent-otw'] },
      wrists: { t: b('4 варіанти зап’ястя, зокрема шарнірне', '4 wrist variants, including an articulating wrist'), src: ['vincent-otw'] },
      mass: { t: b('400–594 г (залежно від розміру й моделі)', '400–594 g (depending on size and model)'), src: ['rehadat-v5'] },
      length: { t: NS },
      opening: { t: NS },
      grips: { t: b('7 базових + 16 індивідуальних (можна визначити більше)', '7 basic + 16 individual (more can be defined)'), src: ['rehadat-v5'] },
      force: { t: b('Великий палець 35 Н; палець (середина проксимальної фаланги) 95 Н; великий + вказівний 44 Н', 'Thumb 35 N; finger (middle of proximal phalanx) 95 N; thumb–index 44 N'), src: ['rehadat-v5'] },
      speed: { t: NS },
      loads: { t: b('Закрита кисть 450 Н; один закритий палець 350 Н', 'Closed hand 450 N; single closed finger 350 N'), src: ['rehadat-v5'] },
      thumb: { t: NS },
      touch: { t: b('Вказівний палець стандартно; усі пальці — опційно', 'Index finger as standard; all fingers optional'), src: ['rehadat-v5'] },
      feedback: { t: b('Так, вібротактильне відчуття дотику', 'Yes, vibrotactile sense of touch'), src: ['rehadat-v5'] },
      ip: { t: b('IP68', 'IP68'), src: ['vincent-otw', 'rehadat-v5'] },
      voltage: { t: NS },
      temp: { t: NS },
      warranty: { t: NS, flag: b('У REHADAT вказано лише орієнтовний термін служби ≈ 5 років — це не гарантія.', 'REHADAT gives only an approximate service life of ≈ 5 years – not a warranty.') },
      app: { t: b('Застосунок для смартфона/планшета (назву не вказано)', 'Smartphone/tablet app (name not stated)'), src: ['rehadat-v5'] },
    },
  },
  {
    id: 'vincenty3',
    name: 'VINCENTyoung3+',
    maker: 'Vincent Systems GmbH (DE)',
    note: b('Дитяча й юнацька модель: рекомендовано з 8 років (залежно від розвитку). Чотири двигуни: три — для довгих пальців, безіменний і мізинець рухаються разом, четвертий — великий палець.', 'Paediatric/youth model: recommended from age 8 (depending on development). Four motors: three for the long fingers (ring and little fingers move together), the fourth for the thumb.'),
    variants: [
      { size: '—', wrist: 'Short', cat: 'lp', mass: 325, src: ['vincent-y3'] },
      { size: '—', wrist: 'Short + Flex', cat: 'flex', mass: 365, src: ['vincent-y3'] },
      { size: '—', wrist: 'Basic (quicksnap)', cat: 'qd', mass: 350, src: ['vincent-y3'] },
      { size: '—', wrist: 'Basic + Flex', cat: 'flex', mass: 395, src: ['vincent-y3'] },
    ],
    cells: {
      sizes: { t: b('Один розмір: довжина 135 мм, ширина 65 мм', 'One size: length 135 mm, width 65 mm'), src: ['vincent-y3'] },
      wrists: { t: b('Short; Short + Flex; quicksnap; quicksnap + Flex; транскарпальний варіант. Ротація 360°; згинання/розгинання 108° (6 кроків по 18°)', 'Short; Short + Flex; quicksnap; quicksnap + Flex; transcarpal option. Rotation 360°; flexion/extension 108° (6 steps of 18°)'), src: ['vincent-y3'] },
      mass: { t: b('Приблизно (approx.) за даними виробника', 'Approximate per manufacturer'), src: ['vincent-y3'] },
      length: { t: b('135 мм', '135 mm'), src: ['vincent-y3'] },
      opening: { t: b('80 мм', '80 mm'), src: ['vincent-y3'] },
      grips: { t: b('10 базових; 16 із сигналом перемикання, зокрема 2 індивідуальні', '10 basic; 16 with a switching signal, including 2 individual'), src: ['vincent-y3'] },
      force: { t: b('Палець (центр проксимальної фаланги) 40 Н; великий палець — у таблиці двічі «латерально»: 120 Н і 33 Н', 'Finger (centre of proximal phalanx) 40 N; thumb listed twice as ‘lateral’: 120 N and 33 N'), src: ['vincent-y3'], flag: b('Два рядки з однаковою назвою — імовірна помилка маркування на сторінці виробника.', 'Two rows with the same label – likely a labelling error on the manufacturer page.') },
      speed: { t: b('Палець 0,54 с (185°/с); великий палець 0,7 с (135°/с)', 'Finger 0.54 s (185°/s); thumb 0.7 s (135°/s)'), src: ['vincent-y3'] },
      loads: { t: NS },
      thumb: { t: b('Ні: основа великого пальця повертається пасивно (шарнір 90°)', 'No: the thumb base pivots passively (90° joint)'), src: ['vincent-y3'] },
      touch: { t: NS },
      feedback: { t: b('Так, вібротактильне відчуття дотику', 'Yes, vibrotactile sense of touch'), src: ['vincent-y3-otw'] },
      ip: { t: b('IP67', 'IP67'), src: ['vincent-y3', 'vincent-y3-otw'] },
      voltage: { t: NS },
      temp: { t: NS },
      warranty: { t: NS, flag: b('Вказано лише термін служби — 5 років.', 'Only the service life is given – 5 years.') },
      app: { t: b('Тренувальний застосунок і навчальні ігри; вибір хвату жестами', 'Training app and learning games; gesture-based grip selection'), src: ['vincent-y3', 'vincent-y3-otw'] },
    },
  },
  {
    id: 'zeus2',
    name: 'Zeus V2',
    maker: 'Aether Biomedical (PL)',
    variants: [
      { size: 'S', wrist: 'EQD', cat: 'qd', mass: 480, src: ['aether-ug', 'aether-web'] },
      { size: 'M', wrist: 'EQD', cat: 'qd', mass: 503, src: ['aether-ug', 'aether-web'] },
      { size: 'S', wrist: 'Flex', cat: 'flex', mass: 530, src: ['aether-ug', 'aether-web'] },
      { size: 'M', wrist: 'Flex', cat: 'flex', mass: 553, src: ['aether-ug', 'aether-web'] },
    ],
    cells: {
      sizes: { t: b('S, M', 'S, M'), src: ['aether-web'] },
      wrists: { t: b('EQD; Flex (фіксація 0°, +30°, −30°)', 'EQD; Flex (locks at 0°, +30°, −30°)'), src: ['aether-ug'] },
      mass: { t: b('±10 г за даними виробника', '±10 g per manufacturer'), src: ['aether-ug'] },
      length: { t: b('Від кінчиків пальців до основи зап’ястя 159 / 170 мм; до дистального кінця: EQD 182 / 195 мм, Flex 205 / 216 мм (S / M)', 'Fingertips to wrist base 159 / 170 mm; to distal end: EQD 182 / 195 mm, Flex 205 / 216 mm (S / M)'), src: ['aether-ug', 'aether-web'] },
      opening: { t: NS },
      grips: { t: b('14 попередньо заданих + до 10 налаштовуваних', '14 predefined + up to 10 configurable'), src: ['aether-ug', 'aether-web'] },
      force: { t: b('120 Н', '120 N'), src: ['aether-ug', 'aether-blog'], flag: b('В описі силового хвату в тому самому посібнику — «152 Н» (значення Zeus V1). Виробник окремо пояснює: V1 — 152 Н, V2 — 120 Н.', 'The power-grip description in the same guide says ‘152 N’ (the Zeus V1 value). The manufacturer clarifies elsewhere: V1 152 N, V2 120 N.') },
      speed: { t: b('Час закриття 0,8 с', 'Closing time 0.8 s'), src: ['aether-ug'] },
      loads: { t: b('Над кісточками 90 кг; на шасі 500 Н; закрита кисть (статично, сумка) 200 Н (EQD), 150 Н (Flex 0°), 50 Н (Flex ±30°)', 'Over the knuckles 90 kg; on chassis 500 N; closed hand (static, carrying a bag) 200 N (EQD), 150 N (Flex 0°), 50 N (Flex ±30°)'), src: ['aether-ug'] },
      thumb: { t: NS },
      touch: { t: b('Вказівний палець (за сторінкою дистриб’ютора)', 'Index finger (per distributor page)'), src: ['fillauer-zeus'] },
      feedback: { t: NS },
      ip: { t: b('Немає; «Zeus не є водостійким»', 'None; ‘Zeus is not water-resistant’'), src: ['aether-ug'] },
      voltage: { t: b('6–8,4 В', '6–8.4 V'), src: ['aether-ug'] },
      temp: { t: b('−5…+45 °C (IFU Zeus S, 2023)', '−5…+45 °C (Zeus S IFU, 2023)'), src: ['aether-ifu-s'] },
      warranty: { t: b('24 міс.; розширені пакети; сервіс кожні 12 міс.', '24 months; extended packages; service every 12 months'), src: ['aether-ug'] },
      app: { t: b('Aether Digital Platform Mobile (M-ADP)', 'Aether Digital Platform Mobile (M-ADP)'), src: ['aether-ug'] },
    },
  },
];

export const FIELDS: { k: FieldKey; label: L; hint: L }[] = [
  { k: 'sizes', label: b('Розміри', 'Sizes'), hint: b('Як позначає виробник.', 'As labelled by the manufacturer.') },
  { k: 'wrists', label: b('Зап’ястя / інтерфейс', 'Wrist / interface'), hint: b('Тип з’єднання з куксоприймачем і наявність згинання.', 'Socket connection type and whether flexion is available.') },
  { k: 'mass', label: b('Маса', 'Mass'), hint: b('Маса кисті із зазначеним зап’ястям, без рукавички й акумулятора, якщо не вказано інше. Діапазон — див. графік.', 'Hand mass with the stated wrist, without glove or battery unless stated. Range – see the chart.') },
  { k: 'length', label: b('Довжина', 'Length'), hint: b('Визначення різні в кожного виробника — порівнювати числа безпосередньо не можна.', 'Each manufacturer defines it differently – do not compare the numbers directly.') },
  { k: 'opening', label: b('Максимальне розкриття', 'Maximum opening'), hint: b('Відстань між кінчиками великого та протилежних пальців; хват — як вказано.', 'Distance between the thumb and opposing fingertips; grip as stated.') },
  { k: 'grips', label: b('Хвати', 'Grips'), hint: b('Окремо: попередньо задані, власні (налаштовувані) та одночасно активні.', 'Separately: predefined, custom (configurable) and simultaneously active.') },
  { k: 'force', label: b('Сила хвату', 'Grip force'), hint: b('Залежить від хвату, точки вимірювання й режиму. Без однакового протоколу числа непорівнянні.', 'Depends on the grip, measurement point and mode. Without a common protocol the figures are not comparable.') },
  { k: 'speed', label: b('Швидкість', 'Speed'), hint: b('Що саме вимірювали — у клітинці.', 'What exactly was timed – in the cell.') },
  { k: 'loads', label: b('Граничні навантаження', 'Load limits'), hint: b('Статичні межі міцності, а не робоче навантаження.', 'Static strength limits, not a working load.') },
  { k: 'thumb', label: b('Активний поворот великого пальця', 'Powered thumb rotation'), hint: b('Чи змінює кисть позицію великого пальця власним приводом.', 'Whether the hand repositions the thumb with its own drive.') },
  { k: 'touch', label: b('Сумісність із сенсорним екраном', 'Touchscreen-compatible digits'), hint: b('Які кінчики пальців працюють із ємнісними екранами.', 'Which fingertips work with capacitive screens.') },
  { k: 'feedback', label: b('Сенсорний зворотний зв’язок', 'Sensory feedback'), hint: b('Вбудований механізм передачі відчуття дотику/сили користувачеві.', 'Built-in means of conveying touch/force to the user.') },
  { k: 'ip', label: b('Захист IP', 'IP rating'), hint: b('IEC 60529. Перша цифра — пил, друга — вода; X — не випробовували.', 'IEC 60529. First digit – dust, second – water; X – not tested.') },
  { k: 'voltage', label: b('Напруга живлення', 'Supply voltage'), hint: b('Робочий діапазон або номінал.', 'Operating range or nominal.') },
  { k: 'temp', label: b('Робоча температура', 'Operating temperature'), hint: b('Діапазон експлуатації за документацією.', 'Operating range per documentation.') },
  { k: 'warranty', label: b('Гарантія', 'Warranty'), hint: b('Базова гарантія виробника; розширення — окремо. Умови залежать від країни й дистриб’ютора.', 'Manufacturer’s base warranty; extensions separately. Terms vary by country and distributor.') },
  { k: 'app', label: b('Застосунок', 'App'), hint: b('Програмне забезпечення для налаштування.', 'Configuration software.') },
];

export const DISCREPANCIES: { product: string; text: L; src: string[] }[] = [
  { product: 'bebionic', src: ['ob-beb72'], text: b('У таблиці граничних навантажень рядок «закрита кисть, перенесення сумки» подано як «34,17 lbf / 40 Н». 34,17 lbf відповідає приблизно 152 Н; інші рядки таблиці узгоджені між фунт-силами й ньютонами. Яке значення правильне, з документа встановити неможливо — у Компараторі наведено обидва з позначкою.', 'In the load-limit table, the row ‘closed hand, carrying a bag’ reads ‘34.17 lbf / 40 N’. 34.17 lbf corresponds to about 152 N; the other rows agree between pound-force and newtons. Which value is correct cannot be determined from the document – the Comparator shows both, flagged.') },
  { product: 'Esper Hand 1 / Esper Hand 2', src: ['esper-eh1-pdf', 'esper-eh2-pdf', 'esper-spec'], text: b('Файл технічної інформації Esper Hand 1 виробник сам позначив як такий, що потребує оновлення; його маси й сили хвату збігаються з Esper Hand 2. Для Esper Hand 2 PDF (грудень 2025) і сторінка на сайті (липень 2026) розходяться: «усі пальці» проти «чотири пальці, крім великого» для сенсорного екрана; «необмежено власних хватів» проти «8 стандартних + до 24 власних». У Компараторі — новіша сторінка сайту, PDF-варіант — у позначці. У коді замовлення Esper Hand 2 поле «опція ротатора» містить варіанти «без захисту від води / вода» — чи є IPX5 опцією, з документів незрозуміло.', 'The manufacturer itself marks the Esper Hand 1 technical file as needing an update; its masses and grip forces coincide with Esper Hand 2. For Esper Hand 2, the PDF (December 2025) and the website page (July 2026) disagree: ‘all fingers’ vs ‘four fingers, not the thumb’ for touchscreen use; ‘unlimited custom grips’ vs ‘8 standard + up to 24 custom’. The Comparator uses the newer web page, with the PDF wording in a flag. In the Esper Hand 2 ordering code, the ‘rotator option’ field lists ‘no waterproofing / water’ – whether IPX5 is an option is unclear from the documents.') },
  { product: 'VINCENTyoung3+', src: ['vincent-y3'], text: b('Таблиця технічних даних на сторінці виробника двічі подає «силу великого пальця (латерально)» — 120 Н і 33 Н. Імовірно, один із рядків описує інший хват. Наведено обидва з позначкою.', 'The technical data table on the manufacturer page lists ‘thumb force (lateral)’ twice – 120 N and 33 N. One row probably describes a different grip. Both are shown, flagged.') },
  { product: 'Zeus V2', src: ['aether-ug', 'aether-blog'], text: b('Таблиця технічних даних у посібнику користувача v4.0 подає силу хвату 120 Н, а опис силового хвату в тому ж документі — 152 Н (значення першої версії Zeus). Сторінки деяких дистриб’юторів для V2 також подають 152 Н. Виробник в окремому матеріалі розмежовує: V1 — 152 Н, V2 — 120 Н. У Компараторі — 120 Н.', 'The technical table in User Guide v4.0 gives a grip force of 120 N, while the power-grip description in the same document says 152 N (the original Zeus value). Some distributor pages for V2 also show 152 N. The manufacturer separates them elsewhere: V1 152 N, V2 120 N. The Comparator uses 120 N.') },
  { product: 'COVVI Hand', src: ['covvi-tm', 'covvi-web'], text: b('Сайт виробника: «0,6 с від повного розкриття до закриття». Технічний посібник (ревізія 8) розписує за хватами: триточковий 0,4 с, ключовий 0,6 с, силовий 0,8 с. Ранніша версія посібника (2023) подавала силу силового хвату 80 Н і одну масу 570 г; чинні документи — 90 Н і масу для кожного варіанта зап’ястя.', 'Manufacturer website: ‘0.6 s full open to full close’. Technical manual (revision 8) breaks it down by grip: tripod 0.4 s, key 0.6 s, power 0.8 s. An earlier manual (2023) gave 80 N power grip and a single mass of 570 g; current documents give 90 N and a mass per wrist variant.') },
  { product: 'i-Limb Quantum', src: ['ossur-tm', 'ossur-cat'], text: b('Технічний посібник для розміру XS подає граничне навантаження на палець «220 кг / 44 lb» — фунти відповідають 20 кг, як і в каталозі. У Компараторі — 20 кг. Каталог також наводить ємність акумулятора 2000 і 1300 мА·год без прив’язки до моделей, тому ємність не включено.', 'The technical manual prints the XS finger load limit as ‘220 kg / 44 lb’ – the pounds correspond to 20 kg, as in the catalogue. The Comparator uses 20 kg. The catalogue also lists battery capacities of 2000 and 1300 mAh without mapping them to models, so capacity is omitted.') },
  { product: 'TASKA CX', src: ['taska-spec', 'taska-spec-e', 'taska-cmp'], text: b('Ревізія H специфікації (08-2026) — максимальне навантаження для перенесення 25 кг; ревізія E (11-2025) і сторінка порівняння на сайті — 20 кг. У Компараторі — найновіша ревізія (25 кг) із позначкою.', 'Spec sheet revision H (08-2026) gives a maximum carry load of 25 kg; revision E (11-2025) and the website comparison page give 20 kg. The Comparator uses the latest revision (25 kg), flagged.') },
  { product: 'VINCENTevolution5', src: ['rehadat-v5'], text: b('Посилання на технічну специфікацію та таблицю розмірів на сайті виробника перенаправляють на файловий хостинг, недоступний для перевірки. Значення взято з бази REHADAT (вона сама позначає дані як «без гарантії») — тому впевненість нижча.', 'The specification and size-chart links on the manufacturer’s site redirect to file hosting we could not verify. Values are taken from the REHADAT database (which itself labels the data ‘without guarantee’) – hence lower confidence.') },
];

export const QUEUE: { name: string; text: L }[] = [
  { name: 'Ottobock SensorHand Speed, VariPlus Speed', text: b('Однохватові (не багатосуглобові) кисті — інший клас пристроїв. Можемо додати окремою підкатегорією.', 'Single-grip (non-multi-articulating) hands – a different device class. Can be added as a separate subcategory.') },
];

export type CatKey = 'hands' | 'control' | 'elbows' | 'shoulders' | 'rotators';
// path — відносно кореня мови (localePath); ready: false → пігулка «у підготовці».
export const CATEGORIES: { k: CatKey; label: L; ready: boolean; path: string }[] = [
  { k: 'hands', label: b('Кисті', 'Hands'), ready: true, path: 'tools/component-comparator/' },
  { k: 'control', label: b('Керування та електроди', 'Control & electrodes'), ready: true, path: 'tools/component-comparator/control/' },
  { k: 'rotators', label: b('Ротатори зап’ястя', 'Wrist rotators'), ready: true, path: 'tools/component-comparator/rotators/' },
  { k: 'elbows', label: b('Ліктьові шарніри', 'Elbows'), ready: true, path: 'tools/component-comparator/elbows/' },
  { k: 'shoulders', label: b('Плечові шарніри', 'Shoulder joints'), ready: true, path: 'tools/component-comparator/shoulders/' },
];

export const WRIST_CAT: Record<WristCat, L> = {
  qd: b('Швидкознімне (QDW/EQD/QWD)', 'Quick-disconnect (QDW/EQD/QWD)'),
  flex: b('Зі згинальним модулем', 'With flexion module'),
  lp: b('Низькопрофільне / фрикційне (LP, SWC, WD, Friction)', 'Low-profile / friction (LP, SWC, WD, Friction)'),
  na: b('Тип зап’ястя для маси не вказано', 'Wrist for the stated mass not specified'),
};

export const SRC_KIND: Record<SrcKind, L> = {
  'mfr-doc': b('документ виробника', 'manufacturer document'),
  'mfr-web': b('сайт/текст виробника', 'manufacturer web/text'),
  distributor: b('дистриб’ютор', 'distributor'),
  database: b('база даних', 'database'),
};
