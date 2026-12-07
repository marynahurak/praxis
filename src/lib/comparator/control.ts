// «Компаратор» — категорія «Керування та електроди» (з v1.2.0).
// Ті самі правила даних, що й у data.ts: джерело для кожного значення, null = «не вказано»,
// сумісність — ЛИШЕ як заявлено виробником (Praxis її не перевіряв), розбіжності — у CONTROL_DISCREPANCIES.
// Копії документів на сторонніх платформах (scribd, manualslib тощо) не використовуємо.
import type { Cell, L, Source } from './data';

const b = (uk: string, en: string): L => ({ uk, en });
const NS = null; // «не вказано»

// Порядок = нумерація [n] на сторінці категорії.
export const CONTROL_SOURCES: Source[] = [
  { id: 'coapt-fda', kind: 'database', text: 'U.S. FDA. 510(k) Premarket Notification K191083 – COMPLETE CONTROL System Gen2 (Coapt, LLC); Special 510(k), decision 24 May 2019.', url: 'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfPMN/pmn.cfm?ID=K191083' },
  { id: 'coapt-510k', kind: 'database', text: 'Special 510(k) Summary K191083 – COMPLETE CONTROL System Gen2: device description (text via 510k.innolitics.com).', url: 'https://510k.innolitics.com/device/K191083' },
  { id: 'coapt-510k-b', kind: 'database', text: 'Special 510(k) Summary K191083 – indications for use and non-clinical testing (text via fda.innolitics.com).', url: 'https://fda.innolitics.com/device/K191083' },
  { id: 'coapt-gudid', kind: 'database', text: 'AccessGUDID (U.S. NLM / FDA). COMPLETE CONTROL System Gen2, device identifier B618N1.', url: 'https://accessgudid.nlm.nih.gov/devices/B618N1' },
  { id: 'coapt-va', kind: 'database', text: 'U.S. Department of Veterans Affairs. Technical Reference Model – Complete ControlRoom (Coapt pattern recognition software), Desktop Edition.', url: 'https://www.oit.va.gov/Services/TRM/ToolPage.aspx?tid=15909' },
  { id: 'coapt-fill', kind: 'distributor', text: 'Fillauer (distributor). COMPLETE CONTROL Gen2 System Controller Unit – featured specifications.', url: 'https://fillauer.com/products/complete-control-gen2-system-controller-unit/?lang=sv' },
  { id: 'taska-coapt', kind: 'mfr-doc', text: 'TASKA Prosthetics. TASKA HandGen1, Gen2 and CX with Coapt Gen1 or Gen2 System – Guide for Clinicians, V2.1.', url: 'https://ik.imagekit.io/taska/cms/097_B_COAPT_TASKA_Guide_8a6f1c5c63.pdf' },
  { id: 'coapt-cs', kind: 'database', text: '510(k) Summary K223605 – ControlSeal Electrode (ELSB), Coapt; decision 30 Dec 2022; predicate: Dome Electrode K190416 (text via 510k.innolitics.com).', url: 'https://510k.innolitics.com/device/K223605' },
  { id: 'coapt-cs-b', kind: 'database', text: '510(k) K223605 – ControlSeal Electrode (ELSB): device facts (via fda.innolitics.com).', url: 'https://fda.innolitics.com/device/K223605' },
  { id: 'coapt-cs-std', kind: 'database', text: 'AccessGUDID. ControlSeal Electrode Domes (Standard Size), B618E1.', url: 'https://accessgudid.nlm.nih.gov/devices/B618E1' },
  { id: 'coapt-cs-lg', kind: 'database', text: 'AccessGUDID. ControlSeal Electrode Domes (Large Size), B618E3.', url: 'https://accessgudid.nlm.nih.gov/devices/B618E3' },
  { id: 'fill-pc2', kind: 'mfr-web', text: 'Fillauer. Motion Control ProControl 2 – product page.', url: 'https://fillauer.com/?p=58783' },
  { id: 'fill-pc2pkg', kind: 'mfr-web', text: 'Fillauer. ProControl 2 System Package – product page (warranty).', url: 'https://fillauer.com/products/procontrol-2-system-package-base-package-triad-preamps-and-wire-harness' },
  { id: 'fill-triad', kind: 'mfr-doc', text: 'Fillauer Motion Control. MC Triad Preamp System – Prosthetist Manual, 1910048 Rev J (06-05-25).', url: 'https://media.fillauer.com/website-content/2025/07/1910048-PROSTHETIST-MANUAL-Triad-Preamp-Systems-Rev-J-06-15-25.pdf' },
  { id: 'fill-myo1-man', kind: 'mfr-doc', text: 'Fillauer. Myo/One Electrode System – Product Manual, 1910133 Rev. 4 (2024).', url: 'https://media.fillauer.com/website-content/2025/05/1910133-MyoOne-Electrode-Manual-04-24.pdf' },
  { id: 'fill-myo1-web', kind: 'mfr-web', text: 'Fillauer. Myo/One with ControlSeal Electrode Domes – product page and ordering table.', url: 'https://fillauer.com/products/myo-one-with-controlseal-electrode-domes/?lang=en' },
  { id: 'fill-myo1-snap', kind: 'mfr-web', text: 'Fillauer. Myo/One with Snap Electrodes – product page and ordering table.', url: 'https://fillauer.com/products/myo-one-with-snap-electrodes/?lang=sv' },
  { id: 'fill-myo1-snap2', kind: 'mfr-web', text: 'Fillauer. Myo/One with Snap Electrodes – product page (short description).', url: 'https://fillauer.com/product/myo-one-with-snap-electrodes/' },
  { id: 'fill-myo1-utah', kind: 'mfr-web', text: 'Fillauer. Myo/One with Snap Electrodes for Utah Arm – product page.', url: 'https://fillauer.com/?p=58927' },
  { id: 'fill-myo1-news', kind: 'mfr-web', text: 'Fillauer. ‘Drill. Pop. Done.’ – Myo/One launch page.', url: 'https://fillauer.com/drill-pop-done' },
  { id: 'ob-ms-gb', kind: 'mfr-web', text: 'Ottobock. myosmart (13E522) – product page (en-GB).', url: 'https://www.ottobock.com/en-gb/product/13E522-61672' },
  { id: 'ob-ms-lk', kind: 'mfr-web', text: 'Ottobock. myosmart (13E522) – product page (en-LK).', url: 'https://www.ottobock.com/en-lk/product/13E522-61672' },
  { id: 'ob-ms-b2b', kind: 'mfr-web', text: 'Ottobock. myosmart (13E522) – professional product page (en-CA).', url: 'https://www.ottobock.com/en-ca/b2b-product/13E522' },
  { id: 'ob-ms-510k', kind: 'database', text: '510(k) K253256 – myosmart (13E522), myosmart.cuff, connectgrip, myosmart trial kit (Otto Bock Healthcare Products GmbH); decision 22 Apr 2026 (via fda.innolitics.com).', url: 'https://fda.innolitics.com/search/K253256' },
  { id: 'ob-msp', kind: 'mfr-web', text: 'Ottobock. myosmart plus (13E523) – product page and product data (en-HK).', url: 'https://www.ottobock.com/en-hk/product/13E523-61673' },
  { id: 'ob-msp-ex', kind: 'mfr-web', text: 'Ottobock. myosmart plus (13E523) – product page (en-EX).', url: 'https://www.ottobock.com/en-ex/product/13E523-61673' },
  { id: 'ob-myoplus', kind: 'mfr-web', text: 'Ottobock. Myo Plus TR (13E520) – product page and FAQ (en-SC).', url: 'https://www.ottobock.com/en-sc/product/13E520-61077' },
  { id: 'ob-13e200', kind: 'mfr-web', text: 'Ottobock. Electrode 13E200 – professional product page (en-US).', url: 'https://www.ottobock.com/en-us/b2b-product/13E200' },
  { id: 'ob-13e200-pd', kind: 'mfr-web', text: 'Ottobock. Electrode 13E200 – product data (en-SC).', url: 'https://www.ottobock.com/en-sc/product/13E200-61664' },
  { id: 'ob-13e200-lk', kind: 'mfr-web', text: 'Ottobock. MyoBock Electrode 13E200 – product page (en-LK): scope of delivery.', url: 'https://www.ottobock.com/en-lk/product/13E200-61664' },
  { id: 'cascade-13e200', kind: 'distributor', text: 'Cascade Orthopedic Supply (distributor). Standard Electrode 13E200=60 – product page and lamination accessories.', url: 'https://www.cascade-usa.com/Standard-Electrode/13E200-60' },
  { id: 'ob-13e202', kind: 'mfr-web', text: 'Ottobock. Suction socket electrode 13E202 – product data (en-SE).', url: 'https://www.ottobock.com/en-se/product/13E202' },
  { id: 'ob-13e202-d', kind: 'mfr-web', text: 'Ottobock. Suction socket electrode 13E202 – product description.', url: 'https://ottobock.com/fi-sc/product/13E202' },
  { id: 'ob-13e205', kind: 'mfr-web', text: 'Ottobock. MyoRotronic 13E205 – product page (en-SC).', url: 'https://www.ottobock.com/en-sc/product/13E205-60813' },
  { id: 'ob-13e400', kind: 'mfr-web', text: 'Ottobock. Remote electrode 13E400 – product data and documents (en-SE).', url: 'https://ottobock.com/en-se/product/13E400' },
  { id: 'ob-13e401', kind: 'mfr-web', text: 'Ottobock. Remote electrode 13E401 – product page (en-HK).', url: 'https://www.ottobock.com/en-hk/product/13E401-61076' },
];

