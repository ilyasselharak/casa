// The house: six departments (top-level categories), named the way people search for them, and what stands in each.
// Seeded once by convex/seed.ts; afterwards everything is edited in Admin → Catégories.

type Node = { name: string; nameAr: string; slug: string; icon: string; description: string; descriptionAr: string };
export type Room = Node & { children: Node[] };

export const ROOMS: Room[] = [
  {
    name: "Gros électroménager", nameAr: "الأجهزة الكبيرة", slug: "gros-electromenager", icon: "refrigerator",
    description: "Réfrigérateurs, congélateurs, fours, plaques, lave-vaisselle : les appareils qui équipent une cuisine pour des années. Mesurez l'emplacement avant de choisir.",
    descriptionAr: "ثلاجات ومجمدات وأفران وصفائح طهي وغسالات أواني: الأجهزة التي تجهز المطبخ لسنوات. قِس المكان قبل الاختيار.",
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
    name: "Petit électroménager", nameAr: "الأجهزة الصغيرة", slug: "petit-electromenager", icon: "blend",
    description: "Pétrins, blenders, air fryers, grills, moulins et machines à café : les appareils qui servent tous les jours sur le plan de travail.",
    descriptionAr: "عجانات وخلاطات وقلايات هوائية وشوايات ومطاحن وآلات قهوة: الأجهزة التي تستعمل كل يوم في المطبخ.",
    children: [
      { name: "Pétrins et robots", nameAr: "عجانات وروبوتات", slug: "petrins-robots", icon: "cooking-pot", description: "Pétrins et robots pâtissiers de 7 à 12 litres pour le pain, le msemen et la pâtisserie. Plus vous pétrissez, plus la puissance et le bol comptent.", descriptionAr: "عجانات من 7 إلى 12 لتراً للخبز والمسمن والحلويات. كلما زادت كمية العجين، زادت أهمية القوة وحجم الوعاء." },
      { name: "Blenders et mixeurs", nameAr: "خلاطات", slug: "blenders-mixeurs", icon: "blend", description: "Blenders avec moulin, mixeurs plongeants, hachoirs et batteurs pour les jus, les soupes et les sauces.", descriptionAr: "خلاطات مع مطحنة، خلاطات يدوية، مفارم ومضارب للعصائر والحساء والصلصات." },
      { name: "Friteuses sans huile", nameAr: "قلايات هوائية", slug: "friteuses-sans-huile", icon: "wind", description: "Air fryers de 6 à 10 litres : frites, poulet et légumes croustillants avec très peu d'huile.", descriptionAr: "قلايات هوائية من 6 إلى 10 لترات: بطاطس ودجاج وخضر مقرمشة بالقليل من الزيت." },
      { name: "Grills et paninis", nameAr: "شوايات وبانيني", slug: "grills-panini", icon: "utensils", description: "Grills panini, appareils à sandwichs et planches électriques à revêtement antiadhésif.", descriptionAr: "شوايات بانيني وأجهزة السندويتش وصفائح شواء كهربائية غير لاصقة." },
      { name: "Machines à café", nameAr: "آلات القهوة", slug: "machines-a-cafe", icon: "coffee", description: "Machines espresso, modèles multi-capsules et cafetières à filtre.", descriptionAr: "آلات إسبريسو وموديلات متعددة الكبسولات وآلات القهوة بالفلتر." },
      { name: "Moulins à épices", nameAr: "مطاحن التوابل", slug: "moulins-epices", icon: "zap", description: "Moulins électriques en inox de 100 g à 2,5 kg pour les épices, le café et les grains.", descriptionAr: "مطاحن كهربائية من الإينوكس من 100 غرام إلى 2.5 كيلو للتوابل والقهوة والحبوب." },
      { name: "Presse-agrumes", nameAr: "عصارات الحمضيات", slug: "presse-agrumes", icon: "citrus", description: "Presse-agrumes électriques à levier pour le jus d'orange du matin.", descriptionAr: "عصارات كهربائية بذراع لعصير البرتقال كل صباح." },
      { name: "Cocottes et poêles", nameAr: "طناجر ومقالي", slug: "cocottes-poeles", icon: "cooking-pot", description: "Cocottes sous pression et poêles en revêtement granit.", descriptionAr: "طناجر الضغط ومقالي بطلاء الغرانيت." },
      { name: "Machines à pâtes", nameAr: "آلات المعكرونة", slug: "machines-a-pates", icon: "utensils", description: "Laminoirs manuels en inox pour tagliatelles, lasagnes et feuilles de pâte.", descriptionAr: "آلات يدوية من الإينوكس لتحضير المعكرونة ورقائق العجين." },
    ],
  },
  {
    name: "Lavage et entretien", nameAr: "الغسيل والتنظيف", slug: "lavage-entretien", icon: "washing-machine",
    description: "Machines à laver automatiques et semi-automatiques de 2,5 à 12 kg, aspirateurs, fers à repasser et pièges à moustiques.",
    descriptionAr: "غسالات أوتوماتيكية ونصف أوتوماتيكية من 2.5 إلى 12 كيلو، مكانس كهربائية ومكاوي وصواعق الناموس.",
    children: [
      { name: "Machines à laver automatiques", nameAr: "غسالات أوتوماتيكية", slug: "machines-a-laver", icon: "washing-machine", description: "Lave-linge à hublot et à chargement par le haut. Comptez environ 7 à 8 kg pour un couple, 9 à 12 kg pour une famille.", descriptionAr: "غسالات بفتحة أمامية أو علوية. حوالي 7 إلى 8 كيلو لشخصين، و9 إلى 12 كيلو للعائلة." },
      { name: "Machines semi-automatiques", nameAr: "غسالات نصف أوتوماتيكية", slug: "machines-semi-automatiques", icon: "washing-machine", description: "Machines à double bac, lavage d'un côté et essorage de l'autre. Pratiques quand la pression d'eau est faible.", descriptionAr: "غسالات بحوضين: الغسيل في جهة والعصر في الأخرى. عملية عندما يكون ضغط الماء ضعيفاً." },
      { name: "Aspirateurs", nameAr: "مكانس كهربائية", slug: "aspirateurs", icon: "wind", description: "Aspirateurs balais, avec ou sans fil, pour les sols, les tapis et les canapés.", descriptionAr: "مكانس عمودية، بسلك أو بدون سلك، للأرضيات والزرابي والصالونات." },
      { name: "Fers à repasser", nameAr: "مكاوي", slug: "fers-a-repasser", icon: "zap", description: "Fers à vapeur pour le linge de tous les jours.", descriptionAr: "مكاوي بخارية لملابس كل يوم." },
      { name: "Anti-moustiques", nameAr: "صواعق الناموس", slug: "anti-moustiques", icon: "zap", description: "Pièges électriques à lumière ultraviolette contre les moustiques et les mouches.", descriptionAr: "صواعق كهربائية بالأشعة فوق البنفسجية ضد الناموس والذباب." },
    ],
  },
  {
    name: "Téléviseurs", nameAr: "تلفازات", slug: "televiseurs", icon: "tv",
    description: "Smart TV de 32, 43 et 50 pouces, en HD, Full HD ou 4K. Choisissez la taille selon la distance entre le canapé et l'écran.",
    descriptionAr: "تلفازات ذكية 32 و43 و50 بوصة بدقة HD أو Full HD أو 4K. اختر المقاس حسب المسافة بين الكنبة والشاشة.",
    children: [
      { name: "TV 32 pouces", nameAr: "تلفاز 32 بوصة", slug: "tv-32-pouces", icon: "tv", description: "Smart TV de 32 pouces (80 cm) pour une chambre, une cuisine ou un petit salon. Recul conseillé : environ 1,20 à 2 mètres.", descriptionAr: "تلفازات ذكية 32 بوصة (80 سم) لغرفة النوم أو المطبخ أو صالون صغير. المسافة المناسبة: من 1.20 إلى مترين تقريباً." },
      { name: "TV 43 pouces", nameAr: "تلفاز 43 بوصة", slug: "tv-43-pouces", icon: "tv", description: "Smart TV de 43 pouces (108 cm) en Full HD sous Google TV, la taille intermédiaire pour un salon courant.", descriptionAr: "تلفازات ذكية 43 بوصة (108 سم) بدقة Full HD ونظام Google TV، المقاس المتوسط لصالون عادي." },
      { name: "TV 50 pouces", nameAr: "تلفاز 50 بوصة", slug: "tv-50-pouces", icon: "tv", description: "Smart TV 4K de 50 pouces (127 cm), LED ou QLED, pour le grand salon. Recul conseillé : environ deux mètres.", descriptionAr: "تلفازات ذكية 4K مقاس 50 بوصة (127 سم)، LED أو QLED، للصالون الكبير. المسافة المناسبة: مترين تقريباً." },
    ],
  },
  {
    name: "Climatisation et chauffage", nameAr: "التكييف والتدفئة", slug: "climatisation-chauffage", icon: "air-vent",
    description: "Climatiseurs de 9 000 à 24 000 BTU, ventilateurs, rafraîchisseurs d'air et chauffages : la bonne température été comme hiver.",
    descriptionAr: "مكيفات من 9000 إلى 24000 وحدة ومراوح ومبردات هواء ومدافئ: الحرارة المناسبة صيفاً وشتاءً.",
    children: [
      { name: "Climatiseurs", nameAr: "مكيفات", slug: "climatiseurs", icon: "air-vent", description: "Splits muraux inverter et climatiseurs portables. Repère simple : 9 000 BTU jusqu'à 15 m², 12 000 jusqu'à 25 m², 18 000 jusqu'à 35 m².", descriptionAr: "مكيفات حائطية إنفرتر ومكيفات متنقلة. تقريباً: 9000 وحدة إلى 15 م²، 12000 إلى 25 م²، 18000 إلى 35 م²." },
      { name: "Ventilateurs", nameAr: "مراوح", slug: "ventilateurs", icon: "fan", description: "Ventilateurs sur pied, de sol, muraux et brumisateurs. Le diamètre et le nombre de vitesses font la différence dans une grande pièce.", descriptionAr: "مراوح عمودية وأرضية وحائطية ومراوح رذاذ. القطر وعدد السرعات يحدثان الفرق في الغرف الكبيرة." },
      { name: "Rafraîchisseurs d'air", nameAr: "مبردات الهواء", slug: "rafraichisseurs-air", icon: "fan", description: "Air coolers à réservoir d'eau, de 20 à 50 litres, avec télécommande. Ils se branchent sur une simple prise, sans installation.", descriptionAr: "مبردات هواء بخزان ماء من 20 إلى 50 لتراً مع جهاز تحكم. تعمل بقابس عادي بدون تركيب." },
      { name: "Chauffages", nameAr: "مدافئ", slug: "chauffages", icon: "heater", description: "Radiateurs à bain d'huile pour chauffer longtemps, chauffages quartz pour une chaleur immédiate.", descriptionAr: "مدافئ زيتية لتدفئة طويلة ومدافئ كوارتز لحرارة فورية." },
    ],
  },
  {
    name: "Chauffe-eau", nameAr: "سخانات الماء", slug: "chauffe-eau", icon: "droplets",
    description: "Chauffe-eau instantanés à gaz de 6 litres et ballons électriques de 30 à 50 litres, pour la douche et la cuisine.",
    descriptionAr: "سخانات غاز فورية 6 لترات وسخانات كهربائية من 30 إلى 50 لتراً للدوش والمطبخ.",
    children: [
      { name: "Chauffe-eau à gaz", nameAr: "سخانات الماء بالغاز", slug: "chauffe-eau-gaz", icon: "flame", description: "Chauffe-eau instantanés de 6 litres par minute. À installer par un professionnel, dans un endroit ventilé avec évacuation des gaz.", descriptionAr: "سخانات فورية 6 لترات في الدقيقة. يجب أن يركبها مختص في مكان مهوى مع تصريف الغازات." },
      { name: "Chauffe-eau électriques", nameAr: "سخانات الماء الكهربائية", slug: "chauffe-eau-electriques", icon: "zap", description: "Ballons électriques de 30, 35 et 50 litres, sans gaz ni évacuation.", descriptionAr: "سخانات كهربائية بسعة 30 و35 و50 لتراً، بدون غاز." },
    ],
  },
];

