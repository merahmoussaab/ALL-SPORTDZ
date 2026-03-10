export type Product = {
    id: number;
    name: string;
    nameAr?: string;
    nameFr?: string;
    slug: string;
    category: string;
    subCategory: "Jersey" | "Tee" | "Shoes" | "Equipment" | "Shorts" | "Tights" | "Accessories" | "Gear";
    basePrice: number; // For listing
    imageUrl: string;
    description?: string;
    descriptionAr?: string;
    descriptionFr?: string;
    features?: string[];
    featuresAr?: string[];
    featuresFr?: string[];
    sizePrices: Record<string, number>;
};

export const allProducts: Product[] = [
    {
        id: 1,
        name: "Pro Elite Match Jersey",
        nameAr: "قميص برو ايلليت للمباريات",
        nameFr: "Maillot Pro Elite Match",
        slug: "pro-elite-match-jersey",
        category: "Football",
        subCategory: "Jersey",
        basePrice: 8500,
        imageUrl: "/Pro Elite Match Jersey/EC_HomeMatchShirt.webp",
        description: "The official match jersey for the 2024 season. Engineered with Vapor-Knit technology for maximum breathability and a lightweight feel that mimics a second skin.",
        descriptionAr: "القميص الرسمي للمباريات لموسم 2024. تم تصميمه بتقنية Vapor-Knit لضمان أقصى قدر من التهوية وشعور خفيف الوزن يحاكي الجلد الثاني.",
        descriptionFr: "Le maillot de match officiel pour la saison 2024. Conçu avec la technologie Vapor-Knit pour une respirabilité maximale et une sensation de légèreté qui imite une seconde peau.",
        features: ["Vapor-Knit Breathability", "100% Recycled Poly-Fabric", "Precision Fit", "Anti-Cling Finish"],
        featuresAr: ["تنفس Vapor-Knit", "نسيج بولي معاد تدويره 100%", "قياس دقيق", "لمسة نهائية مقاومة للالتصاق"],
        featuresFr: ["Respirabilité Vapor-Knit", "Tissu Poly 100% Recyclé", "Coupe de Précision", "Finition Anti-Adhérente"],
        sizePrices: { "S": 8200, "M": 8500, "L": 8500, "XL": 8900 }
    },
    {
        id: 2,
        name: "Performance Dry-Fit Training Tee",
        nameAr: "تيشيرت التدريب دراي فيت",
        nameFr: "T-shirt de Training Performance Dry-Fit",
        slug: "dry-fit-training-tee",
        category: "Training",
        subCategory: "Tee",
        basePrice: 4200,
        imageUrl: "/Performance Dry-Fit Training Tee/performance-ss-tshirt-m-sugar-black.jpg",
        description: "A versatile training staple designed to keep you dry and comfortable. Features sweat-wicking properties and a four-way stretch for unrestricted movement.",
        descriptionAr: "قطعة أساسية للتدريب مصممة لتبقيك جافاً ومستريحاً. تتميز بخصائص امتصاص العرق وتمدد في أربعة اتجاهات لحركة غير محدودة.",
        descriptionFr: "Un incontournable de l'entraînement conçu pour vous garder au sec et à l'aise. Caractéristiques d'évacuation de la transpiration et extensible dans quatre directions pour une liberté de mouvement totale.",
        features: ["Sweat-Wicking Tech", "Four-Way Stretch", "Odor Protection", "Flatlock Seams"],
        featuresAr: ["تقنية امتصاص العرق", "تمدد رباعي الاتجاهات", "حماية من الروائح", "خياطة فلاتلوك"],
        featuresFr: ["Technologie Anti-Transpiration", "Extensible 4 Voies", "Protection Anti-Odeur", "Coutures Plates"],
        sizePrices: { "S": 3900, "M": 4200, "L": 4200, "XL": 4500 }
    },
    {
        id: 3,
        name: "Apex Vapor Running Shoes",
        nameAr: "حذاء الجري أبيكس فابور",
        nameFr: "Chaussures de Course Apex Vapor",
        slug: "apex-vapor-running-shoes",
        category: "Running",
        subCategory: "Shoes",
        basePrice: 18500,
        imageUrl: "/Apex Vapor Running Shoes/f8c862f6-db72-43e2-97d9-91f96410ecef.jpg",
        description: "Our most advanced running shoe yet. Features responsive nitrogen-infused foam for maximum energy return and a breathable mesh upper.",
        descriptionAr: "حذاء الجري الأكثر تقدماً لدينا حتى الآن. يتميز برغوة مستجيبة محقونة بالنيتروجين لأقصى قدر من استعادة الطاقة وجزء علوي شبكي يسمح بالتهوية.",
        descriptionFr: "Notre chaussure de course la plus avancée à ce jour. Dispose d'une mousse réactive infusée d'azote pour un retour d'énergie maximal et d'une tige en mesh respirant.",
        features: ["Nitrogen-Infused Foam", "Breathable Mesh Upper", "Carbon Fiber Plate", "Ultra-Lightweight"],
        featuresAr: ["رغوة محقونة بالنيتروجين", "جزء علوي شبكي مسامي", "لوحة من ألياف الكربون", "خفيف الوزن للغاية"],
        featuresFr: ["Mousse Infusée d'Azote", "Tige en Mesh Respirant", "Plaque en Fibre de Carbone", "Ultra-Léger"],
        sizePrices: { "40": 18000, "41": 18500, "42": 18500, "43": 18500, "44": 19000 }
    },
    {
        id: 4,
        name: "Official League Match Ball",
        nameAr: "كرة المباريات الرسمية للدوري",
        nameFr: "Ballon de Match Officiel de la Ligue",
        slug: "official-league-match-ball",
        category: "Football",
        subCategory: "Equipment",
        basePrice: 12800,
        imageUrl: "/Official League Match Ball/p2744683.jpg",
        description: "FIFA Quality Pro certified. Designed for consistent flight and superior touch in all weather conditions.",
        descriptionAr: "معتمدة من FIFA Quality Pro. مصممة لطيران ثابت ولمسة فائقة في جميع الظروف الجوية.",
        descriptionFr: "Certifié FIFA Quality Pro. Conçu pour un vol constant et un toucher supérieur dans toutes les conditions météorologiques.",
        features: ["FIFA Quality Pro", "12-Panel Construction", "High-Response Bladder", "Textured Surface"],
        featuresAr: ["جودة فيفا برو", "بناء من 12 لوحة", "مثانة عالية الاستجابة", "سطح محكم"],
        featuresFr: ["FIFA Quality Pro", "Construction à 12 Panneaux", "Vessie à Haute Réponse", "Surface Texturée"],
        sizePrices: { "Size 5": 12800, "Size 4": 11500 }
    },
    {
        id: 5,
        name: "Heritage Tech Track Jacket",
        nameAr: "جاكيت التراث التكنولوجي",
        nameFr: "Veste de Survêtement Heritage Tech",
        slug: "heritage-tech-track-jacket",
        category: "Lifestyle",
        subCategory: "Accessories",
        basePrice: 11500,
        imageUrl: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop",
        description: "Iconic DZ heritage style meets modern performance fabrics. A perfect transition piece from the pitch to the street.",
        descriptionAr: "أسلوب تراثي أيقوني من DZ يلتقي مع أقمشة الأداء الحديثة. قطعة انتقالية مثالية من الملعب إلى الشارع.",
        descriptionFr: "Le style héritage emblématique de DZ rencontre des tissus de performance modernes. Une pièce de transition parfaite du terrain à la rue.",
        features: ["Water-Resistant Finish", "Tech-Fleece Lining", "Dual Zip Pockets", "Elasticated Cuffs"],
        featuresAr: ["لمسة نهائية مقاومة للماء", "بطانة صوف تكنولوجية", "جيوب مزدوجة بسحاب", "أساور مطاطية"],
        featuresFr: ["Finition Résistante à l'Eau", "Doublure en Tissu Tech-Fleece", "Doubles Poches Zippées", "Poignets Élastiqués"],
        sizePrices: { "S": 11000, "M": 11500, "L": 11500, "XL": 12000 }
    },
    {
        id: 6,
        name: "Pro-Compression Recovery Tights",
        nameAr: "بنطال ضاغط للاستشفاء",
        nameFr: "Collants de Récupération Pro-Compression",
        slug: "pro-compression-tights",
        category: "Training",
        subCategory: "Tights",
        basePrice: 6800,
        imageUrl: "/Pro-Compression Recovery Tights/cep-recovery-compression-tights-v3-women-black-1-1680342.jpg",
        description: "High-grade compression designed to reduce muscle vibration and accelerate post-training recovery.",
        descriptionAr: "ضغط عالي الجودة مصمم لتقليل اهتزاز العضلات وتسريع الاستشفاء بعد التدريب.",
        descriptionFr: "Compression de haute qualité conçue pour réduire les vibrations musculaires et accélérer la récupération après l'entraînement.",
        features: ["Zonal Compression", "Rapid-Dry Fabric", "Ergonomic Seams", "Hidden Key Pocket"],
        featuresAr: ["ضغط منطقي", "نسيج سريع الجفاف", "خياطة مريحة", "جيب مخفي للمفاتيح"],
        featuresFr: ["Compression Zonale", "Tissu à Séchage Rapide", "Coutures Ergonomiques", "Poche à Clé Cachée"],
        sizePrices: { "S": 6500, "M": 6800, "L": 6800, "XL": 7200 }
    },
    {
        id: 7,
        name: "Predator Grip GK Gloves",
        nameAr: "قفازات حارس المرمى بريداتور جريب",
        nameFr: "Gants de Gardien Predator Grip",
        slug: "predator-grip-gk-gloves",
        category: "Football",
        subCategory: "Equipment",
        basePrice: 9500,
        imageUrl: "/DZ Predator Grip GK Gloves/68d67398c5aaa5cc1f0876d8-adidas-predator-20-pro-goalkeeper-gloves.webp",
        description: "Elite-level goalkeeper gloves with advanced latex palms for ultimate grip and control in wet or dry conditions.",
        descriptionAr: "قفازات حارس مرمى بمستوى النخبة مع راحتي يد من اللاتكس المتقدم لتحقيق أقصى قدر من التشبث والسيطرة في الظروف الرطبة أو الجافة.",
        descriptionFr: "Gants de gardien de but de niveau élite avec paumes en latex avancées pour une adhérence et un contrôle ultimes dans des conditions humides ou sèches.",
        features: ["4mm Giga-Grip Latex", "Negative Cut Design", "Thumb Wrap", "Double Wrist Strap"],
        featuresAr: ["لاتكس جيجا جريب 4 مم", "تصميم قصة سلبية", "لف حول الإبهام", "حزام معصم مزدوج"],
        featuresFr: ["Latex Giga-Grip 4 mm", "Conception à Coupe Négative", "Enveloppement du Pouce", "Double Sangle de Poignet"],
        sizePrices: { "8": 9000, "9": 9500, "10": 9500, "11": 10000 }
    },
    {
        id: 8,
        name: "Performance Tech Headband",
        nameAr: "عصابة رأس تكنولوجية للأداء",
        nameFr: "Bandeau Performance Tech",
        slug: "performance-tech-headband",
        category: "Training",
        subCategory: "Accessories",
        basePrice: 2200,
        imageUrl: "/DZ Performance Tech Headband/Sports-Headband-CSF-X6-SPARK-perform-942_900x.webp",
        description: "Keep sweat at bay and focus on the game with this ultra-absorbent, quick-drying headband.",
        descriptionAr: "أبعد العرق وركز على اللعبة بهذه العصابة فائقة الامتصاص وسريعة الجفاف.",
        descriptionFr: "Gardez la transpiration à distance et concentrez-vous sur le jeu avec ce bandeau ultra-absorbant et à séchage rapide.",
        features: ["High Absorption", "Elasticated Fit", "Seamless Construction", "Reflective Logo"],
        featuresAr: ["امتصاص عالي", "قياس مطاطي", "بناء سلس", "شعار عاكس"],
        featuresFr: ["Haute Absorption", "Coupe Élastiquée", "Construction sans Couture", "Logo Réfléchissant"],
        sizePrices: { "One Size": 2200 }
    },
    {
        id: 9,
        name: "Pro GK Match Jersey",
        nameAr: "قميص حارس المرمى برو للمباريات",
        nameFr: "Maillot de Gardien Pro Match",
        slug: "pro-gk-match-jersey",
        category: "Football",
        subCategory: "Jersey",
        basePrice: 9200,
        imageUrl: "/Pro GK Match Jersey/FI25A06.webp",
        description: "High-visibility, impact-resistant jersey for the last line of defense. Features padded zones in the elbows for protection.",
        descriptionAr: "قميص عالي الرؤية ومقاوم للصدمات لخط الدفاع الأخير. يتميز بمناطق مبطنة في المرفقين للحماية.",
        descriptionFr: "Maillot haute visibilité et résistant aux chocs pour la dernière ligne de défense. Comprend des zones rembourrées aux coudes pour la protection.",
        features: ["Impact-Foam Padding", "Neon High-Vis Tech", "Moisture-Wicking", "Reinforced Stitching"],
        featuresAr: ["بطانة إسفنجية للصدمات", "تقنية نيون عالية الرؤية", "فتل الرطوبة", "خياطة معززة"],
        featuresFr: ["Rembourrage en Mousse d'Impact", "Technologie Neon Haute Visibilité", "Évacuation de l'Humidité", "Coutures Renforcées"],
        sizePrices: { "S": 8900, "M": 9200, "L": 9200, "XL": 9600 }
    },
    {
        id: 10,
        name: "Grip+ Professional Yoga Mat",
        nameAr: "سجادة يوغا احترافية جريب+",
        nameFr: "Tapis de Yoga Professionnel Grip+",
        slug: "grip-professional-yoga-mat",
        category: "Training",
        subCategory: "Gear",
        basePrice: 7500,
        imageUrl: "/Grip+ Professional Yoga Mat/grippy-and-thick-yoga-mat-4-mm-blue-kimjaly-8936896.jpg",
        description: "Stay grounded with our highest-grip mat yet. Designed for peak performance in high-intensity studio sessions.",
        descriptionAr: "ابقَ ثابتاً مع أقوى سجادة تشبث لدينا حتى الآن. مصممة للأداء العالي في جلسات الاستوديو عالية الكثافة.",
        descriptionFr: "Restez ancré avec notre tapis le plus adhérent à ce jour. Conçu pour des performances de pointe lors de séances de studio intensives.",
        features: ["Natural Rubber Base", "Non-Slip Texture", "6mm Cushioning", "Eco-Conscious Material"],
        featuresAr: ["قاعدة مطاط طبيعي", "ملمس غير قابل للانزلاق", "توسيد 6 مم", "مادة واعية بالبيئة"],
        featuresFr: ["Base en Caoutchouc Naturel", "Texture Antidérapante", "Amorti de 6 mm", "Matériau Éco-Responsable"],
        sizePrices: { "Standard": 7500, "Extra Long": 8800 }
    },
    {
        id: 11,
        name: "Shield Elite Windbreaker",
        nameAr: "سترة واقية النخبة شيلد",
        nameFr: "Coupe-vent Shield Elite",
        slug: "shield-elite-windbreaker",
        category: "Running",
        subCategory: "Accessories",
        basePrice: 13800,
        imageUrl: "/Shield Elite Windbreaker/s-l1200.jpg",
        description: "Weather-resistant technology that doesn't compromise on weight. Engineered to protect you from the elements during high-speed runs.",
        descriptionAr: "تقنية مقاومة للطقس لا تساوم على الوزن. صممت لحمايتك من العوامل الجوية أثناء الجري عالي السرعة.",
        descriptionFr: "Technologie résistante aux intempéries qui ne fait aucun compromis sur le poids. Conçu pour vous protéger des éléments lors de courses à haute vitesse.",
        features: ["DWR Coating", "Packable Design", "360 Reflectivity", "Laser-Cut Vents"],
        featuresAr: ["طلاء DWR", "تصميم قابل للحزم", "عكس 360 درجة", "فتحات مقطوعة بالليزر"],
        featuresFr: ["Revêtement DWR", "Design Compactable", "Réflectivité à 360°", "Évents Découpés au Laser"],
        sizePrices: { "S": 13200, "M": 13800, "L": 13800, "XL": 14500 }
    },
    {
        id: 12,
        name: "All-Access Utility Gym Bag",
        nameAr: "حقيبة الجيم العملية أول أكسيس",
        nameFr: "Sac de Gym All-Access Utility",
        slug: "all-access-utility-gym-bag",
        category: "Training",
        subCategory: "Gear",
        basePrice: 8500,
        imageUrl: "/All-Access Utility Gym Bag/gym-bag-2048px-0490.webp",
        description: "The ultimate gear organizer. Features dedicated compartments for shoes, wet gear, and valuables.",
        descriptionAr: "منظم المعدات الأمثل. يتميز بمقصورات مخصصة للأحذية والمعدات المبللة والأشياء الثمينة.",
        descriptionFr: "L'organisateur d'équipement ultime. Comprend des compartiments dédiés pour les chaussures, l'équipement mouillé et les objets de valeur.",
        features: ["Isolated Shoe Pocket", "Waterproof Wet-Zone", "Durabase Bottom", "Padded Carry Strap"],
        featuresAr: ["جيب معزول للأحذية", "منطقة مبللة مقاومة للماء", "قاعدة متينة", "حزام حمل مبطن"],
        featuresFr: ["Poche à Chaussures Isolée", "Zone Humide Imperméable", "Fond Durabase", "Bandoulière Rembourrée"],
        sizePrices: { "Medium": 8500, "Large": 10500 }
    },
    {
        id: 13,
        name: "Legacy Performance Cap",
        nameAr: "قبعة الأداء ليجاسي",
        nameFr: "Casquette Legacy Performance",
        slug: "legacy-performance-cap",
        category: "Lifestyle",
        subCategory: "Accessories",
        basePrice: 3500,
        imageUrl: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=800&auto=format&fit=crop",
        description: "A classic silhouette updated with performance fabrics. Breathable and stylish for post-match or daily wear.",
        descriptionAr: "تصميم كلاسيكي محدث بأقمشة الأداء. مسامية وأنيقة للارتداء بعد المباراة أو يومياً.",
        descriptionFr: "Une silhouette classique mise à jour avec des tissus de performance. Respirante et élégante pour l'après-match ou le quotidien.",
        features: ["Laser-Perforated Side", "Snapback Closure", "Dri-Fit Sweatband", "Curved Brim"],
        featuresAr: ["جانب مخرم بالليزر", "إغلاق سناباك", "عصابة عرق دراي فيت", "حافة منحنية"],
        featuresFr: ["Côtés Perforés au Laser", "Fermeture Snapback", "Bandeau Anti-Transpiration Dri-Fit", "Visière Courbée"],
        sizePrices: { "Adjustable": 3500 }
    },
    {
        id: 14,
        name: "Elite Cushion Crew Socks",
        nameAr: "جوارب طاقم إليت المبطنة",
        nameFr: "Chaussettes Elite Cushion Crew",
        slug: "elite-cushion-crew-socks",
        category: "Training",
        subCategory: "Accessories",
        basePrice: 2500,
        imageUrl: "/Elite Cushion Crew Socks/images.jpg",
        description: "Targeted cushioning where you need it most. Features arch support and breathable mesh for maximum comfort.",
        descriptionAr: "توسيد مستهدف حيث تحتاجه بشدة. تتميز بدعم قوس القدم وشبكة مسامية لأقصى قدر من الراحة.",
        descriptionFr: "Amorti ciblé là où vous en avez le plus besoin. Présente un soutien de la voûte plantaire et un mesh respirant pour un confort maximal.",
        features: ["Zonal Cushioning", "Dynamic Arch Support", "Breathable Mesh", "L/R Anatomical Fit"],
        featuresAr: ["توسيد منطقي", "دعم قوس القدم الديناميكي", "شبكة مسامية", "قياس تشريحي يمين/يسار"],
        featuresFr: ["Amorti Zonal", "Soutien de la Voûte Plantaire Dynamique", "Mesh Respirant", "Coupe Anatomique G/D"],
        sizePrices: { "M (38-42)": 2500, "L (43-46)": 2800 }
    },
    {
        id: 15,
        name: "Aero-Pro Training Shorts",
        nameAr: "شورت التدريب آيرو برو",
        nameFr: "Short de Training Aero-Pro",
        slug: "aero-pro-training-shorts",
        category: "Football",
        subCategory: "Shorts",
        basePrice: 5200,
        imageUrl: "/Aero-Pro Training Shorts/MENS_TRIRACE_9.5TRISHORT_FRONT_c31c74fb-8dfa-47ba-bf57-0e773897e04f_2048x.webp",
        description: "Engineered for pure speed and agility. Lightweight, four-way stretch fabric allows for full range of motion on the pitch.",
        descriptionAr: "مصمم من أجل السرعة والخفة الصرفتين. نسيج خفيف الوزن يتمدد في أربعة اتجاهات يسمح بنطاق كامل من الحركة في الملعب.",
        descriptionFr: "Conçu pour la vitesse et l'agilité pures. Le tissu léger extensible dans quatre directions permet une liberté de mouvement totale sur le terrain.",
        features: ["Aero-Stretch Fabric", "Internal Drawcord", "Quick-Dry Tech", "Side Motion-Vents"],
        featuresAr: ["نسيج آيرو ستريتش", "رباط داخلي", "تقنية التجفيف السريع", "فتحات حركة جانبية"],
        featuresFr: ["Tissu Aero-Stretch", "Cordon de Serrage Interne", "Technologie Quick-Dry", "Fentes de Mouvement Latérales"],
        sizePrices: { "S": 4800, "M": 5200, "L": 5200, "XL": 5500 }
    },
    {
        id: 16,
        name: "Recovery Point Foam Roller",
        nameAr: "أسطوانة فوم ريكافري بوينت",
        nameFr: "Rouleau en Mousse Recovery Point",
        slug: "recovery-point-foam-roller",
        category: "Training",
        subCategory: "Gear",
        basePrice: 4500,
        imageUrl: "/Recovery Point Foam Roller/FoamRoller-HHY-FR2001l-6_600x.webp",
        description: "Advanced trigger-point texture for deep tissue massage and myofascial release.",
        descriptionAr: "ملمس متقدم لنقاط الزناد لتدليك الأنسجة العميقة والتحرر اللفافي العضلي.",
        descriptionFr: "Texture avancée à points de déclenchement pour le massage des tissus profonds et la libération myofasciale.",
        features: ["Grid Texture", "High-Density Foam", "Hard Inner Core", "Portable Design"],
        featuresAr: ["ملمس شبكي", "فوم عالي الكثافة", "نواة داخلية صلبة", "تصميم محمول"],
        featuresFr: ["Texture en Grille", "Mousse Haute Densité", "Noyau Interne Dur", "Design Portable"],
        sizePrices: { "Standard": 4500 }
    }
];

export const getFeaturedProducts = () => allProducts.slice(0, 4);

export const getProductBySlug = (slug: string) => allProducts.find(p => p.slug === slug);

export const getProductsByCategory = (categorySlug: string) => {
    return allProducts.filter(p => p.category.toLowerCase() === categorySlug.toLowerCase());
};

export const categories = [
    {
        id: 'football',
        nameEn: 'Football',
        nameAr: 'كرة القدم',
        nameFr: 'Football',
        image: "/images/categories/football.png"
    },
    {
        id: 'training',
        nameEn: 'Training',
        nameAr: 'تدريب',
        nameFr: 'Entraînement',
        image: "/images/categories/training.png"
    },
    {
        id: 'running',
        nameEn: 'Running',
        nameAr: 'جري',
        nameFr: 'Course',
        image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200"
    },
    {
        id: 'lifestyle',
        nameEn: 'Lifestyle',
        nameAr: 'لايف ستايل',
        nameFr: 'Mode de Vie',
        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=1200"
    }
];
