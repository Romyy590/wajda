// Translations Object
const translations = {
  ar: {
    dir: "rtl",
    nav: {
      brand: "Salhi Roumeissa",
      home: "الرئيسية",
      services: "خدماتي",
      portfolio: "أعمالي",
      contact: "تواصل معي"
    },
    hero: {
      welcome: "أنا Salhi Roumeissa",
      typing: [
        "تطوير المواقع الإلكترونية",
        "تطبيقات الهواتف الذكية",
        "تصميم واجهات المستخدم UI/UX",
        "مونتاج الفيديو الاحترافي",
        "أتمتة وفيديوهات الذكاء الاصطناعي"
      ],
      description: "مطورة ويب ومصممة متكاملة من الجزائر 🇩🇿. أقوم بتصميم وبناء حلول برمجية متكاملة: مواقع إلكترونية حديثة، تطبيقات هواتف مخصصة، أتمتة وفيديوهات الذكاء الاصطناعي، تصاميم هوية بصرية إبداعية، ومونتاج فيديو احترافي لتطوير أعمالك وضمان نموها.",
      btnEmail: "أرسل بريداً إلكترونياً",
      btnWhatsapp: "تحدث معي على واتساب"
    },
    services: {
      title: "ما الذي يمكنني القيام به لأجلك",
      badge: "خدماتي",
      description: "اكتشف الخدمات الرقمية المميزة التي أقدمها، والمصممة لضمان نجاح ونمو عملك في السوق الرقمي.",
      webDev: {
        title: "تطوير المواقع والتطبيقات",
        desc: "أقوم بتصميم وبناء مواقع ويب ديناميكية وتطبيقات هواتف مخصصة تناسب احتياجات عملك وتضمن أداءً عالياً."
      },
      design: {
        title: "التصميم وتجربة المستخدم UI/UX",
        desc: "أصمم واجهات مستخدم جميلة وعصرية وسهلة الاستخدام إلى جانب هويات بصرية وتصاميم جرافيك مميزة تجذب الانتباه."
      },
      video: {
        title: "مونتاج الفيديو الاحترافي",
        desc: "أقدم خدمات مونتاج الفيديو الاحترافي، والمؤثرات البصرية، وتعديل الألوان لإنتاج محتوى ترويجي جذاب ومؤثر."
      },
      ads: {
        title: "حملات الإعلانات الممولة",
        desc: "أقوم بإنشاء وإدارة وتحسين الحملات الإعلانية الممولة على منصات التواصل الاجتماعي لزيادة المبيعات والانتشار."
      }
    },
    work: {
      title: "أعمالي ومشاريعي",
      description: "تصفح المشاريع والحلول الرقمية التي قمت بتصميمها وتطويرها بنجاح لمختلف العملاء.",
      filterAll: "كل المشاريع",
      filterWeb: "مواقع ويب",
      filterApp: "تطبيقات الهواتف",
      filterDesign: "التصميم والجرافيك",
      filterVideo: "مونتاج الفيديو",
      filterAI: "فيديوهات الذكاء الاصطناعي ai",
      btnView: "زيارة الموقع",
      projects: {
        houcine: "متجر إلكتروني سريع ومتجاوب بالكامل لبيع الهواتف النقالة وإكسسواراتها، متاح لتجربة شراء سلسة وسريعة.",
        academy: "منصة تعليمية تفاعلية تقدم دروساً وفروضاً واختبارات لجميع الأطوار التعليمية في الجزائر.",
        afiidah: "موقع ويب تعريفي مميز لشركة Afiidah يقدم خدمات الشركة بأسلوب عصري وتجاوب كامل.",
        hsaLaserTitle: "HSA Laser - صفحة هبوط طبية تجميلية",
        hsaLaser: "صفحة هبوط احترافية (Landing Page) لمركز طبي تجميلي متخصص في نزع الشعر بالليزر، مصممة لجذب العملاء وعرض الخدمات بأسلوب عصري.",
        oquijaTitle: "Oquija - موقع عيادة طبية",
        oquija: "موقع إلكتروني متكامل لعيادة طبية (كلينيك) يستعرض التخصصات والخدمات الصحية بتصميم أنيق ومتجاوب.",
        dawidoc: "تطبيق متكامل لحجز مواعيد الأطباء والبحث عن التخصصات الطبية وتسهيل التواصل في الجزائر.",
        linkus: "تصميم واجهة المستخدم وتجربة المستخدم (UI/UX) لتطبيق Linkus، مع التركيز على سهولة الاستخدام والمظهر العصري.",
        designSocial: "حزمة تصاميم احترافية لمنشورات مواقع التواصل الاجتماعي لزيادة التفاعل وإبراز الهوية البصرية.",
        designBranding: "تصميم هوية بصرية كاملة وتنسيقات تسويقية مبتكرة لتعزيز حضور العلامة التجارية.",
        designVisual: "تصميم بنرات ولوحات إعلانية مميزة وشعارات مخصصة تتناسب مع متطلبات السوق.",
        videoCommercial: "فيديو ترويجي إعلاني ديناميكي مع تأثيرات بصرية جذابة وتعديل ألوان سينمائي متناسق.",
        videoPromo2Title: "مونتاج فيديو احترافي وإبداعي",
        videoPromo2: "مونتاج فيديو ترويجي متكامل مع انتقالات سلسة، تصحيح ألوان، وتنسيق بصري جذاب ومؤثر.",
        videoTafadis: "إعلان تجاري ترويجي مميز يتضمن مؤثرات صوتية احترافية، تعديل ألوان متناسق وإخراج عالي الجودة.",
        videoCake: "فيديو ترويجي قصير ومميز للمأكولات والحلويات مع انتقالات سلسة ومونتاج سينمائي جذاب.",
        videoYoutube: "مونتاج وتعديل محتوى يوتيوب بطريقة مشوقة مع إضافة نصوص، انتقالات وتأثيرات بصرية مميزة.",
        aiVideo1Title: "تحريك تفاصيل الفستان بالذكاء الاصطناعي",
        aiVideo1Desc: "تحويل صورة ثابتة إلى فيديو احترافي يبرز أدق تفاصيل التصميم والحركة بالذكاء الاصطناعي.",
        aiVideo2Title: "تحويل الصورة إلى فيديو AI",
        aiVideo2Desc: "تحريك الصور الثابتة وتحويلها إلى مشاهد فيديو ديناميكية واقعية باستخدام تقنيات الذكاء الاصطناعي.",
        aiVideo3Title: "فيديو إعلاني بالذكاء الاصطناعي 1",
        aiVideo3Desc: "إنتاج فيديو ترويجي إبداعي مولّد بالذكاء الاصطناعي بجودة بصرية عالية وحركة سلسة.",
        aiVideo4Title: "فيديو إعلاني بالذكاء الاصطناعي 2",
        aiVideo4Desc: "تصميم وتحريك محتوى مرئي جذاب بالذكاء الاصطناعي مخصص للحملات الإعلانية ومنصات التواصل.",
        aiVideo5Title: "فيديو إعلاني بالذكاء الاصطناعي 3",
        aiVideo5Desc: "مشهد فيديو احترافي بالذكاء الاصطناعي يجمع بين الواقعية البصرية والإخراج الإبداعي.",
        aiVideo6Title: "فيديو إعلاني بالذكاء الاصطناعي 4",
        aiVideo6Desc: "مقطع فيديو ترويجي متكامل تم إنتاجه بتقنيات الذكاء الاصطناعي لعرض المنتجات والخدمات بأسلوب عصري."
      }
    },
    journey: {
      title: "مسيرتي وخبراتي",
      milestones: [
        {
          title: "البرمجة المتكاملة",
          subtitle: "تطوير المواقع والتطبيقات",
          desc: "نجحت في تصميم وتطوير ونشر منصات ويب قوية وتطبيقات هواتف ذكية متكاملة لعملائي في السوق الجزائري."
        },
        {
          title: "تصميم واجهات وتجربة المستخدم UI/UX",
          subtitle: "تصميم الهويات البصرية",
          desc: "أصمم واجهات عصرية للهواتف والمواقع، شعارات مخصصة، وحزم تصاميم جرافيك تعبر عن جوهر علامتك التجارية."
        },
        {
          title: "مونتاج الفيديو الاحترافي",
          subtitle: "صناعة المحتوى المرئي",
          desc: "أنتج فيديوهات ترويجية، إعلانات تجارية، موشن جرافيك، وفيديوهات ذكاء اصطناعي بأسلوب يجذب المشاهد ويقنعه."
        },
        {
          title: "حملات الإعلانات الممولة",
          subtitle: "التسويق الرقمي والسوشيال ميديا",
          desc: "أساعدك في زيادة مبيعاتك عبر حملات تسويقية مستهدفة ومدروسة على فيسبوك، إنستغرام، غوغل وتيك توك."
        }
      ]
    },
    footer: "حقوق النشر © 2026 Salhi Roumeissa. جميع الحقوق محفوظة."
  },
  fr: {
    dir: "ltr",
    nav: {
      brand: "Salhi Roumeissa",
      home: "Accueil",
      services: "Services",
      portfolio: "Portfolio",
      contact: "Me contacter"
    },
    hero: {
      welcome: "Je suis Salhi Roumeissa",
      typing: [
        "Développement de Sites Web",
        "Applications Mobiles",
        "Design d'interface UI/UX",
        "Montage Vidéo Professionnel",
        "Vidéos & Automatisation IA"
      ],
      description: "Développeuse Full Stack & Designer en Algérie 🇩🇿. Je conçois et développe des solutions numériques complètes : sites web modernes, applications mobiles sur mesure, vidéos et automatisations IA, identités visuelles créatives et montage vidéo percutant.",
      btnEmail: "Envoyer un e-mail",
      btnWhatsapp: "Discuter sur WhatsApp"
    },
    services: {
      title: "Ce que je peux faire pour vous",
      badge: "Mes Services",
      description: "Découvrez les services numériques haut de gamme que je propose pour assurer la réussite et la croissance de votre activité.",
      webDev: {
        title: "Développement Web & Mobile",
        desc: "Je conçois et développe des sites web dynamiques et des applications mobiles sur mesure adaptées à vos besoins avec des performances optimales."
      },
      design: {
        title: "Design UI/UX & Graphique",
        desc: "Je crée des interfaces utilisateur esthétiques, modernes et intuitives, ainsi que des identités visuelles professionnelles qui captent l'attention."
      },
      video: {
        title: "Montage Vidéo Professionnel",
        desc: "Je fournis des services de montage vidéo, de post-production et de motion design pour produire un contenu commercial attrayant et percutant."
      },
      ads: {
        title: "Campagnes de Publicités",
        desc: "Je gère et optimise des campagnes publicitaires payantes sur les réseaux sociaux pour maximiser votre visibilité et vos ventes."
      }
    },
    work: {
      title: "Mes Projets & Réalisations",
      description: "Parcourez les projets et solutions numériques conçus et réalisés avec succès.",
      filterAll: "Tous les projets",
      filterWeb: "Sites Web",
      filterApp: "Applications",
      filterDesign: "Design UI/UX",
      filterVideo: "Montage Vidéo",
      filterAI: "Vidéos IA",
      btnView: "Voir le projet",
      projects: {
        houcine: "Une plateforme e-commerce rapide et entièrement responsive développée pour la vente en détail de téléphones mobiles et accessoires.",
        academy: "Une plateforme académique interactive proposant des cours, des quiz et des outils d'apprentissage en ligne pour les étudiants algériens.",
        afiidah: "Un site web d'entreprise haut de gamme présentant les services avec des mises en page dynamiques et une ergonomie moderne.",
        hsaLaserTitle: "HSA Laser - Landing Page Médico-Esthétique",
        hsaLaser: "Page de destination (Landing Page) moderne et percutante pour un centre médico-esthétique spécialisé dans l'épilation au laser.",
        oquijaTitle: "Oquija - Site Web de Clinique Médicale",
        oquija: "Site web complet pour une clinique médicale présentant les spécialités et services de santé avec un design élégant et responsive.",
        dawidoc: "Une application complète de prise de rendez-vous médicaux et de recherche de praticiens pour faciliter l'accès aux soins.",
        linkus: "Design d'interface et d'expérience utilisateur (UI/UX) pour l'application Linkus, axé sur l'accessibilité et la modernité.",
        designSocial: "Un pack de designs professionnels pour réseaux sociaux afin de booster l'engagement et l'identité visuelle de marque.",
        designBranding: "Identité visuelle complète et supports marketing créés pour renforcer la présence et la notoriété de la marque.",
        designVisual: "Bannières créatives, visuels publicitaires et concepts vectoriels adaptés à l'identité visuelle de l'entreprise.",
        videoCommercial: "Montage vidéo commercial dynamique intégrant des effets spéciaux haut de gamme et un étalonnage professionnel.",
        videoPromo2Title: "Montage Vidéo Créatif & Dynamique",
        videoPromo2: "Montage vidéo promotionnel soigné avec transitions fluides, étalonnage des couleurs et rythme captivant.",
        videoTafadis: "Montage publicitaire dynamique avec sound design professionnel, étalonnage des couleurs et titres percutants.",
        videoCake: "Vidéo promotionnelle courte pour la pâtisserie avec transitions fluides et montage culinaire soigné.",
        videoYoutube: "Production vidéo de qualité pour YouTube avec incrustations personnalisées, graphismes et égalisation audio.",
        aiVideo1Title: "Animation de détails de robe par IA",
        aiVideo1Desc: "Transformation d'une image fixe en vidéo professionnelle mettant en valeur les détails grâce à l'IA.",
        aiVideo2Title: "Image vers Vidéo par IA",
        aiVideo2Desc: "Animation d'images fixes en scènes vidéo dynamiques et réalistes propulsées par l'intelligence artificielle.",
        aiVideo3Title: "Vidéo Promotionnelle IA 1",
        aiVideo3Desc: "Création de vidéo promotionnelle générée par IA avec une qualité visuelle élevée et des mouvements fluides.",
        aiVideo4Title: "Vidéo Promotionnelle IA 2",
        aiVideo4Desc: "Conception et animation de contenu visuel attractif par IA pour les réseaux sociaux et campagnes.",
        aiVideo5Title: "Vidéo Promotionnelle IA 3",
        aiVideo5Desc: "Séquence vidéo professionnelle générée par IA alliant réalisme visuel et mise en scène créative.",
        aiVideo6Title: "Vidéo Promotionnelle IA 4",
        aiVideo6Desc: "Clip promotionnel moderne produit par intelligence artificielle pour valoriser vos produits et services."
      }
    },
    journey: {
      title: "Mon Parcours & Expérience",
      milestones: [
        {
          title: "Programmation Complète",
          subtitle: "Développement Web & Mobile",
          desc: "Je conçois, développe et déploie des plateformes web robustes et des applications mobiles sur mesure avec un code propre."
        },
        {
          title: "Design UI/UX & Graphique Créatif",
          subtitle: "Identité Visuelle de Marque",
          desc: "Je façonne des identités numériques : interfaces modernes, logos, chartes graphiques et visuels pour réseaux sociaux."
        },
        {
          title: "Montage Vidéo & IA Créative",
          subtitle: "Production Média & IA",
          desc: "Je réalise des vidéos promotionnelles, publicités, motion design et vidéos générées par IA pour captiver votre audience."
        },
        {
          title: "Publicités Sponsorisées & Campagnes",
          subtitle: "Marketing & Acquisition client",
          desc: "Je propulse votre activité en ligne grâce à des campagnes ciblées et performantes sur Facebook, Instagram, Google et TikTok."
        }
      ]
    },
    footer: "Copyright © 2026 Salhi Roumeissa. Tous droits réservés."
  },
  en: {
    dir: "ltr",
    nav: {
      brand: "Salhi Roumeissa",
      home: "Home",
      services: "Services",
      portfolio: "Portfolio",
      contact: "Contact Me"
    },
    hero: {
      welcome: "I'm Salhi Roumeissa",
      typing: [
        "a Web Developer",
        "a Mobile App Developer",
        "a UI/UX & Graphic Designer",
        "a Video Editor",
        "an AI Automation & Video Creator"
      ],
      description: "I'm a Full Stack Developer & Designer in Algeria 🇩🇿 who bridges automation and creativity — building modern websites, custom mobile apps, AI-generated videos & workflows, creative branding designs, and high-impact video editing.",
      btnEmail: "Email Me",
      btnWhatsapp: "Chat on WhatsApp"
    },
    services: {
      title: "What I Can Do For You",
      badge: "Services",
      description: "Discover the digital services I offer, designed to bring ideas to life and ensure the success and growth of your business.",
      webDev: {
        title: "Web & App Development",
        desc: "I design and build dynamic, high-performance web applications and custom mobile applications tailored to your business needs."
      },
      design: {
        title: "UI/UX & Graphic Design",
        desc: "I craft beautiful, modern, and user-friendly interfaces alongside professional branding designs that capture attention."
      },
      video: {
        title: "Professional Video Editing",
        desc: "I provide premium video editing, post-production, motion graphics, and AI video content creation to showcase your brand."
      },
      ads: {
        title: "Sponsored Ads Campaigns",
        desc: "I set up, manage, and optimize high-converting sponsored advertising campaigns on social media to scale your sales."
      }
    },
    work: {
      title: "My Work & Projects",
      description: "Browse through the projects and digital solutions I have designed and built.",
      filterAll: "All Projects",
      filterWeb: "Websites",
      filterApp: "Mobile Apps",
      filterDesign: "UI/UX & Design",
      filterVideo: "Video Editing",
      filterAI: "AI Videos",
      btnView: "View Project",
      projects: {
        houcine: "A fast, fully responsive e-commerce platform developed for mobile phones and accessories retail. Optimized for high performance and seamless user checkout experience.",
        academy: "An interactive educational academy platform offering courses, quizzes, and live streaming tools for Algerian students.",
        afiidah: "A premium corporate website featuring dynamic layouts, services presentation, and optimized search presence.",
        hsaLaserTitle: "HSA Laser - Aesthetic Medical Landing Page",
        hsaLaser: "A high-converting landing page for a medical aesthetic center specializing in laser hair removal, crafted with a sleek and modern layout.",
        oquijaTitle: "Oquija - Medical Clinic Website",
        oquija: "A comprehensive medical clinic website showcasing healthcare specialties and services with a clean, responsive user experience.",
        dawidoc: "A comprehensive doctor booking and healthcare services application, offering easy slot reservation and physician lookups.",
        linkus: "User Interface and Experience design for Linkus, prioritizing seamless onboarding flows and modern layouts.",
        designSocial: "A high-impact social media post design package tailored to boost engagement and convey branding identity.",
        designBranding: "Visual branding identity assets created to establish a strong corporate profile for marketing channels.",
        designVisual: "Elegant marketing visuals, banner concepts, and custom vector layouts designed to fit brand aesthetics.",
        videoCommercial: "A premium marketing and promo video featuring cinematic grading, visual effects, and professional transitions.",
        videoPromo2Title: "Creative Promo Video Edit",
        videoPromo2: "Polished promotional video edit featuring smooth transitions, color grading, and engaging pacing.",
        videoTafadis: "A high-impact commercial promo ad edit incorporating dynamic sound design, color grading, and titles.",
        videoCake: "Cinematic marketing short-form video featuring smooth transitions and professional culinary visual editing.",
        videoYoutube: "Engaging and polished YouTube video production with custom overlays, zoom effects, and audio leveling.",
        aiVideo1Title: "AI Dress Details Animation",
        aiVideo1Desc: "Transforming a static image into a dynamic AI-generated video highlighting intricate dress details.",
        aiVideo2Title: "AI Image-to-Video Animation",
        aiVideo2Desc: "Animating still photography into realistic, engaging video motion using generative AI.",
        aiVideo3Title: "AI Showcase Video 1",
        aiVideo3Desc: "Creative promotional video produced with AI featuring smooth motion and high visual fidelity.",
        aiVideo4Title: "AI Showcase Video 2",
        aiVideo4Desc: "AI-powered visual storytelling tailored for modern social media and advertising campaigns.",
        aiVideo5Title: "AI Showcase Video 3",
        aiVideo5Desc: "Professional AI video production combining visual realism with creative direction.",
        aiVideo6Title: "AI Showcase Video 4",
        aiVideo6Desc: "Modern AI-generated commercial clip designed to showcase products and brands effectively."
      }
    },
    journey: {
      title: "My Journey & Experience",
      milestones: [
        {
          title: "Comprehensive Programming",
          subtitle: "Web & App Development",
          desc: "I design, develop, and deploy robust web platforms and custom mobile applications following SOLID principles."
        },
        {
          title: "Creative UI/UX & Graphic Design",
          subtitle: "Visual Brand Identity",
          desc: "I shape digital identities with user-friendly interfaces, logos, and high-impact visual marketing assets."
        },
        {
          title: "Professional Video Editing & AI",
          subtitle: "Creative Media Production",
          desc: "I edit engaging videos, advertisements, animations, and AI-powered reels using modern post-production tools."
        },
        {
          title: "Sponsored Ads & Campaigns",
          subtitle: "Marketing & Sponsorship",
          desc: "I help scale businesses online by planning and running targeted, high-converting paid social media campaigns."
        }
      ]
    },
    footer: "Copyright © 2026 Salhi Roumeissa. All rights reserved."
  }
};