/** <title> of each page, [French, Arabic]. The store name is appended by the site. Editable in Admin → SEO. */
export const SEO_TITLES: Record<string, [string, string]> = {
  "gros-electromenager": ["Gros électroménager : prix au Maroc", "الأجهزة المنزلية الكبيرة: الأسعار في المغرب"],
  "refrigerateurs": ["Réfrigérateurs et mini-bars : prix au Maroc", "ثلاجات وميني بار: الأسعار في المغرب"],
  "congelateurs": ["Congélateurs coffre : prix au Maroc", "مجمدات صندوقية: الأسعار في المغرب"],
  "lave-vaisselle": ["Lave-vaisselle 6, 12 et 13 couverts au Maroc", "غسالات الأواني 6 و12 و13 طقماً في المغرب"],
  "fours": ["Fours électriques et encastrables au Maroc", "أفران كهربائية ومدمجة في المغرب"],
  "plaques-de-cuisson": ["Plaques de cuisson à gaz et réchauds au Maroc", "صفائح طهي بالغاز ومواقد كهربائية في المغرب"],
  "micro-ondes": ["Micro-ondes et micro-ondes grill au Maroc", "ميكروويف مع الشواية في المغرب"],
  "distributeurs-eau": ["Distributeurs d'eau chaude et froide au Maroc", "موزعات الماء الساخن والبارد في المغرب"],
  "petit-electromenager": ["Petit électroménager : prix au Maroc", "الأجهزة المنزلية الصغيرة: الأسعار في المغرب"],
  "petrins-robots": ["Pétrins et robots pâtissiers : prix au Maroc", "عجانات كهربائية: الأسعار في المغرب"],
  "blenders-mixeurs": ["Blenders, mixeurs et hachoirs au Maroc", "خلاطات ومفارم كهربائية في المغرب"],
  "grills-panini": ["Grills panini et appareils à sandwichs au Maroc", "شوايات بانيني وأجهزة السندويتش في المغرب"],
  "friteuses-sans-huile": ["Air fryers, friteuses sans huile au Maroc", "قلايات هوائية بدون زيت في المغرب"],
  "machines-a-cafe": ["Machines à café et cafetières au Maroc", "آلات القهوة والإسبريسو في المغرب"],
  "moulins-epices": ["Moulins à épices et à grains au Maroc", "مطاحن التوابل والحبوب في المغرب"],
  "presse-agrumes": ["Presse-agrumes électriques au Maroc", "عصارات البرتقال الكهربائية في المغرب"],
  "cocottes-poeles": ["Cocottes-minute et poêles granit au Maroc", "طناجر الضغط ومقالي الغرانيت في المغرب"],
  "machines-a-pates": ["Machines à pâtes manuelles au Maroc", "آلات المعكرونة اليدوية في المغرب"],
  "lavage-entretien": ["Machines à laver, aspirateurs et fers au Maroc", "غسالات ومكانس ومكاوي في المغرب"],
  "machines-a-laver": ["Machines à laver automatiques : prix au Maroc", "غسالات أوتوماتيكية: الأسعار في المغرب"],
  "machines-semi-automatiques": ["Machines à laver semi-automatiques au Maroc", "غسالات نصف أوتوماتيكية في المغرب"],
  "aspirateurs": ["Aspirateurs balais avec ou sans fil au Maroc", "مكانس كهربائية عمودية في المغرب"],
  "fers-a-repasser": ["Fers à repasser vapeur au Maroc", "مكاوي بخارية في المغرب"],
  "televiseurs": ["Smart TV 32, 43 et 50 pouces : prix au Maroc", "تلفازات ذكية 32 و43 و50 بوصة في المغرب"],
  "ventilateurs": ["Ventilateurs sur pied et muraux : prix au Maroc", "مراوح عمودية وحائطية: الأسعار في المغرب"],
  "rafraichisseurs-air": ["Rafraîchisseurs d'air (air coolers) au Maroc", "مبردات الهواء بالماء في المغرب"],
  "tv-32-pouces": ["TV 32 pouces Smart : prix au Maroc", "تلفاز 32 بوصة ذكي: الثمن في المغرب"],
  "tv-43-pouces": ["TV 43 pouces Smart : prix au Maroc", "تلفاز 43 بوصة ذكي: الثمن في المغرب"],
  "tv-50-pouces": ["TV 50 pouces 4K : prix au Maroc", "تلفاز 50 بوصة 4K: الثمن في المغرب"],
  "chauffages": ["Chauffages électriques et bain d'huile au Maroc", "مدافئ كهربائية وزيتية في المغرب"],
  "climatisation-chauffage": ["Climatisation, ventilateurs et chauffage au Maroc", "مكيفات ومراوح ومدافئ في المغرب"],
  "climatiseurs": ["Climatiseurs inverter et portables : prix au Maroc", "مكيفات إنفرتر ومتنقلة: الأسعار في المغرب"],
  "anti-moustiques": ["Appareils anti-moustiques électriques au Maroc", "صواعق الناموس الكهربائية في المغرب"],
  "chauffe-eau": ["Chauffe-eau à gaz et électriques au Maroc", "سخانات الماء بالغاز والكهرباء في المغرب"],
  "chauffe-eau-gaz": ["Chauffe-eau à gaz 6 litres : prix au Maroc", "سخانات الماء بالغاز 6 لترات في المغرب"],
  "chauffe-eau-electriques": ["Chauffe-eau électriques 30, 35 et 50 L au Maroc", "سخانات كهربائية 30 و35 و50 لتراً في المغرب"],
};

