// The house: six rooms (top-level categories) and what stands in each of them.
// Seeded once by convex/seed.ts; afterwards everything is edited in Admin → Catégories.

type Node = { name: string; nameAr: string; slug: string; icon: string; description: string; descriptionAr: string };
export type Room = Node & { children: Node[] };

export const ROOMS: Room[] = [
  {
    name: "Cuisine", nameAr: "المطبخ", slug: "cuisine", icon: "refrigerator",
    description: "Le froid, la cuisson et le lavage de la vaisselle : les gros appareils de la cuisine, du mini-bar de 44 litres au four encastrable.",
    descriptionAr: "التبريد والطهي وغسل الأواني: الأجهزة الكبيرة للمطبخ، من الميني بار إلى الفرن المدمج.",
    children: [
      { name: "Réfrigérateurs", nameAr: "ثلاجات", slug: "refrigerateurs", icon: "refrigerator", description: "Réfrigérateurs deux portes, combinés et mini-bars. Regardez d'abord le volume en litres, puis la largeur de l'emplacement et le sens d'ouverture de la porte.", descriptionAr: "ثلاجات ببابين وكومبيني وميني بار. ابدأ بالسعة باللتر، ثم عرض المكان المخصص واتجاه فتح الباب." },
      { name: "Congélateurs", nameAr: "مجمدات", slug: "congelateurs", icon: "snowflake", description: "Congélateurs coffre pour garder viande, pain et plats préparés. Le volume et la place au sol décident du modèle.", descriptionAr: "مجمدات صندوقية لحفظ اللحوم والخبز والأطباق الجاهزة. السعة والمساحة المتوفرة تحددان الموديل المناسب." },
      { name: "Lave-vaisselle", nameAr: "غسالات الأواني", slug: "lave-vaisselle", icon: "utensils", description: "Lave-vaisselle compacts de 6 couverts et modèles de 12 ou 13 couverts. Comptez un couvert par assiette, verre et jeu de couverts utilisés.", descriptionAr: "غسالات أواني مدمجة لـ 6 أطقم وموديلات لـ 12 أو 13 طقماً، حسب عدد أفراد الأسرة." },
      { name: "Fours", nameAr: "أفران", slug: "fours", icon: "cooking-pot", description: "Fours encastrables et fours à poser de 45 à 70 litres. Pour un encastrable, mesurez la niche avant de commander.", descriptionAr: "أفران مدمجة وأفران طاولة من 45 إلى 70 لتراً. بالنسبة للفرن المدمج، قِس مكان التركيب قبل الطلب." },
      { name: "Plaques de cuisson", nameAr: "صفائح الطهي", slug: "plaques-de-cuisson", icon: "flame", description: "Plaques à gaz encastrables de 4 ou 5 feux et réchauds électriques d'appoint. Vérifiez la découpe du plan de travail.", descriptionAr: "صفائح غاز مدمجة بـ 4 أو 5 عيون ومواقد كهربائية صغيرة. تحقق من مقاس فتحة سطح المطبخ." },
      { name: "Micro-ondes", nameAr: "ميكروويف", slug: "micro-ondes", icon: "microwave", description: "Micro-ondes pour réchauffer, décongeler et griller. Le volume en litres indique la taille des plats qui y entrent.", descriptionAr: "ميكروويف للتسخين وإذابة التجميد والشواء. السعة باللتر تبين حجم الأطباق المناسبة." },
      { name: "Distributeurs d'eau", nameAr: "موزعات الماء", slug: "distributeurs-eau", icon: "droplets", description: "Fontaines à eau chaude, normale et froide pour la maison ou le bureau.", descriptionAr: "موزعات ماء ساخن وعادي وبارد للمنزل أو المكتب." },
    ],
  },
  {
    name: "Plan de travail", nameAr: "ركن التحضير", slug: "plan-de-travail", icon: "blend",
    description: "Pétrir le pain, mixer, moudre les épices, presser les oranges, faire le café : les appareils qui restent à portée de main.",
    descriptionAr: "عجن الخبز، الخلط، طحن التوابل، عصر البرتقال وتحضير القهوة: الأجهزة التي تبقى في متناول اليد.",
    children: [
      { name: "Pétrins et robots", nameAr: "عجانات وروبوتات", slug: "petrins-robots", icon: "cooking-pot", description: "Pétrins et robots pâtissiers de 7 à 12 litres pour le pain, le msemen et la pâtisserie. Plus vous pétrissez, plus la puissance et le bol comptent.", descriptionAr: "عجانات من 7 إلى 12 لتراً للخبز والمسمن والحلويات. كلما زادت كمية العجين، زادت أهمية القوة وحجم الوعاء." },
      { name: "Blenders et mixeurs", nameAr: "خلاطات", slug: "blenders-mixeurs", icon: "blend", description: "Blenders avec moulin, mixeurs plongeants, hachoirs et batteurs pour les jus, les soupes et les sauces.", descriptionAr: "خلاطات مع مطحنة، خلاطات يدوية، مفارم ومضارب للعصائر والحساء والصلصات." },
      { name: "Grills et paninis", nameAr: "شوايات وبانيني", slug: "grills-panini", icon: "utensils", description: "Grills panini, appareils à sandwichs et planches électriques à revêtement antiadhésif.", descriptionAr: "شوايات بانيني وأجهزة السندويتش وصفائح شواء كهربائية غير لاصقة." },
      { name: "Friteuses sans huile", nameAr: "قلايات هوائية", slug: "friteuses-sans-huile", icon: "wind", description: "Air fryers de 6 à 10 litres : frites, poulet et légumes croustillants avec très peu d'huile.", descriptionAr: "قلايات هوائية من 6 إلى 10 لترات: بطاطس ودجاج وخضر مقرمشة بالقليل من الزيت." },
      { name: "Machines à café", nameAr: "آلات القهوة", slug: "machines-a-cafe", icon: "coffee", description: "Machines espresso, modèles multi-capsules et cafetières à filtre.", descriptionAr: "آلات إسبريسو وموديلات متعددة الكبسولات وآلات القهوة بالفلتر." },
      { name: "Moulins à épices", nameAr: "مطاحن التوابل", slug: "moulins-epices", icon: "zap", description: "Moulins électriques en inox de 100 g à 2,5 kg pour les épices, le café et les grains.", descriptionAr: "مطاحن كهربائية من الإينوكس من 100 غرام إلى 2.5 كيلو للتوابل والقهوة والحبوب." },
      { name: "Presse-agrumes", nameAr: "عصارات الحمضيات", slug: "presse-agrumes", icon: "citrus", description: "Presse-agrumes électriques à levier pour le jus d'orange du matin.", descriptionAr: "عصارات كهربائية بذراع لعصير البرتقال كل صباح." },
      { name: "Cocottes et poêles", nameAr: "طناجر ومقالي", slug: "cocottes-poeles", icon: "cooking-pot", description: "Cocottes sous pression et poêles en revêtement granit.", descriptionAr: "طناجر الضغط ومقالي بطلاء الغرانيت." },
      { name: "Machines à pâtes", nameAr: "آلات المعكرونة", slug: "machines-a-pates", icon: "utensils", description: "Laminoirs manuels en inox pour tagliatelles, lasagnes et feuilles de pâte.", descriptionAr: "آلات يدوية من الإينوكس لتحضير المعكرونة ورقائق العجين." },
    ],
  },
  {
    name: "Buanderie", nameAr: "ركن الغسيل", slug: "buanderie", icon: "washing-machine",
    description: "Laver, repasser, aspirer. Des petites machines semi-automatiques de 2,5 kg aux lave-linge automatiques de 12 kg.",
    descriptionAr: "الغسيل والكي والتنظيف. من الغسالات الصغيرة نصف الأوتوماتيكية إلى الغسالات الأوتوماتيكية بسعة 12 كيلو.",
    children: [
      { name: "Machines à laver automatiques", nameAr: "غسالات أوتوماتيكية", slug: "machines-a-laver", icon: "washing-machine", description: "Lave-linge à hublot et à chargement par le haut. Comptez environ 7 à 8 kg pour un couple, 9 à 12 kg pour une famille.", descriptionAr: "غسالات بفتحة أمامية أو علوية. حوالي 7 إلى 8 كيلو لشخصين، و9 إلى 12 كيلو للعائلة." },
      { name: "Machines semi-automatiques", nameAr: "غسالات نصف أوتوماتيكية", slug: "machines-semi-automatiques", icon: "washing-machine", description: "Machines à double bac, lavage d'un côté et essorage de l'autre. Pratiques quand la pression d'eau est faible.", descriptionAr: "غسالات بحوضين: الغسيل في جهة والعصر في الأخرى. عملية عندما يكون ضغط الماء ضعيفاً." },
      { name: "Aspirateurs", nameAr: "مكانس كهربائية", slug: "aspirateurs", icon: "wind", description: "Aspirateurs balais, avec ou sans fil, pour les sols, les tapis et les canapés.", descriptionAr: "مكانس عمودية، بسلك أو بدون سلك، للأرضيات والزرابي والصالونات." },
      { name: "Fers à repasser", nameAr: "مكاوي", slug: "fers-a-repasser", icon: "zap", description: "Fers à vapeur pour le linge de tous les jours.", descriptionAr: "مكاوي بخارية لملابس كل يوم." },
    ],
  },
  {
    name: "Salon", nameAr: "الصالون", slug: "salon", icon: "tv",
    description: "L'écran au mur, un ventilateur l'été, un radiateur l'hiver : de quoi rester au salon toute l'année.",
    descriptionAr: "شاشة على الحائط، مروحة في الصيف ومدفأة في الشتاء: صالون مريح طوال السنة.",
    children: [
      { name: "Téléviseurs", nameAr: "تلفازات", slug: "televiseurs", icon: "tv", description: "Smart TV de 32, 43 et 50 pouces, en HD, Full HD ou 4K. Pour un 50 pouces, prévoyez environ deux mètres de recul.", descriptionAr: "تلفازات ذكية 32 و43 و50 بوصة بدقة HD أو Full HD أو 4K. بالنسبة لـ 50 بوصة، اترك مسافة مترين تقريباً." },
      { name: "Ventilateurs", nameAr: "مراوح", slug: "ventilateurs", icon: "fan", description: "Ventilateurs sur pied, de sol et muraux, et rafraîchisseurs d'air à réservoir d'eau.", descriptionAr: "مراوح عمودية وأرضية وحائطية، ومبردات هواء بخزان ماء." },
      { name: "Chauffages", nameAr: "مدافئ", slug: "chauffages", icon: "heater", description: "Radiateurs à bain d'huile pour chauffer longtemps, chauffages quartz pour une chaleur immédiate.", descriptionAr: "مدافئ زيتية لتدفئة طويلة ومدافئ كوارتز لحرارة فورية." },
    ],
  },
  {
    name: "Chambre", nameAr: "غرفة النوم", slug: "chambre", icon: "air-vent",
    description: "Dormir au frais et sans moustiques : climatiseurs de 9 000 à 24 000 BTU, modèles portables et pièges électriques.",
    descriptionAr: "نوم هادئ دون حر ولا ناموس: مكيفات من 9000 إلى 24000 وحدة، موديلات متنقلة وصواعق كهربائية.",
    children: [
      { name: "Climatiseurs", nameAr: "مكيفات", slug: "climatiseurs", icon: "air-vent", description: "Splits muraux inverter et climatiseurs portables. Repère simple : 9 000 BTU jusqu'à 15 m², 12 000 jusqu'à 25 m², 18 000 jusqu'à 35 m².", descriptionAr: "مكيفات حائطية إنفرتر ومكيفات متنقلة. تقريباً: 9000 وحدة إلى 15 م²، 12000 إلى 25 م²، 18000 إلى 35 م²." },
      { name: "Anti-moustiques", nameAr: "صواعق الناموس", slug: "anti-moustiques", icon: "zap", description: "Pièges électriques à lumière ultraviolette contre les moustiques et les mouches.", descriptionAr: "صواعق كهربائية بالأشعة فوق البنفسجية ضد الناموس والذباب." },
    ],
  },
  {
    name: "Salle de bain", nameAr: "الحمام", slug: "salle-de-bain", icon: "droplets",
    description: "L'eau chaude au robinet : chauffe-eau instantanés à gaz et ballons électriques de 30 à 50 litres.",
    descriptionAr: "الماء الساخن متى احتجته: سخانات غاز فورية وسخانات كهربائية من 30 إلى 50 لتراً.",
    children: [
      { name: "Chauffe-eau à gaz", nameAr: "سخانات الماء بالغاز", slug: "chauffe-eau-gaz", icon: "flame", description: "Chauffe-eau instantanés de 6 litres par minute. À installer par un professionnel, dans un endroit ventilé avec évacuation des gaz.", descriptionAr: "سخانات فورية 6 لترات في الدقيقة. يجب أن يركبها مختص في مكان مهوى مع تصريف الغازات." },
      { name: "Chauffe-eau électriques", nameAr: "سخانات الماء الكهربائية", slug: "chauffe-eau-electriques", icon: "zap", description: "Ballons électriques de 30, 35 et 50 litres, sans gaz ni évacuation.", descriptionAr: "سخانات كهربائية بسعة 30 و35 و50 لتراً، بدون غاز." },
    ],
  },
];

