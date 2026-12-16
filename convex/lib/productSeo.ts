// Clean names and summaries for the products cloned from Electro Darna, keyed by the last 6 characters of their
// source id. Facts come from the source sheets only. Applied when cloning (convex/electrodarna.ts); edit later in Admin.
// [French name, Arabic name, French summary, Arabic summary]

export const PRODUCT_SEO: Record<string, [string, string, string, string]> = {
  // Anti-moustiques
  "8ajbta": ["Lampe anti-moustiques électrique General", "صاعق ناموس كهربائي General", "Tue-mouches et moustiques électronique, compact, pour une chambre, une cuisine ou une terrasse jusqu'à 18 m²", "صاعق إلكتروني صغير ضد الناموس والذباب لغرفة أو مطبخ أو شرفة إلى 18 م²"],
  "8akkr1": ["Destructeur d'insectes UV General 2 x 15 W", "صاعق حشرات بالأشعة فوق البنفسجية General 2×15 واط", "Deux lampes ultraviolettes de 15 W contre les mouches et les moustiques, pour une surface jusqu'à 90 m²", "مصباحان بالأشعة فوق البنفسجية 15 واط ضد الذباب والناموس لمساحة إلى 90 م²"],
  "8akvv1": ["Piège à moustiques électrique General compact", "مصيدة ناموس كهربائية صغيرة General", "Petit piège électronique contre les moustiques et les mouches, à brancher dans une chambre ou une cuisine jusqu'à 18 m²", "مصيدة إلكترونية صغيرة ضد الناموس والذباب لغرفة أو مطبخ إلى 18 م²"],
  // Entretien
  "8akwr4": ["Aspirateur balai sans fil Daiko RABS-7755DK", "مكنسة عمودية بدون سلك Daiko RABS-7755DK", "Aspirateur balai sans fil de 180 W à aspiration cyclonique, avec brosse électrique et lumière LED", "مكنسة عمودية بدون سلك بقوة 180 واط مع فرشاة كهربائية وإضاءة LED"],
  "89fnyq": ["Aspirateur balai Bowen 4 en 1 16 kPa", "مكنسة عمودية Bowen 4 في 1 بقوة 16 كيلو باسكال", "Aspirateur multifonction 4 en 1, 2 vitesses, aspiration de 16 kPa et réservoir à poussière de 1 litre", "مكنسة 4 في 1 بسرعتين، شفط 16 كيلو باسكال وخزان غبار سعة 1 لتر"],
  "8aamef": ["Aspirateur balai sans fil Prima rechargeable", "مكنسة عمودية بدون سلك Prima قابلة للشحن", "Aspirateur sans sac à technologie cyclonique, batterie lithium-ion 22,2 V rechargeable", "مكنسة بدون كيس بتقنية السيكلون وبطارية ليثيوم 22.2 فولت قابلة للشحن"],
  "89q96s": ["Fer à repasser vapeur General DM-2268B 2200 W", "مكواة بخارية General DM-2268B بقوة 2200 واط", "Fer de 2200 W à sec, vapeur et pulvérisation, pour éliminer les plis rapidement", "مكواة 2200 واط تعمل جافة أو بالبخار أو بالرش لإزالة التجاعيد بسرعة"],
  // Blenders, mixeurs, hachoirs
  "8ag9f4": ["Blender Kenz 2 en 1 350 W 1,25 L", "خلاط Kenz 2 في 1 بقوة 350 واط وسعة 1.25 لتر", "Blender de 350 W avec bol en plastique de 1,25 litre et moulin pour les petites quantités", "خلاط 350 واط بوعاء بلاستيكي 1.25 لتر ومطحنة للكميات الصغيرة"],
  "89s4qs": ["Mixeur plongeant Moulinex DD121110 350 W", "خلاط يدوي Moulinex DD121110 بقوة 350 واط", "Mixeur plongeant blanc de 350 W livré avec un gobelet de 800 ml, pour soupes et purées", "خلاط يدوي أبيض 350 واط مع كوب 800 مل للحساء والهريس"],
  "89eqmj": ["Blender Kenz 3 en 1 2000 W 2 L", "خلاط Kenz 3 في 1 بقوة 2000 واط وسعة 2 لتر", "Blender et moulin de 2000 W, bol de 2 litres et 6 lames en inox pour fruits, légumes et glaçons", "خلاط ومطحنة 2000 واط، وعاء 2 لتر و6 شفرات إينوكس للفواكه والخضر والثلج"],
  "89e440": ["Mixeur plongeant Lamacom 300 W", "خلاط يدوي Lamacom بقوة 300 واط", "Mixeur plongeant à 2 vitesses, anti-éclaboussures, avec récipient de 600 ml", "خلاط يدوي بسرعتين مضاد للرش مع كوب 600 مل"],
  "8a4xrj": ["Moulinette Moulinex 1000 W avec bol", "مفرمة Moulinex بقوة 1000 واط مع وعاء", "Hachoir de 1000 W à 2 lames Powelix en inox et système de vitesses 1-2-3", "مفرمة 1000 واط بشفرتين Powelix من الإينوكس ونظام سرعات 1-2-3"],
  "89jpmg": ["Blender Moulinex LM2410 500 W 1,5 L", "خلاط Moulinex LM2410 بقوة 500 واط وسعة 1.5 لتر", "Blender de 500 W à 2 vitesses avec bol de 1,5 litre, pour les jus et les soupes", "خلاط 500 واط بسرعتين ووعاء 1.5 لتر للعصائر والحساء"],
  "8axwyz": ["Blender Braun PowerBlend 3 JB3150 800 W", "خلاط Braun PowerBlend 3 JB3150 بقوة 800 واط", "Blender de 800 W avec carafe en verre ThermoResist de 1,5 litre, pour boissons chaudes et froides", "خلاط 800 واط بدورق زجاجي مقاوم للحرارة 1.5 لتر للمشروبات الساخنة والباردة"],
  "8a8djc": ["Blender inox Kenz 1500 W 1,5 L", "خلاط إينوكس Kenz بقوة 1500 واط وسعة 1.5 لتر", "Blender de 1500 W, 6 lames en inox, 5 vitesses, fonction glace pilée et moulin à café", "خلاط 1500 واط، 6 شفرات إينوكس، 5 سرعات، تكسير الثلج ومطحنة قهوة"],
  "8ahm6y": ["Blender Cuisimax 1500 W 1,5 L", "خلاط Cuisimax بقوة 1500 واط وسعة 1.5 لتر", "Blender multifonction de 1500 W, bol en verre de 1,5 litre, 8 lames et fonction pulse", "خلاط متعدد الوظائف 1500 واط، وعاء زجاجي 1.5 لتر، 8 شفرات ووظيفة النبض"],
  "8agfkr": ["Blender Venezia 2 en 1 bol incassable 2 L", "خلاط Venezia 2 في 1 بوعاء غير قابل للكسر 2 لتر", "Blender 2 en 1 avec bol incassable de 2 litres, pour jus, soupes et sauces", "خلاط 2 في 1 بوعاء غير قابل للكسر 2 لتر للعصائر والحساء والصلصات"],
  "89s98z": ["Hachoir électrique General 5 L", "مفرمة كهربائية General سعة 5 لترات", "Hachoir multifonction à bol de 5 litres et lames multiples en inox pour viande, légumes et herbes", "مفرمة متعددة الوظائف بوعاء 5 لترات وشفرات إينوكس للحم والخضر والأعشاب"],
  "8a4na8": ["Batteur électrique Prima HM-1560 inox", "مضرب كهربائي Prima HM-1560 إينوكس", "Batteur à main à 5 vitesses, fouets amovibles en inox pour crèmes, pâtes et blancs en neige", "مضرب يدوي بـ 5 سرعات ومضارب إينوكس قابلة للإزالة للكريمة والعجين"],
  "8afx4n": ["Blender Fitco 2 en 1 450 W 1,5 L", "خلاط Fitco 2 في 1 بقوة 450 واط وسعة 1.5 لتر", "Blender de 450 W avec bol de 1,5 litre, broyage de glaçons et interrupteur de sécurité", "خلاط 450 واط بوعاء 1.5 لتر، تكسير الثلج ومفتاح أمان"],
  // Chauffages
  "8j8nbp": ["Chauffage quartz Sonic CEQ-826GSC 800 W", "مدفأة كوارتز Sonic CEQ-826GSC بقوة 800 واط", "Chauffage d'appoint de 800 W à 2 tubes quartz et 2 niveaux de puissance", "مدفأة إضافية 800 واط بأنبوبين كوارتز ومستويين للقوة"],
  "8javac": ["Chauffage quartz Venezia 1200 W 3 tubes", "مدفأة كوارتز Venezia بقوة 1200 واط و3 أنابيب", "Chauffage de 1200 W à 3 tubes quartz commandés séparément, chaleur immédiate par rayonnement", "مدفأة 1200 واط بـ 3 أنابيب كوارتز تشغل كل واحدة على حدة، حرارة فورية"],
  "8kxtgm": ["Radiateur bain d'huile Daiko WiFi 13 éléments", "مدفأة زيتية Daiko واي فاي 13 عنصراً", "Radiateur à bain d'huile Thermova de 2500 W, 13 éléments, connecté en WiFi, noir", "مدفأة زيتية Thermova بقوة 2500 واط، 13 عنصراً، متصلة بالواي فاي، سوداء"],
  "8j8jnc": ["Chauffage d'appoint General 800 W", "مدفأة إضافية General بقوة 800 واط", "Petit chauffage électrique de 800 W avec poignée de transport, pour une petite pièce", "مدفأة كهربائية صغيرة 800 واط بمقبض للحمل لغرفة صغيرة"],
  "8kgtve": ["Chauffage électrique KGLG multidirectionnel", "مدفأة كهربائية KGLG متعددة الاتجاهات", "Chauffage radiant à tubes qui diffuse la chaleur de plusieurs côtés, rouge et doré", "مدفأة بأنابيب تنشر الحرارة من عدة جهات، لون أحمر وذهبي"],
  "8j8jh6": ["Chauffage quartz rotatif Sonic CEQ-1232GSC 1200 W", "مدفأة كوارتز دوارة Sonic CEQ-1232GSC بقوة 1200 واط", "Chauffage rotatif de 1200 W à 3 tubes quartz et 3 niveaux de puissance", "مدفأة دوارة 1200 واط بـ 3 أنابيب كوارتز و3 مستويات للقوة"],
  "8j8kyv": ["Chauffage quartz Sonic CEQ-1254NSC 1200 W", "مدفأة كوارتز Sonic CEQ-1254NSC بقوة 1200 واط", "Chauffage quartz rotatif à 3 puissances : 400, 800 et 1200 W, garanti 1 an", "مدفأة كوارتز دوارة بـ 3 مستويات: 400 و800 و1200 واط، ضمان سنة"],
  "8j8nq5": ["Chauffage quartz Sonic CEQR-1254GSC 1200 W", "مدفأة كوارتز Sonic CEQR-1254GSC بقوة 1200 واط", "Chauffage quartz rotatif de 400, 800 ou 1200 W, avec télécommande, minuterie et arrêt en cas de chute", "مدفأة كوارتز دوارة 400 أو 800 أو 1200 واط مع جهاز تحكم ومؤقت وأمان عند السقوط"],
  "8kwneh": ["Radiateur bain d'huile Daiko WiFi 11 éléments", "مدفأة زيتية Daiko واي فاي 11 عنصراً", "Radiateur à bain d'huile CBHR-1150EWDK, 11 éléments, réglable sur 1000, 1500 ou 2500 W", "مدفأة زيتية CBHR-1150EWDK بـ 11 عنصراً وقوة 1000 أو 1500 أو 2500 واط"],
  // Chauffe-eau
  "8jb98a": ["Chauffe-eau électrique Daiko 35 L CAE-372SDK", "سخان ماء كهربائي Daiko 35 لتراً CAE-372SDK", "Ballon électrique à accumulation de 35 litres, 1500 W, gamme Silver Edition", "سخان كهربائي بخزان 35 لتراً وقوة 1500 واط، سلسلة Silver Edition"],
  "8enn5g": ["Chauffe-eau électrique Bosch CBE50 50 L", "سخان ماء كهربائي Bosch CBE50 سعة 50 لتراً", "Ballon électrique mural vertical de 50 litres, 1500 W, blanc", "سخان كهربائي حائطي عمودي 50 لتراً وقوة 1500 واط، أبيض"],
  "8agefr": ["Chauffe-eau électrique Junkers 30 L", "سخان ماء كهربائي Junkers سعة 30 لتراً", "Ballon électrique de 30 litres du groupe Bosch, blanc, 11,6 kg", "سخان كهربائي 30 لتراً من مجموعة Bosch، أبيض، وزنه 11.6 كغ"],
  "8j8fvs": ["Chauffe-eau électrique Roch 35 L RWH-35L-H", "سخان ماء كهربائي Roch 35 لتراً RWH-35L-H", "Ballon électrique à accumulation de 35 litres, 1500 W, commande mécanique", "سخان كهربائي بخزان 35 لتراً وقوة 1500 واط بتحكم ميكانيكي"],
  "8cx965": ["Chauffe-eau à gaz Daiko 6 L CEG-652EK", "سخان ماء بالغاز Daiko 6 لترات CEG-652EK", "Chauffe-eau automatique de 6 litres par minute, allumage électrique, gaz butane ou propane", "سخان أوتوماتيكي 6 لترات في الدقيقة، إشعال كهربائي، غاز البوتان أو البروبان"],
  "8jqyee": ["Chauffe-eau à gaz Siera 6 L blanc", "سخان ماء بالغاز Siera 6 لترات أبيض", "Chauffe-eau à gaz de 6 litres, réglage de la flamme et de la température, sélecteur été/hiver", "سخان غاز 6 لترات مع ضبط اللهب والحرارة واختيار صيف/شتاء"],
  "8jxzny": ["Chauffe-eau à gaz Goldvision 6 L GPL", "سخان ماء بالغاز Goldvision 6 لترات GPL", "Chauffe-eau GPL de 6 litres par minute avec réglage de flamme et sélecteur été/hiver", "سخان غاز GPL بصبيب 6 لترات في الدقيقة مع ضبط اللهب واختيار صيف/شتاء"],
  "89er4z": ["Chauffe-eau à gaz Génial 6 L échangeur cuivre", "سخان ماء بالغاز Génial 6 لترات بمبادل نحاسي", "Chauffe-eau à gaz instantané de 6 litres avec échangeur en cuivre", "سخان غاز فوري 6 لترات بمبادل حراري من النحاس"],
  "8jpkt9": ["Chauffe-eau à gaz Daiko Volcano 6 L CEG-664K", "سخان ماء بالغاز Daiko Volcano 6 لترات CEG-664K", "Chauffe-eau automatique de 6 litres par minute, gaz butane ou propane, appareil de type B11", "سخان أوتوماتيكي 6 لترات في الدقيقة، غاز البوتان أو البروبان، نوع B11"],
  "8jqqw3": ["Chauffe-eau à gaz Koln 6 L", "سخان ماء بالغاز Koln 6 لترات", "Chauffe-eau instantané de 6 litres par minute pour gaz butane, pression de 28 mbar", "سخان فوري 6 لترات في الدقيقة لغاز البوتان بضغط 28 ملي بار"],
  "8kjq08": ["Chauffe-eau à gaz Theros 6 L cuivre noir", "سخان ماء بالغاز Theros 6 لترات نحاس أسود", "Chauffe-eau butane de 6 litres par minute, échangeur 100 % cuivre, 11 kW, façade noire", "سخان بوتان 6 لترات في الدقيقة، مبادل 100% نحاس، 11 كيلوواط، واجهة سوداء"],
  // Climatiseurs
  "89m9w9": ["Climatiseur Daiko ACW09LIV410DK 9000 BTU WiFi", "مكيف Daiko ACW09LIV410DK بقوة 9000 وحدة واي فاي", "Split mural Smart Inverter chaud et froid de 9000 BTU, piloté en WiFi", "مكيف حائطي سمارت إنفرتر بارد وساخن 9000 وحدة يتحكم به عبر الواي فاي"],
  "89ngac": ["Climatiseur Daiko Smart WiFi 12000 BTU Inverter", "مكيف Daiko سمارت واي فاي 12000 وحدة إنفرتر", "Split mural Inverter de 12000 BTU connecté en WiFi, unité intérieure de 80,5 cm", "مكيف حائطي إنفرتر 12000 وحدة متصل بالواي فاي، عرض الوحدة الداخلية 80.5 سم"],
  "89anrx": ["Climatiseur Samsung WiFi AI 12000 BTU Inverter", "مكيف Samsung واي فاي AI بقوة 12000 وحدة إنفرتر", "Split mural Samsung Inverter de 12000 BTU avec WiFi et fonction AI", "مكيف حائطي Samsung إنفرتر 12000 وحدة مع واي فاي ووظيفة AI"],
  "8a6ms2": ["Climatiseur Daiko ACW09LVI410DK 9000 BTU", "مكيف Daiko ACW09LVI410DK بقوة 9000 وحدة", "Split mural Smart Inverter de 9000 BTU, refroidissement et chauffage, WiFi intégré", "مكيف حائطي سمارت إنفرتر 9000 وحدة، تبريد وتدفئة، واي فاي مدمج"],
  "89mh67": ["Climatiseur LG Jetcool 18000 BTU Inverter", "مكيف LG Jetcool بقوة 18000 وحدة إنفرتر", "Split LG Inverter TV18SDH0 de 18000 BTU avec mode Jet de refroidissement rapide et chauffage", "مكيف LG إنفرتر TV18SDH0 بقوة 18000 وحدة مع تبريد سريع Jet وتدفئة"],
  "89b481": ["Climatiseur LG Artcool Mirror UVnano 9000 BTU", "مكيف LG Artcool Mirror UVnano بقوة 9000 وحدة", "Split LG à façade miroir de 9000 BTU avec technologie UVnano", "مكيف LG بواجهة مرآة 9000 وحدة مع تقنية UVnano"],
  "89na9a": ["Climatiseur LG Jetcool 12000 BTU Inverter", "مكيف LG Jetcool بقوة 12000 وحدة إنفرتر", "Split LG Inverter TV12SDH0 de 12000 BTU avec mode Jet de refroidissement rapide et chauffage", "مكيف LG إنفرتر TV12SDH0 بقوة 12000 وحدة مع تبريد سريع Jet وتدفئة"],
  "8as441": ["Climatiseur portable Daiko 12000 BTU 4 en 1", "مكيف متنقل Daiko بقوة 12000 وحدة 4 في 1", "Climatiseur mobile noir PACW12R290BK : froid, chauffage, ventilation, déshumidification et minuterie 24 h", "مكيف متنقل أسود PACW12R290BK: تبريد، تدفئة، تهوية، إزالة الرطوبة ومؤقت 24 ساعة"],
  "8bkcsw": ["Climatiseur portable Daiko 9000 BTU 4 en 1", "مكيف متنقل Daiko بقوة 9000 وحدة 4 في 1", "Climatiseur mobile noir PACW09R290BK : froid, chauffage, ventilation et déshumidification", "مكيف متنقل أسود PACW09R290BK: تبريد، تدفئة، تهوية وإزالة الرطوبة"],
  "8a6zf5": ["Climatiseur Daiko Smart Inverter 12000 BTU", "مكيف Daiko سمارت إنفرتر 12000 وحدة", "Split mural Inverter de 12000 BTU, refroidissement et chauffage, WiFi intégré", "مكيف حائطي إنفرتر 12000 وحدة، تبريد وتدفئة، واي فاي مدمج"],
  "89nn33": ["Climatiseur Daiko ACW24QINV410XK 24000 BTU WiFi", "مكيف Daiko ACW24QINV410XK بقوة 24000 وحدة واي فاي", "Split mural Inverter chaud et froid de 24000 BTU pour une grande pièce, piloté en WiFi", "مكيف حائطي إنفرتر بارد وساخن 24000 وحدة لغرفة كبيرة، تحكم بالواي فاي"],
  "89n079": ["Climatiseur Daiko ACW18QINV410XK 18000 BTU WiFi", "مكيف Daiko ACW18QINV410XK بقوة 18000 وحدة واي فاي", "Split mural Inverter chaud et froid de 18000 BTU, piloté en WiFi", "مكيف حائطي إنفرتر بارد وساخن 18000 وحدة، تحكم بالواي فاي"],
  "8a7nrn": ["Climatiseur Daiko ACW24LVI410DK 24000 BTU", "مكيف Daiko ACW24LVI410DK بقوة 24000 وحدة", "Split mural Smart Inverter de 24000 BTU pour un grand salon, froid et chauffage, WiFi", "مكيف حائطي سمارت إنفرتر 24000 وحدة لصالون كبير، تبريد وتدفئة، واي فاي"],
  "8a7njs": ["Climatiseur Daiko ACW18LVI410DK 18000 BTU", "مكيف Daiko ACW18LVI410DK بقوة 18000 وحدة", "Split mural Smart Inverter de 18000 BTU, refroidissement et chauffage, WiFi intégré", "مكيف حائطي سمارت إنفرتر 18000 وحدة، تبريد وتدفئة، واي فاي مدمج"],
  "89ngr3": ["Climatiseur LG Artcool Mirror UVnano 24000 BTU", "مكيف LG Artcool Mirror UVnano بقوة 24000 وحدة", "Split LG à façade miroir de 24000 BTU pour une grande pièce, technologie UVnano", "مكيف LG بواجهة مرآة 24000 وحدة لغرفة كبيرة، تقنية UVnano"],
  "89nxcw": ["Climatiseur Fitco Inverter 18000 BTU blanc", "مكيف Fitco إنفرتر 18000 وحدة أبيض", "Split mural Fitco FSW18T24PW Inverter de 18000 BTU, blanc", "مكيف حائطي Fitco FSW18T24PW إنفرتر 18000 وحدة، أبيض"],
  "89a8zf": ["Climatiseur LG Jetcool 9000 BTU Inverter", "مكيف LG Jetcool بقوة 9000 وحدة إنفرتر", "Split LG Inverter TV09SDH0 de 9000 BTU avec mode Jet de refroidissement rapide et chauffage", "مكيف LG إنفرتر TV09SDH0 بقوة 9000 وحدة مع تبريد سريع Jet وتدفئة"],
  "89nryx": ["Climatiseur Fitco Inverter 24000 BTU blanc", "مكيف Fitco إنفرتر 24000 وحدة أبيض", "Split mural Fitco FSW24T24PW Inverter de 24000 BTU pour une grande pièce, blanc", "مكيف حائطي Fitco FSW24T24PW إنفرتر 24000 وحدة لغرفة كبيرة، أبيض"],
  "89evyy": ["Climatiseur split Daiko Inverter 9000 BTU", "مكيف سبليت Daiko إنفرتر 9000 وحدة", "Split mural Daiko Inverter de 9000 BTU, froid et chauffage, pour une chambre", "مكيف حائطي Daiko إنفرتر 9000 وحدة، بارد وساخن، لغرفة نوم"],
  "89bbgh": ["Climatiseur Fitco Inverter 9000 BTU blanc", "مكيف Fitco إنفرتر 9000 وحدة أبيض", "Split mural Fitco FSW09T24PW Inverter de 9000 BTU, blanc", "مكيف حائطي Fitco FSW09T24PW إنفرتر 9000 وحدة، أبيض"],
  // Cocottes, poêles
  "8b3tmx": ["Poêle granit Tatch 20 cm", "مقلاة غرانيت Tatch قطر 20 سم", "Poêle de 20 cm à revêtement granit pour les repas du quotidien", "مقلاة 20 سم بطلاء الغرانيت للطبخ اليومي"],
  "8b3dqb": ["Poêle Tatch en granit, grand modèle", "مقلاة Tatch من الغرانيت، الموديل الكبير", "Poêle Tatch à revêtement antiadhésif effet granit, diamètre à confirmer", "مقلاة Tatch بطلاء غير لاصق بمظهر الغرانيت، القطر قيد التأكيد"],
  "8aamg6": ["Cocotte sous pression Hatch 6 L", "طنجرة ضغط Hatch سعة 6 لترات", "Cocotte-minute de 6 litres avec 5 sécurités pour l'ouverture, la fermeture et la pression", "طنجرة ضغط 6 لترات بـ 5 أنظمة أمان للفتح والإغلاق والضغط"],
  "8aczr3": ["Cocotte-minute Express aluminium 3 L", "طنجرة ضغط Express ألومنيوم 3 لترات", "Cocotte traditionnelle en aluminium, panier offert, serrage à bouton et anses solides", "طنجرة تقليدية من الألومنيوم مع سلة مجانية وزر إحكام ومقابض متينة"],
  // Froid
  "8k12he": ["Congélateur coffre Daiko 80 L gris", "مجمد صندوقي Daiko سعة 80 لتراً رمادي", "Congélateur coffre CGH80RXK de 80 litres, fabriqué en Europe, pour petite cuisine", "مجمد صندوقي CGH80RXK سعة 80 لتراً، مصنوع في أوروبا، لمطبخ صغير"],
  "89f1ns": ["Congélateur coffre Golden Star 140 L", "مجمد صندوقي Golden Star سعة 140 لتراً", "Congélateur coffre silver de 140 litres, classe A++, 191 kWh par an, 42 dB", "مجمد صندوقي فضي 140 لتراً، صنف A++، 191 كيلوواط ساعة في السنة، 42 ديسيبل"],
  "8kgz5f": ["Congélateur coffre Daiko 105 L CGH150RXK", "مجمد صندوقي Daiko 105 لترات CGH150RXK", "Congélateur coffre silver de 105 litres nets, classe A+, 162 kWh par an", "مجمد صندوقي فضي بسعة صافية 105 لترات، صنف A+، 162 كيلوواط ساعة في السنة"],
  "8an2ft": ["Glacière portable Fresh 22 L", "ثلاجة رحلات Fresh سعة 22 لتراً", "Glacière isolée de 22 litres pour la plage et le camping, garde le froid jusqu'à 24 heures", "ثلاجة رحلات معزولة 22 لتراً للشاطئ والتخييم تحافظ على البرودة إلى 24 ساعة"],
  "8jb2gb": ["Mini-bar Nexon 45 L silver", "ميني بار Nexon سعة 45 لتراً فضي", "Petit réfrigérateur de 45 litres, 106 kWh par an et 40 dB, pour chambre ou bureau", "ثلاجة صغيرة 45 لتراً، 106 كيلوواط ساعة في السنة و40 ديسيبل، لغرفة أو مكتب"],
  "8arrmp": ["Réfrigérateur combiné LG 333 L", "ثلاجة كومبيني LG سعة 333 لتراً", "Combiné LG de 333 litres avec Door Cooling et Linear Cooling, silencieux à 35 dB", "ثلاجة كومبيني LG سعة 333 لتراً مع Door Cooling وLinear Cooling، هادئة 35 ديسيبل"],
  "8jb8tz": ["Réfrigérateur Alaska 2 portes 150 L ALKREG-15", "ثلاجة Alaska ببابين 150 لتراً ALKREG-15", "Réfrigérateur silver à 2 portes de 150 litres, pour un couple ou une petite cuisine", "ثلاجة فضية ببابين سعة 150 لتراً لشخصين أو مطبخ صغير"],
  "8jfvsw": ["Mini-bar Kenz 44 L KB-7543", "ميني بار Kenz سعة 44 لتراً KB-7543", "Petit réfrigérateur gris foncé de 44 litres, classe A, 139 kWh par an", "ثلاجة صغيرة رمادية 44 لتراً، صنف A، 139 كيلوواط ساعة في السنة"],
  "8jkc0z": ["Réfrigérateur Génial 2 portes 138 L", "ثلاجة Génial ببابين سعة 138 لتراً", "Réfrigérateur silver GRF-240DHS : 93 litres de froid et 45 litres de congélation, classe A", "ثلاجة فضية GRF-240DHS: 93 لتراً للتبريد و45 لتراً للتجميد، صنف A"],
  "8jb39n": ["Réfrigérateur Alaska 120 L ALKREG-12 gris", "ثلاجة Alaska سعة 120 لتراً ALKREG-12 رمادية", "Réfrigérateur compact de 120 litres avec étagères en verre réglables", "ثلاجة مدمجة 120 لتراً برفوف زجاجية قابلة للضبط"],
  "8envhq": ["Réfrigérateur Alaska 260 L inox ALKRFG-26", "ثلاجة Alaska سعة 260 لتراً إينوكس ALKRFG-26", "Réfrigérateur de 260 litres à finition inox, pour une famille", "ثلاجة 260 لتراً بلمسة إينوكس للعائلة"],
  "89esyf": ["Fontaine à eau Daiko DDE-5103DK 3 robinets", "موزع ماء Daiko DDE-5103DK بـ 3 صنابير", "Distributeur d'eau à 3 robinets avec compresseur et compartiment de rangement", "موزع ماء بـ 3 صنابير مع ضاغط ومكان للتخزين"],
  "89e9rb": ["Fontaine à eau Daiko DDE-5102DK chaud et froid", "موزع ماء Daiko DDE-5102DK ساخن وبارد", "Distributeur d'eau sur pied à 3 robinets : eau chaude, normale et froide", "موزع ماء عمودي بـ 3 صنابير: ساخن وعادي وبارد"],
  // Fours, plaques, micro-ondes
  "89d70b": ["Four électrique Itimat 50 L double vitrage", "فرن كهربائي Itimat سعة 50 لتراً بزجاج مزدوج", "Four à poser de 50 litres à double vitrage, sans installation", "فرن طاولة 50 لتراً بزجاج مزدوج، بدون تركيب"],
  "89dqsd": ["Four électrique Itimat 60 L double vitrage", "فرن كهربائي Itimat سعة 60 لتراً بزجاج مزدوج", "Four à poser de 60 litres à porte double vitrage, pour les grands plats", "فرن طاولة 60 لتراً بباب زجاج مزدوج للأطباق الكبيرة"],
  "8bb6ts": ["Four encastrable Candy 70 L FIDCPN615 inox", "فرن مدمج Candy سعة 70 لتراً FIDCPN615 إينوكس", "Four électrique encastrable de 70 litres, classe A+, finition inox, garanti 2 ans", "فرن كهربائي مدمج 70 لتراً، صنف A+، إينوكس، ضمان سنتين"],
  "89d67z": ["Four électrique Itimat 45 L 1600 W", "فرن كهربائي Itimat سعة 45 لتراً بقوة 1600 واط", "Four à poser de 45 litres et 1600 W pour pain, gâteaux et gratins", "فرن طاولة 45 لتراً بقوة 1600 واط للخبز والحلويات والغراتان"],
  "89dd09": ["Four électrique Itimat 60 L", "فرن كهربائي Itimat سعة 60 لتراً", "Four à poser de 60 litres pour cuisiner en grande quantité", "فرن طاولة 60 لتراً للطبخ بكميات كبيرة"],
  "8ka9hb": ["Four encastrable Venezia digital inox", "فرن مدمج Venezia رقمي إينوكس", "Four électrique encastrable multifonction, commande digitale, ventilateur et porte en verre noir", "فرن كهربائي مدمج متعدد الوظائف، تحكم رقمي، مروحة وباب زجاجي أسود"],
  "89fdng": ["Four électrique Maclay 45 L inox", "فرن كهربائي Maclay سعة 45 لتراً إينوكس", "Four à poser de 45 litres jusqu'à 300 °C, résistances haut et bas séparées, minuterie de 90 minutes", "فرن طاولة 45 لتراً إلى 300 درجة، مقاومتان مستقلتان ومؤقت 90 دقيقة"],
  "89fv4t": ["Four électrique DeHäuse 70 L 2200 W", "فرن كهربائي DeHäuse سعة 70 لتراً بقوة 2200 واط", "Four à poser de 70 litres et 2200 W avec ventilateur Turbo, pour les familles", "فرن طاولة 70 لتراً بقوة 2200 واط مع مروحة توربو للعائلات"],
  "89fzpc": ["Plaque à gaz encastrable Active Chef 4 feux 60 cm", "صفيحة غاز مدمجة Active Chef بـ 4 عيون 60 سم", "Plaque de cuisson à gaz encastrable en inox, 4 feux, largeur 60 cm", "صفيحة طهي بالغاز مدمجة من الإينوكس، 4 عيون، عرض 60 سم"],
  "8aa7y3": ["Réchaud électrique Tatch 1 feu 1500 W", "موقد كهربائي Tatch بعين واحدة 1500 واط", "Plaque chauffante électrique d'appoint à 1 feu, 1500 W", "موقد كهربائي إضافي بعين واحدة وقوة 1500 واط"],
  "89enkv": ["Plaque à gaz encastrable Active Chef 5 feux 90 cm", "صفيحة غاز مدمجة Active Chef بـ 5 عيون 90 سم", "Plaque de cuisson à gaz encastrable en inox, 5 feux, 90 cm, allumage électrique", "صفيحة طهي بالغاز مدمجة من الإينوكس، 5 عيون، 90 سم، إشعال كهربائي"],
  "8m290g": ["Plaque à gaz encastrable Venezia 4 feux inox", "صفيحة غاز مدمجة Venezia بـ 4 عيون إينوكس", "Plaque de cuisson à gaz encastrable de 60 cm en acier inoxydable, 4 brûleurs", "صفيحة طهي بالغاز مدمجة 60 سم من الفولاذ المقاوم للصدأ، 4 عيون"],
  "8aangf": ["Réchaud électrique General 1 feu 500 W", "موقد كهربائي General بعين واحدة 500 واط", "Petite plaque électrique en inox de 500 W avec thermostat et protection contre la surchauffe", "موقد كهربائي صغير من الإينوكس 500 واط مع منظم حرارة وحماية من السخونة الزائدة"],
  "8a2qgx": ["Micro-ondes grill Daiko FMO-2042GDK 20 L", "ميكروويف مع شواية Daiko FMO-2042GDK سعة 20 لتراً", "Micro-ondes gril compact de 20 litres à 5 niveaux de puissance", "ميكروويف مدمج مع شواية 20 لتراً بـ 5 مستويات للقوة"],
  // Friteuses, grills
  "89fjdt": ["Air fryer Stillo 6 L 2400 W tactile", "قلاية هوائية Stillo سعة 6 لترات 2400 واط", "Friteuse sans huile de 6 litres et 2400 W avec panneau électronique tactile", "قلاية بدون زيت 6 لترات بقوة 2400 واط ولوحة لمس إلكترونية"],
  "89ekvk": ["Air fryer Daiko 9 L FSH-9874EDK 1700 W", "قلاية هوائية Daiko سعة 9 لترات FSH-9874EDK", "Friteuse sans huile digitale de 9 litres et 1700 W, pour une famille", "قلاية رقمية بدون زيت 9 لترات بقوة 1700 واط للعائلة"],
  "8jwkkw": ["Air fryer Hatch 10 L 2200 W inox", "قلاية هوائية Hatch سعة 10 لترات إينوكس", "Friteuse sans huile de 10 litres et 2200 W, double résistance et écran tactile", "قلاية بدون زيت 10 لترات بقوة 2200 واط، مقاومة مزدوجة وشاشة لمس"],
  "8jxw2v": ["Grill panini Hatch HY-819 1200 W", "شواية بانيني Hatch HY-819 بقوة 1200 واط", "Presse à panini de 1200 W à plaques antiadhésives de 24 x 20 cm", "جهاز بانيني 1200 واط بصفائح غير لاصقة 24×20 سم"],
  "8m2bf7": ["Grill panini Prima 2000 W ouverture 180°", "شواية بانيني Prima بقوة 2000 واط تفتح 180°", "Grill de 2000 W à double plaque rainurée antiadhésive, s'ouvre à plat à 180°", "شواية 2000 واط بصفيحتين مضلعتين غير لاصقتين تفتح 180 درجة"],
  "89n657": ["Planche électrique Prima bambou 1800 W", "صفيحة شواء كهربائية Prima بقوة 1800 واط", "Plancha électrique antiadhésive sur support bambou pour viande, poisson, légumes et crêpes", "صفيحة كهربائية غير لاصقة بقاعدة خيزران للحم والسمك والخضر والكريب"],
  "89nc99": ["Appareil à panini Jamaky JMK2032 2800 W", "جهاز بانيني Jamaky JMK2032 بقوة 2800 واط", "Appareil à sandwichs de 2800 W en inox, plaques antiadhésives faciles à nettoyer", "جهاز سندويتش 2800 واط من الإينوكس بصفائح غير لاصقة سهلة التنظيف"],
  "89s8hf": ["Presse panini Elite granit 2000 W", "جهاز بانيني Elite غرانيت بقوة 2000 واط", "Grill panini de 2000 W à plaques en granit antiadhésif, gris", "شواية بانيني 2000 واط بصفائح غرانيت غير لاصقة، رمادية"],
  "89e78r": ["Grill panini Tatch 3 en 1 rouge", "شواية بانيني Tatch 3 في 1 حمراء", "Appareil 3 en 1 : grille-pain, grill barbecue et machine à paninis antiadhésive", "جهاز 3 في 1: محمصة خبز وشواية وآلة بانيني غير لاصقة"],
  "89jytg": ["Grill panini Kenz granit 1800 W", "شواية بانيني Kenz غرانيت بقوة 1800 واط", "Grill de 1800 W à revêtement granit, ouverture à 90° ou 180°, pour viandes et sandwichs", "شواية 1800 واط بطلاء الغرانيت تفتح 90 أو 180 درجة للحم والسندويتش"],
  "89rdmj": ["Appareil à panini Tatch granit", "جهاز بانيني Tatch غرانيت", "Appareil à sandwichs et panini à plaques antiadhésives effet granit", "جهاز سندويتش وبانيني بصفائح غير لاصقة بمظهر الغرانيت"],
  // Vaisselle
  "8aw0v2": ["Lave-vaisselle Whirlpool 13 couverts WFC3B19NX", "غسالة أواني Whirlpool لـ 13 طقماً WFC3B19NX", "Lave-vaisselle inox de 13 couverts, 5 programmes, 11 litres d'eau par cycle", "غسالة أواني إينوكس 13 طقماً، 5 برامج، 11 لتر ماء لكل دورة"],
  "8m7g9f": ["Lave-vaisselle Sinken 12 couverts SDW2600XA", "غسالة أواني Sinken لـ 12 طقماً SDW2600XA", "Lave-vaisselle silver pose libre de 12 couverts, classe A++, 4 programmes", "غسالة أواني فضية حرة التركيب 12 طقماً، صنف A++، 4 برامج"],
  "8kb3yv": ["Lave-vaisselle compact Schneider 6 couverts", "غسالة أواني مدمجة Schneider لـ 6 أطقم", "Petit lave-vaisselle WQP6-3602H de 6 couverts, silver, pour cuisine étroite", "غسالة أواني صغيرة WQP6-3602H لـ 6 أطقم، فضية، لمطبخ ضيق"],
  // Café
  "89sm2x": ["Cafetière filtre Tatch CM102 6 tasses", "آلة قهوة بالفلتر Tatch CM102 لـ 6 فناجين", "Cafetière électrique à filtre de 6 tasses avec verseuse", "آلة قهوة كهربائية بالفلتر لـ 6 فناجين مع إبريق"],
  "89k6be": ["Machine à café capsules Daiko 5 en 1 CF8193K", "آلة قهوة كبسولات Daiko 5 في 1 CF8193K", "Machine 19 bars compatible Nespresso, Dolce Gusto, Lavazza Blue, dosettes ESE et café moulu", "آلة 19 بار متوافقة مع Nespresso وDolce Gusto وLavazza Blue وأقراص ESE والقهوة المطحونة"],
  "8kgy5t": ["Machine à café espresso Lamacom CF1014 20 bars", "آلة إسبريسو Lamacom CF1014 بضغط 20 بار", "Machine espresso en inox, pression de 20 bars, 950 W", "آلة إسبريسو من الإينوكس بضغط 20 بار وقوة 950 واط"],
  // Machines à laver
  "8awzr0": ["Machine à laver Samsung 8 kg WW80T3040BS", "غسالة Samsung سعة 8 كيلو WW80T3040BS", "Lave-linge à hublot silver de 8 kg, essorage à 1400 tours par minute", "غسالة بفتحة أمامية فضية 8 كيلو، عصر 1400 دورة في الدقيقة"],
  "8kge5x": ["Machine à laver Alaska 12 kg automatique", "غسالة Alaska أوتوماتيكية سعة 12 كيلو", "Lave-linge automatique à chargement par le haut, 12 kg, 8 niveaux d'eau, gris et noir", "غسالة أوتوماتيكية بفتحة علوية 12 كيلو، 8 مستويات للماء، رمادي وأسود"],
  "8jefyc": ["Machine à laver Golden Star 12 kg automatique", "غسالة Golden Star أوتوماتيكية سعة 12 كيلو", "Lave-linge automatique à chargement par le haut de 12 kg, noir, pour grande famille", "غسالة أوتوماتيكية بفتحة علوية 12 كيلو، سوداء، للعائلات الكبيرة"],
  "8jbgyz": ["Machine à laver Azatech 7 kg automatique", "غسالة Azatech أوتوماتيكية سعة 7 كيلو", "Lave-linge automatique gris à chargement par le haut, 7 kg de linge", "غسالة أوتوماتيكية رمادية بفتحة علوية سعة 7 كيلو"],
  "8jdkvq": ["Machine à laver Azatech 10 kg automatique", "غسالة Azatech أوتوماتيكية سعة 10 كيلو", "Lave-linge gris foncé à chargement par le haut, 10 kg pour les besoins d'une famille", "غسالة رمادية داكنة بفتحة علوية سعة 10 كيلو لحاجيات العائلة"],
  "89fwgn": ["Machine à laver Daiko 7 kg WT933MX97K", "غسالة Daiko سعة 7 كيلو WT933MX97K", "Lave-linge silver à chargement par le haut, 7 kg, protection IPX4", "غسالة فضية بفتحة علوية 7 كيلو، حماية IPX4"],
  "8kgwwh": ["Machine à laver Alaska 8,5 kg ALKTOP-850", "غسالة Alaska سعة 8.5 كيلو ALKTOP-850", "Lave-linge automatique à chargement par le haut de 8,5 kg, lavage 420 W, gris et noir", "غسالة أوتوماتيكية بفتحة علوية 8.5 كيلو، قوة الغسيل 420 واط، رمادي وأسود"],
  "8jfzqm": ["Machine à laver Golden Star 9 kg XQB90-1690", "غسالة Golden Star سعة 9 كيلو XQB90-1690", "Lave-linge automatique à chargement par le haut de 9 kg avec affichage digital", "غسالة أوتوماتيكية بفتحة علوية 9 كيلو مع شاشة رقمية"],
  "89f8gf": ["Machine à laver Candy 8 kg Smart Inverter", "غسالة Candy سعة 8 كيلو سمارت إنفرتر", "Lave-linge silver de 8 kg à moteur Inverter, essorage à 1200 tours par minute", "غسالة فضية 8 كيلو بمحرك إنفرتر، عصر 1200 دورة في الدقيقة"],
  "8jq4xp": ["Mini machine à laver Alaska 2,5 kg ALK25-45", "غسالة صغيرة Alaska سعة 2.5 كيلو ALK25-45", "Petite machine semi-automatique de 2,5 kg et 140 W pour linge de bébé ou studio", "غسالة صغيرة نصف أوتوماتيكية 2.5 كيلو بقوة 140 واط لملابس الأطفال أو الاستوديو"],
  "8jw65a": ["Machine à laver semi-automatique Hüst 8,5 kg", "غسالة نصف أوتوماتيكية Hüst سعة 8.5 كيلو", "Machine à double bac GD-HT-850-DT de 8,5 kg, programmes doux et normal", "غسالة بحوضين GD-HT-850-DT سعة 8.5 كيلو ببرنامجين لطيف وعادي"],
  "8jfmxv": ["Machine à laver semi-automatique KGLG 10 kg", "غسالة نصف أوتوماتيكية KGLG سعة 10 كيلو", "Machine à double bac de 10 kg à chargement par le haut, lavage et essorage séparés", "غسالة بحوضين 10 كيلو بفتحة علوية، الغسيل والعصر منفصلان"],
  "8jfzqn": ["Machine à laver semi-automatique Hüst 14-EST", "غسالة نصف أوتوماتيكية Hüst 14-EST", "Machine à double bac : un bac pour laver, un bac indépendant pour essorer", "غسالة بحوضين: حوض للغسيل وحوض مستقل للعصر"],
  "8ja6r6": ["Machine à laver semi-automatique Kraft 6 kg", "غسالة نصف أوتوماتيكية Kraft سعة 6 كيلو", "Machine semi-automatique XPB60-8C de 6 kg, puissance de lavage 300 W", "غسالة نصف أوتوماتيكية XPB60-8C سعة 6 كيلو، قوة الغسيل 300 واط"],
  "8ayczp": ["Machine à laver semi-automatique Golden Star 11 kg", "غسالة نصف أوتوماتيكية Golden Star سعة 11 كيلو", "Machine à double cuve de 11 kg, couvercles en verre et commandes simples", "غسالة بحوضين 11 كيلو بأغطية زجاجية وتحكم بسيط"],
  // Pâtes
  "89sqb9": ["Machine à pâtes manuelle Elite inox", "آلة معكرونة يدوية Elite إينوكس", "Laminoir manuel en acier inoxydable pour faire ses pâtes fraîches à la maison", "آلة يدوية من الفولاذ المقاوم للصدأ لتحضير المعكرونة الطازجة في المنزل"],
  "89s6es": ["Machine à pâtes multifonction Lamacom", "آلة معكرونة متعددة الوظائف Lamacom", "Machine à pâtes manuelle à plusieurs largeurs de coupe, pièces amovibles", "آلة معكرونة يدوية بعدة مقاسات للتقطيع وقطع قابلة للإزالة"],
  // Moulins
  "8as9nx": ["Moulin à épices Damai 500 g inox", "مطحنة توابل Damai سعة 500 غرام إينوكس", "Moulin électrique en acier inoxydable de 500 g et 2000 W pour café, épices et herbes", "مطحنة كهربائية من الإينوكس 500 غرام بقوة 2000 واط للقهوة والتوابل والأعشاب"],
  "8ar8fw": ["Moulin à épices Kenz 100 g 700 W", "مطحنة توابل Kenz سعة 100 غرام 700 واط", "Petit moulin à grains en inox de 100 g et 700 W pour les épices de la maison", "مطحنة حبوب صغيرة من الإينوكس 100 غرام بقوة 700 واط لتوابل البيت"],
  "8armja": ["Moulin à épices Kenz 350 g 1600 W", "مطحنة توابل Kenz سعة 350 غرام 1600 واط", "Moulin à grains en inox de 350 g et 1600 W pour café, épices et céréales", "مطحنة حبوب من الإينوكس 350 غرام بقوة 1600 واط للقهوة والتوابل والحبوب"],
  "8ashak": ["Moulin à épices Kenz 500 g 2300 W", "مطحنة توابل Kenz سعة 500 غرام 2300 واط", "Moulin à grains en inox de 500 g et 2300 W pour les grandes préparations", "مطحنة حبوب من الإينوكس 500 غرام بقوة 2300 واط للكميات الكبيرة"],
  "8asjc0": ["Moulin à épices Kenz 400 g 1800 W", "مطحنة توابل Kenz سعة 400 غرام 1800 واط", "Moulin à grains en inox de 400 g et 1800 W pour café, épices et céréales", "مطحنة حبوب من الإينوكس 400 غرام بقوة 1800 واط للقهوة والتوابل والحبوب"],
  "8ardvb": ["Moulin à épices Tatch 2,5 kg 3000 W", "مطحنة توابل Tatch سعة 2.5 كيلو 3000 واط", "Grand moulin à grains en inox de 2,5 kg et 3000 W pour les grosses quantités", "مطحنة حبوب كبيرة من الإينوكس 2.5 كيلو بقوة 3000 واط للكميات الكبيرة"],
  // Pétrins
  "8b2w5h": ["Pétrin électrique General 7 L OU-6118 1500 W", "عجانة كهربائية General سعة 7 لترات OU-6118", "Robot pétrin blanc à commande tactile, bol en inox de 7 litres, 1500 W", "عجانة بيضاء بتحكم باللمس، وعاء إينوكس 7 لترات وقوة 1500 واط"],
  "89f5b1": ["Robot pétrin Bomann rouge 1000 W", "عجانة Bomann حمراء بقوة 1000 واط", "Robot pâtissier de 1000 W avec bol en inox de 5 litres, variateur de vitesse et fonction impulsion", "عجانة 1000 واط بوعاء إينوكس 5 لترات، تحكم في السرعة ووظيفة النبض"],
  "8b2y3n": ["Pétrin électrique Prima 12 L 2000 W", "عجانة كهربائية Prima سعة 12 لتراً 2000 واط", "Pétrin noir et inox à grand bol de 12 litres et 2000 W, pour le pain en quantité", "عجانة سوداء وإينوكس بوعاء كبير 12 لتراً وقوة 2000 واط لعجن كميات كبيرة"],
  "89epn8": ["Robot pâtissier Tatch 9 L 1500 W", "عجانة حلويات Tatch سعة 9 لترات 1500 واط", "Robot pétrin multifonction à bol de 9 litres et moteur de 1500 W", "عجانة متعددة الوظائف بوعاء 9 لترات ومحرك 1500 واط"],
  "89exnt": ["Pétrin Daiko RP8860K 7 L avec blender", "عجانة Daiko RP8860K سعة 7 لترات مع خلاط", "Robot pétrin de 1300 W, bol inox de 7 litres, 10 vitesses et blender en verre de 1,5 litre", "عجانة 1300 واط، وعاء إينوكس 7 لترات، 10 سرعات وخلاط زجاجي 1.5 لتر"],
  "8kea54": ["Pétrin électrique Prima 10 L 1000 W", "عجانة كهربائية Prima سعة 10 لترات 1000 واط", "Pétrin de 1000 W à grand bol en inox de 10 litres, pour pain et msemen", "عجانة 1000 واط بوعاء إينوكس كبير 10 لترات للخبز والمسمن"],
  "89epyy": ["Robot pétrin Itimat 7,5 L professionnel", "عجانة Itimat احترافية سعة 7.5 لتر", "Robot à mouvement planétaire, bol inox de 7,5 litres, 6 vitesses et fonction pulse", "عجانة بحركة كوكبية، وعاء إينوكس 7.5 لتر، 6 سرعات ووظيفة النبض"],
  "8ah04e": ["Robot pétrin Tatch 7,5 L 6 vitesses", "عجانة Tatch سعة 7.5 لتر بـ 6 سرعات", "Robot pétrin à 6 vitesses avec bol en inox de 7,5 litres et kit pâtisserie", "عجانة بـ 6 سرعات مع وعاء إينوكس 7.5 لتر ولوازم الحلويات"],
  // Presse-agrumes
  "8kc9s7": ["Presse-agrumes électrique Kenz DR-7802", "عصارة حمضيات كهربائية Kenz DR-7802", "Presse-agrumes noir à levier avec filtre en inox, pour oranges et citrons", "عصارة سوداء بذراع وفلتر إينوكس للبرتقال والليمون"],
  "89nnat": ["Presse-agrumes General JE-630F 1,2 L", "عصارة حمضيات General JE-630F سعة 1.2 لتر", "Presse-agrumes de 85 W à boîtier en inox, capacité de 1,2 litre", "عصارة 85 واط بهيكل إينوكس وسعة 1.2 لتر"],
  "89ra0e": ["Presse-agrumes Bonana BO-JC2018H 130 W", "عصارة حمضيات Bonana BO-JC2018H بقوة 130 واط", "Presse-agrumes électrique à levier de 130 W, réservoir de 0,5 litre", "عصارة كهربائية بذراع بقوة 130 واط وخزان 0.5 لتر"],
  // Téléviseurs
  "8cx5v2": ["Smart TV Concord 32 pouces LED32SM345CR", "تلفاز ذكي Concord 32 بوصة LED32SM345CR", "Téléviseur connecté de 32 pouces HDR avec Netflix et YouTube", "تلفاز متصل 32 بوصة HDR مع Netflix وYouTube"],
  "8dexw2": ["TV Daiko QLED 50 pouces 4K 120 Hz Google TV", "تلفاز Daiko QLED 50 بوصة 4K 120 هرتز Google TV", "Téléviseur QLED 4K QLED50GU25DK de 50 pouces à 120 Hz, adapté au jeu vidéo", "تلفاز QLED 4K QLED50GU25DK مقاس 50 بوصة بتردد 120 هرتز مناسب للألعاب"],
  "8k6xqp": ["Smart TV itel 32 pouces QLED L3260N", "تلفاز ذكي itel 32 بوصة QLED L3260N", "Téléviseur QLED de 32 pouces avec WiFi, Bluetooth et son de 20 W", "تلفاز QLED مقاس 32 بوصة مع واي فاي وبلوتوث وصوت 20 واط"],
  "8k7pk2": ["Smart TV itel 50 pouces QLED 4K L5060N", "تلفاز ذكي itel 50 بوصة QLED 4K L5060N", "Téléviseur QLED 4K UHD de 127 cm avec WiFi et Bluetooth", "تلفاز QLED 4K UHD مقاس 127 سم مع واي فاي وبلوتوث"],
  "8cwbat": ["Google TV Daiko 32 pouces GLED32AQ83DK", "تلفاز Google TV من Daiko مقاس 32 بوصة GLED32AQ83DK", "Téléviseur connecté HD de 32 pouces sous Google TV, pour chambre ou cuisine", "تلفاز متصل HD مقاس 32 بوصة بنظام Google TV لغرفة النوم أو المطبخ"],
  "8kfdat": ["Xiaomi TV A 43 pouces Full HD Google TV", "تلفاز Xiaomi TV A مقاس 43 بوصة Full HD", "Téléviseur LED Full HD de 43 pouces sous Google TV", "تلفاز LED Full HD مقاس 43 بوصة بنظام Google TV"],
  "89dt5v": ["Xiaomi TV A 50 pouces 4K 2026", "تلفاز Xiaomi TV A مقاس 50 بوصة 4K 2026", "Téléviseur 4K de 50 pouces, 60 Hz avec MEMC, angle de vision de 178°", "تلفاز 4K مقاس 50 بوصة، 60 هرتز مع MEMC وزاوية رؤية 178 درجة"],
  "89fbtn": ["Xiaomi TV A 32 pouces HD 2026 Google TV", "تلفاز Xiaomi TV A مقاس 32 بوصة HD 2026", "Téléviseur HD de 32 pouces sous Google TV, modèle 2026", "تلفاز HD مقاس 32 بوصة بنظام Google TV، موديل 2026"],
  "8cxznf": ["TV Daiko 43 pouces Full HD GLED43AQ84DK", "تلفاز Daiko مقاس 43 بوصة Full HD GLED43AQ84DK", "Téléviseur Full HD de 43 pouces sous Google TV et Android 14", "تلفاز Full HD مقاس 43 بوصة بنظام Google TV وAndroid 14"],
  "89dmhs": ["Smart TV Morsat 50 pouces 4K Android 14", "تلفاز ذكي Morsat 50 بوصة 4K Android 14", "Téléviseur 4K UHD de 50 pouces sous Android 14 avec récepteur TNT", "تلفاز 4K UHD مقاس 50 بوصة بنظام Android 14 مع مستقبل TNT"],
  "89d0fs": ["Smart TV Samsung 32 pouces T5300", "تلفاز ذكي Samsung 32 بوصة T5300", "Téléviseur connecté Samsung à dalle LED de 32 pouces, 50 Hz", "تلفاز Samsung متصل بشاشة LED مقاس 32 بوصة وتردد 50 هرتز"],
  // Ventilateurs, rafraîchisseurs
  "8an31j": ["Rafraîchisseur d'air Daiko 50 L VACR9682EK", "مبرد هواء Daiko سعة 50 لتراً VACR9682EK", "Air cooler 3 en 1 de 50 litres avec 3 vitesses, minuterie et télécommande", "مبرد هواء 3 في 1 بخزان 50 لتراً و3 سرعات ومؤقت وجهاز تحكم"],
  "89k0cy": ["Ventilateur mural General 40 cm", "مروحة حائطية General قطر 40 سم", "Ventilateur de 40 cm à fixer au mur, pour gagner de la place au sol", "مروحة 40 سم تثبت على الحائط لتوفير المساحة"],
  "8ammcs": ["Rafraîchisseur d'air Daiko VACR-7951EK 65 W", "مبرد هواء Daiko VACR-7951EK بقوة 65 واط", "Air cooler 3 en 1 de 65 W à réservoir d'eau, avec télécommande", "مبرد هواء 3 في 1 بقوة 65 واط وخزان ماء مع جهاز تحكم"],
  "89kc8y": ["Ventilateur sur pied General FS1602 40 cm", "مروحة عمودية General FS1602 قطر 40 سم", "Ventilateur de 40 cm à 3 vitesses, oscillation à 90° et inclinaison réglable", "مروحة 40 سم بـ 3 سرعات ودوران 90 درجة وميلان قابل للضبط"],
  "8a7gqv": ["Ventilateur de sol General 20 pouces", "مروحة أرضية General مقاس 20 بوصة", "Ventilateur en aluminium de 20 pouces sur socle, 3 vitesses", "مروحة من الألومنيوم 20 بوصة على قاعدة بـ 3 سرعات"],
  "8am4em": ["Rafraîchisseur d'air Daiko 40 L VACR-9232EK", "مبرد هواء Daiko سعة 40 لتراً VACR-9232EK", "Air cooler 3 en 1 de 150 W avec réservoir d'eau de 40 litres et télécommande", "مبرد هواء 3 في 1 بقوة 150 واط وخزان 40 لتراً مع جهاز تحكم"],
  "89kte3": ["Ventilateur sans pales General 40 W blanc", "مروحة بدون شفرات General بقوة 40 واط بيضاء", "Ventilateur blanc sans pales apparentes de 40 W, avec télécommande", "مروحة بيضاء بدون شفرات ظاهرة بقوة 40 واط مع جهاز تحكم"],
  "8abjma": ["Ventilateur brumisateur General 5 L FS1666", "مروحة رذاذ General سعة 5 لترات FS1666", "Ventilateur sur pied avec brumisation et réservoir d'eau de 5 litres", "مروحة عمودية بالرذاذ مع خزان ماء سعة 5 لترات"],
  "89e133": ["Rafraîchisseur d'air Daiko 20 L VACR-8352EK", "مبرد هواء Daiko سعة 20 لتراً VACR-8352EK", "Air cooler digital 3 en 1 de 20 litres : ventilation, fraîcheur et humidification", "مبرد هواء رقمي 3 في 1 بخزان 20 لتراً: تهوية وتبريد وترطيب"],
  "8a6q8a": ["Ventilateur sur pied Daiko chrome 16 pouces", "مروحة عمودية Daiko كروم 16 بوصة", "Ventilateur chromé de 16 pouces à 3 vitesses et oscillation à 75°", "مروحة كروم 16 بوصة بـ 3 سرعات ودوران 75 درجة"],
  "89j4w9": ["Ventilateur de sol Kenz 18 pouces LN-1801", "مروحة أرضية Kenz مقاس 18 بوصة LN-1801", "Ventilateur de sol métallique de 18 pouces et 79 W, silver", "مروحة أرضية معدنية 18 بوصة بقوة 79 واط، فضية"],
};