// Projects configuration list
const getProjectsList = (t) => [
  {
    projectName: "Houcine Phone",
    category: "Web",
    date: t.work.filterWeb,
    image: "e-commerce.png",
    description: t.work.projects.houcine,
    projectUrl: "https://houcinephonedz.com/"
  },
  {
    projectName: "Elmoutafwiken Academy",
    category: "Web",
    date: t.work.filterWeb,
    image: "Academy.png",
    description: t.work.projects.academy,
    projectUrl: "https://elmoutafwiken.com/"
  },
  {
    projectName: "Afiidah",
    category: "Web",
    date: t.work.filterWeb,
    image: "afiidah.png",
    description: t.work.projects.afiidah,
    projectUrl: "https://afiidah.com/"
  },
  {
    projectName: t.work.projects.hsaLaserTitle,
    category: "Web",
    date: t.work.filterWeb,
    image: "photo_2026-12-10_00-55-57.jpg",
    description: t.work.projects.hsaLaser,
    projectUrl: "http://hsalaser.com/"
  },
  {
    projectName: t.work.projects.oquijaTitle,
    category: "Web",
    date: t.work.filterWeb,
    image: "photo_2026-12-10_00-56-07.jpg",
    description: t.work.projects.oquija,
    projectUrl: "https://oquija.com/"
  },
  {
    projectName: "DawiDoc",
    category: "App",
    date: t.work.filterApp,
    image: "dawidoc.png",
    description: t.work.projects.dawidoc,
    projectUrl: "https://github.com/Mahdi-Boullouf/DawiDoc"
  },
  {
    projectName: "Linkus",
    category: "Design",
    date: t.work.filterDesign,
    image: "linkus.jpg",
    description: t.work.projects.linkus,
    projectUrl: "https://wa.me/213781040546"
  },
  {
    projectName: "All About Design - Social Media Pack",
    category: "Design",
    date: t.work.filterDesign,
    image: "design-social.jpg",
    description: t.work.projects.designSocial,
    projectUrl: "https://wa.me/213781040546"
  },
  {
    projectName: "All About Design - Corporate Branding",
    category: "Design",
    date: t.work.filterDesign,
    image: "design-branding.jpg",
    description: t.work.projects.designBranding,
    projectUrl: "https://wa.me/213781040546"
  },
  {
    projectName: "All About Design - Visual Identity",
    category: "Design",
    date: t.work.filterDesign,
    image: "design-visual.jpg",
    description: t.work.projects.designVisual,
    projectUrl: "https://wa.me/213781040546"
  },
  {
    projectName: "Commercial Promotion Video",
    category: "Video",
    date: t.work.filterVideo,
    image: "img-3571.mp4",
    description: t.work.projects.videoCommercial,
    projectUrl: "https://wa.me/213781040546"
  },
  {
    projectName: t.work.projects.videoPromo2Title,
    category: "Video",
    date: t.work.filterVideo,
    image: "video_2026-12-10_00-38-28.mp4",
    description: t.work.projects.videoPromo2,
    projectUrl: "https://wa.me/213781040546"
  },
  {
    projectName: "Tafadis Video Ad",
    category: "Video",
    date: t.work.filterVideo,
    image: "tafadis.mp4",
    description: t.work.projects.videoTafadis,
    projectUrl: "https://wa.me/213781040546"
  },
  {
    projectName: "Cake Commercial Promo",
    category: "Video",
    date: t.work.filterVideo,
    image: "cake.mp4",
    description: t.work.projects.videoCake,
    projectUrl: "https://wa.me/213781040546"
  },
  {
    projectName: "YouTube Content Edit",
    category: "Video",
    date: t.work.filterVideo,
    image: "youtube.mp4",
    description: t.work.projects.videoYoutube,
    projectUrl: "https://wa.me/213781040546"
  },
  {
    projectName: t.work.projects.aiVideo1Title,
    category: "AI",
    date: t.work.filterAI,
    image: "Animate_image_showing_dress_details_109a4a50.mp4",
    description: t.work.projects.aiVideo1Desc,
    projectUrl: "https://wa.me/213781040546"
  },
  {
    projectName: t.work.projects.aiVideo2Title,
    category: "AI",
    date: t.work.filterAI,
    image: "حرك_الصورة_اجعلها_فيديو_20260925145411.mp4",
    description: t.work.projects.aiVideo2Desc,
    projectUrl: "https://wa.me/213781040546"
  },
  {
    projectName: t.work.projects.aiVideo3Title,
    category: "AI",
    date: t.work.filterAI,
    image: "copy_D54831EF-EBDD-4DBB-AAD7-A472F6CEFE65.mp4",
    description: t.work.projects.aiVideo3Desc,
    projectUrl: "https://wa.me/213781040546"
  },
  {
    projectName: t.work.projects.aiVideo4Title,
    category: "AI",
    date: t.work.filterAI,
    image: "copy_051F7FE7-25BD-419E-A50C-60ECE9FB2F4C.mp4",
    description: t.work.projects.aiVideo4Desc,
    projectUrl: "https://wa.me/213781040546"
  },
  {
    projectName: t.work.projects.aiVideo5Title,
    category: "AI",
    date: t.work.filterAI,
    image: "video_2026-12-10_00-38-21.mp4",
    description: t.work.projects.aiVideo5Desc,
    projectUrl: "https://wa.me/213781040546"
  },
  {
    projectName: t.work.projects.aiVideo6Title,
    category: "AI",
    date: t.work.filterAI,
    image: "video_2026-12-10_00-38-33.mp4",
    description: t.work.projects.aiVideo6Desc,
    projectUrl: "https://wa.me/213781040546"
  }
];