export interface CItem {
  id: string;
  name: string | L;
  maker: string;
  note?: L;
  cells: Record<string, Cell>;
}
export interface CField {
  k: string;
  label: L;
  hint: L;
}

// ------------------------------------------------------------------ control systems
export const SYS_FIELDS: CField[] = [
  { k: 'type', label: b('Принцип керування', 'Control principle'), hint: b('Пропорційне / порогове керування окремими сигналами або розпізнавання патернів (pattern recognition, PR) — як заявлено.', 'Proportional / threshold control by individual signals, or pattern recognition (PR) – as declared.') },
  { k: 'inputs', label: b('Входи / електроди', 'Inputs / electrodes'), hint: b('Скільки й яких сигналів система приймає, за документацією.', 'How many and which signals the system accepts, per documentation.') },
  { k: 'level', label: b('Рівень протезування', 'Fitting level'), hint: b('Для яких рівнів призначено, якщо вказано.', 'Levels it is intended for, if stated.') },
  { k: 'electrodes', label: b('Електроди системи', 'System electrodes'), hint: b('Тип електродів, з якими працює система, за документацією.', 'Electrode type used with the system, per documentation.') },
  { k: 'compat', label: b('Заявлена сумісність', 'Declared compatibility'), hint: b('Лише як заявлено виробником; Praxis сумісність не перевіряв. Перед поєднанням компонентів звіряйтеся з чинними IFU обох виробників.', 'Only as declared by the manufacturer; not verified by Praxis. Before combining components, check both manufacturers’ current IFUs.') },
  { k: 'training', label: b('Налаштування / навчання', 'Set-up / training'), hint: b('Як система «вчиться» або налаштовується.', 'How the system is trained or adjusted.') },
  { k: 'app', label: b('Застосунок / ПЗ', 'App / software'), hint: b('Програмне забезпечення для налаштування.', 'Configuration software.') },
  { k: 'power', label: b('Живлення', 'Power'), hint: b('Напруга або джерело живлення.', 'Voltage or power source.') },
  { k: 'size', label: b('Розміри / маса', 'Size / mass'), hint: b('Контролера, як заявлено.', 'Of the controller, as declared.') },
  { k: 'reg', label: b('Регуляторні записи', 'Regulatory records'), hint: b('Публічні записи, які ми знайшли (FDA 510(k), GUDID). Відсутність запису тут не означає, що його немає.', 'Public records we found (FDA 510(k), GUDID). Absence here does not mean that no record exists.') },
  { k: 'warranty', label: b('Гарантія', 'Warranty'), hint: b('Базова гарантія виробника.', 'Manufacturer’s base warranty.') },
];

