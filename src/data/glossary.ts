// ГЛОСАРІЙ: визначення вузьких термінів для бічної колонки статей.
// Ключ — англійський термін точно так, як він записаний у полі `terms` статті (en: "...").
// Якщо той самий термін у різних статтях записано по-різному, додайте синонім у ALIASES.
// Визначення: стисло (1–2 речення), без посилань на конкретне дослідження,
// якщо тільки визначення не залежить від нього (тоді це сказано прямо).

export interface GlossaryEntry {
  uk: string;
  en: string;
}

export const GLOSSARY: Record<string, GlossaryEntry> = {
  // ── Остеоінтеграція та протези з кістковою фіксацією ──
  'osseointegration, OI': {
    uk: 'Пряме структурне й функціональне з’єднання живої кісткової тканини з поверхнею навантажуваного імплантата без проміжного шару сполучної тканини.',
    en: 'A direct structural and functional connection between living bone and the surface of a load-bearing implant, without an intervening layer of connective tissue.',
  },
  'bone-anchored prosthesis, BAP': {
    uk: 'Протез, що кріпиться до залишкової кінцівки через черезшкірний абатмент, з’єднаний з остеоінтегрованим внутрішньокістковим імплантатом; куксоприймач не потрібен.',
    en: 'A prosthesis attached to the residual limb via a percutaneous abutment connected to an osseointegrated intramedullary implant; no socket is required.',
  },
  'socket-suspended prosthesis, SSP': {
    uk: 'Протез, що передає навантаження на залишкову кінцівку через м’які тканини, охоплені куксоприймачем; утримання забезпечують вакуум, лайнер із замком, анатомічна форма куксоприймача або бандаж.',
    en: 'A prosthesis that transfers load to the residual limb through the soft tissues enclosed by a socket; suspension is provided by suction or vacuum, a locking liner, anatomical contouring or a harness.',
  },
  'direct skeletal attachment': {
    uk: 'Прикріплення протеза безпосередньо до кістки залишкової кінцівки через черезшкірний імплантат, без куксоприймача.',
    en: 'Attachment of a prosthesis directly to the bone of the residual limb via a percutaneous implant, without a socket.',
  },
  'transcutaneous osseointegration': {
    uk: 'Метод, за якого імплантат, остеоінтегрований у кістку залишкової кінцівки, виходить назовні через постійний отвір у шкірі (стому) і з’єднується з протезом.',
    en: 'A method in which an implant osseointegrated into the bone of the residual limb exits through a permanent opening in the skin (stoma) and connects to the prosthesis.',
  },
  'percutaneous stoma': {
    uk: 'Постійний отвір у шкірі та м’яких тканинах, через який виходить абатмент; ділянка, найвразливіша до інфекції, що потребує щоденного догляду.',
    en: 'The permanent opening in the skin and soft tissues through which the abutment exits; the site most susceptible to infection, requiring daily care.',
  },
  abutment: {
    uk: 'Черезшкірний компонент системи остеоінтеграції, який проходить через стому та з’єднує внутрішньокістковий імплантат із протезом.',
    en: 'The percutaneous component of an osseointegration system that passes through the stoma and connects the intraosseous implant to the prosthesis.',
  },
  'press-fit implant': {
    uk: 'Внутрішньокістковий імплантат, діаметр якого дещо перевищує діаметр підготовленого кістковомозкового каналу: первинну стабільність забезпечує посадка з натягом, вторинну — остеоінтеграція.',
    en: 'An intraosseous implant whose diameter slightly exceeds that of the prepared medullary canal: primary stability is achieved by the interference fit and secondary stability by osseointegration.',
  },
  osseoperception: {
    uk: 'Здатність користувача протеза з кістковою фіксацією сприймати механічні подразники (вібрацію, контакт, навантаження), що передаються через імплантат і кістку; ймовірно, опосередкована механорецепторами кістки, окістя та навколишніх тканин.',
    en: 'The ability of a bone-anchored prosthesis user to perceive mechanical stimuli (vibration, contact, load) transmitted through the implant and bone; probably mediated by mechanoreceptors in the bone, periosteum and surrounding tissues.',
  },
  'stress shielding': {
    uk: 'Зменшення механічного навантаження на ділянку кістки, коли жорсткіший імплантат бере навантаження на себе; відповідно до закону Вольфа, це спричиняє локальну резорбцію кісткової тканини.',
    en: 'The reduction in mechanical loading of a region of bone when a stiffer implant carries the load instead; in accordance with Wolff’s law, this leads to local bone resorption.',
  },
  'aseptic loosening': {
    uk: 'Втрата фіксації імплантата в кістці без ознак інфекції, зумовлена, зокрема, механічним перевантаженням, мікрорухами чи резорбцією кістки.',
    en: 'Loss of implant fixation in bone in the absence of infection, caused, for example, by mechanical overload, micromotion or bone resorption.',
  },
  'septic loosening': {
    uk: 'Втрата фіксації імплантата внаслідок глибокої (кісткової) інфекції.',
    en: 'Loss of implant fixation caused by deep (bone) infection.',
  },
  'periprosthetic fracture': {
    uk: 'Перелом кістки навколо імплантата або поблизу його кінця.',
    en: 'A fracture of the bone around an implant or near its tip.',
  },
  'revision-free survival': {
    uk: 'Частка імплантатів (або пацієнтів), яким до певного моменту спостереження не знадобилося ревізійне хірургічне втручання; зазвичай оцінюють методом Каплана — Маєра.',
    en: 'The proportion of implants (or patients) that have not required revision surgery by a given follow-up time point; usually estimated with the Kaplan–Meier method.',
  },

  // ── Рівні ампутації, хірургія, компоненти ──
  'hip arthrodesis': {
    uk: 'Хірургічне знерухомлення кульшового суглоба шляхом кісткового зрощення стегнової кістки з тазом.',
    en: 'Surgical immobilisation of the hip joint by bony fusion of the femur to the pelvis.',
  },
  'hip disarticulation, HD': {
    uk: 'Ампутація на рівні кульшового суглоба з видаленням усієї стегнової кістки; таз зберігається.',
    en: 'Amputation through the hip joint with removal of the entire femur, leaving the pelvis intact.',
  },
  'hip disarticulation equivalent': {
    uk: 'Стан, за якого збережений проксимальний фрагмент стегнової кістки занадто короткий або нефункціональний для керування протезом, тож протезування та функціональні можливості відповідають рівню вичленування в кульшовому суглобі.',
    en: 'A condition in which the preserved proximal femoral segment is too short or non-functional to control a prosthesis, so that fitting and functional capacity correspond to the hip disarticulation level.',
  },
  'flail limb': {
    uk: 'Анатомічно ціла кінцівка без активних рухів і стабільності внаслідок тяжкого ураження нервів або м’язів; може бути показанням до ампутації.',
    en: 'An anatomically intact limb that lacks active movement and stability owing to severe nerve or muscle damage; it may be an indication for amputation.',
  },
  'targeted muscle reinnervation, TMR': {
    uk: 'Хірургічне перенесення залишкових нервів ампутованої кінцівки на рухові гілки цільових м’язів; реіннервовані м’язи стають джерелами ЕМГ-сигналів для керування протезом, а втручання також зменшує невромний і фантомний біль.',
    en: 'Surgical transfer of the residual nerves of the amputated limb to motor branches of target muscles; the reinnervated muscles become sources of EMG signals for prosthesis control, and the procedure also reduces neuroma and phantom limb pain.',
  },
  'regenerative peripheral nerve interface, RPNI': {
    uk: 'Хірургічна конструкція, у якій кінець перерізаного нерва (або його пучок) імплантують у вільний м’язовий трансплантат; реіннервований трансплантат зменшує ризик симптомної невроми та може слугувати джерелом сигналу для керування.',
    en: 'A surgical construct in which the end of a transected nerve (or one of its fascicles) is implanted into a free muscle graft; the reinnervated graft reduces the risk of symptomatic neuroma and may serve as a source of control signals.',
  },
  'microprocessor-controlled knee, MPK': {
    uk: 'Колінний модуль, у якому мікропроцесор за даними датчиків у реальному часі регулює гідравлічний або пневматичний опір згинанню й розгинанню відповідно до фази кроку та швидкості ходьби.',
    en: 'A knee unit in which a microprocessor uses real-time sensor data to adjust hydraulic or pneumatic resistance to flexion and extension according to the gait phase and walking speed.',
  },
  'powered knee': {
    uk: 'Колінний модуль з електричним приводом, що генерує активний момент у суглобі (наприклад, під час підйому сходами чи вставання), а не лише регулює опір.',
    en: 'A knee unit with an electric motor that generates active joint torque (e.g. for stair ascent or rising from a chair) rather than merely modulating resistance.',
  },
  'four-bar linkage': {
    uk: 'Поліцентричний механізм із чотирьох ланок, з’єднаних шарнірами; миттєвий центр обертання зміщується під час згинання, що підвищує стабільність у фазі опори та скорочує ефективну довжину гомілки у фазі перенесення.',
    en: 'A polycentric mechanism of four links connected by pivots; its instantaneous centre of rotation shifts during flexion, increasing stance-phase stability and shortening the effective shank length during swing.',
  },
  'socket trim lines': {
    uk: 'Краї стінок куксоприймача; їхня висота й форма визначають стабільність, передавання навантаження та обсяг рухів у проксимальному суглобі.',
    en: 'The edges of the socket walls; their height and shape determine stability, load transfer and the range of motion at the proximal joint.',
  },
  'step width': {
    uk: 'Відстань між стопами у фронтальній площині під час ходьби, зазвичай виміряна між п’ятами послідовних кроків; збільшення ширини кроку часто відображає компенсацію зниженої стабільності.',
    en: 'The mediolateral distance between the feet during walking, usually measured between the heels on successive steps; increased step width often reflects compensation for reduced stability.',
  },

  // ── Кисть і пальці ──
  'partial hand amputation, PHA': {
    uk: 'Ампутація в межах кисті дистальніше від променево-зап’ясткового суглоба: втрата одного чи кількох пальців або їхніх фаланг, з частиною п’ястка чи без неї.',
    en: 'Amputation within the hand, distal to the radiocarpal (wrist) joint: loss of one or more digits or phalanges, with or without part of the metacarpus.',
  },
  'metacarpophalangeal joint, MCP': {
    uk: 'Суглоб між головкою п’ясткової кістки та основою проксимальної фаланги; забезпечує згинання й розгинання, відведення та приведення пальця.',
    en: 'The joint between the head of a metacarpal and the base of the proximal phalanx; it permits flexion and extension, and abduction and adduction of the digit.',
  },
  'proximal interphalangeal joint, PIP': {
    uk: 'Блоковий суглоб між проксимальною та середньою фалангами пальця; забезпечує лише згинання й розгинання.',
    en: 'The hinge joint between the proximal and middle phalanges of a finger; it permits flexion and extension only.',
  },
  'joint-driven body-powered digit': {
    uk: 'Механічний протез пальця, який рухається завдяки руху збереженого проксимального суглоба користувача (наприклад, MCP): згинання суглоба через важільний механізм передається на протезні фаланги.',
    en: 'A mechanical finger prosthesis actuated by movement of the user’s preserved proximal joint (e.g. the MCP): flexion of that joint is transmitted to the prosthetic phalanges through a linkage.',
  },
  'passive ratcheting digit': {
    uk: 'Протез пальця без власного приводу, який користувач встановлює в потрібне положення іншою рукою або натиском об предмет; храповий механізм утримує положення під навантаженням до розблокування.',
    en: 'A finger prosthesis without its own drive that the user positions with the other hand or by pressing against an object; a ratchet holds the position under load until it is released.',
  },
  'extended physiological proprioception, EPP': {
    uk: 'Принцип керування протезом, за якого положення, швидкість і сила протеза безпосередньо пов’язані з рухом власного сегмента тіла користувача, тож пропріоцепція цього сегмента інформує про стан протеза (D. C. Simpson, 1974).',
    en: 'A control principle in which the position, velocity and force of the prosthesis are directly coupled to the movement of one of the user’s own body segments, so that proprioception from that segment conveys the state of the prosthesis (D. C. Simpson, 1974).',
  },
  'hook grip': {
    uk: 'Хват без участі великого пальця, за якого предмет (наприклад, ручку сумки) утримують зігнутими II–V пальцями.',
    en: 'A grip without thumb involvement in which an object (e.g. a bag handle) is held by flexed fingers II–V.',
  },
  'tip pinch': {
    uk: 'Щипковий хват, за якого предмет утримують між кінчиками великого та вказівного пальців; потребує точного позиціювання, площа контакту найменша.',
    en: 'A pinch in which an object is held between the tips of the thumb and index finger; it requires precise positioning and has the smallest contact area.',
  },
  'Southampton Hand Assessment Procedure, SHAP': {
    uk: 'Стандартизований тест функції кисті з 26 завдань на час (12 маніпуляцій з абстрактними об’єктами та 14 побутових дій); результат — індекс функції, близький до 100 для неушкодженої кисті.',
    en: 'A standardised, timed test of hand function comprising 26 tasks (12 abstract-object manipulations and 14 activities of daily living); the result is an Index of Function, which is close to 100 for an unimpaired hand.',
  },

  // ── Керування, сенсори, інтерфейси ──
  'electromyography, EMG': {
    uk: 'Реєстрація електричної активності м’язів; у протезуванні — поверхнева ЕМГ (sEMG), яку записують електродами на шкірі над м’язом для керування протезом.',
    en: 'The recording of the electrical activity of muscles; in prosthetics, surface EMG (sEMG) recorded with skin electrodes over the muscle is used for prosthesis control.',
  },
  'force myography, FMG': {
    uk: 'Метод реєстрації змін тиску або сили на поверхні кінцівки, спричинених зміною об’єму та форми м’язів під час скорочення; датчики розміщують у манжеті чи куксоприймачі.',
    en: 'A technique that records changes in pressure or force at the limb surface caused by changes in muscle volume and shape during contraction; the sensors are placed in a cuff or socket.',
  },
  'sonomyography, SMG': {
    uk: 'Реєстрація змін форми й товщини м’язів за допомогою ультразвуку (зазвичай у B- або A-режимі) для визначення рухового наміру.',
    en: 'The use of ultrasound (usually B-mode or A-mode) to record changes in muscle shape and thickness in order to detect motor intent.',
  },
  'optical myography, OMG': {
    uk: 'Реєстрація деформації поверхні шкіри (камерою з маркерами) або розсіювання світла ближнього інфрачервоного діапазону в тканинах під час м’язового скорочення.',
    en: 'The recording of skin surface deformation (with a camera and markers) or of the scattering of near-infrared light in tissue during muscle contraction.',
  },
  'force-sensitive resistor, FSR': {
    uk: 'Датчик, електричний опір якого зменшується зі збільшенням прикладеної сили; найпоширеніший сенсор у силовій міографії.',
    en: 'A sensor whose electrical resistance decreases as the applied force increases; the most common sensor in force myography.',
  },
  'optical fibre microbending': {
    uk: 'Принцип вимірювання, за якого тиск спричиняє мікровигини оптичного волокна та втрати світла в ньому; зміна інтенсивності світла на виході відображає прикладену силу.',
    en: 'A sensing principle in which pressure induces microbends in an optical fibre, causing light loss; the change in transmitted light intensity reflects the applied force.',
  },
  'near-infrared, NIR': {
    uk: 'Ділянка електромагнітного спектра з довжиною хвилі приблизно 780–2500 нм; у міографії використовується для оцінювання змін поглинання та розсіювання світла в м’язовій тканині.',
    en: 'The region of the electromagnetic spectrum with wavelengths of approximately 780–2500 nm; in myography it is used to assess changes in light absorption and scattering in muscle tissue.',
  },
  'pattern recognition': {
    uk: 'Підхід до керування протезом, за якого алгоритм машинного навчання класифікує просторово-часовий патерн сигналів кількох каналів як певний намірений рух.',
    en: 'A control approach in which a machine-learning algorithm classifies the spatio-temporal pattern of signals from multiple channels as a specific intended movement.',
  },
  'myoelectric pattern recognition': {
    uk: 'Класифікація патернів ЕМГ-сигналів кількох каналів алгоритмом машинного навчання для визначення наміреного руху.',
    en: 'Classification of multichannel EMG signal patterns by a machine-learning algorithm to identify the intended movement.',
  },
  'direct two-site control': {
    uk: 'Класична схема міоелектричного керування: два електроди над м’язами-антагоністами (наприклад, згиначами й розгиначами), кожен з яких керує одним напрямком руху, а амплітуда сигналу — швидкістю або силою.',
    en: 'The conventional myoelectric control scheme: two electrodes over antagonist muscles (e.g. flexors and extensors), each controlling one direction of movement, with signal amplitude governing speed or force.',
  },
  'cross-session validation': {
    uk: 'Оцінювання точності класифікатора на даних, записаних в іншому сеансі (після знімання й повторного надягання датчиків), ніж ті, на яких його навчено; краще відображає стабільність у реальному використанні, ніж валідація в межах одного сеансу.',
    en: 'Evaluation of classifier accuracy on data recorded in a session other than the one used for training (after the sensors have been removed and re-donned); it reflects real-world stability better than within-session validation.',
  },
  'limb position effect': {
    uk: 'Зниження точності розпізнавання патернів, коли положення кінцівки під час використання відрізняється від положення, у якому навчали класифікатор.',
    en: 'The decrease in pattern recognition accuracy when the limb position during use differs from the position in which the classifier was trained.',
  },
  'direct nerve interface': {
    uk: 'Інтерфейс, у якому електроди імплантовано в периферичний нерв або навколо нього; дає змогу реєструвати рухові сигнали для керування протезом і стимулювати чутливі волокна для відтворення відчуттів.',
    en: 'An interface in which electrodes are implanted in or around a peripheral nerve, allowing motor signals to be recorded for prosthesis control and sensory fibres to be stimulated to evoke sensations.',
  },
  'sensory feedback': {
    uk: 'Передавання користувачеві інформації про стан протеза чи контакт із предметом (силу, дотик, положення) через стимуляцію нерва, шкіри (вібро- чи електротактильну) або інші канали.',
    en: 'Conveying information about the state of the prosthesis or contact with an object (force, touch, position) to the user via nerve stimulation, skin stimulation (vibrotactile or electrotactile) or other channels.',
  },
  'multi-articulating prosthesis': {
    uk: 'Протез верхньої кінцівки, у якому кілька суглобів або пальців мають окремі приводи й керуються незалежно, що дає змогу виконувати різні хвати та рухи.',
    en: 'An upper-limb prosthesis in which several joints or digits have separate actuators and are controlled independently, enabling a range of grips and movements.',
  },
  'take-home trial': {
    uk: 'Етап клінічного дослідження, у якому учасник користується експериментальним пристроєм удома й у повсякденному житті, а не лише в лабораторії під наглядом дослідників.',
    en: 'A stage of a clinical study in which the participant uses the experimental device at home and in daily life rather than only in a supervised laboratory setting.',
  },

  // ── Фантомний біль і розширена реальність ──
  'phantom limb pain, PLP': {
    uk: 'Біль, що відчувається у відсутній (ампутованій) частині кінцівки; його слід відрізняти від болю в залишковій кінцівці.',
    en: 'Pain perceived in the missing (amputated) part of the limb; it should be distinguished from residual limb pain.',
  },
  'extended reality, XR': {
    uk: 'Загальна назва технологій, що поєднують реальне та віртуальне середовища: доповненої, змішаної та віртуальної реальності.',
    en: 'An umbrella term for technologies that combine real and virtual environments: augmented, mixed and virtual reality.',
  },
  'augmented / virtual reality, AR / VR': {
    uk: 'Доповнена реальність накладає віртуальні об’єкти на зображення реального середовища; віртуальна реальність повністю замінює його змодельованим.',
    en: 'Augmented reality overlays virtual objects onto a view of the real environment; virtual reality replaces it entirely with a simulated one.',
  },
  'phantom motor execution, PME': {
    uk: 'Метод лікування фантомного болю, за якого пацієнт намагається фактично виконати рухи відсутньою кінцівкою; ЕМГ-сигнали залишкової кінцівки декодуються та відтворюються рухами віртуальної кінцівки.',
    en: 'A treatment for phantom limb pain in which the patient attempts to actually execute movements of the missing limb; EMG signals from the residual limb are decoded and displayed as movements of a virtual limb.',
  },
  'phantom motor imagery, PMI': {
    uk: 'Уявне виконання рухів відсутньою кінцівкою без спроби фактичного рухового акту; у цьому дослідженні — контрольне втручання.',
    en: 'Mental rehearsal of movements of the missing limb without any attempt at actual motor execution; in this trial, the control intervention.',
  },
  'Short-Form McGill Pain Questionnaire, SF-MPQ': {
    uk: 'Скорочена версія опитувальника болю Мак-Гілла: 15 дескрипторів болю (сенсорних і афективних), кожен з яких оцінюють за інтенсивністю від 0 до 3; їхня сума становить індекс оцінки болю (PRI).',
    en: 'The short version of the McGill Pain Questionnaire: 15 pain descriptors (sensory and affective), each rated for intensity from 0 to 3; their sum forms the Pain Rating Index (PRI).',
  },
  'Pain Rating Index, PRI': {
    uk: 'Сумарний бал за дескрипторами болю опитувальника Мак-Гілла; у короткій формі (SF-MPQ) — від 0 до 45. Відображає кількість і вираженість дескрипторів, а не лише інтенсивність болю.',
    en: 'The total score across the pain descriptors of the McGill Pain Questionnaire, ranging from 0 to 45 in the short form (SF-MPQ). It reflects the number and severity of descriptors rather than pain intensity alone.',
  },
  'Numeric Rating Scale, NRS': {
    uk: 'Шкала, за якою пацієнт оцінює інтенсивність болю цілим числом, зазвичай від 0 («немає болю») до 10 («найсильніший біль, який можна уявити»).',
    en: 'A scale on which the patient rates pain intensity as a whole number, usually from 0 (‘no pain’) to 10 (‘worst pain imaginable’).',
  },
  'Weighted Pain Distribution, WPD': {
    uk: 'Показник, що зважує інтенсивність фантомного болю за часткою доби, яку людина проводить на кожному рівні болю.',
    en: 'A measure that weights phantom pain intensity by the proportion of the day a person spends at each pain level.',
  },
  'clinically meaningful reduction in pain, CMRP': {
    uk: 'Поріг зменшення болю, який вважають важливим для пацієнта; у цьому дослідженні — зменшення індексу оцінки болю (PRI) більш ніж на 50% від вихідного рівня.',
    en: 'A threshold of pain reduction considered important to the patient; in this trial, a reduction in the Pain Rating Index (PRI) of more than 50% from baseline.',
  },
  'Patient Global Impression of Change, PGIC': {
    uk: 'Шкала, за якою пацієнт оцінює загальну зміну свого стану після лікування за сімома градаціями; що саме означають 1 і 7, залежить від версії шкали.',
    en: 'A scale on which the patient rates the overall change in their condition after treatment on seven levels; what 1 and 7 denote depends on the version of the scale.',
  },
  'active placebo': {
    uk: 'Контрольне втручання, яке не містить гіпотетичного специфічного компонента досліджуваного лікування, але відтворює його неспецифічні складники (контекст, увагу, очікування) і може мати власну дію; у цьому дослідженні так назвали уявлення фантомних рухів.',
    en: 'A control intervention that lacks the hypothesised specific component of the treatment under study but reproduces its non-specific components (context, attention, expectation) and may have effects of its own; in this trial, the term was applied to phantom motor imagery.',
  },
  'therapeutic alliance': {
    uk: 'Співпраця та довіра між пацієнтом і фахівцем, що охоплюють згоду щодо цілей і завдань лікування та емоційний зв’язок; сам альянс може впливати на результати лікування.',
    en: 'The collaborative and trusting relationship between patient and clinician, encompassing agreement on treatment goals and tasks and an emotional bond; the alliance itself can influence treatment outcomes.',
  },

  // ── Біль у попереку та реабілітація ──
  'low back pain, LBP': {
    uk: 'Біль, м’язове напруження чи скутість між нижнім краєм ребер і сідничними складками, з поширенням у ногу або без нього; хронічним вважають біль, що триває понад 12 тижнів.',
    en: 'Pain, muscle tension or stiffness localised between the lower costal margin and the inferior gluteal folds, with or without leg pain; it is considered chronic when it persists for more than 12 weeks.',
  },
  'multimodal intervention': {
    uk: 'Втручання, що поєднує в одній програмі кілька компонентів різної природи, наприклад вправи, навчання пацієнта, корекцію постави й тренування з протезом.',
    en: 'An intervention that combines several components of different kinds in a single programme, for example exercise, patient education, postural correction and prosthetic training.',
  },
  'kinesiology taping': {
    uk: 'Накладання на шкіру еластичної клейкої стрічки з дозованим натягом; механізми дії, які йому приписують (вплив на шкірні рецептори, м’язовий тонус, лімфовідтік), остаточно не з’ясовані.',
    en: 'The application of elastic adhesive tape to the skin at a controlled tension; the mechanisms attributed to it (effects on cutaneous receptors, muscle tone and lymphatic drainage) have not been conclusively established.',
  },
  'pressure pain threshold, PPT': {
    uk: 'Найменший тиск, який людина вже сприймає як біль; вимірюють альгометром, що тисне на тканини зі сталою швидкістю. Це психофізичний показник: він залежить від повідомлення самої людини.',
    en: 'The lowest pressure that a person perceives as painful, measured with an algometer that applies pressure to the tissues at a constant rate. It is a psychophysical measure that depends on the person’s own report.',
  },
  'pain phenotype': {
    uk: 'Класифікація болю за ймовірним механізмом: ноцицептивний (через фактичне чи загрозливе ушкодження ненервових тканин), нейропатичний (через ураження чи захворювання соматосенсорної нервової системи) та ноципластичний (через змінену ноцицепцію без явних ознак ушкодження тканин чи нервів).',
    en: 'A classification of pain by its likely mechanism: nociceptive (arising from actual or threatened damage to non-neural tissue), neuropathic (caused by a lesion or disease of the somatosensory nervous system) and nociplastic (arising from altered nociception without clear evidence of tissue or nerve damage).',
  },
  'lateral trunk lean': {
    uk: 'Нахил тулуба у фронтальній площині в бік опорної кінцівки під час фази опори. Він наближає загальний центр мас до центру кульшового суглоба й зменшує потрібний момент відвідних м’язів стегна, але збільшує бічне згинання в поперековому відділі хребта.',
    en: 'Frontal-plane inclination of the trunk towards the stance limb during stance. It brings the whole-body centre of mass closer to the hip joint centre and reduces the required hip abductor moment, but increases lateral flexion of the lumbar spine.',
  },
  // ── Хода і просторово-часові параметри ──
  'spatiotemporal gait parameters': {
    uk: 'Просторові (довжина й ширина кроку, довжина подвійного кроку) і часові (каденс, тривалість кроку, опори й перенесення) характеристики ходьби, а також швидкість, що поєднує обидві групи.',
    en: 'Spatial (step length, step width, stride length) and temporal (cadence, step, stance and swing duration) characteristics of walking, together with speed, which combines both.',
  },
  'self-selected walking speed': {
    uk: 'Швидкість, з якою людина йде, коли її просять іти у звичному, комфортному темпі.',
    en: 'The speed at which a person walks when asked to walk at their usual, comfortable pace.',
  },
  'cadence': {
    uk: 'Кількість кроків за хвилину; разом із довжиною кроку визначає швидкість ходьби.',
    en: 'The number of steps per minute; together with step length, it determines walking speed.',
  },
  'stride length': {
    uk: 'Відстань між двома послідовними контактами тієї самої стопи з опорою; дорівнює сумі довжин двох сусідніх кроків.',
    en: 'The distance between two successive ground contacts of the same foot; equal to the sum of two consecutive step lengths.',
  },
  'wide walking base': {
    uk: 'Відхилення ходьби з протезом, за якого відстань між стопами у фронтальній площині помітно більша за звичну; може бути пов’язане з довжиною чи налаштуванням протеза, посадкою куксоприймача, контрактурою або невпевненістю в опорі.',
    en: 'A prosthetic gait deviation in which the mediolateral distance between the feet is noticeably greater than usual; it may relate to prosthesis length or alignment, socket fit, contracture or a lack of confidence in loading the prosthesis.',
  },
  'gait initiation': {
    uk: 'Перехід від спокійного стояння до усталеної ходьби; охоплює перші кроки й має інші біомеханічні вимоги, ніж хода з постійною швидкістю.',
    en: 'The transition from quiet standing to steady-state walking; it covers the first steps and places different biomechanical demands on the body from walking at a constant speed.',
  },
  // ── Методологія досліджень і статистика ──
  'randomised controlled trial, RCT': {
    uk: 'Експериментальне дослідження, у якому учасників випадковим чином розподіляють між групою втручання та контрольною групою; рандомізація врівноважує відомі й невідомі чинники, що можуть впливати на наслідок.',
    en: 'An experimental study in which participants are randomly allocated to intervention and control groups; randomisation balances known and unknown factors that may influence the outcome.',
  },
  'superiority trial': {
    uk: 'Дослідження, сплановане для того, щоб показати, що одне втручання ефективніше за інше; відсутність статистично значущої різниці в такому дослідженні не доводить рівноцінності втручань.',
    en: 'A trial designed to show that one intervention is more effective than another; a non-significant difference in such a trial does not demonstrate that the interventions are equivalent.',
  },
  minimisation: {
    uk: 'Метод розподілу учасників, за якого кожного нового учасника відносять до групи, де це найбільше зменшить дисбаланс за заздалегідь визначеними прогностичними чинниками; зазвичай поєднується з випадковим елементом.',
    en: 'An allocation method in which each new participant is assigned to the group that would most reduce imbalance in predefined prognostic factors; it usually incorporates a random element.',
  },
  'intention-to-treat / per-protocol, ITT / PP': {
    uk: 'Аналіз за наміром лікувати включає всіх рандомізованих учасників у тих групах, до яких їх розподілено, незалежно від дотримання протоколу; аналіз за протоколом — лише тих, хто отримав втручання відповідно до протоколу.',
    en: 'Intention-to-treat analysis includes all randomised participants in the groups to which they were allocated, regardless of adherence; per-protocol analysis includes only those who received the intervention as specified in the protocol.',
  },
  'regression to the mean': {
    uk: 'Статистичне явище, за якого крайні значення першого вимірювання під час повторного вимірювання в середньому наближаються до середнього навіть без будь-якого втручання.',
    en: 'The statistical phenomenon whereby extreme values at a first measurement tend, on average, to move closer to the mean at a subsequent measurement, even without any intervention.',
  },
  spin: {
    uk: 'Подання результатів у спосіб, що перебільшує користь втручання або применшує невизначеність, — наприклад, акцент на вторинних показниках чи внутрішньогрупових змінах, коли основне порівняння не виявило різниці.',
    en: 'Reporting of results in a way that overstates the benefit of an intervention or understates uncertainty, for example by emphasising secondary outcomes or within-group change when the primary comparison is null.',
  },
  'odds ratio, OR': {
    uk: 'Відношення шансів події в одній групі до шансів у іншій; OR = 1 означає відсутність різниці, а 95% довірчий інтервал, що містить 1, — статистично незначущий результат.',
    en: 'The ratio of the odds of an event in one group to the odds in another; an OR of 1 indicates no difference, and a 95% confidence interval that includes 1 indicates a statistically non-significant result.',
  },
  'two-arm comparative study': {
    uk: 'Дослідження, у якому дві групи учасників (наприклад, користувачів двох типів протезів) порівнюють за однаковими показниками; без рандомізації групи можуть систематично різнитися.',
    en: 'A study comparing two groups of participants (e.g. users of two types of prosthesis) on the same outcomes; without randomisation, the groups may differ systematically.',
  },
  'cross-sectional study': {
    uk: 'Обсерваційне дослідження, у якому експозицію та наслідки вимірюють одноразово, в одній часовій точці; описує поширеність і асоціації, але не встановлює послідовності подій чи причинності.',
    en: 'An observational study in which exposure and outcomes are measured once, at a single point in time; it describes prevalence and associations but cannot establish temporal sequence or causality.',
  },
  'quasi-experimental study': {
    uk: 'Дослідження втручання без рандомізованого розподілу учасників (наприклад, дизайн «до — після» або порівняння з неконкурентною контрольною групою); більш вразливе до змішування.',
    en: 'An intervention study without random allocation of participants (e.g. a before–after design or comparison with a non-concurrent control group); it is more susceptible to confounding.',
  },
  'meta-analysis': {
    uk: 'Статистичне об’єднання результатів кількох досліджень одного питання для отримання зведеної оцінки ефекту та оцінювання неоднорідності між дослідженнями.',
    en: 'The statistical combination of the results of several studies addressing the same question to obtain a pooled effect estimate and to assess heterogeneity between studies.',
  },
  'narrative review': {
    uk: 'Огляд літератури без заздалегідь зареєстрованого протоколу, систематичного пошуку та формалізованої оцінки якості досліджень; відбір і синтез залежать від авторів, тому висновки важко відтворити.',
    en: 'A literature review without a pre-registered protocol, systematic search or formal quality appraisal of studies; selection and synthesis depend on the authors, so the conclusions are difficult to reproduce.',
  },
  'confounding by indication': {
    uk: 'Систематична похибка, за якої причини призначення втручання (наприклад, тяжкі проблеми з куксоприймачем як показання до остеоінтеграції) самі пов’язані з наслідком, тож відмінності між групами не можна приписати лише втручанню.',
    en: 'A bias that arises when the reasons for receiving an intervention (e.g. severe socket problems as the indication for osseointegration) are themselves associated with the outcome, so that differences between groups cannot be attributed to the intervention alone.',
  },
  'survivorship bias': {
    uk: 'Систематична похибка, що виникає, коли аналізують лише учасників, які «пройшли» відбір (наприклад, досі користуються протезом), а ті, хто вибув або відмовився, лишаються поза увагою.',
    en: 'A bias that arises when only participants who have ‘survived’ a selection process (e.g. those still using a prosthesis) are analysed, while those who dropped out or abandoned the device go unobserved.',
  },
  'risk of bias': {
    uk: 'Ймовірність того, що особливості дизайну чи проведення дослідження систематично спотворюють його результати (завищують або занижують ефект); оцінюють стандартизованими інструментами, як-от RoB 2 чи ROBINS-I.',
    en: 'The likelihood that features of a study’s design or conduct systematically distort its results (overestimating or underestimating the effect); assessed with standardised tools such as RoB 2 or ROBINS-I.',
  },
  'mean difference, MD': {
    uk: 'Різниця середніх значень безперервного показника у двох групах, виражена в одиницях цього показника; у метааналізі — зважена середня різниця за всіма дослідженнями.',
    en: 'The difference between the means of a continuous outcome in two groups, expressed in the units of that outcome; in a meta-analysis, the weighted mean difference across studies.',
  },
  'certainty of evidence (GRADE)': {
    uk: 'Оцінка за системою GRADE того, наскільки ймовірно, що справжній ефект близький до розрахованого: висока, помірна, низька чи дуже низька; знижується через ризик систематичної похибки, неоднорідність, непрямість, неточність і систематичну похибку публікації.',
    en: 'The GRADE judgement of how confident we can be that the true effect lies close to the estimate: high, moderate, low or very low; it is downgraded for risk of bias, inconsistency, indirectness, imprecision and publication bias.',
  },
  'body of evidence': {
    uk: 'Сукупність усіх досліджень, що стосуються певного клінічного питання; саме її, а не окреме дослідження, оцінюють під час формулювання рекомендацій.',
    en: 'The totality of studies addressing a given clinical question; it is the body of evidence, not an individual study, that is appraised when recommendations are formulated.',
  },
  'GRADE approach': {
    uk: 'Система оцінювання певності доказів і сили клінічних рекомендацій (Grading of Recommendations Assessment, Development and Evaluation); оцінюють сукупність доказів щодо кожного наслідку, а не окреме дослідження.',
    en: 'A system for rating the certainty of evidence and the strength of clinical recommendations (Grading of Recommendations Assessment, Development and Evaluation); it rates the body of evidence for each outcome rather than individual studies.',
  },
  'Oxford CEBM Levels of Evidence': {
    uk: 'Ієрархія рівнів доказовості Оксфордського центру доказової медицини (версія 2011) для різних типів клінічних питань — лікування, діагностики, прогнозу тощо; використовують для швидкої оцінки джерела.',
    en: 'The Oxford Centre for Evidence-Based Medicine hierarchy of levels of evidence (2011 version) for different types of clinical question – treatment, diagnosis, prognosis and others; used for the rapid appraisal of a source.',
  },
  PROSPERO: {
    uk: 'Міжнародний реєстр протоколів систематичних оглядів у галузі охорони здоров’я; попередня реєстрація протоколу зменшує ризик вибіркового звітування.',
    en: 'An international register of systematic review protocols in health care; prospective registration of the protocol reduces the risk of selective reporting.',
  },
  'ceiling effect': {
    uk: 'Обмеження шкали, за якого значна частка учасників отримує максимальний бал, тож шкала не здатна виявити подальше покращення чи відмінності між ними.',
    en: 'A limitation of a scale whereby a substantial proportion of participants achieve the maximum score, so that the scale cannot detect further improvement or differences between them.',
  },

  'systematic review': {
    uk: 'Огляд, що за заздалегідь визначеним і відтворюваним протоколом шукає, відбирає та критично оцінює всі доступні дослідження з чітко сформульованого питання; результати синтезують наративно або за допомогою метааналізу.',
    en: 'A review that uses a predefined, reproducible protocol to identify, select and critically appraise all available studies on a clearly formulated question; results are synthesised narratively or by meta-analysis.',
  },
  'narrative synthesis': {
    uk: 'Узагальнення результатів досліджень у систематичному огляді текстом і таблицями без статистичного об’єднання ефектів; застосовують, коли дослідження надто неоднорідні для метааналізу.',
    en: 'Summarising the findings of the studies in a systematic review in text and tables without statistical pooling of effects; used when the studies are too heterogeneous for meta-analysis.',
  },
  'sham intervention': {
    uk: 'Імітація втручання, зовні схожа на справжнє, але без імовірно діючого компонента (наприклад, тейп без натягу); дає змогу засліпити учасників і відокремити специфічний ефект від неспецифічного.',
    en: 'A simulated intervention that resembles the real one but lacks its presumed active component (for example, tape applied without tension); it allows participants to be blinded and specific effects to be separated from non-specific ones.',
  },
  'Cohen’s kappa': {
    uk: 'Міра узгодженості двох оцінювачів у категоріальних рішеннях з поправкою на випадковий збіг: 0 — узгодженість на рівні випадку, 1 — повна. За шкалою Landis і Koch значення 0,41–0,60 відповідають помірній узгодженості.',
    en: 'A measure of agreement between two raters on categorical decisions, corrected for chance agreement: 0 indicates chance-level agreement and 1 perfect agreement. On the Landis and Koch scale, values of 0.41–0.60 indicate moderate agreement.',
  },
  'RoB 2 / ROBINS-I': {
    uk: 'Інструменти для оцінювання ризику систематичної похибки: RoB 2 — для рандомізованих досліджень, ROBINS-I — для нерандомізованих досліджень втручань, які зіставляють із гіпотетичним «цільовим» рандомізованим дослідженням.',
    en: 'Tools for assessing risk of bias: RoB 2 for randomised trials and ROBINS-I for non-randomised studies of interventions, which are judged against a hypothetical ‘target’ randomised trial.',
  },
  'indirectness': {
    uk: 'Домен GRADE: певність доказів знижують, якщо учасники, втручання, порівняння чи наслідки в дослідженнях відрізняються від тих, про які поставлено питання.',
    en: 'A GRADE domain: certainty is rated down when the participants, interventions, comparators or outcomes in the studies differ from those of the question being asked.',
  },
  'minimal important change, MIC': {
    uk: 'Найменша зміна показника в окремої людини, яку пацієнти сприймають як важливу. Для болю в попереку міжнародний консенсус 2008 року запропонував орієнтири: 2 бали з 10 (15 зі 100) для інтенсивності болю, 5 балів RMDQ, 10 балів ODI або 30% від вихідного рівня.',
    en: 'The smallest within-person change in a score that patients perceive as important. For low back pain, a 2008 international consensus proposed benchmarks of 2 points out of 10 (15 out of 100) for pain intensity, 5 RMDQ points, 10 ODI points or 30% of the baseline value.',
  },
  'Hawthorne effect': {
    uk: 'Зміна поведінки чи звітованих результатів учасників унаслідок самої обізнаності про те, що за ними спостерігають.',
    en: 'A change in participants’ behaviour or reported outcomes resulting from their awareness of being observed.',
  },
  'MOOSE': {
    uk: 'Настанови зі звітування метааналізів обсерваційних досліджень (Meta-analysis Of Observational Studies in Epidemiology).',
    en: 'Reporting guidelines for meta-analyses of observational studies (Meta-analysis Of Observational Studies in Epidemiology).',
  },
  'JBI critical appraisal checklist': {
    uk: 'Контрольні списки Інституту Джоанни Бріггс (JBI) для оцінювання методологічної якості досліджень різних дизайнів; список для аналітичних поперечних досліджень містить вісім запитань.',
    en: 'Checklists from the Joanna Briggs Institute (JBI) for appraising the methodological quality of studies of different designs; the checklist for analytical cross-sectional studies has eight questions.',
  },
  'random-effects model': {
    uk: 'Модель метааналізу, яка припускає, що справжні ефекти в дослідженнях різняться, і оцінює середній ефект їхнього розподілу; за неоднорідності дає ширші довірчі інтервали, ніж модель фіксованого ефекту.',
    en: 'A meta-analysis model that assumes true effects differ between studies and estimates the mean of their distribution; when studies are heterogeneous, it gives wider confidence intervals than a fixed-effect model.',
  },
  'heterogeneity, I²': {
    uk: 'Частка загальної варіабельності результатів між дослідженнями, яку пояснюють реальні відмінності, а не випадковість; умовно 25, 50 і 75% відповідають низькій, помірній і високій неоднорідності.',
    en: 'The proportion of total variability in results across studies that is due to real differences rather than chance; 25%, 50% and 75% are conventionally read as low, moderate and high heterogeneity.',
  },
  'confounding': {
    uk: 'Спотворення зв’язку між чинником і результатом через третю змінну, пов’язану з обома; наприклад, різниця у віці чи швидкості ходьби між порівнюваними групами.',
    en: 'Distortion of the association between an exposure and an outcome by a third variable related to both; for example, differences in age or walking speed between the groups compared.',
  },
  // ── Шкали та опитувальники ──
  'Locomotor Capabilities Index, LCI / LCI-5': {
    uk: 'Опитувальник самооцінки здатності виконувати 14 локомоторних завдань (базових і складних) із протезом; LCI-5 використовує п’ятирівневу шкалу, яка розрізняє виконання з допоміжними засобами та без них.',
    en: 'A self-report questionnaire assessing the ability to perform 14 locomotor activities (basic and advanced) with a prosthesis; the LCI-5 uses a five-level scale that distinguishes performance with and without walking aids.',
  },
  'Timed Up and Go, TUG': {
    uk: 'Тест функціональної мобільності: час (у секундах), за який людина встає зі стільця, проходить 3 м, розвертається, повертається та сідає.',
    en: 'A functional mobility test: the time (in seconds) a person takes to rise from a chair, walk 3 m, turn, walk back and sit down.',
  },
  'Questionnaire for Persons with a Transfemoral Amputation, Q-TFA': {
    uk: 'Опитувальник самооцінки для осіб із трансфеморальною ампутацією; містить чотири шкали (використання протеза, мобільність із протезом, проблеми, загальна оцінка) з балами від 0 до 100.',
    en: 'A self-report questionnaire for people with transfemoral amputation comprising four scores (prosthetic use, prosthetic mobility, problems and global), each ranging from 0 to 100.',
  },
  'Activities-specific Balance Confidence scale, ABC': {
    uk: 'Опитувальник, у якому людина оцінює впевненість (від 0 до 100%) у тому, що не втратить рівноваги під час 16 повсякденних видів діяльності.',
    en: 'A questionnaire in which the person rates their confidence (0–100%) in not losing their balance during 16 everyday activities.',
  },
  'Prosthetic Mobility Questionnaire, PMQ 2.0': {
    uk: 'Опитувальник самооцінки мобільності з протезом для осіб з ампутацією нижньої кінцівки: 12 пунктів із п’ятирівневою шкалою відповідей, валідований за моделлю Раша.',
    en: 'A self-report measure of prosthetic mobility for people with lower limb amputation: 12 items with a five-level response format, validated using Rasch analysis.',
  },
  'Prosthetic Limb Users Survey of Mobility, PLUS-M': {
    uk: 'Банк питань для самооцінки мобільності дорослих з ампутацією нижньої кінцівки, побудований на основі теорії відповіді на завдання (IRT); короткі форми містять 7 або 12 питань, результат подають у T-балах.',
    en: 'An item bank for self-reported mobility in adults with lower limb amputation, developed using item response theory (IRT); the short forms contain 7 or 12 items, and results are reported as T-scores.',
  },
  'Prosthesis Evaluation Questionnaire, PEQ': {
    uk: 'Опитувальник для оцінювання протеза нижньої кінцівки та пов’язаної з ним якості життя: дев’ять шкал (зокрема, корисність, стан залишкової кінцівки, зовнішній вигляд) з відповідями на візуальних аналогових шкалах.',
    en: 'A questionnaire assessing lower limb prostheses and prosthesis-related quality of life: nine scales (including utility, residual limb health and appearance) answered on visual analogue scales.',
  },
  'Orthotics and Prosthetics Users’ Survey, OPUS': {
    uk: 'Набір опитувальників для користувачів ортезів і протезів: функціональний стан, якість життя, пов’язана зі здоров’ям, задоволеність пристроями та послугами.',
    en: 'A set of questionnaires for orthosis and prosthesis users covering functional status, health-related quality of life, and satisfaction with devices and services.',
  },
  'Trinity Amputation and Prosthesis Experience Scales, TAPES': {
    uk: 'Шкали для оцінювання психосоціальної адаптації до ампутації, обмеження активності та задоволеності протезом.',
    en: 'Scales assessing psychosocial adjustment to amputation, activity restriction and satisfaction with the prosthesis.',
  },
  'Patient-Reported Outcomes Measurement Information System, PROMIS': {
    uk: 'Система стандартизованих банків питань для вимірювання результатів, повідомлених пацієнтом (фізична функція, біль, втома, психічне здоров’я тощо); бали нормовано до T-шкали із середнім 50 і стандартним відхиленням 10.',
    en: 'A system of standardised item banks for patient-reported outcomes (physical function, pain, fatigue, mental health and others); scores are normalised to a T-score metric with a mean of 50 and a standard deviation of 10.',
  },
  'Limb Deformity–Scoliosis Research Society score, LD-SRS': {
    uk: 'Опитувальник якості життя для пацієнтів із деформаціями кінцівок, адаптований з опитувальника SRS-30 для сколіозу; домени — функція й активність, біль, психічне здоров’я, самосприйняття й зовнішній вигляд.',
    en: 'A quality-of-life questionnaire for patients with limb deformity, adapted from the SRS-30 scoliosis instrument; its domains are function/activity, pain, mental health and self-image/appearance.',
  },
  'Visual Analogue Scale, VAS': {
    uk: 'Шкала у вигляді відрізка (зазвичай 100 мм), на якому пацієнт позначає інтенсивність болю між «немає болю» та «найсильніший біль, який можна уявити»; результат подають у міліметрах (0–100) або в перерахунку на 0–10.',
    en: 'A scale in the form of a line (usually 100 mm) on which the patient marks pain intensity between ‘no pain’ and ‘worst pain imaginable’; the result is reported in millimetres (0–100) or rescaled to 0–10.',
  },
  'Roland–Morris Disability Questionnaire, RMDQ': {
    uk: 'Опитувальник із 24 тверджень про обмеження повсякденної діяльності через біль у спині, на які відповідають «так» або «ні»; сума — від 0 до 24 балів, більший бал означає більші обмеження.',
    en: 'A questionnaire of 24 yes/no statements about limitations in daily activities due to back pain; the total ranges from 0 to 24, with higher scores indicating greater disability.',
  },
  'Oswestry Disability Index, ODI': {
    uk: 'Опитувальник із 10 розділів про інтенсивність болю та обмеження повсякденної діяльності через біль у спині; результат подають у відсотках від 0 до 100, більший відсоток означає більші обмеження.',
    en: 'A questionnaire with 10 sections on pain intensity and limitations in daily activities due to back pain; the result is expressed as a percentage from 0 to 100, with higher values indicating greater disability.',
  },
};

// Синоніми: інший запис того самого терміна → ключ у GLOSSARY.
const ALIASES: Record<string, string> = {
  'bone-anchored prosthesis': 'bone-anchored prosthesis, BAP',
};

export function glossaryDef(en: string, lang: 'uk' | 'en'): string | undefined {
  const entry = GLOSSARY[en] ?? GLOSSARY[ALIASES[en] ?? ''];
  return entry?.[lang];
}