// App State
let currentLang = 'ar';
let currentFilter = 'All';
let typingTimeout = null;

// DOM Elements
const langSelect = document.getElementById('langSelect');
const typedTextEl = document.getElementById('typedText');
const projectsGrid = document.getElementById('projectsGrid');
const portfolioFilters = document.getElementById('portfolioFilters');
const timelineContainer = document.getElementById('timelineContainer');
const timelineTitle = document.getElementById('timelineTitle');

// Initial Setup
document.addEventListener('DOMContentLoaded', () => {
  // Sync state with DOM lang setting
  currentLang = langSelect.value;
  updateLanguage(currentLang);
  
  // Setup language selector event listener
  langSelect.addEventListener('change', (e) => {
    currentLang = e.target.value;
    updateLanguage(currentLang);
  });

  // Mouse Aura Effect (matching index (6).html)
  const aura = document.getElementById('aura');
  if (aura) {
    document.addEventListener('mousemove', (e) => {
      requestAnimationFrame(() => {
        aura.style.setProperty('--x', `${e.clientX}px`);
        aura.style.setProperty('--y', `${e.clientY}px`);
      });
    });
  }

  // Three.js Particle Background (matching index (6).html)
  const bgCanvas = document.getElementById('bg-canvas');
  if (bgCanvas && typeof THREE !== 'undefined') {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ canvas: bgCanvas, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 5000;
    const posArray = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 100;
    }
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.025,
      color: 0x8b5cf6,
      transparent: true,
      blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    function animateThreeJS() {
      requestAnimationFrame(animateThreeJS);
      particles.rotation.y += 0.0001;
      particles.rotation.x += 0.0002;
      renderer.render(scene, camera);
    }
    animateThreeJS();
  }
});