const BRAND_NAMES: Record<string, string> = {
  lg: "LG", itel: "itel", kglg: "KGLG", genial: "Génial", hust: "Hüst", goldenstar: "Golden Star", dehause: "DeHäuse",
  "cuisi max": "Cuisimax", "active chef": "Active Chef", xiaomi: "Xiaomi", whirlpool: "Whirlpool", sonic: "Sonic", sinken: "Sinken",
};

/** "WHIRLPOOL" / "hust" → the brand as its maker writes it. */
export function brandName(raw: string) {
  const key = raw.trim().toLowerCase();
  return BRAND_NAMES[key] ?? key.replace(/(^|[\s-])\p{L}/gu, (c) => c.toUpperCase());
}

/** Products whose source sheet contradicts itself: imported as drafts, to check in Admin → Produits. */
export const TO_CHECK = new Set(["8b3dqb"]); // pan: "20 cm" in the name, "28 cm" in the text

/** Supplier leftovers that mean nothing to a shopper, and facts copied from another model. */
export function cleanText(sourceId: string, text: string) {
  let t = text
    .replace(/^Voici une description dans le même style[^\n]*\n+/i, "")
    .replace(/^>\s*/gm, "")
    .replace(/^\s*(Garanties produits|Couleur & Matériau|Informations supplémentaires|\(Powerful and Fast Heating\)|6TASSES|-?\s*Prix compétitif)\s*$/gim, "")
    .replace(/^.*Petit Electroménager - .*$/gim, "")
    .replace(/SUZANDECO met son savoir-faire[^\n]*? avec un /i, "Un ")
    .replace(/\bpol en acier/i, "Bol en acier");
  // The 12,000 BTU sheet quotes the reference of the 9,000 BTU model.
  if (sourceId.endsWith("8a6zf5")) t = t.replace(/ ACW09LVI410DK/g, "");
  if (sourceId.endsWith("8as9nx")) t = t.replace(/500\s?kg/g, "500 g");
  return t.replace(/\n{3,}/g, "\n\n").trim();
}

