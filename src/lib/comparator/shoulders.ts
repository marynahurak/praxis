// «Компаратор» — категорія «Плечові шарніри» (з v1.5.0).
// Правила даних — як у data.ts: джерело для кожного значення, null = «не вказано», сумісність — лише заявлена
// виробником, розбіжності — у SH_DISCREPANCIES. Копії документів на сторонніх платформах не використовуємо;
// документ виробника, розміщений на сайті дистриб’ютора, позначаємо в описі джерела.
// Усі джерела цієї категорії переглянуто 7 грудня 2026 р. (SH_ACCESSED).
import type { L, Source } from './data';
import type { CField, CItem } from './control';

const b = (uk: string, en: string): L => ({ uk, en });
const NS = null; // «не вказано»

export const SH_ACCESSED = '2026-12-07';

// Порядок = нумерація [n] на сторінці категорії.
export const SH_SOURCES: Source[] = [
  { id: 'ob-cat24', kind: 'mfr-doc', text: 'Ottobock. Prosthetics 2024: upper limb – catalogue for O&P service providers (file 646K6-en_INT-01-2408), pp. 77, 167, 171–174.', url: 'https://assets.ctfassets.net/8ks1shyq5m87/3e8NxMtlih2ooyb8M1dw9/15fc1826f4bd082d5640843049b62eb0/UL_Katakog_-_646K6-en_INT-01-2408w__2_.pdf' },
  { id: 'ob-12s4', kind: 'mfr-web', text: 'Ottobock US. Shoulder Joint 12S4 – professional product page.', url: 'https://professionals.ottobockus.com/p/12S4' },
  { id: 'ob-12s7', kind: 'mfr-web', text: 'Ottobock US. Ball Shoulder Joint 12S7 – professional product page.', url: 'https://professionals.ottobockus.com/p/12S7' },
  { id: 'ob-12r7', kind: 'mfr-web', text: 'Ottobock. Modular Kit Shoulder Disarticulation 12R7 – professional product page (es-US, English text).', url: 'https://www.ottobock.com/es-us/b2b-product/12R7' },
  { id: 'ob-12s6-au', kind: 'mfr-web', text: 'Ottobock Australia. 12S6 MovoShoulder Swing – professional product page: specifications.', url: 'https://professionals.ottobock.com.au/Products/Prosthetics/Prosthetics-Upper-Limb/Adult-Shoulders-and-Elbows/12S6-MovoShoulder-Swing-/p/12S6' },
  { id: 'ob-12s6-us', kind: 'mfr-web', text: 'Ottobock US. MovoShoulder Swing 12S6=R – professional product page.', url: 'https://professionals.ottobockus.com/us/Prosthetics/Upper-Limb-Prosthetics/Cosmetic-Devices/Movo-Shoulder-Joints/MovoShoulder-Swing/p/12S6~5R' },
  { id: 'has-myobock', kind: 'database', text: 'Haute Autorité de Santé (HAS), CNEDiMTS. Système MyoBock – opinion of 19 January 2021 (includes MovoShoulder Swing 12S6).', url: 'https://www.has-sante.fr/jcms/p_3244241/en/systeme-myobock-avis-de-la-cnedimts-du-19/01/2021' },
  { id: 'cp-ifu', kind: 'mfr-doc', text: 'College Park Industries. AXIS Locking Shoulder Joint – instructions for use (multilingual; models SJ90 BK, SJ100 BK, SJ92 BK, SJ102 BK).', url: 'https://www.college-park.com/media/wysiwyg/pdf/instructions/cpi-instructions-axis.pdf' },
  { id: 'cp-ug', kind: 'mfr-doc', text: 'College Park Industries. AXIS locking shoulder joint – user guide, 569 LIT UG SJ 250819 (© 2025).', url: 'https://www.college-park.com/media/wysiwyg/pdf/user/cpi-userguide-axis.pdf' },
  { id: 'cp-fab', kind: 'mfr-doc', text: 'College Park Industries. AXIS locking shoulder joint – fabrication instructions.', url: 'https://www.college-park.com/media/wysiwyg/pdf/instructions/cpi-instructions-fab-axis.pdf' },
  { id: 'cp-mech', kind: 'mfr-web', text: 'College Park Industries. AXIS Mechanical Shoulder – product page.', url: 'https://www.college-park.com/axis-mechanical-shoulder' },
  { id: 'cp-elec', kind: 'mfr-web', text: 'College Park Industries. AXIS Electrical Shoulder – product page.', url: 'https://www.college-park.com/axis-electrical-shoulder' },
  { id: 'cp-ad17', kind: 'mfr-doc', text: 'College Park Industries. AXIS locking shoulder joint – print advertisement (2017), O&P News archive.', url: 'https://progress.oandp.com/Content/UserFiles/PrintAds/collegepark/College_Park_17_MAR.pdf' },
  { id: 'fill-cat21', kind: 'mfr-doc', text: 'Fillauer. Upper Extremity catalogue, Europe edition (2021), p. 88 – manufacturer document hosted by a distributor (freyortho.ch).', url: 'https://www.freyortho.ch/wp-content/uploads/2018/03/Fillauer_Upper_Extremity_Catalog_2021_Europe.pdf' },
  { id: 'fill-faj', kind: 'mfr-web', text: 'Fillauer. Shoulder Flexion Abduction Joint – product page.', url: 'https://fillauer.com/products/shoulder-flexion-abduction-joint' },
];