// Update Language on the Page
function updateLanguage(lang) {
  const t = translations[lang];
  
  // Set document dir & lang properties
  document.documentElement.dir = t.dir;
  document.documentElement.lang = lang;
  document.body.setAttribute('dir', t.dir);

  // Update static text elements marked with [data-t]
  document.querySelectorAll('[data-t]').forEach(el => {
    const key = el.getAttribute('data-t');
    const value = getObjectValueByPath(t, key);
    if (value) {
      if (el.tagName === 'A' && key === 'nav.contact') {
        el.textContent = value;
      } else {
        el.textContent = value;
      }
    }
  });

  // Specifically translate the timeline section title
  timelineTitle.textContent = t.journey.title;

  // Re-render variable blocks
  renderFilterButtons(t);
  renderProjects(t);
  renderTimeline(t);
  
  // Restart Typing Animation
  startTypingAnimation(t.hero.typing);
}

// Helper: Get value from nested object key path (e.g. "hero.welcome")
function getObjectValueByPath(obj, path) {
  return path.split('.').reduce((acc, part) => acc && acc[part], obj);
}

// Typing Animation Logic
function startTypingAnimation(strings) {
  if (typingTimeout) {
    clearTimeout(typingTimeout);
  }
  
  let stringIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  
  function type() {
    const currentString = strings[stringIndex];
    
    if (isDeleting) {
      // Remove character
      typedTextEl.textContent = currentString.substring(0, charIndex - 1);
      charIndex--;
    } else {
      // Add character
      typedTextEl.textContent = currentString.substring(0, charIndex + 1);
      charIndex++;
    }
    
    let typeSpeed = isDeleting ? 30 : 60;
    
    if (!isDeleting && charIndex === currentString.length) {
      // Wait at the end of typing
      typeSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      stringIndex = (stringIndex + 1) % strings.length;
      // Short pause before writing next string
      typeSpeed = 500;
    }
    
    typingTimeout = setTimeout(type, typeSpeed);
  }
  
  type();
}