// Electro Darna's categories are broad ("Gros Electromenager"), so the product name decides. First match wins.
export const NAME_RULES: [RegExp, string][] = [
  [/chauffe[- ]?(?:eau|bain).*(?:[ée]lectrique)/i, "chauffe-eau-electriques"],
  [/chauffe[- ]?(?:eau|bain)/i, "chauffe-eau-gaz"],
  [/^\s*fours?\b/i, "fours"],
  [/distributeur d.eau|fontaine [àa] eau/i, "distributeurs-eau"],
  [/glaci[èe]re/i, "gros-electromenager"],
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
  [/air ?cooler|rafra[îi]chisseur/i, "rafraichisseurs-air"],
  [/ventilateur/i, "ventilateurs"],
  [/climatiseur|\bsplit\b|\bbtu\b|\binverter\b|artcool/i, "climatiseurs"],
  [/chauffage|radiateur|convecteur/i, "chauffages"],
  [/plaque de cuisson|r[ée]chaud|\bfeux\b/i, "plaques-de-cuisson"],
  [/\bfours?\b/i, "fours"],
  [/\b32\b.*(?:pouces|tv)|\btv\b.*\b32\b|32\s*["″]/i, "tv-32-pouces"],
  [/\b43\b.*(?:pouces|tv)|\btv\b.*\b43\b|43\s*["″]/i, "tv-43-pouces"],
  [/\b50\b.*(?:pouces|tv)|\btv\b.*\b50\b|50\s*["″]/i, "tv-50-pouces"],
  [/t[ée]l[ée]vis|\btv\b|pouces/i, "televiseurs"],
];

/** Where a product goes when its name says nothing. */
export const CATEGORY_ALIASES: Record<string, string> = {
  televisions: "televiseurs",
  "four-cuisson": "fours",
  congelateur: "congelateurs",
  climatisation: "climatisation-chauffage",
  chauffage: "chauffages",
};

export const matchCategorySlug = (name: string) => NAME_RULES.find(([re]) => re.test(name))?.[1];

/**
 * Source slugs shown in the lit windows of the home page (two per department), because their photo is a clean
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
  "chauffe-eau-lectrique-bosch-cbe50-50l-vertical-1500w",
  "chauffe-eau-gaz-siera-6-litres-blanc",
]);