const NOISE = /^(bois massif|sans fil|piles|fonctionne sur|avec interrupteur|roulettes|ugs$|sku$|cat[ée]gories?$|[ée]tiquette|mentions légales|avertissements|reference fournisseur|prix$|koln 6l|type de produit|patins)/i;
const SPEC_FR: Record<string, string> = { brand: "Marque", model: "Modèle", capacity: "Capacité", powerful: "Puissance", power: "Puissance", material: "Matière", reference: "Référence", resolution: "Résolution", "refresh rate": "Taux de rafraîchissement", "viewing angle": "Angle de vision", "color depth": "Profondeur de couleurs", "input voltage": "Tension", voltage: "Tension" };

/** Spec table without bullets, capitals or marketplace fields. */
export function cleanSpecs(specs: { label: string; value: string }[]) {
  const seen = new Set<string>();
  return specs.flatMap(({ label, value }) => {
    let l = label.replace(/^[•✔\s]+/, "").replace(/^Unité (interne|externe)\t/i, (_, u) => `Unité ${u.toLowerCase()} : `).trim();
    l = SPEC_FR[l.toLowerCase()] ?? (l.length > 3 && l === l.toUpperCase() ? l.charAt(0) + l.slice(1).toLowerCase() : l.charAt(0).toUpperCase() + l.slice(1));
    const key = l.toLowerCase();
    if (NOISE.test(l) || seen.has(key)) return [];
    seen.add(key);
    return [{ label: l, value }];
  });
}