export const SH_FIELDS: CField[] = [
  { k: 'type', label: b('Тип', 'Type'), hint: b('Принцип роботи (фрикційний, кульовий, фіксувальний, із вільним розгойдуванням), як заявлено.', 'Operating principle (friction, ball, locking, free-swing), as declared.') },
  { k: 'dof', label: b('Ступені свободи', 'Degrees of freedom'), hint: b('Які рухи забезпечує шарнір.', 'Which movements the joint provides.') },
  { k: 'fe', label: b('Згинання — розгинання', 'Flexion–extension'), hint: b('Діапазон у сагітальній площині (антеверсія — ретроверсія), як заявлено.', 'Range in the sagittal plane (anteversion–retroversion), as declared.') },
  { k: 'abd', label: b('Відведення', 'Abduction'), hint: b('Діапазон у фронтальній площині, як заявлено.', 'Range in the frontal plane, as declared.') },
  { k: 'lock', label: b('Фіксація', 'Locking'), hint: b('Положення або кут фіксації та спосіб керування замком.', 'Locking positions or angle, and how the lock is operated.') },
  { k: 'friction', label: b('Регулювання тертя', 'Friction adjustment'), hint: b('Чи можна регулювати тертя і для яких осей.', 'Whether friction is adjustable and about which axes.') },
  { k: 'mass', label: b('Маса', 'Mass'), hint: b('Маса шарніра, як заявлено.', 'Joint mass, as declared.') },
  { k: 'dims', label: b('Довжина', 'Length'), hint: b('Загальна довжина; що саме виміряно — у клітинці.', 'Overall length; what was measured is given in the cell.') },
  { k: 'conn', label: b('З’єднання', 'Connections'), hint: b('Проксимально (ламінаційне кільце, монтажна пластина) і дистально (шини, трубка, різьба); екзо- чи ендоскелетна конструкція.', 'Proximal (lamination ring, mounting plate) and distal (bars, tube, thread); exoskeletal or endoskeletal design.') },
  { k: 'load', label: b('Граничне навантаження', 'Load limit'), hint: b('Як заявлено, зокрема що входить у навантаження (наприклад, разом із протезом).', 'As declared, including what the load comprises (e.g. with the prosthesis).') },
  { k: 'compat', label: b('Заявлена сумісність', 'Declared compatibility'), hint: b('Лише як заявлено виробником; Praxis не перевіряв.', 'Only as declared by the manufacturer; not verified by Praxis.') },
  { k: 'indic', label: b('Показання', 'Indications'), hint: b('Рівень ампутації та група користувачів, якщо вказано.', 'Amputation level and user group, if stated.') },
  { k: 'warranty', label: b('Гарантія', 'Warranty'), hint: b('Базова гарантія виробника.', 'Manufacturer’s base warranty.') },
];