/** <title> of each page, [French, Arabic]. The store name is appended by the site. Editable in Admin → SEO. */
export const SEO_TITLES: Record<string, [string, string]> = {
  "cuisine": ["Électroménager de cuisine : froid, cuisson, vaisselle", "أجهزة المطبخ: التبريد والطهي وغسل الأواني"],
  "refrigerateurs": ["Réfrigérateurs et mini-bars : prix au Maroc", "ثلاجات وميني بار: الأسعار في المغرب"],
  "congelateurs": ["Congélateurs coffre : prix au Maroc", "مجمدات صندوقية: الأسعار في المغرب"],
  "lave-vaisselle": ["Lave-vaisselle 6, 12 et 13 couverts au Maroc", "غسالات الأواني 6 و12 و13 طقماً في المغرب"],
  "fours": ["Fours électriques et encastrables au Maroc", "أفران كهربائية ومدمجة في المغرب"],
  "plaques-de-cuisson": ["Plaques de cuisson à gaz et réchauds au Maroc", "صفائح طهي بالغاز ومواقد كهربائية في المغرب"],
  "micro-ondes": ["Micro-ondes et micro-ondes grill au Maroc", "ميكروويف مع الشواية في المغرب"],
  "distributeurs-eau": ["Distributeurs d'eau chaude et froide au Maroc", "موزعات الماء الساخن والبارد في المغرب"],
  "plan-de-travail": ["Petit électroménager de cuisine au Maroc", "الأجهزة الصغيرة للمطبخ في المغرب"],
  "petrins-robots": ["Pétrins et robots pâtissiers : prix au Maroc", "عجانات كهربائية: الأسعار في المغرب"],
  "blenders-mixeurs": ["Blenders, mixeurs et hachoirs au Maroc", "خلاطات ومفارم كهربائية في المغرب"],
  "grills-panini": ["Grills panini et appareils à sandwichs au Maroc", "شوايات بانيني وأجهزة السندويتش في المغرب"],
  "friteuses-sans-huile": ["Air fryers, friteuses sans huile au Maroc", "قلايات هوائية بدون زيت في المغرب"],
  "machines-a-cafe": ["Machines à café et cafetières au Maroc", "آلات القهوة والإسبريسو في المغرب"],
  "moulins-epices": ["Moulins à épices et à grains au Maroc", "مطاحن التوابل والحبوب في المغرب"],
  "presse-agrumes": ["Presse-agrumes électriques au Maroc", "عصارات البرتقال الكهربائية في المغرب"],
  "cocottes-poeles": ["Cocottes-minute et poêles granit au Maroc", "طناجر الضغط ومقالي الغرانيت في المغرب"],
  "machines-a-pates": ["Machines à pâtes manuelles au Maroc", "آلات المعكرونة اليدوية في المغرب"],
  "buanderie": ["Machines à laver, aspirateurs et fers au Maroc", "غسالات ومكانس ومكاوي في المغرب"],
  "machines-a-laver": ["Machines à laver automatiques : prix au Maroc", "غسالات أوتوماتيكية: الأسعار في المغرب"],
  "machines-semi-automatiques": ["Machines à laver semi-automatiques au Maroc", "غسالات نصف أوتوماتيكية في المغرب"],
  "aspirateurs": ["Aspirateurs balais avec ou sans fil au Maroc", "مكانس كهربائية عمودية في المغرب"],
  "fers-a-repasser": ["Fers à repasser vapeur au Maroc", "مكاوي بخارية في المغرب"],
  "salon": ["Téléviseurs, ventilateurs et chauffages au Maroc", "تلفازات ومراوح ومدافئ في المغرب"],
  "televiseurs": ["Smart TV 32, 43 et 50 pouces : prix au Maroc", "تلفازات ذكية 32 و43 و50 بوصة في المغرب"],
  "ventilateurs": ["Ventilateurs et air coolers : prix au Maroc", "مراوح ومبردات هواء في المغرب"],
  "chauffages": ["Chauffages électriques et bain d'huile au Maroc", "مدافئ كهربائية وزيتية في المغرب"],
  "chambre": ["Climatiseurs et anti-moustiques pour la chambre", "مكيفات وصواعق الناموس لغرفة النوم"],
  "climatiseurs": ["Climatiseurs inverter et portables : prix au Maroc", "مكيفات إنفرتر ومتنقلة: الأسعار في المغرب"],
  "anti-moustiques": ["Appareils anti-moustiques électriques au Maroc", "صواعق الناموس الكهربائية في المغرب"],
  "salle-de-bain": ["Chauffe-eau à gaz et électriques au Maroc", "سخانات الماء بالغاز والكهرباء في المغرب"],
  "chauffe-eau-gaz": ["Chauffe-eau à gaz 6 litres : prix au Maroc", "سخانات الماء بالغاز 6 لترات في المغرب"],
  "chauffe-eau-electriques": ["Chauffe-eau électriques 30, 35 et 50 L au Maroc", "سخانات كهربائية 30 و35 و50 لتراً في المغرب"],
};

