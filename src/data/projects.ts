import type { Localized } from "../contexts/LanguageContext";
import { asset } from "./profile";

export type ProjectCategory = "web" | "mobile" | "desktop";

export type Project = {
  id: string;
  title: string;
  year: string;
  category: ProjectCategory;
  /** Short label such as "Client work" or "University" */
  context: Localized;
  summary: Localized;
  /** Case-study sections; optional for smaller projects */
  problem?: Localized;
  solution?: Localized;
  role?: Localized;
  highlights: Localized[];
  stack: string[];
  image?: string;
  github?: string;
  demo?: string;
  isPrivate?: boolean;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "auca-ims",
    title: "AUCA Integrated Management System",
    year: "2025 – 26",
    category: "web",
    featured: true,
    context: { en: "University system · Full-stack · Live", fr: "Système universitaire · Full-stack · En ligne", ar: "نظام جامعي · تطوير متكامل · منشور" },
    summary: {
      en: "A centralized academic management platform that replaces AUCA's legacy registration process, from course registration to a five-step validation workflow across departments, registrar and finance.",
      fr: "Une plateforme de gestion académique centralisée qui remplace l'ancien processus d'inscription de l'AUCA, de l'inscription aux cours jusqu'à une validation en cinq étapes entre départements, scolarité et finances.",
      ar: "منصة مركزية لإدارة الشؤون الأكاديمية تحل محل نظام التسجيل القديم في AUCA، من التسجيل في المقررات إلى مسار اعتماد من خمس مراحل بين الأقسام والتسجيل والمالية.",
    },
    problem: {
      en: "Academic registration relied on legacy processes spread across many offices. Each registration has to pass through the student, the department, the registrar and finance, and the system has to hold up when 1,500 to 2,000 students register at the same time.",
      fr: "L'inscription académique reposait sur des processus anciens répartis entre de nombreux services. Chaque inscription doit passer par l'étudiant, le département, la scolarité et les finances, et le système doit tenir quand 1 500 à 2 000 étudiants s'inscrivent en même temps.",
      ar: "كان التسجيل الأكاديمي يعتمد على إجراءات قديمة موزعة على مكاتب كثيرة. يجب أن يمر كل تسجيل بالطالب والقسم والتسجيل والمالية، وأن يصمد النظام عندما يسجل ما بين 1500 و2000 طالب في الوقت نفسه.",
    },
    solution: {
      en: "A modular Next.js front-end on a Spring Boot 3.5 / Java 21 API. The PostgreSQL schema has 40+ tables and triggers, versioned with Flyway and queried through type-safe jOOQ. Authentication uses JWTs in HttpOnly cookies, and a dynamic RBAC model with 50+ permissions covers students, lecturers, HODs, deans, the registrar, finance and admins. Each registration moves through PENDING → STUDENT → DEPARTMENT → REGISTRAR → FINANCE validation.",
      fr: "Un front-end Next.js modulaire sur une API Spring Boot 3.5 / Java 21. Le schéma PostgreSQL compte plus de 40 tables et des triggers, versionné avec Flyway et interrogé via jOOQ, typé de bout en bout. L'authentification utilise des JWT en cookies HttpOnly, et un RBAC dynamique de plus de 50 permissions couvre étudiants, enseignants, chefs de département, doyens, scolarité, finances et administrateurs. Chaque inscription passe par les validations PENDING → ÉTUDIANT → DÉPARTEMENT → SCOLARITÉ → FINANCES.",
      ar: "واجهة Next.js معيارية فوق واجهة برمجية Spring Boot 3.5 / Java 21. يضم مخطط PostgreSQL أكثر من 40 جدولاً ومشغلات، مع إدارة الإصدارات عبر Flyway واستعلامات آمنة الأنواع عبر jOOQ. تعتمد المصادقة على JWT في ملفات تعريف ارتباط HttpOnly، ويغطي نظام صلاحيات ديناميكي يضم أكثر من 50 صلاحية الطلاب والمحاضرين ورؤساء الأقسام والعمداء والتسجيل والمالية والمسؤولين. يمر كل تسجيل بمراحل الاعتماد: قيد الانتظار ← الطالب ← القسم ← التسجيل ← المالية.",
    },
    role: {
      en: "Full-stack developer: front-end, back-end services, database design, and Docker deployment on Linux servers.",
      fr: "Développeur full-stack : front-end, services back-end, conception de la base de données et déploiement Docker sur serveurs Linux.",
      ar: "مطور متكامل: الواجهة، وخدمات الخادم، وتصميم قاعدة البيانات، والنشر عبر Docker على خوادم Linux.",
    },
    highlights: [
      { en: "Dynamic RBAC with 50+ permissions across 7 roles", fr: "RBAC dynamique : plus de 50 permissions pour 7 rôles", ar: "صلاحيات ديناميكية: أكثر من 50 صلاحية لسبعة أدوار" },
      { en: "5-stage registration validation workflow", fr: "Validation des inscriptions en 5 étapes", ar: "مسار اعتماد للتسجيل من 5 مراحل" },
      { en: "40+ table PostgreSQL schema with Flyway and jOOQ", fr: "Schéma PostgreSQL de plus de 40 tables avec Flyway et jOOQ", ar: "مخطط PostgreSQL بأكثر من 40 جدولاً مع Flyway وjOOQ" },
      { en: "JWT in HttpOnly cookies, built for 1,500–2,000 concurrent users", fr: "JWT en cookies HttpOnly, conçu pour 1 500 à 2 000 utilisateurs simultanés", ar: "JWT في ملفات HttpOnly، مصمم لـ 1500 إلى 2000 مستخدم متزامن" },
    ],
    stack: ["Next.js", "TypeScript", "Spring Boot", "Java 21", "PostgreSQL", "jOOQ", "Flyway", "Docker"],
    image: asset("projects/auca-ims.webp"),
    demo: "https://edulink.auca.ac.rw",
    github: "https://github.com/kardara/auca-ims-frontend",
  },
  {
    id: "auca-website",
    title: "AUCA Website & Online Admissions",
    year: "2025 – 26",
    category: "web",
    featured: true,
    context: { en: "University website · Full-stack · Live", fr: "Site universitaire · Full-stack · En ligne", ar: "موقع جامعي · تطوير متكامل · منشور" },
    summary: {
      en: "AUCA's official website and online admissions platform: the public site, undergraduate and graduate applications, an applicant dashboard, and an admin back office for applications and content.",
      fr: "Le site officiel de l'AUCA et sa plateforme d'admission en ligne : le site public, les candidatures de licence et de master, un espace candidat et un back-office pour gérer candidatures et contenus.",
      ar: "الموقع الرسمي لجامعة AUCA ومنصة القبول الإلكتروني: الموقع العام، وطلبات البكالوريوس والدراسات العليا، ولوحة للمتقدمين، ولوحة إدارة للطلبات والمحتوى.",
    },
    problem: {
      en: "Admissions ran on paper and scattered tools, and the university's news, programmes, fees and publications lived in separate places. Admissions staff needed one place to open intakes, review applications and documents, and issue admission letters.",
      fr: "Les admissions reposaient sur le papier et des outils dispersés, et les actualités, programmes, frais et publications de l'université étaient éparpillés. Le service des admissions avait besoin d'un seul endroit pour ouvrir les sessions, examiner candidatures et documents, et délivrer les lettres d'admission.",
      ar: "كانت إجراءات القبول تعتمد على الورق وأدوات متفرقة، وكانت أخبار الجامعة وبرامجها ورسومها ومنشوراتها موزعة في أماكن مختلفة. احتاج مكتب القبول إلى مكان واحد لفتح دورات القبول ومراجعة الطلبات والمستندات وإصدار خطابات القبول.",
    },
    solution: {
      en: "A Next.js 15 / React 19 application with Prisma on MongoDB and NextAuth. Applicants fill multi-step undergraduate and graduate forms with saved drafts, eligibility checks and document uploads, then follow their status and download their admission letter as a PDF. Admins manage intakes and cohorts, review and flag documents, and edit news, the Media Center (imported from the old WordPress site), a page-flip journal, fee structures and job adverts. It ships as a Docker container behind IIS.",
      fr: "Une application Next.js 15 / React 19 avec Prisma sur MongoDB et NextAuth. Les candidats remplissent des formulaires de licence et de master en plusieurs étapes, avec brouillons, vérification d'éligibilité et dépôt de documents, puis suivent leur dossier et téléchargent leur lettre d'admission en PDF. Les administrateurs gèrent sessions et cohortes, examinent et signalent les documents, et éditent actualités, Media Center (importé de l'ancien site WordPress), revue feuilletable, structures de frais et offres d'emploi. Le tout est déployé en conteneur Docker derrière IIS.",
      ar: "تطبيق Next.js 15 / React 19 مع Prisma على MongoDB وNextAuth. يملأ المتقدمون نماذج متعددة الخطوات للبكالوريوس والدراسات العليا مع حفظ المسودات والتحقق من الأهلية ورفع المستندات، ثم يتابعون حالة طلباتهم ويحمّلون خطاب القبول بصيغة PDF. ويدير المسؤولون دورات القبول والدفعات، ويراجعون المستندات ويضعون عليها ملاحظات، ويحررون الأخبار والمركز الإعلامي (المستورد من موقع WordPress القديم) والمجلة بتصفح الصفحات وهياكل الرسوم وإعلانات الوظائف. ويُنشر التطبيق في حاوية Docker خلف IIS.",
    },
    role: {
      en: "Co-developer in a two-person team: application editing and document flags, eligibility and intake/cohort logic, fee structures, job adverts, the Media Center and journal, admin content management, and the Docker deployment.",
      fr: "Co-développeur dans une équipe de deux : modification des candidatures et signalement des documents, logique d'éligibilité et de sessions/cohortes, structures de frais, offres d'emploi, Media Center et revue, gestion des contenus et déploiement Docker.",
      ar: "مطور مشارك ضمن فريق من شخصين: تعديل الطلبات ووضع الملاحظات على المستندات، ومنطق الأهلية ودورات القبول والدفعات، وهياكل الرسوم، وإعلانات الوظائف، والمركز الإعلامي والمجلة، وإدارة المحتوى، والنشر عبر Docker.",
    },
    highlights: [
      { en: "Live at web.auca.ac.rw for 5,000+ students", fr: "En ligne sur web.auca.ac.rw pour plus de 5 000 étudiants", ar: "منشور على web.auca.ac.rw لأكثر من 5000 طالب" },
      { en: "Undergraduate and graduate applications with drafts and eligibility checks", fr: "Candidatures licence et master avec brouillons et vérification d'éligibilité", ar: "طلبات البكالوريوس والدراسات العليا مع المسودات والتحقق من الأهلية" },
      { en: "Admin back office: intakes, document review, content, fees, jobs", fr: "Back-office : sessions, examen des documents, contenus, frais, emplois", ar: "لوحة إدارة: دورات القبول ومراجعة المستندات والمحتوى والرسوم والوظائف" },
      { en: "PDF admission letters, page-flip journal, Media Center imported from WordPress", fr: "Lettres d'admission en PDF, revue feuilletable, Media Center importé de WordPress", ar: "خطابات قبول PDF، ومجلة بتصفح الصفحات، ومركز إعلامي مستورد من WordPress" },
    ],
    stack: ["Next.js 15", "React 19", "TypeScript", "Prisma", "MongoDB", "NextAuth", "Tailwind CSS", "Docker"],
    image: asset("projects/auca-website.webp"),
    demo: "https://web.auca.ac.rw",
    isPrivate: true,
  },
  {
    id: "haggar-royal",
    title: "Haggar Royal Parfum",
    year: "2026",
    category: "web",
    featured: true,
    context: { en: "Client work · N'Djamena", fr: "Projet client · N'Djamena", ar: "مشروع لعميل · نجامينا" },
    summary: {
      en: "Storefront for a perfume and cosmetics boutique in N'Djamena, with a cart that turns into a ready-to-send WhatsApp order.",
      fr: "Vitrine en ligne d'une boutique de parfums et cosmétiques à N'Djamena, avec un panier qui se transforme en commande WhatsApp prête à envoyer.",
      ar: "واجهة متجر لمحل عطور ومستحضرات تجميل في نجامينا، مع سلة تتحول إلى طلب جاهز للإرسال عبر واتساب.",
    },
    problem: {
      en: "Give a N'Djamena boutique an online home where customers can browse the full range and still order the way they already talk to the shop: WhatsApp and phone.",
      fr: "Offrir à une boutique de N'Djamena une présence en ligne où les clients parcourent toute la gamme et commandent comme ils échangent déjà avec la boutique : WhatsApp et téléphone.",
      ar: "منح محل في نجامينا حضوراً على الإنترنت يتصفح فيه الزبائن كامل المنتجات ويطلبون بالطريقة التي يتواصلون بها أصلاً مع المحل: واتساب والهاتف.",
    },
    solution: {
      en: "A bilingual catalogue where the cart builds a formatted WhatsApp message, plus one-tap call buttons, so no online payment system is needed.",
      fr: "Un catalogue bilingue dont le panier génère un message WhatsApp formaté, avec des boutons d'appel direct : aucun paiement en ligne n'est nécessaire.",
      ar: "كتالوج ثنائي اللغة تُنشئ فيه السلة رسالة واتساب منسقة، مع أزرار اتصال مباشر، فلا حاجة لنظام دفع إلكتروني.",
    },
    highlights: [
      { en: "One-click WhatsApp checkout from the cart", fr: "Commande WhatsApp en un clic depuis le panier", ar: "إتمام الطلب عبر واتساب بنقرة واحدة من السلة" },
      { en: "French and Arabic (RTL) content", fr: "Contenu en français et en arabe (RTL)", ar: "محتوى بالفرنسية والعربية (من اليمين لليسار)" },
      { en: "Product catalogue, gift sets and FAQ", fr: "Catalogue, coffrets cadeaux et FAQ", ar: "كتالوج المنتجات، علب الهدايا والأسئلة الشائعة" },
    ],
    stack: ["React", "TypeScript", "Vite", "Framer Motion"],
    image: asset("projects/haggar-royal.webp"),
    github: "https://github.com/kardara/haggar-royal",
    demo: "https://haggar-royal.vercel.app",
  },
  {
    id: "safe-ride",
    title: "SafeRide SOS",
    year: "2026",
    category: "mobile",
    featured: true,
    context: { en: "IoT · Hardware + mobile", fr: "IoT · Matériel + mobile", ar: "إنترنت الأشياء · عتاد + تطبيق" },
    summary: {
      en: "A wearable panic button: an Arduino detects a press or a shout and alerts a Flutter app over Bluetooth, which sounds a siren and attaches GPS location.",
      fr: "Un bouton d'alerte portable : un Arduino détecte un appui ou un cri et alerte une app Flutter en Bluetooth, qui déclenche une sirène et joint la position GPS.",
      ar: "زر استغاثة قابل للارتداء: يلتقط Arduino الضغط أو الصراخ وينبّه تطبيق Flutter عبر البلوتوث، فيطلق صفارة إنذار ويرفق الموقع الجغرافي.",
    },
    problem: {
      en: "In an emergency, unlocking a phone and calling for help takes too long, or is impossible.",
      fr: "En cas d'urgence, déverrouiller un téléphone et appeler à l'aide prend trop de temps, voire est impossible.",
      ar: "في حالات الطوارئ، يستغرق فتح الهاتف وطلب المساعدة وقتاً طويلاً أو يكون مستحيلاً.",
    },
    solution: {
      en: "Firmware on an Arduino Nano 33 BLE Sense watches a button and the microphone level, then sends a JSON sensor snapshot over BLE. The app alarms until someone taps Accept, which writes back to the board and turns its LED green.",
      fr: "Le firmware d'un Arduino Nano 33 BLE Sense surveille un bouton et le niveau du micro, puis envoie un instantané JSON des capteurs en BLE. L'app sonne jusqu'à ce qu'on appuie sur Accepter, ce qui répond à la carte et passe sa LED au vert.",
      ar: "يراقب برنامج Arduino Nano 33 BLE Sense الزر ومستوى الميكروفون، ثم يرسل لقطة JSON من الحساسات عبر BLE. يستمر التطبيق في التنبيه حتى يضغط أحدهم على «قبول»، فيرسل رداً إلى اللوحة ويتحول ضوؤها إلى الأخضر.",
    },
    highlights: [
      { en: "Two-way BLE: alert out, acknowledgement back", fr: "BLE bidirectionnel : alerte envoyée, accusé reçu", ar: "BLE باتجاهين: إرسال التنبيه واستلام التأكيد" },
      { en: "Sound-level trigger, not just a button", fr: "Déclenchement par niveau sonore, pas seulement par bouton", ar: "تفعيل بمستوى الصوت وليس بالزر فقط" },
      { en: "Siren, vibration and GPS until accepted", fr: "Sirène, vibration et GPS jusqu'à acceptation", ar: "صفارة واهتزاز وموقع حتى القبول" },
    ],
    stack: ["Flutter", "Dart", "Arduino", "C++", "BLE"],
    github: "https://github.com/kardara/SafeRideFlutter",
  },
  {
    id: "agro-pastoral",
    title: "Complexe Agro-pastoral du Sahel",
    year: "2026",
    category: "web",
    context: { en: "Client work · Chad", fr: "Projet client · Tchad", ar: "مشروع لعميل · تشاد" },
    summary: {
      en: "Website for a team of young Chadian agronomists offering farm consulting, livestock management and field training, with bookings and a blog.",
      fr: "Site d'une équipe de jeunes agronomes tchadiens : conseil agricole, conduite d'élevage et formations terrain, avec réservations et blog.",
      ar: "موقع لفريق من المهندسين الزراعيين التشاديين الشباب يقدم الاستشارات الزراعية وإدارة الماشية والتدريب الميداني، مع الحجوزات ومدونة.",
    },
    highlights: [
      { en: "Service catalogue and booking requests", fr: "Catalogue de services et demandes de réservation", ar: "كتالوج الخدمات وطلبات الحجز" },
      { en: "Multi-page routing with a blog", fr: "Navigation multi-pages avec blog", ar: "تنقل متعدد الصفحات مع مدونة" },
      { en: "Content written for local producers", fr: "Contenu pensé pour les producteurs locaux", ar: "محتوى موجه للمنتجين المحليين" },
    ],
    stack: ["React", "TypeScript", "React Router", "Vite"],
    image: asset("projects/agro-pastoral.webp"),
    github: "https://github.com/kardara/agro-pastoral",
    demo: "https://agro-pastoral.vercel.app",
  },
  {
    id: "cleanex",
    title: "ChadNova CleanEX",
    year: "2025 – 26",
    category: "web",
    context: { en: "Social impact · ChadNova", fr: "Impact social · ChadNova", ar: "أثر اجتماعي · ChadNova" },
    summary: {
      en: "A service initiative that creates cleaning jobs and regular work for vulnerable community members. I worked on the platform used to coordinate and manage the services.",
      fr: "Une initiative de services qui crée des missions de nettoyage et un travail régulier pour des membres vulnérables de la communauté. J'ai travaillé sur la plateforme qui coordonne et gère les services.",
      ar: "مبادرة خدمية توفر فرص عمل في التنظيف وعملاً منتظماً لأفراد المجتمع الأكثر هشاشة. عملت على المنصة التي تُنسَّق وتُدار عبرها الخدمات.",
    },
    highlights: [
      { en: "Currently gives 18 widows regular work", fr: "Offre aujourd'hui un travail régulier à 18 veuves", ar: "توفر حالياً عملاً منتظماً لـ 18 أرملة" },
      { en: "Service coordination and management tools", fr: "Outils de coordination et de gestion des services", ar: "أدوات لتنسيق الخدمات وإدارتها" },
      { en: "Technical implementation of the platform", fr: "Mise en œuvre technique de la plateforme", ar: "التنفيذ التقني للمنصة" },
    ],
    stack: ["React", "Next.js", "Spring Boot", "PostgreSQL"],
  },
  {
    id: "studybuddy",
    title: "StudyBuddy",
    year: "2025",
    category: "web",
    context: { en: "EdTech · AI", fr: "EdTech · IA", ar: "تقنيات التعليم · ذكاء اصطناعي" },
    summary: {
      en: "A learning platform that gives students AI-powered academic help, with an ASP.NET back-end connected to OpenAI and OpenRouter.",
      fr: "Une plateforme d'apprentissage qui offre aux étudiants une aide académique par IA, avec un back-end ASP.NET connecté à OpenAI et OpenRouter.",
      ar: "منصة تعليمية تقدم للطلاب مساعدة أكاديمية بالذكاء الاصطناعي، بخادم ASP.NET متصل بـ OpenAI وOpenRouter.",
    },
    highlights: [
      { en: "AI integration through OpenAI and OpenRouter", fr: "Intégration de l'IA via OpenAI et OpenRouter", ar: "دمج الذكاء الاصطناعي عبر OpenAI وOpenRouter" },
      { en: "ASP.NET back-end and APIs", fr: "Back-end et API en ASP.NET", ar: "خادم وواجهات برمجية بـ ASP.NET" },
      { en: "Features designed around how students learn", fr: "Fonctionnalités pensées autour de l'apprentissage des étudiants", ar: "ميزات مصممة حول طريقة تعلم الطلاب" },
    ],
    stack: ["ASP.NET", "C#", "OpenAI", "OpenRouter"],
  },
  {
    id: "webtech-react",
    title: "Web Technology & React Projects",
    year: "2025 – 26",
    category: "web",
    context: { en: "Teaching · AUCA", fr: "Enseignement · AUCA", ar: "تدريس · AUCA" },
    summary: {
      en: "Hands-on React projects I built while teaching Web Technology & Internet at AUCA: fundamentals, state and forms, CRUD, API integration, routing and authentication.",
      fr: "Projets React pratiques réalisés pendant mon assistanat en Technologies web & Internet à l'AUCA : fondamentaux, état et formulaires, CRUD, intégration d'API, routage et authentification.",
      ar: "مشاريع React عملية أنجزتها أثناء تدريس تقنيات الويب والإنترنت في AUCA: الأساسيات، الحالة والنماذج، عمليات CRUD، ربط الواجهات البرمجية، التوجيه والمصادقة.",
    },
    highlights: [
      { en: "CRUD apps and REST API integration with Axios", fr: "Applications CRUD et intégration d'API REST avec Axios", ar: "تطبيقات CRUD وربط واجهات REST عبر Axios" },
      { en: "React Router navigation and auth concepts", fr: "Navigation React Router et notions d'authentification", ar: "التنقل بـ React Router ومفاهيم المصادقة" },
      { en: "Component-based design for teaching", fr: "Conception par composants, pensée pour l'enseignement", ar: "تصميم قائم على المكونات لأغراض التدريس" },
    ],
    stack: ["React", "JavaScript", "Vite", "Tailwind CSS", "Axios"],
    github: "https://github.com/kardara",
  },
  {
    id: "mytask",
    title: "MyTaskManagement",
    year: "2025",
    category: "web",
    context: { en: "Full-stack", fr: "Full-stack", ar: "تطوير متكامل" },
    summary: {
      en: "Task management app with a React + TypeScript front-end and a Java back-end.",
      fr: "Application de gestion de tâches avec un front-end React + TypeScript et un back-end Java.",
      ar: "تطبيق لإدارة المهام بواجهة React وTypeScript وخادم Java.",
    },
    highlights: [
      { en: "Separate front-end and Java API", fr: "Front-end et API Java séparés", ar: "واجهة وواجهة برمجية Java منفصلتان" },
      { en: "Routing and typed API calls with Axios", fr: "Routage et appels API typés avec Axios", ar: "توجيه واستدعاءات API مضبوطة الأنواع عبر Axios" },
      { en: "Full CRUD task lifecycle", fr: "Cycle de vie CRUD complet des tâches", ar: "دورة حياة كاملة للمهام (إنشاء، قراءة، تعديل، حذف)" },
    ],
    stack: ["React", "TypeScript", "Java", "Tailwind CSS"],
    github: "https://github.com/kardara/MyTaskMangement_BestSeller_Interview_Frontend",
  },
  {
    id: "auca-library",
    title: "AUCA Library System",
    year: "2024",
    category: "desktop",
    context: { en: "University system", fr: "Système universitaire", ar: "نظام جامعي" },
    summary: {
      en: "Desktop library management for AUCA: book inventory, borrowing and returns, student records and reports.",
      fr: "Gestion de bibliothèque sur poste de travail pour l'AUCA : inventaire, emprunts et retours, dossiers étudiants et rapports.",
      ar: "نظام مكتبي لإدارة مكتبة الجامعة: جرد الكتب، الإعارة والإرجاع، سجلات الطلاب والتقارير.",
    },
    highlights: [
      { en: "Borrow and return workflows", fr: "Processus d'emprunt et de retour", ar: "إجراءات الإعارة والإرجاع" },
      { en: "Report generation for administrators", fr: "Génération de rapports pour l'administration", ar: "إنشاء تقارير للإدارة" },
      { en: "Student and book records management", fr: "Gestion des dossiers étudiants et des livres", ar: "إدارة سجلات الطلاب والكتب" },
    ],
    stack: ["Java", "Swing", "MySQL"],
    image: asset("projects/auca-lms.webp"),
    github: "https://github.com/kardara/auca-lms-testing",
  },
  {
    id: "kardara-stock",
    title: "Kardara Stock Management",
    year: "2024",
    category: "web",
    context: { en: "Business tool", fr: "Outil de gestion", ar: "أداة أعمال" },
    summary: {
      en: "Stock control web app with an admin dashboard for inventory, stock movements and reports.",
      fr: "Application web de gestion de stock avec tableau de bord pour l'inventaire, les mouvements et les rapports.",
      ar: "تطبيق ويب لإدارة المخزون مع لوحة تحكم للجرد وحركات المخزون والتقارير.",
    },
    highlights: [
      { en: "Admin dashboard with role-aware modules", fr: "Tableau de bord avec modules selon les rôles", ar: "لوحة تحكم بوحدات حسب الأدوار" },
      { en: "Inventory and stock movement tracking", fr: "Suivi de l'inventaire et des mouvements", ar: "تتبع الجرد وحركات المخزون" },
      { en: "Printable reports", fr: "Rapports imprimables", ar: "تقارير قابلة للطباعة" },
    ],
    stack: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    github: "https://github.com/kardara/Kardara-Stock-Management-System",
  },
  {
    id: "medireminder",
    title: "MediReminder",
    year: "2024",
    category: "mobile",
    context: { en: "Health · Mobile", fr: "Santé · Mobile", ar: "صحة · تطبيق جوال" },
    summary: {
      en: "Medication reminder app that helps patients stick to their treatment with schedules and local notifications that work offline.",
      fr: "Application de rappel de médicaments qui aide les patients à suivre leur traitement, avec plannings et notifications locales hors ligne.",
      ar: "تطبيق تذكير بالأدوية يساعد المرضى على الالتزام بعلاجهم عبر جداول وإشعارات محلية تعمل دون اتصال.",
    },
    highlights: [
      { en: "Dose scheduling and reminders", fr: "Planification des prises et rappels", ar: "جدولة الجرعات والتذكيرات" },
      { en: "Offline-first local storage", fr: "Stockage local, fonctionne hors ligne", ar: "تخزين محلي يعمل دون اتصال" },
      { en: "Cross-platform with Flutter", fr: "Multiplateforme avec Flutter", ar: "متعدد المنصات باستخدام Flutter" },
    ],
    stack: ["Flutter", "Dart", "SQLite"],
  },
];

export const categoryLabels: Record<ProjectCategory, Localized> = {
  web: { en: "Web", fr: "Web", ar: "الويب" },
  mobile: { en: "Mobile & IoT", fr: "Mobile & IoT", ar: "الجوال وإنترنت الأشياء" },
  desktop: { en: "Desktop", fr: "Bureau", ar: "سطح المكتب" },
};