export const SYSTEMS: CItem[] = [
  {
    id: 'coapt',
    name: 'COMPLETE CONTROL Gen2',
    maker: 'Coapt, LLC',
    note: b('Технічний посібник виробника на офіційному сайті отримати не вдалося; копій на сторонніх платформах ми не використовували. Дані — із записів FDA і GUDID, довідника VA, сторінки дистриб’ютора та посібника TASKA.', 'We could not retrieve the manufacturer’s handbook from its official site and did not use third-party copies. Data come from FDA and GUDID records, the VA reference model, a distributor page and the TASKA guide.'),
    cells: {
      type: { t: b('Розпізнавання патернів', 'Pattern recognition'), src: ['coapt-510k-b'] },
      inputs: { t: b('8 шкірних електродів у куксоприймачі', '8 skin electrodes inside the socket'), src: ['coapt-va'] },
      level: { t: b('Лише зовнішнє протезування верхньої кінцівки; керування кистю, зап’ястям, ліктем і/або плечем', 'External upper-limb fittings only; control of hand, wrist, elbow and/or shoulder'), src: ['coapt-510k-b', 'coapt-va'] },
      electrodes: { t: b('Купольні електроди Coapt (Dome, ControlSeal) — див. таблицю електродів', 'Coapt dome electrodes (Dome, ControlSeal) – see the electrodes table'), src: ['coapt-cs'] },
      compat: { t: b('«Більшість пристроїв провідних виробників» як plug-and-play; валідовано для конкретного переліку ліктів, зап’ясть і кистей, наведеного в посібнику користувача. TASKA заявляє роботу TASKA HandGen1/Gen2/CX з Coapt Gen1/Gen2', '‘Most major manufacturers’ devices’ as plug-and-play; validated for a specific set of elbows, wrists and hands listed in the user manual. TASKA declares that TASKA HandGen1/Gen2/CX work with Coapt Gen1/Gen2'), src: ['coapt-510k', 'taska-coapt'] },
      training: { t: b('Калібрування розпізнавання патернів (перевірено у стендових випробуваннях для 510(k))', 'Pattern recognition calibration (covered by the bench testing for the 510(k))'), src: ['coapt-510k-b'] },
      app: { t: b('Complete ControlRoom (настільна версія)', 'Complete ControlRoom (desktop edition)'), src: ['coapt-va'] },
      power: { t: b('Додатковий акумулятор не потрібен', 'No additional battery required'), src: ['coapt-510k'] },
      size: { t: b('Контролер 60,3 × 52,2 × 8 мм; масу не вказано', 'Controller 60.3 × 52.2 × 8 mm; mass not stated'), src: ['coapt-fill'] },
      reg: { t: b('FDA 510(k) K191083 (Special, 24.05.2019; клас II); GUDID B618N1', 'FDA 510(k) K191083 (Special, 24 May 2019; class II); GUDID B618N1'), src: ['coapt-fda', 'coapt-510k-b', 'coapt-gudid'] },
      warranty: { t: NS },
    },
  },
  {
    id: 'myoplus',
    name: 'Myo Plus TR (13E520)',
    maker: 'Ottobock',
    cells: {
      type: { t: b('Розпізнавання патернів', 'Pattern recognition'), src: ['ob-myoplus'] },
      inputs: { t: b('8 електродів', '8 electrodes'), src: ['ob-myoplus'] },
      level: { t: b('Наразі лише протезування передпліччя', 'Currently limited to forearm fittings'), src: ['ob-myoplus'] },
      electrodes: { t: b('Віддалені електроди 13E400 / 13E401', 'Remote electrodes 13E400 / 13E401'), src: ['ob-myoplus', 'ob-13e400', 'ob-13e401'] },
      compat: { t: b('Оптимізовано для кисті bebionic і системи MyoBock; також інші термінальні пристрої MyoBock (зокрема VariPlus Speed, System Electric Greifer)', 'Optimised for the bebionic hand and the MyoBock system; also other MyoBock terminal devices (e.g. VariPlus Speed, System Electric Greifer)'), src: ['ob-myoplus'] },
      training: { t: b('Запис рухових патернів через застосунок. За FAQ виробника: відкривання/закривання — зазвичай за кілька годин; інтеграція в повсякдення — близько 3–6 міс.', 'Recording movement patterns via the app. Per the manufacturer FAQ: open/close usually within a few hours; everyday integration around 3–6 months'), src: ['ob-myoplus'] },
      app: { t: b('Myo Plus app (Apple / Google, безкоштовно)', 'Myo Plus app (Apple / Google, free)'), src: ['ob-myoplus'] },
      power: { t: NS },
      size: { t: b('67 × 27 × 9,2 мм; масу не вказано', '67 × 27 × 9.2 mm; mass not stated'), src: ['ob-myoplus'] },
      reg: { t: NS },
      warranty: { t: NS },
    },
  },
  {
    id: 'myosmart',
    name: 'myosmart (13E522)',
    maker: 'Ottobock',
    cells: {
      type: { t: b('Пропорційне міоелектричне керування; розпізнавання патернів не заявлено', 'Proportional myoelectric control; pattern recognition not claimed'), src: ['ob-ms-gb'] },
      inputs: { t: b('До 4 сигнальних входів', 'Up to 4 signal inputs'), src: ['ob-ms-gb', 'ob-ms-b2b'] },
      level: { t: NS },
      electrodes: { t: b('Поверхневі електроди — у корпусі або віддалені', 'Surface electrodes – cased or remote'), src: ['ob-ms-510k'] },
      compat: { t: b('speedhand, термінальні пристрої MyoBock, Greifer, bebionic, DynamicArm, ErgoArm', 'speedhand, MyoBock terminal devices, Greifer, bebionic, DynamicArm, ErgoArm'), src: ['ob-ms-b2b'] },
      training: { t: b('У застосунку: хвати, імпульси перемикання, запис рухів, персональні налаштування', 'In the app: grips, switching impulses, movement recording, personal settings'), src: ['ob-ms-lk'] },
      app: { t: b('connectgrip (обов’язковий для налаштувань)', 'connectgrip (required for adjustments)'), src: ['ob-ms-lk'] },
      power: { t: NS },
      size: { t: NS },
      reg: { t: b('FDA 510(k) K253256 (22.04.2026); клінічних даних у поданні немає', 'FDA 510(k) K253256 (22 Apr 2026); no clinical data in the submission'), src: ['ob-ms-510k'] },
      warranty: { t: NS },
    },
  },
  {
    id: 'myosmartplus',
    name: 'myosmart plus (13E523)',
    maker: 'Ottobock',
    cells: {
      type: { t: b('Розпізнавання патернів; сигнали перемикання — опційно', 'Pattern recognition; switching signals optional'), src: ['ob-msp'] },
      inputs: { t: b('До 8 електродів (> 1800 вимірювань за секунду); до 8 прямих рухів протеза', 'Up to 8 electrodes (> 1,800 measurements per second); up to 8 direct prosthetic movements'), src: ['ob-msp'] },
      level: { t: b('Артикули 13E523=TH-1 і 13E523=TR-1; входи перемикання — «особливо для трансгумеральних протезів»', 'Article numbers 13E523=TH-1 and 13E523=TR-1; switching inputs ‘particularly for transhumeral fittings’'), src: ['ob-msp', 'ob-msp-ex'] },
      electrodes: { t: b('Тип електродів на сторінці не вказано; смуга пропускання контролера 80–500 Гц. Серед документів електрода 13E400 є IFU для myosmart / myosmart plus (TH, TR)', 'Electrode type not stated on the page; controller bandwidth 80–500 Hz. The 13E400 electrode documents include an IFU for myosmart / myosmart plus (TH, TR)'), src: ['ob-msp', 'ob-13e400'] },
      compat: { t: b('Усі міоелектричні кисті й лікті Ottobock та їхні аксесуари', 'All Ottobock myoelectric hands and elbows and their accessories'), src: ['ob-msp'] },
      training: { t: b('Структуроване тренування; запис випадкових м’язових сигналів, щоб уникати непередбачених рухів', 'Structured training; recording of accidental muscle signals to avoid unintended movements'), src: ['ob-msp', 'ob-msp-ex'] },
      app: { t: b('connectgrip; Bluetooth до 10 м', 'connectgrip; Bluetooth range 10 m'), src: ['ob-msp'] },
      power: { t: b('6–8,2 В; MyoEnergy Integral 757B35 або Energy Pack 757B20 / 757B21', '6–8.2 V; MyoEnergy Integral 757B35 or Energy Pack 757B20 / 757B21'), src: ['ob-msp'] },
      size: { t: b('92 × 67 × 9,2 мм; 15 г', '92 × 67 × 9.2 mm; 15 g'), src: ['ob-msp'] },
      reg: { t: NS },
      warranty: { t: NS },
    },
  },
  {
    id: 'procontrol2',
    name: 'ProControl 2',
    maker: 'Fillauer · Motion Control',
    cells: {
      type: { t: b('Модульний контролер для міоелектричного керування кистю або зап’ястям; розпізнавання патернів не заявлено', 'Modular controller for myoelectric control of hand or wrist; pattern recognition not claimed'), src: ['fill-pc2'] },
      inputs: { t: b('ЕМГ, лінійний потенціометр, датчик сили або сенсорні панелі; кількість каналів не вказано', 'EMG, linear potentiometer, force sensor or touch pads; number of channels not stated'), src: ['fill-pc2'] },
      level: { t: NS },
      electrodes: { t: b('Передпідсилювачі Triad', 'Triad preamps'), src: ['fill-pc2'] },
      compat: { t: b('Лише з термінальними пристроями Motor Direct (Standard); може знадобитися Wrist Feature (4010000). Несумісний із Myo/One', 'Only with Motor Direct (Standard) terminal devices; may require the Wrist Feature (4010000). Not compatible with Myo/One'), src: ['fill-pc2'] },
      training: { t: NS },
      app: { t: b('ПЗ входить у комплект (назву не вказано)', 'Software included (name not stated)'), src: ['fill-pc2'] },
      power: { t: b('Різні варіанти акумуляторів', 'Range of battery options'), src: ['fill-pc2'] },
      size: { t: NS },
      reg: { t: NS },
      warranty: { t: b('12 міс. від постачання в протезний центр', '12 months from delivery to the fitting centre'), src: ['fill-pc2pkg'] },
    },
  },
];