// Electro Darna's categories are broad ("Gros Electromenager"), so the product name decides. First match wins.
export const NAME_RULES: [RegExp, string][] = [
  [/chauffe[- ]?(?:eau|bain).*(?:[ée]lectrique)/i, "chauffe-eau-electriques"],
  [/chauffe[- ]?(?:eau|bain)/i, "chauffe-eau-gaz"],
  [/^\s*fours?\b/i, "fours"],
  [/distributeur d.eau|fontaine [àa] eau/i, "distributeurs-eau"],
  [/glaci[èe]re/i, "cuisine"],
  [/lave[- ]?vaisselle/i, "lave-vaisselle"],
  [/cong[ée]lateur/i, "congelateurs"],
  [/r[ée]frig[ée]rateur|frigo|mini[- ]?bar|no[- ]?frost/i, "refrigerateurs"],
  [/semi[- ]automatique/i, "machines-semi-automatiques"],
  [/machine [àa] laver|lave[- ]linge|s[ée]che[- ]linge|\bmal\b/i, "machines-a-laver"],
  [/p[ée]trin|robot p[âa]tissier/i, "petrins-robots"],
  [/micro[- ]?ondes?/i, "micro-ondes"],
  [/air ?fryer|friteuse/i, "friteuses-sans-huile"],
  [/panini|\bgrill\b|planche [ée]lectrique|sandwich/i, "grills-panini"],
  [/machine [àa] caf[ée]|cafeti[èe]re|espresso/i, "machines-a-cafe"],
  [/blender|mixeur|hachoir|moulinette|batteur/i, "blenders-mixeurs"],
  [/\bmoulin\b/i, "moulins-epices"],
  [/presse[- ]agrumes/i, "presse-agrumes"],
  [/machine [àa] p[âa]tes/i, "machines-a-pates"],
  [/cocotte|\bpo[êe]le 2\d|\bpo[êe]le\b.*cm/i, "cocottes-poeles"],
  [/fer [àa] repasser/i, "fers-a-repasser"],
  [/aspirateur/i, "aspirateurs"],
  [/insecticide|moustique|insectifuge/i, "anti-moustiques"],
  [/ventilateur|air ?cooler/i, "ventilateurs"],
  [/climatiseur|\bsplit\b|\bbtu\b|\binverter\b|artcool/i, "climatiseurs"],
  [/chauffage|radiateur|convecteur/i, "chauffages"],
  [/plaque de cuisson|r[ée]chaud|\bfeux\b/i, "plaques-de-cuisson"],
  [/\bfours?\b/i, "fours"],
  [/t[ée]l[ée]vis|\btv\b|pouces/i, "televiseurs"],
];