const fits = (text: string, max: number) => Array.from(text).length <= max;

/** <title>, description and summary built from the table above. The site adds "| Electro Casa" when it fits in 60 characters. */
export function productSeo(sourceId: string) {
  const row = PRODUCT_SEO[sourceId.slice(-6)];
  if (!row) return null;
  const [name, nameAr, fact, factAr] = row;
  const title = [`${name} : prix au Maroc`, `${name} au Maroc`, name].find((t) => fits(t, 60)) ?? name;
  const titleAr = [`${nameAr}: الثمن في المغرب`, nameAr].find((t) => fits(t, 60)) ?? nameAr;
  const meta = [
    `${name}. ${fact}. Livraison partout au Maroc, paiement à la réception.`,
    `${fact}. Livraison partout au Maroc, paiement à la réception.`,
    `${fact}. Livraison partout au Maroc.`,
  ].find((t) => fits(t, 160)) ?? `${fact}.`;
  const metaAr = [`${nameAr}. ${factAr}. التوصيل لجميع مدن المغرب والدفع عند الاستلام.`, `${factAr}. التوصيل لجميع مدن المغرب والدفع عند الاستلام.`].find((t) => fits(t, 160)) ?? `${factAr}.`;
  return {
    name, nameAr, shortDescription: `${fact}.`, shortDescriptionAr: `${factAr}.`,
    metaTitle: title, titleAr, metaDescription: meta, metaDescriptionAr: metaAr,
    keywords: [name.toLowerCase(), `${name.toLowerCase()} maroc`, `${name.toLowerCase()} prix`].join(", "),
    keywordsAr: [nameAr, `${nameAr} المغرب`, `ثمن ${nameAr}`].join("، "),
  };
}