// ------------------------------------------------------------------ electrodes
export const EL_FIELDS: CField[] = [
  { k: 'kind', label: b('Конструкція', 'Design'), hint: b('Електрод із вбудованим підсилювачем, віддалений електрод, пасивний контакт або система «контакти + передпідсилювач».', 'Electrode with built-in amplifier, remote electrode, passive contact, or contacts + preamplifier system.') },
  { k: 'dims', label: b('Розміри / маса', 'Size / mass'), hint: b('Корпусу електрода або передпідсилювача; довжини кабелів.', 'Of the electrode or preamplifier housing; cable lengths.') },
  { k: 'band', label: b('Смуга пропускання', 'Bandwidth'), hint: b('Частотний діапазон фільтра, як заявлено.', 'Filter frequency range, as declared.') },
  { k: 'mains', label: b('Мережева частота', 'Mains frequency'), hint: b('Версії для 50 Гц (Європа, зокрема Україна) і 60 Гц (Північна Америка).', 'Versions for 50 Hz (Europe, including Ukraine) and 60 Hz (North America).') },
  { k: 'gain', label: b('Регулювання підсилення', 'Gain adjustment'), hint: b('Як змінюють чутливість.', 'How sensitivity is changed.') },
  { k: 'voltage', label: b('Напруга живлення', 'Supply voltage'), hint: b('Робочий діапазон.', 'Operating range.') },
  { k: 'mount', label: b('Монтаж', 'Mounting'), hint: b('Ламінований / вакуумний куксоприймач, лайнер, товщина стінки.', 'Laminated / suction socket, liner, wall thickness.') },
  { k: 'material', label: b('Матеріал контактів', 'Contact material'), hint: b('Важливо в разі алергії на нікель.', 'Relevant for nickel allergy.') },
  { k: 'seal', label: b('Герметичність', 'Sealing'), hint: b('Що виробник заявляє щодо вологи й поту. Ступінь IP — лише якщо вказано.', 'What the manufacturer declares about moisture and sweat. IP rating only if stated.') },
  { k: 'temp', label: b('Робоча температура', 'Operating temperature'), hint: b('Діапазон за документацією.', 'Range per documentation.') },
  { k: 'compat', label: b('Заявлена сумісність', 'Declared compatibility'), hint: b('Лише як заявлено виробником; Praxis сумісність не перевіряв.', 'Only as declared by the manufacturer; not verified by Praxis.') },
  { k: 'warranty', label: b('Гарантія', 'Warranty'), hint: b('Базова гарантія виробника.', 'Manufacturer’s base warranty.') },
];