// Render Project Category Filters
function renderFilterButtons(t) {
  const categories = [
    { key: 'All', label: t.work.filterAll },
    { key: 'Web', label: t.work.filterWeb },
    { key: 'App', label: t.work.filterApp },
    { key: 'Design', label: t.work.filterDesign },
    { key: 'Video', label: t.work.filterVideo },
    { key: 'AI', label: t.work.filterAI }
  ];
  
  portfolioFilters.innerHTML = '';
  
  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = `filter-btn ${cat.key === currentFilter ? 'active' : ''}`;
    btn.textContent = cat.label;
    btn.addEventListener('click', () => {
      currentFilter = cat.key;
      // Re-add active class
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(t);
    });
    portfolioFilters.appendChild(btn);
  });
}

// Render Project Grid Cards
function renderProjects(t) {
  projectsGrid.innerHTML = '';
  
  const projects = getProjectsList(t);
  const filtered = projects.filter(p => currentFilter === 'All' || p.category === currentFilter);
  
  filtered.forEach(p => {
    const isVideo = p.image.endsWith('.mp4');
    const card = document.createElement('div');
    card.className = 'project-card';
    
    // Create Media Container
    let mediaHtml = '';
    if (isVideo) {
      mediaHtml = `
        <video autoplay controls loop muted playsinline preload="auto">
          <source src="${p.image}" type="video/mp4">
          Your browser does not support the video tag.
        </video>
      `;
    } else {
      mediaHtml = `
        <img class="project-thumb" src="${p.image}" alt="${p.projectName}" loading="lazy">
        <img class="project-popout" src="${p.image}" alt="" aria-hidden="true" loading="lazy">
      `;
    }
    
    card.innerHTML = `
      <div class="project-media-wrapper ${isVideo ? '' : 'has-image'}">
        ${mediaHtml}
      </div>
      <div class="project-details">
        <h3 class="project-title">${p.projectName}</h3>
        <p class="project-category">${p.date}</p>
        <p class="project-desc">${p.description}</p>
        <div class="project-actions">
          <a href="${p.projectUrl}" target="_blank" class="btn-project-link">
            <span>${t.work.btnView}</span>
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M8.25 3.75H19.5C19.6989 3.75 19.8897 3.82902 20.0303 3.96967C20.171 4.11032 20.25 4.30109 20.25 4.5V15.75C20.25 15.9489 20.171 16.1397 20.0303 16.2803C19.8897 16.421 19.6989 16.5 19.5 16.5C19.3011 16.5 19.1103 16.421 18.9697 16.2803C18.829 16.1397 18.75 15.9489 18.75 15.75V6.31L5.03 20.03C4.88782 20.1625 4.69978 20.2346 4.50548 20.2312C4.31118 20.2277 4.12579 20.149 3.98838 20.0116C3.85096 19.8742 3.77225 19.6888 3.76882 19.4945C3.7654 19.3002 3.83752 19.1122 3.97 18.97L17.69 5.25H8.25C8.05109 5.25 7.86032 5.17098 7.71967 5.03033C7.57902 4.88968 7.5 4.69891 7.5 4.5C7.5 4.30109 7.57902 4.11032 7.71967 3.96967C7.86032 3.82902 8.05109 3.75 8.25 3.75Z"/>
            </svg>
          </a>
        </div>
      </div>
    `;
    
    if (isVideo) {
      const videoEl = card.querySelector('video');
      videoEl.muted = true;
      videoEl.defaultMuted = true;
      videoEl.play().catch(() => {});
    } else {
      const mediaWrapper = card.querySelector('.project-media-wrapper');
      const popout = card.querySelector('.project-popout');
      const updatePopoutPosition = () => {
        const rect = mediaWrapper.getBoundingClientRect();
        const maxW = Math.min(window.innerWidth * 0.9, 760);
        const maxH = window.innerHeight * 0.85;
        const nw = popout.naturalWidth || rect.width;
        const nh = popout.naturalHeight || rect.height;
        const scale = Math.min(maxW / nw, maxH / nh, 1.5);
        const targetW = Math.round(nw * scale);
        const targetH = Math.round(nh * scale);
        const pad = 16;
        const cx = Math.max(
          pad + targetW / 2,
          Math.min(window.innerWidth - pad - targetW / 2, rect.left + rect.width / 2)
        );
        const cy = Math.max(
          pad + targetH / 2,
          Math.min(window.innerHeight - pad - targetH / 2, rect.top + rect.height / 2)
        );
        popout.style.setProperty('--pop-w', `${targetW}px`);
        popout.style.setProperty('--pop-h', `${targetH}px`);
        popout.style.setProperty('--pop-x', `${cx}px`);
        popout.style.setProperty('--pop-y', `${cy}px`);
      };
      mediaWrapper.addEventListener('mouseenter', updatePopoutPosition);
    }

    projectsGrid.appendChild(card);
  });
}

// Render Milestone Timeline items
function renderTimeline(t) {
  timelineContainer.innerHTML = '';
  
  const milestones = t.journey.milestones;
  
  // Custom SVG work icons for milestones
  const icons = [
    // Coding/Dev
    `<svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>`,
    // Palette/Design
    `<svg viewBox="0 0 24 24"><path d="M12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22Z"/></svg>`,
    // Video Edit
    `<svg viewBox="0 0 24 24"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>`,
    // Ads Campaign
    `<svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/></svg>`
  ];
  
  milestones.forEach((m, idx) => {
    const item = document.createElement('div');
    item.className = 'timeline-item';
    
    item.innerHTML = `
      <div class="timeline-icon">
        ${icons[idx % icons.length]}
      </div>
      <div class="timeline-content">
        <h3>${m.title}</h3>
        <p class="timeline-subtitle">${m.subtitle}</p>
        <p>${m.desc}</p>
      </div>
    `;
    
    timelineContainer.appendChild(item);
  });
}