export const SHOULDERS: CItem[] = [
  {
    id: 's-axis-e',
    name: b('AXIS · електронний замок', 'AXIS · electronic lock'),
    maker: 'College Park Industries',
    note: b('Моделі SJ92 BK (екзоскелетна) і SJ102 BK (ендоскелетна). Раніше — LTI Locking Shoulder Joint.', 'Models SJ92 BK (exoskeletal) and SJ102 BK (endoskeletal). Formerly the LTI Locking Shoulder Joint.'),
    cells: {
      type: { t: b('Фіксувальний шарнір з електронним приводом замка', 'Locking joint with an electronic lock actuator'), src: ['cp-ifu', 'cp-elec'] },
      dof: { t: b('Згинання — розгинання (з фіксацією) і відведення (з тертям)', 'Flexion–extension (locking) and abduction (friction)'), src: ['cp-ifu'] },
      fe: { t: b('240°, 25 положень фіксації', '240°, 25 locking positions'), src: ['cp-ifu', 'cp-elec'] },
      abd: { t: b('180°', '180°'), src: ['cp-elec'], flag: b('IFU: «Adduction 180º» (див. розбіжності).', 'IFU: ‘Adduction 180º’ (see discrepancies).') },
      lock: { t: b('Електронний замок, керування перемикачами; живлення — від акумулятора ліктя Espire', 'Electronic lock operated by switches; powered by the Espire Elbow battery'), src: ['cp-ifu', 'cp-elec'] },
      friction: { t: b('Регульоване тертя відведення (шестигранний гвинт на затискачі вилки)', 'Adjustable abduction friction (hex-head screw on the yoke clamp)'), src: ['cp-ifu'] },
      mass: { t: b('318 г', '318 g'), src: ['cp-elec'], flag: b('IFU (спільна таблиця для всіх моделей): 290 г.', 'IFU (one table for all models): 290 g.') },
      dims: { t: NS },
      conn: { t: b('SJ92 BK — екзоскелетна (плечова монтажна пластина); SJ102 BK — ендоскелетна (трубка й затискач трубки); вхідні й вихідні дроти проходять крізь центр шарніра', 'SJ92 BK – exoskeletal (humeral plate); SJ102 BK – endoskeletal (tube and tube clamp); input and output wires are routed through the centre of the joint'), src: ['cp-ifu', 'cp-fab'] },
      load: { t: b('23 кг (50 lb) разом із протезом', '23 kg (50 lb) including the prosthesis'), src: ['cp-ifu', 'cp-elec'], flag: b('У попередженнях тієї самої IFU: 22,7 кг (50 lb).', 'Warnings in the same IFU: 22.7 kg (50 lb).') },
      compat: { t: b('Лише Steeper Espire Elbow Pro і Hybrid', 'Steeper Espire Elbow Pro and Hybrid only'), src: ['cp-ifu', 'cp-elec'] },
      indic: { t: b('Ампутація верхньої кінцівки на рівні плечового суглоба; відомих протипоказань немає', 'Upper-limb amputation at the shoulder level; no known contraindications'), src: ['cp-ifu'] },
      warranty: { t: b('2 роки; гарантійний огляд — щороку', '2 years; warranty inspection annually'), src: ['cp-elec', 'cp-ifu'] },
    },
  },
  {
    id: 's-axis-m',
    name: b('AXIS · механічний замок', 'AXIS · mechanical lock'),
    maker: 'College Park Industries',
    note: b('Моделі SJ90 BK (екзоскелетна) і SJ100 BK (ендоскелетна). Раніше — LTI Locking Shoulder Joint.', 'Models SJ90 BK (exoskeletal) and SJ100 BK (endoskeletal). Formerly the LTI Locking Shoulder Joint.'),
    cells: {
      type: { t: b('Фіксувальний шарнір; може працювати в режимі вільного розгойдування', 'Locking joint; can operate in free-swing mode'), src: ['cp-ug', 'cp-mech'] },
      dof: { t: b('Згинання — розгинання (з фіксацією) і відведення (з тертям)', 'Flexion–extension (locking) and abduction (friction)'), src: ['cp-ifu'] },
      fe: { t: b('240°, 25 положень фіксації (крок — 10°)', '240°, 25 locking positions (every 10°)'), src: ['cp-ifu', 'cp-ug', 'cp-mech'], flag: b('Реклама 2017 року: 24 положення (див. розбіжності).', '2017 advertisement: 24 positions (see discrepancies).') },
      abd: { t: b('180°', '180°'), src: ['cp-mech'], flag: b('IFU: «Adduction 180º» (див. розбіжності).', 'IFU: ‘Adduction 180º’ (see discrepancies).') },
      lock: { t: b('Механічний замок: у базовій конфігурації — кнопка на шарнірі; опційно — комплект розблокування SJ43 або комплект Nudge SJ45', 'Mechanical lock: knob on the joint by default; optional SJ43 lock release kit or SJ45 nudge kit'), src: ['cp-ug', 'cp-fab'] },
      friction: { t: b('Регульоване тертя відведення (шестигранний гвинт на затискачі вилки)', 'Adjustable abduction friction (hex-head screw on the yoke clamp)'), src: ['cp-ifu'] },
      mass: { t: b('290 г', '290 g'), src: ['cp-ifu', 'cp-mech'] },
      dims: { t: NS },
      conn: { t: b('SJ90 BK — екзоскелетна (плечова монтажна пластина, монтажне кільце); SJ100 BK — ендоскелетна (трубка й затискач трубки)', 'SJ90 BK – exoskeletal (humeral plate, mounting ring); SJ100 BK – endoskeletal (tube and tube clamp)'), src: ['cp-ifu', 'cp-fab'] },
      load: { t: b('23 кг (50 lb) разом із протезом', '23 kg (50 lb) including the prosthesis'), src: ['cp-ifu', 'cp-mech'], flag: b('У попередженнях тієї самої IFU: 22,7 кг (50 lb).', 'Warnings in the same IFU: 22.7 kg (50 lb).') },
      compat: { t: b('Ендоскелетна модель — лише зі Steeper Espire Elbow Pro і Hybrid (сторінка продукту)', 'Endoskeletal model – with the Steeper Espire Elbow Pro and Hybrid only (product page)'), src: ['cp-mech'], flag: b('IFU наводить це обмеження лише для електронних моделей (див. розбіжності).', 'The IFU states this restriction for the electronic models only (see discrepancies).') },
      indic: { t: b('Ампутація верхньої кінцівки на рівні плечового суглоба; відомих протипоказань немає', 'Upper-limb amputation at the shoulder level; no known contraindications'), src: ['cp-ifu'] },
      warranty: { t: b('2 роки; гарантійний огляд — щороку', '2 years; warranty inspection annually'), src: ['cp-mech', 'cp-ifu'] },
    },
  },
  {
    id: 's-12s7',
    name: 'Ball Shoulder Joint 12S7',
    maker: 'Ottobock',
    cells: {
      type: { t: b('Кульовий шарнір; легкий метал (алюміній)', 'Ball joint; light metal (aluminium)'), src: ['ob-cat24', 'ob-12s7'] },
      dof: { t: NS },
      fe: { t: NS },
      abd: { t: NS },
      lock: { t: NS },
      friction: { t: b('Регулювання не описано; серед запасних частин — фрикційне кільце 13X3, затискач шарніра 13X4 і кулька 13X5', 'Adjustment not described; spare parts include friction ring 13X3, joint clamp 13X4 and joint ball 13X5'), src: ['ob-cat24'] },
      mass: { t: b('78 г', '78 g'), src: ['ob-cat24', 'ob-12s7'] },
      dims: { t: NS },
      conn: { t: b('Різьбовий хвостовик M12×1,5; модульні компоненти руки — через адаптер 10R2', 'Threaded stud M12×1.5; modular arm components via the 10R2 adapter'), src: ['ob-12s7', 'ob-cat24'] },
      load: { t: NS },
      compat: { t: b('Модульний комплект 12R7 (трубка комплекту)', 'Modular kit 12R7 (the kit tube)'), src: ['ob-12r7'] },
      indic: { t: b('Для шарніра окремо не вказано; комплект 12R7 — для ампутації на рівні плечового пояса або вичленування в плечовому суглобі', 'Not stated for the joint itself; the 12R7 kit is for shoulder girdle amputation or shoulder disarticulation'), src: ['ob-12r7'] },
      warranty: { t: NS },
    },
  },
  {
    id: 's-12s6',
    name: 'MovoShoulder Swing 12S6',
    maker: 'Ottobock',
    note: b('Окремі версії для лівого (12S6=L) і правого (12S6=R) боку.', 'Separate left (12S6=L) and right (12S6=R) versions.'),
    cells: {
      type: { t: b('Шарнір із вільним розгойдуванням і фіксацією в одному положенні', 'Free-swing joint with locking in a single position'), src: ['ob-12s6-au', 'ob-cat24'] },
      dof: { t: b('Згинання — розгинання (вільне розгойдування) і відведення', 'Flexion–extension (free swing) and abduction'), src: ['ob-12s6-au', 'ob-cat24'] },
      fe: { t: b('Вільне розгойдування до 40°: антеверсія до 28°, ретроверсія до 12°', 'Free swing up to 40°: anteversion up to 28°, retroversion up to 12°'), src: ['ob-12s6-au', 'ob-cat24'] },
      abd: { t: b('До 20°', 'Up to 20°'), src: ['ob-12s6-au', 'ob-cat24'] },
      lock: { t: b('Фіксація в 30° антеверсії; блокування й розблокування — певним рухом верхньої частини тіла або здоровою рукою, без перемикачів і тяг бандажа', 'Locks at 30° anteversion; locking and unlocking by specific upper-body movements or with the sound hand, without switches or harness'), src: ['ob-12s6-au', 'ob-cat24', 'ob-12s6-us'] },
      friction: { t: NS },
      mass: { t: b('242 г', '242 g'), src: ['ob-cat24', 'ob-12s6-au'] },
      dims: { t: b('Загальна довжина 230 мм', 'Overall length 230 mm'), src: ['ob-cat24', 'ob-12s6-au'] },
      conn: { t: NS },
      load: { t: NS },
      compat: { t: b('DynamicArm; міоелектричні, тягові та гібридні системи', 'DynamicArm; myoelectric, body-powered and hybrid systems'), src: ['ob-cat24', 'ob-12s6-us'] },
      indic: { t: b('Вичленування в плечовому суглобі; дорослі та підлітки (за записом HAS)', 'Shoulder disarticulation; adults and adolescents (per the HAS record)'), src: ['has-myobock'] },
      warranty: { t: NS },
    },
  },
  {
    id: 's-faj',
    name: 'Shoulder Flexion Abduction Joint',
    maker: 'Fillauer (Hosmer)',
    cells: {
      type: { t: b('Фрикційний шарнір згинання — відведення', 'Friction flexion–abduction joint'), src: ['fill-cat21', 'fill-faj'] },
      dof: { t: b('Згинання та відведення', 'Flexion and abduction'), src: ['fill-cat21', 'fill-faj'] },
      fe: { t: NS },
      abd: { t: NS },
      lock: { t: NS },
      friction: { t: b('Незалежне регулювання тертя згинання й відведення', 'Independent adjustment of flexion and abduction friction'), src: ['fill-cat21', 'fill-faj'] },
      mass: { t: b('Дорослий (51010): 255 г (9 oz); ендоскелетна модель (55134): 225 г (8 oz)', 'Adult (51010): 255 g (9 oz); endoskeletal model (55134): 225 g (8 oz)'), src: ['fill-cat21', 'fill-faj'] },
      dims: { t: NS },
      conn: { t: b('Екзоскелетна (51010) та ендоскелетна (55134) моделі', 'Exoskeletal (51010) and endoskeletal (55134) models'), src: ['fill-cat21'] },
      load: { t: NS },
      compat: { t: NS },
      indic: { t: NS },
      warranty: { t: b('12 місяців від відвантаження зі складу Fillauer або від авторизованого дистриб’ютора', '12 months from shipment from a Fillauer warehouse or an authorised Fillauer distributor'), src: ['fill-faj'] },
    },
  },
  {
    id: 's-12s4',
    name: 'Shoulder Joint 12S4',
    maker: 'Ottobock',
    note: b('Придатний для лівого й правого боку (каталог 2024).', 'Usable on both sides (2024 catalogue).'),
    cells: {
      type: { t: b('Фрикційний двовісний шарнір', 'Dual-axis friction joint'), src: ['ob-cat24', 'ob-12s4'] },
      dof: { t: b('2: антеверсія — ретроверсія та відведення — приведення', '2: anteversion–retroversion and abduction–adduction'), src: ['ob-cat24'] },
      fe: { t: NS },
      abd: { t: NS },
      lock: { t: b('Ручне позиціювання з подоланням тертя; замок не заявлено', 'Manual positioning against friction; no lock declared'), src: ['ob-12s4'] },
      friction: { t: b('Окреме тертя для кожної з двох осей', 'Separate friction for each of the two axes'), src: ['ob-cat24', 'ob-12s4'] },
      mass: { t: b('134 г', '134 g'), src: ['ob-cat24', 'ob-12s4'] },
      dims: { t: b('Загальна довжина 210 мм (каталог 2024)', 'Overall length 210 mm (2024 catalogue)'), src: ['ob-cat24'], flag: b('Сторінка продукту: «Length: 220 mm», дві шини плечового сегмента по 220 мм (див. розбіжності).', 'Product page: ‘Length: 220 mm’, two 220 mm upper-arm bars (see discrepancies).') },
      conn: { t: b('Інтегроване ламінаційне кільце Ø 43 мм (до куксоприймача); дві шини плечового сегмента (до ліктьового компонента); опора плеча в комплекті', 'Integrated lamination ring Ø 43 mm (to the socket); two upper-arm bars (to the elbow component); shoulder support included'), src: ['ob-cat24', 'ob-12s4'] },
      load: { t: NS },
      compat: { t: b('Модульний комплект 12R7 — через адаптер 13R7', 'Modular kit 12R7 – via the 13R7 adapter'), src: ['ob-12r7', 'ob-cat24'] },
      indic: { t: b('Міжлопатково-грудна ампутація або вичленування в плечовому суглобі', 'Forequarter amputation or shoulder disarticulation'), src: ['ob-cat24'] },
      warranty: { t: NS },
    },
  },
];