export const ELECTRODES: CItem[] = [
  {
    id: 'e-13e200',
    name: '13E200 (MyoBock)',
    maker: 'Ottobock',
    cells: {
      kind: { t: b('Електрод у корпусі; знижена чутливість до низько- й високочастотних завад', 'Cased electrode; reduced sensitivity to low- and high-frequency interference'), src: ['ob-13e200'] },
      dims: { t: b('27 × 18 × 9,5 мм; 4,5 г', '27 × 18 × 9.5 mm; 4.5 g'), src: ['ob-13e200'] },
      band: { t: b('90–450 Гц', '90–450 Hz'), src: ['ob-13e200', 'ob-13e200-pd'] },
      mains: { t: b('13E200=50 (50 Гц) / 13E200=60 (60 Гц); =50 — не для Північної Америки', '13E200=50 (50 Hz) / 13E200=60 (60 Hz); =50 not for North American use'), src: ['ob-13e200', 'ob-13e200-pd'] },
      gain: { t: b('Інструмент регулювання чутливості 13E80 — у наборі аксесуарів для ламінування (за дистриб’ютором)', 'Sensitivity adjustment tool 13E80 – in the lamination accessory kit (per distributor)'), src: ['cascade-13e200'] },
      voltage: { t: b('4,8–7,2 В', '4.8–7.2 V'), src: ['ob-13e200', 'ob-13e200-pd'] },
      mount: { t: b('У комплекті аксесуари для ламінованих (13E153) і вакуумно сформованих (13E201) внутрішніх куксоприймачів', 'Accessories for laminated (13E153) and vacuum-formed (13E201) inner sockets included'), src: ['ob-13e200-lk'] },
      material: { t: b('Титан (придатний у разі алергії)', 'Titanium (suitable for allergies)'), src: ['ob-13e200'] },
      seal: { t: NS },
      temp: { t: b('−15…+60 °C', '−15…+60 °C'), src: ['ob-13e200-pd'] },
      compat: { t: b('Пряма заміна електрода 13E125=60; MyoRotronic 13E205 керується електродами 13E200 / 13E202', 'Drop-in replacement for the 13E125=60 electrode; MyoRotronic 13E205 is controlled by 13E200 / 13E202 electrodes'), src: ['ob-13e200', 'ob-13e205'] },
      warranty: { t: NS },
    },
  },
  {
    id: 'e-13e202',
    name: b('13E202 (вакуумний куксоприймач)', '13E202 (suction socket)'),
    maker: 'Ottobock',
    cells: {
      kind: { t: b('Електрод, вбудований в еластичну монтажну манжету', 'Electrode embedded in an elastic mounting suspension'), src: ['ob-13e202-d'] },
      dims: { t: NS },
      band: { t: b('90–450 Гц', '90–450 Hz'), src: ['ob-13e202'] },
      mains: { t: b('13E202=50 (50 Гц) / 13E202=60 (60 Гц)', '13E202=50 (50 Hz) / 13E202=60 (60 Hz)'), src: ['ob-13e202'] },
      gain: { t: NS },
      voltage: { t: b('4,8–7,2 В', '4.8–7.2 V'), src: ['ob-13e202'] },
      mount: { t: b('Між внутрішнім і зовнішнім куксоприймачами; стандартний і підвищений вакуум', 'Between inner and outer sockets; standard and elevated vacuum sockets'), src: ['ob-13e202-d'] },
      material: { t: b('Чистий титан, без нікелю', 'Pure titanium, nickel-free'), src: ['ob-13e202-d'] },
      seal: { t: b('Герметичне з’єднання внутрішнього й зовнішнього куксоприймачів: запобігає проникненню поту й корозії; ступінь IP не вказано', 'Airtight seal between inner and outer sockets: keeps out perspiration and prevents corrosion; IP rating not stated'), src: ['ob-13e202-d'] },
      temp: { t: b('−15…+60 °C', '−15…+60 °C'), src: ['ob-13e202'] },
      compat: { t: b('MyoRotronic 13E205 керується електродами 13E200 / 13E202', 'MyoRotronic 13E205 is controlled by 13E200 / 13E202 electrodes'), src: ['ob-13e205'] },
      warranty: { t: NS },
    },
  },
  {
    id: 'e-13e400',
    name: b('13E400 / 13E401 (віддалені)', '13E400 / 13E401 (remote)'),
    maker: 'Ottobock',
    cells: {
      kind: { t: b('Віддалений електрод: 13E400 — двополюсний, 13E401 — триполюсний', 'Remote electrode: 13E400 double-pole, 13E401 triple-pole'), src: ['ob-13e400', 'ob-13e401'] },
      dims: { t: b('Довжина кабелю 90 або 140 мм', 'Cable length 90 or 140 mm'), src: ['ob-13e400', 'ob-13e401'] },
      band: { t: b('80–500 Гц (13E400); для 13E401 не вказано', '80–500 Hz (13E400); not stated for 13E401'), src: ['ob-13e400'] },
      mains: { t: b('13E400: версії 50 і 60 Гц', '13E400: 50 and 60 Hz versions'), src: ['ob-13e400'] },
      gain: { t: NS },
      voltage: { t: NS },
      mount: { t: NS },
      material: { t: NS },
      seal: { t: NS },
      temp: { t: NS },
      compat: { t: b('Для розпізнавання патернів Myo Plus; серед документів 13E400 — також IFU для myosmart / myosmart plus (TH, TR)', 'For Myo Plus pattern recognition; the 13E400 documents also include the IFU for myosmart / myosmart plus (TH, TR)'), src: ['ob-13e400', 'ob-13e401'] },
      warranty: { t: NS },
    },
  },
  {
    id: 'e-coapt',
    name: 'ControlSeal (ELSB)',
    maker: 'Coapt, LLC',
    note: b('Попередник (predicate) у 510(k) — Dome Electrode Coapt, K190416.', 'Predicate device in the 510(k): Coapt Dome Electrode, K190416.'),
    cells: {
      kind: { t: b('Багаторазовий неінвазивний купольний електрод-контакт для запису біопотенціалів; підсилювача в складі немає', 'Reusable non-invasive dome contact electrode for recording biopotentials; no amplifier among its components'), src: ['coapt-cs', 'coapt-cs-b'] },
      dims: { t: b('Розміри Standard і Large; розміри в мм не вказано', 'Standard and Large sizes; dimensions in mm not stated'), src: ['coapt-cs-std', 'coapt-cs-lg'] },
      band: { t: NS },
      mains: { t: NS },
      gain: { t: NS },
      voltage: { t: NS },
      mount: { t: b('Гвинт 2-56 зі стандартною різьбою, зубчаста стопорна шайба, кільцева клема, ущільнювальне кільце Buna-N, захисний ковпачок', 'Standard-thread 2-56 screw, tooth lock washer, ring terminal, Buna-N O-ring, protective cap'), src: ['coapt-cs'] },
      material: { t: b('Купол — нержавна сталь 316L; гвинт — пасивована нержавна сталь 18-8', 'Dome 316L stainless steel; screw passivated 18-8 stainless steel'), src: ['coapt-cs'] },
      seal: { t: b('Ущільнювальне кільце Buna-N у складі; потрійне ущільнення (за Fillauer); ступінь IP не вказано', 'Buna-N O-ring included; triple sealing (per Fillauer); IP rating not stated'), src: ['coapt-cs', 'fill-myo1-web'] },
      temp: { t: NS },
      compat: { t: b('Валідовано з Coapt COMPLETE CONTROL Gen2; використовується в системі Fillauer Myo/One', 'Validated with Coapt COMPLETE CONTROL Gen2; used in the Fillauer Myo/One system'), src: ['coapt-cs', 'fill-myo1-web'] },
      warranty: { t: NS },
    },
  },
  {
    id: 'e-myoone',
    name: 'Myo/One',
    maker: 'Fillauer',
    note: b('Розроблено спільно з Coapt (за виробником).', 'Developed in partnership with Coapt (per the manufacturer).'),
    cells: {
      kind: { t: b('Електродна система: один передпідсилювач на 2 канали ЕМГ + віддалені куполи ControlSeal або Snap-електроди на лайнері', 'Electrode system: one 2-channel EMG preamplifier + remote ControlSeal domes or liner-mounted Snap electrodes'), src: ['fill-myo1-man'] },
      dims: { t: b('Передпідсилювач 1 × ⅝ дюйма. Кабель: ControlSeal — 254 або 457 мм; Snap — 305 мм', 'Preamplifier 1 × ⅝ in. Cable: ControlSeal 254 or 457 mm; Snap 305 mm'), src: ['fill-myo1-news', 'fill-myo1-web', 'fill-myo1-snap'], flag: b('Інша сторінка того самого виробника для Snap-версії вказує «стандартний кабель 18″» — див. розділ розбіжностей.', 'Another page from the same manufacturer gives an ‘18″ standard length cable’ for the Snap version – see discrepancies.') },
      band: { t: NS },
      mains: { t: NS },
      gain: { t: b('Через Bluetooth у застосунку MAUI (iOS, від iOS 11); виявляє відсутність контакту електрода', 'Via Bluetooth in the MAUI app (iOS 11 or later); detects loss of electrode contact'), src: ['fill-myo1-man', 'fill-myo1-utah'] },
      voltage: { t: b('5–20 В DC', '5–20 V DC'), src: ['fill-myo1-man'] },
      mount: { t: b('ControlSeal: стінка куксоприймача 1,9–5,5 мм. Snap: лайнер 3 або 6 мм', 'ControlSeal: socket wall 1.9–5.5 mm. Snap: 3 or 6 mm liner'), src: ['fill-myo1-man', 'fill-myo1-web', 'fill-myo1-snap'] },
      material: { t: NS },
      seal: { t: b('Передпідсилювач — «герметичний»; систему описано як «водонепроникну», ступінь IP не вказано. Посібник: з’єднання з компонентами зап’ястя й акумулятора, імовірно, не водонепроникні', 'Preamplifier described as ‘sealed’, the system as ‘waterproof’; no IP rating stated. Manual: connections to wrist components and battery are likely not waterproof'), src: ['fill-myo1-news', 'fill-myo1-man'] },
      temp: { t: b('−5…+60 °C', '−5…+60 °C'), src: ['fill-myo1-man'] },
      compat: { t: b('Одно-, дво- й багатоканальне міоелектричне керування; Espire Elbow Pro / Hybrid — через адаптерний кабель EE-MYO-ONE. Несумісна з ProControl 2', 'Single, dual and multi-site myoelectric control; Espire Elbow Pro / Hybrid via adapter cable EE-MYO-ONE. Not compatible with ProControl 2'), src: ['fill-myo1-man', 'fill-pc2'] },
      warranty: { t: b('12 міс. від постачання', '12 months from delivery'), src: ['fill-myo1-man', 'fill-myo1-web'] },
    },
  },
  {
    id: 'e-triad',
    name: 'Triad Preamp System',
    maker: 'Fillauer · Motion Control',
    cells: {
      kind: { t: b('Передпідсилювач + змінні електроди (високий, середній, низький профіль); Snap-комплект для лайнерів', 'Preamplifier + interchangeable electrodes (high, medium, low profile); Snap kit for liners'), src: ['fill-triad'] },
      dims: { t: b('Передпідсилювач 40 × 16 × 10 мм; масу не вказано', 'Preamplifier 40 × 16 × 10 mm; mass not stated'), src: ['fill-triad'] },
      band: { t: NS },
      mains: { t: b('Заявлено придушення радіочастотних завад і завад 50–60 Гц', 'High RF and 50–60 Hz interference rejection declared'), src: ['fill-triad'] },
      gain: { t: b('Гвинт у пронумерованому кільці (викрутка); рекомендовано тримати якомога нижче', 'Adjustment screw within a numbered ring (screwdriver); gain should be kept as low as possible'), src: ['fill-triad'] },
      voltage: { t: NS },
      mount: { t: b('4 варіанти: урівень (силіконова втулка, вакуумні куксоприймачі), поверхнево (тимчасово), Snap на лайнері (3 / 6 мм), віддалено', '4 options: flush (silicone grommet, suction sockets), surface (temporary), Snap on liner (3 / 6 mm), remote'), src: ['fill-triad'] },
      material: { t: NS },
      seal: { t: NS },
      temp: { t: NS },
      compat: { t: b('Комплекти U3/U3+ (5-pin), ProControl 2 (9-pin), ProPlus (3-pin); приймає 3-контактний плоский кабель «типу Ottobock»', 'U3/U3+ (5-pin), ProControl 2 (9-pin) and ProPlus (3-pin) kits; accepts an Ottobock-style 3-pin ribbon cable'), src: ['fill-triad'] },
      warranty: { t: NS },
    },
  },
];