/** Where a product goes when its name says nothing. */
export const CATEGORY_ALIASES: Record<string, string> = {
  televisions: "televiseurs",
  "four-cuisson": "fours",
  congelateur: "congelateurs",
  climatisation: "climatiseurs",
  chauffage: "chauffages",
  "chauffe-eau": "chauffe-eau-gaz",
  "gros-electromenager": "cuisine",
  "petit-electromenager": "plan-de-travail",
};

export const matchCategorySlug = (name: string) => NAME_RULES.find(([re]) => re.test(name))?.[1];

/**
 * Source slugs shown in the lit windows of the home page (two per room), because their photo is a clean
 * cut-out on white. Imported as "mis en avant"; change them anytime in Admin → Produits.
 */
export const WINDOW_SLUGS = new Set<string>([
  "rfrigrateur-gnial-2-portes-138-litres-grf-240dhs-silver-classe-a",
  "four-lectrique-encastrable-venezia-inox-digital-multifonction-avec-ventilateur",
  "bomann-robot-ptrin-rouge-bomann-allemand-1000w",
  "presse-agrumes-general-je-630f-85w",
  "samsung-mal-ww80t3040bsmf-8kg-1400t-silver-samsung",
  "aspirateur-balai-sans-fil-brosse-lectrique-avec-lumire-led",
  "xiaomi-tv-a-32-2026-google-tv",
  "radiateur-bain-dhuile-daiko-thermova-wifi-11-lments-2500w-cbhr1150ewdk",
  "climatiseur-split-mural-smart-wifi-inverter-24000-btu",
  "climatiseur-portable-smart-9000-btu-4-en-1-froid-chauffage",
  "chauffe-eau-lectrique-bosch-cbe50-50l-vertical-1500w",
  "chauffe-eau-gaz-siera-6-litres-blanc",
]);