export const SH_DISCREPANCIES: { product: string; text: L; src: string[] }[] = [
  { product: 'Shoulder Joint 12S4', src: ['ob-cat24', 'ob-12s4'], text: b('Каталог Ottobock 2024: загальна довжина 210 мм. Професійна сторінка Ottobock US: «Length: 220 mm» і «дві шини плечового сегмента по 220 мм». Точки відліку, імовірно, різні (загальна довжина шарніра проти довжини шин); наведено обидва значення.', 'Ottobock 2024 catalogue: overall length 210 mm. Ottobock US professional page: ‘Length: 220 mm’ and ‘two 220 mm length upper-arm bars’. The reference points probably differ (overall joint length versus bar length); both values are shown.') },
  { product: 'AXIS (SJ90 BK, SJ100 BK, SJ92 BK, SJ102 BK)', src: ['cp-ifu', 'cp-mech', 'cp-elec', 'cp-ug', 'cp-ad17'], text: b('1) Площина руху: у таблиці IFU — «Adduction 180º», на сторінках продукту — «Abduction 180°». Регульоване тертя заявлено саме для відведення, тому в таблиці — «відведення», з позначкою. 2) Кількість положень: реклама 2017 року — 24; IFU, посібник користувача (2025) і сторінки продукту — 25. У таблиці — 25. 3) Маса електронної версії: сторінка продукту — 318 г; IFU подає одну таблицю для всіх моделей — 290 г. 4) Граничне навантаження: 23 кг у таблиці IFU і 22,7 кг у попередженнях (обидва — 50 lb). 5) Сумісність: IFU обмежує сумісність зі Steeper Espire Elbow Pro і Hybrid лише для електронних моделей; сторінки продукту — для ендоскелетних і електронних.', '1) Plane of motion: the IFU table gives ‘Adduction 180º’; the product pages give ‘Abduction 180°’. Adjustable friction is declared for abduction, so the table shows ‘abduction’, flagged. 2) Number of positions: the 2017 advertisement gives 24; the IFU, the user guide (2025) and the product pages give 25. The table shows 25. 3) Mass of the electronic version: product page 318 g; the IFU gives one table for all models – 290 g. 4) Load limit: 23 kg in the IFU table and 22.7 kg in the warnings (both 50 lb). 5) Compatibility: the IFU restricts compatibility to the Steeper Espire Elbow Pro and Hybrid for the electronic models only; the product pages extend this to the endoskeletal and electronic models.') },
];