export const CONTROL_DISCREPANCIES: { product: string; text: L; src: string[] }[] = [
  { product: 'Myo/One (Snap)', src: ['fill-myo1-snap2', 'fill-myo1-snap'], text: b('Короткий опис Snap-версії на одній сторінці Fillauer: «стандартний кабель 18″» і Snap-електроди «для куксоприймача або лайнера 3–6 мм». Таблиця замовлення на іншій сторінці Fillauer для тих самих артикулів подає довжину 12 дюймів (305 мм). У Компараторі — таблиця замовлення (артикули 5010151–5010156), із позначкою.', 'A short description of the Snap version on one Fillauer page gives an ‘18″ standard length cable’ and Snap electrodes ‘for a 3–6 mm socket or liner’. The ordering table on another Fillauer page lists 12 in. (305 mm) for the same items. The Comparator uses the ordering table (SKUs 5010151–5010156), flagged.') },
];

export const CONTROL_QUEUE: { name: string; text: L }[] = [
  { name: 'Steeper ELEC50 / ELEC60', text: b('Технічного документа на офіційному сайті виробника не знайдено (лише копії на сторонніх платформах і сторінки дистриб’юторів). Додамо, щойно буде документ виробника.', 'No technical document on the manufacturer’s official site (only third-party copies and distributor pages). Will be added once a manufacturer document is available.') },
  { name: 'Össur, Esper, Vincent, TASKA', text: b('Налаштування міосигналів у цих системах виконують застосунки кистей (див. категорію «Кисті», поле «Застосунок»). Окремі електроди додамо після перевірки документів виробників.', 'Myo-signal settings for these systems are handled by the hand apps (see ‘Hands’, App field). Separate electrodes will be added after checking manufacturer documents.') },
];