export const SH_QUEUE: { name: string | L; text: L }[] = [
  { name: b('Fillauer (Hosmer): Shoulder Bulkhead, Shoulder Abduction Joint', 'Fillauer (Hosmer): Shoulder Bulkhead, Shoulder Abduction Joint'), text: b('Обидва шарніри є в попередньому каталозі Fillauer і в переліках дистриб’юторів, але відсутні в каталозі 2021 року; чинний статус і характеристики не підтверджено актуальним документом виробника.', 'Both joints appear in an earlier Fillauer catalogue and in distributor listings but are absent from the 2021 catalogue; their current status and specifications are not confirmed by a current manufacturer document.') },
  { name: b('Ottobock 12S4 / 12S7: IFU 647G473', 'Ottobock 12S4 / 12S7: IFU 647G473'), text: b('IFU вказано на сторінках продукту, але офіційної копії не отримано; граничне навантаження в знайдених документах не наведено.', 'The IFU is listed on the product pages, but no official copy was retrieved; the load limit is not stated in the documents found.') },
  { name: b('Плечові шарніри з електроприводом', 'Powered shoulder joints'), text: b('У цьому раунді не знайдено серійних плечових шарнірів з електроприводом згинання чи відведення, для яких є документація виробника.', 'No commercially available shoulder joints with powered flexion or abduction and manufacturer documentation were found in this round.') },
];
