const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const siteHeader = document.querySelector("#site-header");
const scrollProgress = document.querySelector("#scroll-progress");
const backToTop = document.querySelector("#back-to-top");
const inquiryForm = document.querySelector("#inquiry-form");
const serviceSelect = document.querySelector("#service-select");
const inquiryMessage = document.querySelector("#inquiry-message");
const sendWhatsappBtn = document.querySelector("#send-whatsapp");
const copyEmailBtn = document.querySelector("#copy-email");
const yearEl = document.querySelector("#year");
const langButtons = document.querySelectorAll("[data-lang-toggle]");
const toastEl = document.querySelector("#toast");

yearEl.textContent = new Date().getFullYear();

const translations = {
  en: {
    skip: "Skip to content",
    navServices: "Services",
    navDemo: "Live Lab",
    navWork: "Projects",
    navProcess: "Process",
    navEstimator: "Estimator",
    navFaq: "FAQ",
    navContact: "Let’s talk",
    eyebrowHero: "Technology that works for you",
    heroTitle: "Better tech.<br><span>Better business.</span>",
    heroIntro:
      "From custom software to the hardware at your counter, Q Soft helps your business run smoothly, securely, and confidently.",
    heroCta: "Start a conversation",
    heroDemoBtn: "Try live demo",
    heroNote: "Practical technology, thoughtful service, lasting support.",
    artCaptionLabel: "YOUR TECHNOLOGY PARTNER",
    artCaptionTitle: "Built around your business.",
    floatingSoftware: "Software<br>development",
    floatingPos: "Point of sale<br>systems",
    floatingHardware: "Hardware<br>care & SLA",
    metric1: "Systems & setups delivered",
    metric2: "Target system reliability",
    metric3: "Responsive technical support",
    metric4Val: "Bilingual",
    metric4: "Full Arabic & English systems",
    heroFooterLeft: "SMALL BUSINESS, SMARTER SYSTEMS",
    heroFooterRight: "SOFTWARE <i>·</i> POS <i>·</i> HARDWARE",
    servicesEyebrow: "What we do",
    servicesTitle: "One partner for your<br>essential technology.",
    servicesIntro:
      "We bring your software, point of sale, and hardware together—so you can focus on the work that matters.",
    serviceTag1: "01 / BUILD",
    serviceBadge1: "Custom",
    softwareTitle: "Software development",
    softwareDesc: "Custom software shaped around the way your business actually works.",
    softwareList1: "Business & desktop applications",
    softwareList2: "Websites and modern web apps",
    softwareList3: "API integrations & workflow automation",
    serviceTag2: "02 / SERVE",
    serviceBadge2: "Most Requested",
    posTitle: "POS systems",
    posDesc: "Reliable point-of-sale solutions that keep everyday transactions moving.",
    posList1: "Fast POS setup & thermal printer config",
    posList2: "Real-time inventory & barcode tracking",
    posList3: "Shift reports & multi-branch sync",
    serviceTag3: "03 / SUPPORT",
    serviceBadge3: "On-Site & Remote",
    hardwareTitle: "Hardware maintenance",
    hardwareDesc: "Practical care and troubleshooting to keep your essential equipment working.",
    hardwareList1: "Deep computer & workstation diagnostics",
    hardwareList2: "SSD/RAM upgrades & thermal servicing",
    hardwareList3: "Network, printer & peripheral repair",
    serviceAction: "Request this service",
    demoEyebrow: "Interactive Solutions Lab",
    demoTitle: "Experience Q Soft quality<br>before we even start.",
    demoIntro:
      "Test our interactive POS checkout, explore live business analytics, or run a simulated hardware health check right here.",
    tabPos: "POS Terminal",
    tabAnalytics: "Business Dashboard",
    tabDiagnostics: "Hardware Diagnostics",
    posReady: "Tap items to add to invoice",
    receiptTitle: "Current Receipt",
    posClear: "Clear",
    posSubtotal: "Subtotal",
    posTax: "VAT (14%)",
    posTotal: "Total",
    posCheckout: "Complete Sale & Print",
    analyticsHeader: "Executive Sales & Stock Overview",
    analyticsSub: "Cloud Sync Active · Multi-Branch",
    periodToday: "Today",
    periodWeek: "This Week",
    periodMonth: "This Month",
    kpiRevenue: "Net Revenue",
    kpiOrders: "Completed Orders",
    kpiTicket: "Avg. Ticket Size",
    kpiSync: "Branch Sync Status",
    kpiOnline: "3/3 Online",
    chartTitle: "Performance Distribution",
    chartUnit: "Normalized Activity",
    diagHeader: "Workstation & Counter Diagnostics",
    diagSub: "Preventative Maintenance Suite",
    diagRun: "Run System Check",
    diagCpu: "CPU & Thermal Management",
    diagCpuDesc: "Fan curve, paste integrity & load stability verified.",
    diagSsd: "NVMe SSD & Data Health",
    diagSsdDesc: "S.M.A.R.T sectors clean, automated daily backup ready.",
    diagPos: "Thermal Printer & Barcode",
    diagPosDesc: "USB/LAN spooler calibrated with zero queue lag.",
    diagNet: "LAN Security & Uptime",
    diagNetDesc: "Router QoS, firewall rules & power surge protection active.",
    workEyebrow: "Selected solutions",
    workTitle: "Built to perform in<br>real businesses.",
    filterAll: "All",
    filterSoftware: "Software",
    filterPos: "POS",
    filterHardware: "Hardware",
    work1Cat: "Web & Retail Ecosystem",
    work1Title: "Awel Maktaba — Digital & Print Platform",
    work1Desc:
      "Interactive stationery catalog, instant print-cost calculator, and counter workflow integration tailored for fast daily customer orders.",
    work1Stat1: "Instant Quote Engine",
    work1Stat2: "Mobile-First RTL UI",
    work2Cat: "Point of Sale & ERP",
    work2Title: "SmartRetail POS & Inventory Suite",
    work2Desc:
      "High-speed bilingual cashier interface with offline resilience, barcode generation, low-stock alerts, and daily profit summaries.",
    work2Stat1: "3× Faster Checkout",
    work2Stat2: "Zero Data Loss",
    work3Cat: "Infrastructure & Hardware",
    work3Title: "Office & Counter Hardware Overhaul",
    work3Desc:
      "Complete workstation speed upgrades, structured counter cabling, thermal printer calibration, and scheduled preventative maintenance.",
    work3Stat1: "4× Boot Speed Gain",
    work3Stat2: "Ongoing SLA Care",
    viewCase: "Inspect case study",
    processEyebrow: "How we work",
    processTitle: "From first call to<br>confident launch.",
    processIntro:
      "A clear, transparent process with zero technical jargon—so you always know what’s next.",
    step1Title: "Discover & Audit",
    step1Desc: "We study your daily workflow, bottlenecks, and existing devices.",
    step2Title: "Design & Plan",
    step2Desc: "Clear scope, transparent cost, and interactive UI preview before coding.",
    step3Title: "Build & Configure",
    step3Desc: "Clean software engineering paired with tested POS and hardware setup.",
    step4Title: "Train & Support",
    step4Desc: "Hands-on team training plus fast remote and on-site care after launch.",
    aboutMarkCaption: "THOUGHTFUL TECH<br>REAL-WORLD SUPPORT",
    aboutEyebrow: "The Q Soft approach",
    aboutTitle: "Good technology<br>should feel simple.",
    aboutDesc:
      "Every business has its own way of doing things. We take time to understand yours, then recommend and build technology that makes sense—without making it complicated.",
    principle1Title: "Understand first",
    principle1Desc: "We start with your goals and day-to-day needs.",
    principle2Title: "Build what fits",
    principle2Desc: "We focus on useful, dependable solutions.",
    principle3Title: "Stay by your side",
    principle3Desc: "Support continues after setup and delivery.",
    estEyebrow: "Smart Scope Planner",
    estTitle: "Estimate your project<br>in 15 seconds.",
    estIntro:
      "Select what you need and see an instant timeline and recommended setup—ready to send in one click.",
    estNeedLabel: "1. Primary Service",
    estOptSoftware: "Custom Software / Web App",
    estOptPos: "POS System & Counter",
    estOptHardware: "Hardware Maintenance",
    estOptBundle: "Complete All-in-One Setup",
    estScaleLabel: "2. Business Scale",
    estScale1: "Single Location / Startup",
    estScale2: "Growing (2–5 Branches)",
    estScale3: "Enterprise / Custom",
    estSpeedLabel: "3. Target Pace",
    estPace1: "Standard Delivery",
    estPace2: "Fast-Track Priority",
    estSummaryKicker: "RECOMMENDED PLAN",
    estTimelineLabel: "Estimated Timeline",
    estSupportLabel: "Included Care",
    estApplyBtn: "Attach Scope & Continue to Contact",
    faqEyebrow: "Common Questions",
    faqTitle: "Clear answers<br>before we begin.",
    faqLead:
      "Everything clients usually ask about timelines, bilingual systems, hardware support, and ongoing maintenance.",
    faq1Q: "Do you support both Arabic and English inside your software and POS?",
    faq1A:
      "Yes. Every web app, custom system, and POS interface we deliver can run smoothly in Arabic (RTL), English (LTR), or switch between both effortlessly—including printed receipts and reports.",
    faq2Q: "Do you provide on-site hardware and POS setup in Cairo?",
    faq2A:
      "Yes! We are based in Nasr City, Cairo and handle on-site installation, workstation diagnostics, thermal printers, barcode scanners, and network setup across Greater Cairo, plus remote support anywhere.",
    faq3Q: "What happens if our internet goes down during POS billing?",
    faq3A:
      "Our POS workflows are built for real retail environments—sales keep moving reliably at the counter even if connectivity fluctuates, syncing seamlessly once back online.",
    faq4Q: "How long does a typical project or maintenance job take?",
    faq4A:
      "Hardware diagnostics & upgrades are usually completed within 24–48 hours. Standard POS setups take 2–5 days, while custom software or websites typically take 1–4 weeks depending on scope.",
    contactEyebrow: "Have a project in mind?",
    contactTitle: "Let’s make your<br>next move a smart one.",
    contactDesc:
      "Tell us what you’re working on. We’ll get back to you quickly and explore the right solution together.",
    contactPersonLabel: "Founder & Lead",
    contactPersonName: "Ahmed Hosni",
    contactPhoneLabel: "Direct Call",
    contactWaLabel: "WhatsApp Chat",
    contactWaAction: "Message instantly ↗",
    contactEmailLabel: "Email",
    copyBtn: "Copy",
    contactLocLabel: "Location",
    contactLocVal: "Nasr City — Cairo, Egypt",
    nameLabel: "Your name",
    emailLabel: "Email or phone",
    serviceLabel: "What can we help with?",
    selectService: "Select a service",
    optionSoftware: "Software development",
    optionPos: "POS systems",
    optionHardware: "Hardware maintenance",
    optionBundle: "Complete business setup (Software + POS + Hardware)",
    optionOther: "Something else",
    messageLabel: "A little about your project",
    submitWhatsapp: "Send via WhatsApp",
    submitLabel: "Open in Email App",
    formNote: "Choose instant WhatsApp messaging or prepare an email directly.",
    footerText: "Thoughtful technology. Dependable support.",
    modalChallenge: "The Challenge",
    modalSolution: "Our Solution",
    modalCta: "Build something similar",
    dockWhatsapp: "WhatsApp",
    namePlaceholder: "How should we address you?",
    emailPlaceholder: "you@company.com / +20...",
    messagePlaceholder: "What are you looking to build, fix, or improve?",
    toastCopied: "Email copied to clipboard",
    toastScopeAttached: "Scope summary attached to your inquiry!",
    toastServiceSelected: "Service pre-selected — tell us a bit more below.",
    toastMissingFields: "Please enter your name and project details first.",
  },
  ar: {
    skip: "انتقل إلى المحتوى",
    navServices: "الخدمات",
    navDemo: "التجربة الحية",
    navWork: "أعمالنا",
    navProcess: "آلية العمل",
    navEstimator: "حاسبة المشروع",
    navFaq: "الأسئلة الشائعة",
    navContact: "تواصل معنا",
    eyebrowHero: "تقنية تعمل لأجل نجاحك",
    heroTitle: "تقنية أفضل.<br><span>أعمال أكثر نجاحًا.</span>",
    heroIntro:
      "من تطوير البرمجيات المخصصة إلى أنظمة نقاط البيع والأجهزة في محلّك، تساعدك Q Soft على تشغيل أعمالك بسلاسة وأمان وثقة.",
    heroCta: "ابدأ المحادثة",
    heroDemoBtn: "جرّب النظام حيًا",
    heroNote: "تقنية عملية، خدمة مدروسة، ودعم مستمر.",
    artCaptionLabel: "شريكك التقني الموثوق",
    artCaptionTitle: "مصممة على مقاس أعمالك.",
    floatingSoftware: "تطوير<br>البرمجيات",
    floatingPos: "أنظمة<br>نقاط البيع",
    floatingHardware: "صيانة الأجهزة<br>والدعم الفني",
    metric1: "نظام وتجهيز تم تسليمه",
    metric2: "اعتمادية واستقرار للأنظمة",
    metric3: "دعم فني واستجابة سريعة",
    metric4Val: "ثنائي اللغة",
    metric4: "أنظمة تدعم العربية والإنجليزية بالكامل",
    heroFooterLeft: "أعمال أصغر، أنظمة أذكى",
    heroFooterRight: "برمجيات <i>·</i> نقاط بيع <i>·</i> صيانة أجهزة",
    servicesEyebrow: "ماذا نقدم",
    servicesTitle: "شريك واحد لكل<br>احتياجاتك التقنية.",
    servicesIntro:
      "نوحّد البرمجيات وأنظمة نقاط البيع والأجهزة—لتتمكن من التركيز على تنمية عملك.",
    serviceTag1: "01 / تطوير",
    serviceBadge1: "حلول مخصصة",
    softwareTitle: "تطوير البرمجيات",
    softwareDesc: "برمجيات مخصصة مصممة بالطريقة التي يعمل بها نشاطك التجاري فعلًا.",
    softwareList1: "تطبيقات الأعمال وسطح المكتب",
    softwareList2: "مواقع إلكترونية وتطبيقات ويب حديثة",
    softwareList3: "ربط الأنظمة (API) وأتمتة المهام",
    serviceTag2: "02 / مبيعات",
    serviceBadge2: "الأكثر طلبًا",
    posTitle: "أنظمة نقاط البيع",
    posDesc: "حلول موثوقة وسريعة لنقاط البيع تجعل معاملاتك اليومية تعمل دون توقف.",
    posList1: "إعداد الكاشير وطابعات الفواتير الحرارية",
    posList2: "متابعة المخزون والباركود لحظيًا",
    posList3: "تقارير الورديات ومزامنة الفروع",
    serviceTag3: "03 / صيانة",
    serviceBadge3: "ميداني وعن بُعد",
    hardwareTitle: "صيانة الأجهزة",
    hardwareDesc: "صيانة احترافية وتشخيص دقيق للحفاظ على سرعة وأداء معداتك الأساسية.",
    hardwareList1: "فحص شامل لأجهزة الكمبيوتر ومحطات العمل",
    hardwareList2: "ترقية SSD والرام وتنظيف التبريد الحراري",
    hardwareList3: "إصلاح الشبكات والطابعات والملحقات",
    serviceAction: "اطلب هذه الخدمة",
    demoEyebrow: "مختبر الحلول التفاعلي",
    demoTitle: "جرّب جودة Q Soft<br>بنفسك قبل أن نبدأ.",
    demoIntro:
      "اختبر شاشة الكاشير التفاعلية، أو استعرض لوحة تحليلات المبيعات، أو شغّل فحصًا محاكيًا لصحة الأجهزة الآن.",
    tabPos: "شاشة الكاشير (POS)",
    tabAnalytics: "لوحة تحليلات الأعمال",
    tabDiagnostics: "فحص صحة الأجهزة",
    posReady: "اضغط على الأصناف لإضافتها للفاتورة",
    receiptTitle: "الفاتورة الحالية",
    posClear: "تفريغ",
    posSubtotal: "المجموع الفرعي",
    posTax: "ضريبة القيمة المضافة (14%)",
    posTotal: "الإجمالي",
    posCheckout: "إتمام البيع والطباعة",
    analyticsHeader: "ملخص المبيعات والمخزون التنفيذي",
    analyticsSub: "مزامنة سحابية نشطة · متعدد الفروع",
    periodToday: "اليوم",
    periodWeek: "هذا الأسبوع",
    periodMonth: "هذا الشهر",
    kpiRevenue: "صافي الإيرادات",
    kpiOrders: "الطلبات المكتملة",
    kpiTicket: "متوسط قيمة الفاتورة",
    kpiSync: "حالة مزامنة الفروع",
    kpiOnline: "3/3 متصل",
    chartTitle: "توزيع الأداء والنشاط",
    chartUnit: "مؤشر الأداء النسبي",
    diagHeader: "تشخيص محطات العمل والكاشير",
    diagSub: "حزمة الصيانة الوقائية",
    diagRun: "تشغيل الفحص الآن",
    diagCpu: "المعالج والتبريد الحراري",
    diagCpuDesc: "تم التحقق من سرعة المراوح، المعجون الحراري، واستقرار الأداء.",
    diagSsd: "صحة وحدة التخزين NVMe والنسخ الاحتياطي",
    diagSsdDesc: "القطاعات سليمة بالكامل والنسخ الاحتياطي اليومي مفعّل.",
    diagPos: "الطابعة الحرارية وقارئ الباركود",
    diagPosDesc: "اتصال USB/LAN معاير بدقة بدون أي تأخير في الطباعة.",
    diagNet: "أمان الشبكة واستقرار الاتصال",
    diagNetDesc: "إعدادات الراوتر والجدار الناري وحماية التيار تعمل بكفاءة.",
    workEyebrow: "نماذج من الحلول",
    workTitle: "حلول مصممة لتعمل<br>بكفاءة في أرض الواقع.",
    filterAll: "الكل",
    filterSoftware: "برمجيات",
    filterPos: "نقاط بيع",
    filterHardware: "أجهزة وصيانة",
    work1Cat: "منصة ويب وتجارة تجزئة",
    work1Title: "أول مكتبة — المنصة الرقمية وحاسبة الطباعة",
    work1Desc:
      "دليل منتجات تفاعلي، حاسبة فورية لتكاليف الطباعة والتصوير، وربط سلس مع طلبات العملاء اليومية.",
    work1Stat1: "حاسبة أسعار فورية",
    work1Stat2: "تصميم متجاوب بالعربية",
    work2Cat: "نقاط البيع وإدارة المخزون",
    work2Title: "منظومة SmartRetail للكاشير والمخازن",
    work2Desc:
      "واجهة كاشير سريعة ثنائية اللغة تعمل حتى مع ضعف الإنترنت، مع طباعة باركود وتنبيهات النواقص.",
    work2Stat1: "أداء بيع أسرع 3 أضعاف",
    work2Stat2: "حماية كاملة للبيانات",
    work3Cat: "البنية التحتية وصيانة الأجهزة",
    work3Title: "تحديث وتأهيل أجهزة المكاتب والكاشير",
    work3Desc:
      "ترقية شاملة لسرعة الأجهزة، تنظيم كابلات الكاشير والشبكة، ومعايرة الطابعات مع خطة صيانة دورية.",
    work3Stat1: "إقلاع أسرع 4 أضعاف",
    work3Stat2: "عقود صيانة ومتابعة",
    viewCase: "استعراض دراسة الحالة",
    processEyebrow: "كيف نعمل",
    processTitle: "من المكالمة الأولى<br>إلى الإطلاق بثقة.",
    processIntro:
      "خطوات واضحة وشفافة بدون تعقيد تقني—لتعرف دائمًا المرحلة الحالية وما يليها.",
    step1Title: "الفهم والمعاينة",
    step1Desc: "ندرس دورة عملك اليومية ونقاط الاختناق والأجهزة المتوفرة لديك.",
    step2Title: "التصميم والتخطيط",
    step2Desc: "تحديد واضح للنطاق والتكلفة ومعاينة تفاعلية للواجهة قبل التنفيذ.",
    step3Title: "التطوير والتجهيز",
    step3Desc: "برمجة متقنة متكاملة مع إعداد نقاط البيع واختبار الأجهزة فعليًا.",
    step4Title: "التدريب والدعم",
    step4Desc: "تدريب عملي لفريقك مع دعم سريع عن بُعد وميدانيًا بعد التسليم.",
    aboutMarkCaption: "تقنية مدروسة<br>ودعم حقيقي على أرض الواقع",
    aboutEyebrow: "نهج Q Soft",
    aboutTitle: "التقنية الجيدة<br>يجب أن تكون بسيطة.",
    aboutDesc:
      "لكل نشاط تجاري طريقته الخاصة في العمل. نأخذ الوقت لفهم احتياجاتك، ثم نوصي ونبني التقنية المناسبة—دون تعقيد.",
    principle1Title: "نفهم أولًا",
    principle1Desc: "نبدأ بأهدافك واحتياجاتك اليومية.",
    principle2Title: "نبني ما يناسبك",
    principle2Desc: "نركز على حلول عملية وموثوقة.",
    principle3Title: "نبقى إلى جانبك",
    principle3Desc: "يستمر الدعم بعد التركيب والتسليم.",
    estEyebrow: "مخطط نطاق المشروع الذكي",
    estTitle: "قدّر خطة مشروعك<br>خلال 15 ثانية.",
    estIntro:
      "اختر احتياجاتك لتظهر لك المدة المتوقعة والتجهيز المقترح فورًا—مع إمكانية إرفاقها بطلبك بضغطة واحدة.",
    estNeedLabel: "1. الخدمة الأساسية",
    estOptSoftware: "برمجيات مخصصة / تطبيق ويب",
    estOptPos: "نظام نقاط بيع وكاشير",
    estOptHardware: "صيانة وترقية أجهزة",
    estOptBundle: "تجهيز متكامل (برمجيات + كاشير + أجهزة)",
    estScaleLabel: "2. حجم النشاط",
    estScale1: "فرع واحد / مشروع ناشئ",
    estScale2: "نشاط متنامٍ (2–5 فروع)",
    estScale3: "مؤسسة / متطلبات خاصة",
    estSpeedLabel: "3. سرعة التنفيذ المطلوبة",
    estPace1: "تنفيذ قياسي",
    estPace2: "أولوية سريعة (Fast-Track)",
    estSummaryKicker: "الخطة المقترحة",
    estTimelineLabel: "المدة التقديرية",
    estSupportLabel: "الرعاية المشمولة",
    estApplyBtn: "إرفاق الخطة والانتقال للتواصل",
    faqEyebrow: "الأسئلة الشائعة",
    faqTitle: "إجابات واضحة<br>قبل أن نبدأ.",
    faqLead:
      "أبرز ما يسأل عنه عملاؤنا حول مدد التنفيذ، دعم العربية والإنجليزية، تجهيزات القاهرة، والصيانة المستمرة.",
    faq1Q: "هل تدعم البرمجيات وأنظمة نقاط البيع اللغتين العربية والإنجليزية؟",
    faq1A:
      "نعم بكل تأكيد. كل موقع أو برنامج أو نظام كاشير نطوره يعمل بسلاسة باللغة العربية (RTL) والإنجليزية (LTR) مع إمكانية التبديل الفوري، بما في ذلك الفواتير المطبوعة والتقارير.",
    faq2Q: "هل تقدمون خدمة التركيب والصيانة ميدانيًا داخل القاهرة؟",
    faq2A:
      "نعم، مقرنا في مدينة نصر – القاهرة، ونغطي التركيب الميداني وفحص الأجهزة والطابعات الحرارية وقارئات الباركود والشبكات في القاهرة الكبرى، مع دعم عن بُعد لجميع المناطق.",
    faq3Q: "ماذا يحدث إذا انقطع الإنترنت أثناء العمل على الكاشير؟",
    faq3A:
      "أنظمة نقاط البيع لدينا مجهزة للعمل في بيئات التجزئة الواقعية؛ حيث تستمر عمليات البيع وطباعة الفواتير دون توقف ثم تتم المزامنة تلقائيًا فور عودة الاتصال.",
    faq4Q: "كم تستغرق مدة تنفيذ المشروع أو الصيانة عادةً؟",
    faq4A:
      "فحص وترقية الأجهزة يتم عادةً خلال 24–48 ساعة، وتجهيز نظام نقاط البيع القياسي يستغرق 2–5 أيام، بينما تستغرق البرمجيات المخصصة أو المواقع من أسبوع إلى 4 أسابيع حسب التفاصيل.",
    contactEyebrow: "هل لديك مشروع قيد التفكير؟",
    contactTitle: "لنحوّل خطوتك التالية<br>إلى خطوة ذكية.",
    contactDesc:
      "أخبرنا بما تعمل عليه. سنتواصل معك سريعًا ونستكشف معًا الحل الأنسب لنشاطك.",
    contactPersonLabel: "المؤسس والمدير التقني",
    contactPersonName: "أحمد حسني",
    contactPhoneLabel: "اتصال مباشر",
    contactWaLabel: "محادثة واتساب",
    contactWaAction: "تواصل فوري عبر واتساب ↗",
    contactEmailLabel: "البريد الإلكتروني",
    copyBtn: "نسخ",
    contactLocLabel: "الموقع",
    contactLocVal: "مدينة نصر — القاهرة، مصر",
    nameLabel: "الاسم",
    emailLabel: "البريد الإلكتروني أو رقم الهاتف",
    serviceLabel: "كيف نستطيع مساعدتك؟",
    selectService: "اختر خدمة",
    optionSoftware: "تطوير البرمجيات",
    optionPos: "أنظمة نقاط البيع",
    optionHardware: "صيانة الأجهزة",
    optionBundle: "تجهيز متكامل (برمجيات + كاشير + أجهزة)",
    optionOther: "شيء آخر",
    messageLabel: "نبذة مختصرة عن مشروعك",
    submitWhatsapp: "إرسال عبر واتساب",
    submitLabel: "فتح في تطبيق البريد",
    formNote: "اختر الإرسال الفوري عبر واتساب أو جهّز رسالة بريد إلكتروني مباشرة.",
    footerText: "تقنية مدروسة. دعم موثوق.",
    modalChallenge: "التحدي",
    modalSolution: "الحل المقدم",
    modalCta: "اطلب نظامًا مشابهًا",
    dockWhatsapp: "واتساب",
    namePlaceholder: "كيف نُخاطبك؟",
    emailPlaceholder: "example@company.com / 010...",
    messagePlaceholder: "ماذا ترغب في بنائه أو إصلاحه أو تطويره؟",
    toastCopied: "تم نسخ البريد الإلكتروني بنجاح",
    toastScopeAttached: "تم إرفاق تفاصيل خطة المشروع بنموذج التواصل!",
    toastServiceSelected: "تم تحديد الخدمة — أخبرنا بالتفاصيل بالأسفل.",
    toastMissingFields: "يرجى كتابة اسمك وتفاصيل المشروع أولًا.",
  },
};

let currentLanguage = localStorage.getItem("qsoft-language") || "en";
let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 3000);
}

/* MENU */
menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute(
    "aria-label",
    currentLanguage === "ar"
      ? isExpanded
        ? "فتح قائمة التنقل"
        : "إغلاق قائمة التنقل"
      : isExpanded
        ? "Open navigation menu"
        : "Close navigation menu"
  );
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  }
});

/* SCROLL PROGRESS & BACK TO TOP */
window.addEventListener(
  "scroll",
  () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (scrollProgress) scrollProgress.style.width = `${pct}%`;
    if (siteHeader) siteHeader.classList.toggle("is-scrolled", scrollTop > 20);
    if (backToTop) backToTop.hidden = scrollTop < 480;
  },
  { passive: true }
);

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* 3D HERO TILT & SPOTLIGHT CARDS */
const heroTiltCard = document.querySelector("#hero-tilt-card");
const heroArt = document.querySelector(".hero-art");
if (heroArt && heroTiltCard && window.matchMedia("(pointer: fine)").matches) {
  heroArt.addEventListener("pointermove", (event) => {
    const bounds = heroArt.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroTiltCard.style.setProperty("--tilt-x", `${(-y * 9).toFixed(2)}deg`);
    heroTiltCard.style.setProperty("--tilt-y", `${(x * 11).toFixed(2)}deg`);
    heroTiltCard.style.setProperty("--glare-x", `${((x + 0.5) * 100).toFixed(1)}%`);
    heroTiltCard.style.setProperty("--glare-y", `${((y + 0.5) * 100).toFixed(1)}%`);
  });
  heroArt.addEventListener("pointerleave", () => {
    heroTiltCard.style.setProperty("--tilt-x", "0deg");
    heroTiltCard.style.setProperty("--tilt-y", "2deg");
  });
}

document.querySelectorAll(".spotlight-card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
  });
});

/* SERVICE QUICK SELECT */
document.querySelectorAll("[data-select-service]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const serviceKey = btn.dataset.selectService;
    if (serviceSelect) {
      serviceSelect.value = serviceKey;
    }
    document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
    showToast(translations[currentLanguage].toastServiceSelected);
  });
});

/* INTERACTIVE LAB: TABS */
const labTabs = document.querySelectorAll("[data-lab-tab]");
const labPanels = document.querySelectorAll("[data-lab-panel]");

labTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.labTab;
    labTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    labPanels.forEach((panel) => {
      const match = panel.dataset.labPanel === target;
      panel.classList.toggle("is-active", match);
      panel.hidden = !match;
    });
  });
});

/* INTERACTIVE LAB: POS SIMULATOR */
const posCatalogData = [
  { id: "p1", sku: "SKU-101", icon: "🖨️", price: 120, en: "Laser Print Pack (50p)", ar: "باقة طباعة ليزر (50 ورقة)" },
  { id: "p2", sku: "SKU-104", icon: "⌨️", price: 450, en: "Wireless Office Kit", ar: "طقم كيبورد وماوس لاسلكي" },
  { id: "p3", sku: "SKU-209", icon: "💾", price: 980, en: "NVMe SSD 256GB", ar: "هارد NVMe SSD 256GB" },
  { id: "p4", sku: "SKU-312", icon: "🧾", price: 185, en: "Thermal Paper Rolls (10x)", ar: "بكر ورق حراري (10 رول)" },
];

let posCart = { p1: 1, p4: 1 };
let invoiceCounter = 1042;

const posProductsEl = document.querySelector("#pos-products");
const posCartEl = document.querySelector("#pos-cart");
const posSubtotalEl = document.querySelector("#pos-subtotal");
const posTaxEl = document.querySelector("#pos-tax");
const posTotalEl = document.querySelector("#pos-total");
const posStatusMsg = document.querySelector("#pos-status-msg");
const receiptIdEl = document.querySelector("#receipt-id");

function formatCurrency(amount) {
  const unit = currentLanguage === "ar" ? "ج.م" : "EGP";
  return `${Math.round(amount).toLocaleString("en-US")} ${unit}`;
}

function renderPosCatalog() {
  if (!posProductsEl) return;
  posProductsEl.innerHTML = posCatalogData
    .map(
      (item) => `
      <button class="pos-product-btn" type="button" data-add-pos="${item.id}">
        <span class="pos-prod-top">
          <span>${item.icon}</span>
          <span class="pos-prod-sku">${item.sku}</span>
        </span>
        <span class="pos-prod-name">${item[currentLanguage]}</span>
        <span class="pos-prod-price">${formatCurrency(item.price)}</span>
      </button>
    `
    )
    .join("");
}

function renderPosCart() {
  if (!posCartEl) return;
  const entries = Object.entries(posCart).filter(([, qty]) => qty > 0);
  if (entries.length === 0) {
    posCartEl.innerHTML = `<div class="receipt-empty">${
      currentLanguage === "ar" ? "لا توجد أصناف في الفاتورة بعد" : "No items added to receipt yet"
    }</div>`;
    posSubtotalEl.textContent = formatCurrency(0);
    posTaxEl.textContent = formatCurrency(0);
    posTotalEl.textContent = formatCurrency(0);
    return;
  }

  let subtotal = 0;
  posCartEl.innerHTML = entries
    .map(([id, qty]) => {
      const product = posCatalogData.find((p) => p.id === id);
      if (!product) return "";
      const lineTotal = product.price * qty;
      subtotal += lineTotal;
      return `
        <div class="receipt-row">
          <div>
            <strong>${product[currentLanguage]}</strong>
            <div class="mono-tag">${formatCurrency(lineTotal)}</div>
          </div>
          <div class="receipt-qty">
            <button class="qty-btn" type="button" data-qty-delta="-1" data-item-id="${id}" aria-label="Decrease">−</button>
            <span class="mono-val">${qty}</span>
            <button class="qty-btn" type="button" data-qty-delta="1" data-item-id="${id}" aria-label="Increase">+</button>
          </div>
        </div>
      `;
    })
    .join("");

  const tax = subtotal * 0.14;
  const total = subtotal + tax;
  posSubtotalEl.textContent = formatCurrency(subtotal);
  posTaxEl.textContent = formatCurrency(tax);
  posTotalEl.textContent = formatCurrency(total);
}

if (posProductsEl) {
  posProductsEl.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-add-pos]");
    if (!btn) return;
    const id = btn.dataset.addPos;
    posCart[id] = (posCart[id] || 0) + 1;
    posStatusMsg.textContent = "";
    renderPosCart();
  });
}

if (posCartEl) {
  posCartEl.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-qty-delta]");
    if (!btn) return;
    const id = btn.dataset.itemId;
    const delta = Number(btn.dataset.qtyDelta);
    posCart[id] = Math.max(0, (posCart[id] || 0) + delta);
    if (posCart[id] === 0) delete posCart[id];
    posStatusMsg.textContent = "";
    renderPosCart();
  });
}

const posClearBtn = document.querySelector("#pos-clear");
if (posClearBtn) {
  posClearBtn.addEventListener("click", () => {
    posCart = {};
    posStatusMsg.textContent = "";
    renderPosCart();
  });
}

const posCheckoutBtn = document.querySelector("#pos-checkout");
if (posCheckoutBtn) {
  posCheckoutBtn.addEventListener("click", () => {
    const hasItems = Object.values(posCart).some((q) => q > 0);
    if (!hasItems) {
      posStatusMsg.textContent =
        currentLanguage === "ar" ? "أضف صنفًا واحدًا على الأقل أولًا." : "Add at least one item first.";
      return;
    }
    posStatusMsg.textContent =
      currentLanguage === "ar"
        ? `✓ تم إصدار الفاتورة #INV-${invoiceCounter} وحفظها بالمخزون!`
        : `✓ Invoice #INV-${invoiceCounter} completed & synced to inventory!`;
    invoiceCounter += 1;
    if (receiptIdEl) receiptIdEl.textContent = `#INV-${invoiceCounter}`;
    posCart = {};
    renderPosCart();
  });
}

/* INTERACTIVE LAB: ANALYTICS */
const analyticsDatasets = {
  today: {
    revenue: 18450,
    revenueDelta: "+14.2%",
    orders: "124",
    ordersDelta: "+9.8%",
    ticket: 149,
    ticketDelta: "+4.1%",
    barsEn: ["10am", "12pm", "2pm", "4pm", "6pm", "8pm", "10pm"],
    barsAr: ["10ص", "12م", "2م", "4م", "6م", "8م", "10م"],
    values: [42, 65, 58, 76, 92, 84, 61],
  },
  week: {
    revenue: 114200,
    revenueDelta: "+18.6%",
    orders: "792",
    ordersDelta: "+12.4%",
    ticket: 144,
    ticketDelta: "+5.3%",
    barsEn: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"],
    barsAr: ["سبت", "أحد", "إثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة"],
    values: [68, 74, 62, 81, 79, 95, 88],
  },
  month: {
    revenue: 486900,
    revenueDelta: "+24.1%",
    orders: "3,210",
    ordersDelta: "+19.5%",
    ticket: 152,
    ticketDelta: "+6.7%",
    barsEn: ["W1", "W2", "W3", "W4", "W5", "W6", "W7"],
    barsAr: ["أ1", "أ2", "أ3", "أ4", "أ5", "أ6", "أ7"],
    values: [54, 66, 72, 84, 78, 91, 97],
  },
};

let currentPeriod = "today";

function renderAnalytics(period) {
  currentPeriod = period;
  const data = analyticsDatasets[period];
  const revEl = document.querySelector("#kpi-revenue");
  const ordEl = document.querySelector("#kpi-orders");
  const ticEl = document.querySelector("#kpi-ticket");
  const barsEl = document.querySelector("#analytics-bars");
  if (!revEl || !barsEl) return;

  revEl.textContent = formatCurrency(data.revenue);
  document.querySelector("#kpi-revenue-delta").textContent = data.revenueDelta;
  ordEl.textContent = data.orders;
  document.querySelector("#kpi-orders-delta").textContent = data.ordersDelta;
  ticEl.textContent = formatCurrency(data.ticket);
  document.querySelector("#kpi-ticket-delta").textContent = data.ticketDelta;

  const labels = currentLanguage === "ar" ? data.barsAr : data.barsEn;
  barsEl.innerHTML = data.values
    .map(
      (val, i) => `
      <div class="bar-col">
        <div class="bar-track"><div class="bar-fill" style="height: ${val}%"></div></div>
        <span class="bar-label">${labels[i]}</span>
      </div>
    `
    )
    .join("");
}

document.querySelectorAll("[data-period]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-period]").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    renderAnalytics(btn.dataset.period);
  });
});

/* INTERACTIVE LAB: HARDWARE DIAGNOSTICS */
const runDiagBtn = document.querySelector("#run-diagnostics");
const diagResults = [
  { en: "56°C · Optimal", ar: "56°C · مثالي", pct: 95 },
  { en: "99% Health", ar: "99% ممتاز", pct: 99 },
  { en: "11ms · Ready", ar: "11ms · جاهز", pct: 97 },
  { en: "Protected", ar: "محمي بالكامل", pct: 94 },
];

if (runDiagBtn) {
  runDiagBtn.addEventListener("click", () => {
    const items = document.querySelectorAll("[data-diag-index]");
    items.forEach((item) => {
      const badge = item.querySelector("[data-diag-status]");
      const bar = item.querySelector(".diag-bar span");
      badge.className = "diag-badge is-scanning";
      badge.textContent = currentLanguage === "ar" ? "جاري الفحص..." : "Scanning...";
      bar.style.width = "35%";
    });

    items.forEach((item, idx) => {
      setTimeout(() => {
        const badge = item.querySelector("[data-diag-status]");
        const bar = item.querySelector(".diag-bar span");
        const res = diagResults[idx];
        badge.className = "diag-badge is-ok";
        badge.textContent = res[currentLanguage];
        bar.style.width = `${res.pct}%`;
      }, 450 + idx * 280);
    });
  });
}

/* WORK FILTER & CASE STUDY MODAL */
document.querySelectorAll("[data-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    document.querySelectorAll(".work-card").forEach((card) => {
      const categories = (card.dataset.category || "").split(" ");
      card.hidden = filter !== "all" && !categories.includes(filter);
    });
  });
});

const caseStudies = {
  awel: {
    kickerEn: "CASE STUDY · WEB & RETAIL",
    kickerAr: "دراسة حالة · ويب وتجارة تجزئة",
    titleEn: "Awel Maktaba — Digital & Print Platform",
    titleAr: "أول مكتبة — المنصة الرقمية وحاسبة الطباعة",
    summaryEn:
      "A fast, bilingual-ready digital storefront and instant print-pricing calculator built to eliminate counter bottlenecks.",
    summaryAr:
      "واجهة رقمية سريعة وحاسبة فورية لتكاليف الطباعة والتصوير صُممت لتقليل وقت الانتظار وتسريع طلبات العملاء.",
    challengeEn:
      "Customers needed quick answers on print, binding, and stationery prices without waiting at the counter or messaging manually.",
    challengeAr:
      "كان العملاء يحتاجون لمعرفة أسعار الطباعة والتغليف والأدوات المكتبية فورًا دون انتظار طويل عند الكاشير أو تكرار الاستفسارات.",
    solutionEn:
      "Built a responsive Arabic RTL catalog with a dynamic print-cost calculator and direct order handoff to the store workflow.",
    solutionAr:
      "تم تطوير دليل منتجات متجاوب باللغة العربية مع حاسبة أسعار لحظية وربط مباشر لاستلام الطلبات.",
    highlightsEn: ["Instant Quote Calculator", "100% Mobile Responsive", "Arabic RTL Architecture"],
    highlightsAr: ["حاسبة أسعار فورية", "متوافق تمامًا مع الجوال", "واجهة عربية احترافية RTL"],
  },
  retail: {
    kickerEn: "CASE STUDY · POS & INVENTORY",
    kickerAr: "دراسة حالة · نقاط البيع والمخزون",
    titleEn: "SmartRetail POS & Inventory Suite",
    titleAr: "منظومة SmartRetail للكاشير والمخازن",
    summaryEn:
      "End-to-end point-of-sale software, barcode labeling, and daily shift reconciliation for busy multi-aisle shops.",
    summaryAr:
      "نظام نقاط بيع متكامل مع طباعة الباركود وجرد المخزون وإقفال الورديات اليومية بدقة عالية.",
    challengeEn:
      "Manual spreadsheets caused stock mismatches, slow checkouts during rush hours, and zero visibility into daily margins.",
    challengeAr:
      "الاعتماد على الملفات اليدوية سبّب أخطاء في الجرد وبطئًا في الكاشير وقت الذروة وصعوبة متابعة الأرباح اليومية.",
    solutionEn:
      "Deployed a keyboard-and-touch-friendly POS terminal with offline resilience, thermal receipt printing, and automated stock alerts.",
    solutionAr:
      "تم تشغيل شاشة كاشير سريعة تدعم اللمس والباركود وتعمل حتى عند انقطاع الإنترنت مع تنبيهات فورية لنواقص المخزون.",
    highlightsEn: ["3× Faster Checkout", "Offline-Resilient Billing", "Automated Low-Stock Alerts"],
    highlightsAr: ["بيع أسرع 3 أضعاف", "يعمل بدون إنترنت", "تنبيهات تلقائية للنواقص"],
  },
  hardware: {
    kickerEn: "CASE STUDY · HARDWARE & INFRASTRUCTURE",
    kickerAr: "دراسة حالة · الأجهزة والبنية التحتية",
    titleEn: "Office & Counter Hardware Overhaul",
    titleAr: "تحديث وتأهيل أجهزة المكاتب والكاشير",
    summaryEn:
      "Full hardware refresh, thermal servicing, SSD upgrades, and structured counter networking for uninterrupted daily operations.",
    summaryAr:
      "رفع كفاءة أجهزة العمل، صيانة التبريد، ترقية وحدات التخزين SSD، وتنظيم شبكة الكاشير لضمان عمل بلا أعطال.",
    challengeEn:
      "Aging counter PCs suffered slow boot times, random thermal shutdowns, and frequent thermal printer disconnects.",
    challengeAr:
      "عانت أجهزة الكاشير القديمة من بطء الإقلاع وإعادة التشغيل المفاجئ وانقطاع الاتصال المتكرر بطابعات الفواتير.",
    solutionEn:
      "Performed full diagnostics, NVMe & RAM upgrades, thermal paste renewal, cable management, and set up automated local backups.",
    solutionAr:
      "تم إجراء فحص شامل وترقية الذاكرة وتركيب NVMe مع صيانة التبريد وتنظيم الكابلات وتفعيل النسخ الاحتياطي التلقائي.",
    highlightsEn: ["4× Faster Boot & Launch", "Zero Thermal Throttling", "Scheduled Care SLA"],
    highlightsAr: ["إقلاع أسرع 4 أضعاف", "حرارة مستقرة تمامًا", "صيانة وقائية مجدولة"],
  },
};

const modalBackdrop = document.querySelector("#case-modal");
const modalClose = document.querySelector("#modal-close");

function openCaseModal(key) {
  const item = caseStudies[key];
  if (!item || !modalBackdrop) return;
  const suffix = currentLanguage === "ar" ? "Ar" : "En";
  document.querySelector("#modal-kicker").textContent = item[`kicker${suffix}`];
  document.querySelector("#modal-title").textContent = item[`title${suffix}`];
  document.querySelector("#modal-summary").textContent = item[`summary${suffix}`];
  document.querySelector("#modal-challenge").textContent = item[`challenge${suffix}`];
  document.querySelector("#modal-solution").textContent = item[`solution${suffix}`];
  document.querySelector("#modal-highlights").innerHTML = item[`highlights${suffix}`]
    .map((h) => `<span>${h}</span>`)
    .join("");
  modalBackdrop.hidden = false;
  document.body.classList.add("modal-open");
}

function closeCaseModal() {
  if (!modalBackdrop) return;
  modalBackdrop.hidden = true;
  document.body.classList.remove("modal-open");
}

document.querySelectorAll("[data-case]").forEach((btn) => {
  btn.addEventListener("click", () => openCaseModal(btn.dataset.case));
});

if (modalClose) modalClose.addEventListener("click", closeCaseModal);
if (modalBackdrop) {
  modalBackdrop.addEventListener("click", (event) => {
    if (event.target === modalBackdrop) closeCaseModal();
  });
}
const modalCta = document.querySelector("#modal-cta");
if (modalCta) modalCta.addEventListener("click", closeCaseModal);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modalBackdrop && !modalBackdrop.hidden) {
    closeCaseModal();
  }
});

/* PROJECT ESTIMATOR */
const estState = {
  service: "software",
  scale: "single",
  pace: "standard",
};

const estTemplates = {
  software: {
    titleEn: "Tailored Software / Web App",
    titleAr: "برمجيات مخصصة / تطبيق ويب",
    weeks: [1, 3],
    includesEn: [
      "Custom UI/UX tailored to your brand",
      "Arabic (RTL) & English (LTR) support",
      "Clean deployment & source ownership",
    ],
    includesAr: [
      "تصميم واجهة مخصصة لهوية نشاطك",
      "دعم كامل للعربية (RTL) والإنجليزية",
      "إطلاق سلس وتسليم كامل للنظام",
    ],
  },
  pos: {
    titleEn: "Complete POS & Counter Setup",
    titleAr: "منظومة كاشير ونقاط بيع متكاملة",
    weeks: [0.5, 1.5],
    includesEn: [
      "Fast cashier workflow & receipt layout",
      "Barcode, printer & scanner calibration",
      "Staff training & daily shift reporting",
    ],
    includesAr: [
      "واجهة بيع سريعة وتصميم الفواتير",
      "ضبط قارئ الباركود والطابعة الحرارية",
      "تدريب الموظفين وتقارير الورديات",
    ],
  },
  hardware: {
    titleEn: "Hardware Diagnostics & Care Plan",
    titleAr: "صيانة شاملة وترقية للأجهزة",
    weeks: [0.2, 0.5],
    includesEn: [
      "Full component & thermal health audit",
      "SSD / RAM performance upgrades",
      "Network stability & backup setup",
    ],
    includesAr: [
      "فحص شامل للمكونات والتبريد",
      "ترقية الأداء عبر SSD والذاكرة",
      "ضبط استقرار الشبكة والنسخ الاحتياطي",
    ],
  },
  bundle: {
    titleEn: "All-in-One Business Tech Suite",
    titleAr: "باقة التأسيس التقني الشاملة للأعمال",
    weeks: [2, 4],
    includesEn: [
      "Custom software + POS integration",
      "Counter hardware & network deployment",
      "Priority SLA & ongoing technical partner",
    ],
    includesAr: [
      "برمجيات مخصصة مرتبطة بنظام الكاشير",
      "تجهيز أجهزة الكاشير والشبكة بالكامل",
      "أولوية دعم فني وشراكة تقنية مستمرة",
    ],
  },
};

function updateEstimatorUI() {
  const tpl = estTemplates[estState.service];
  const scaleMult = estState.scale === "single" ? 1 : estState.scale === "growing" ? 1.5 : 2.1;
  const paceMult = estState.pace === "fast" ? 0.7 : 1;

  let minDays = Math.max(1, Math.round(tpl.weeks[0] * 7 * scaleMult * paceMult));
  let maxDays = Math.max(minDays + 1, Math.round(tpl.weeks[1] * 7 * scaleMult * paceMult));

  let timelineText = "";
  if (maxDays <= 6) {
    timelineText =
      currentLanguage === "ar" ? `${minDays}–${maxDays} أيام` : `${minDays}–${maxDays} Days`;
  } else {
    const minW = Math.max(1, Math.round(minDays / 7));
    const maxW = Math.max(minW + 1, Math.round(maxDays / 7));
    timelineText =
      currentLanguage === "ar" ? `${minW}–${maxW} أسابيع` : `${minW}–${maxW} Weeks`;
  }

  const careText =
    estState.scale === "enterprise"
      ? currentLanguage === "ar"
        ? "تدريب + عقد SLA مخصص"
        : "Training + Dedicated SLA"
      : currentLanguage === "ar"
        ? "تدريب + دعم 90 يومًا"
        : "Training + 90-Day Support";

  const titleEl = document.querySelector("#est-plan-title");
  const timeEl = document.querySelector("#est-timeline");
  const careEl = document.querySelector("#est-care");
  const listEl = document.querySelector("#est-includes");
  if (!titleEl || !listEl) return;

  titleEl.textContent = currentLanguage === "ar" ? tpl.titleAr : tpl.titleEn;
  timeEl.textContent = timelineText;
  careEl.textContent = careText;
  const items = currentLanguage === "ar" ? tpl.includesAr : tpl.includesEn;
  listEl.innerHTML = items.map((li) => `<li>${li}</li>`).join("");
}

document.querySelectorAll("[data-est-group]").forEach((group) => {
  group.addEventListener("click", (event) => {
    const btn = event.target.closest(".est-chip");
    if (!btn) return;
    group.querySelectorAll(".est-chip").forEach((c) => c.classList.remove("is-selected"));
    btn.classList.add("is-selected");
    estState[group.dataset.estGroup] = btn.dataset.value;
    updateEstimatorUI();
  });
});

const estApplyBtn = document.querySelector("#est-apply");
if (estApplyBtn) {
  estApplyBtn.addEventListener("click", () => {
    if (serviceSelect) serviceSelect.value = estState.service;
    const planTitle = document.querySelector("#est-plan-title")?.textContent || "";
    const timeline = document.querySelector("#est-timeline")?.textContent || "";
    const prefix =
      currentLanguage === "ar"
        ? `الخطة المقترحة من الحاسبة: ${planTitle} (${timeline})\nالتفاصيل الإضافية: `
        : `Estimated Scope: ${planTitle} (${timeline})\nAdditional details: `;
    if (inquiryMessage) {
      inquiryMessage.value = prefix;
      inquiryMessage.focus();
    }
    document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
    showToast(translations[currentLanguage].toastScopeAttached);
  });
}

/* FAQ ACCORDION */
document.querySelectorAll(".faq-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const item = trigger.closest(".faq-item");
    const isOpen = item.classList.contains("is-open");
    document.querySelectorAll(".faq-item").forEach((other) => {
      other.classList.remove("is-open");
      other.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
    });
    if (!isOpen) {
      item.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
    }
  });
});

/* CONTACT: COPY EMAIL, WHATSAPP & MAILTO */
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("ahmed8787758@gmail.com");
      showToast(translations[currentLanguage].toastCopied);
    } catch {
      showToast("ahmed8787758@gmail.com");
    }
  });
}

function getInquiryValues() {
  const formData = new FormData(inquiryForm);
  const serviceOption = serviceSelect.options[serviceSelect.selectedIndex];
  return {
    name: String(formData.get("name") || "").trim(),
    contact: String(formData.get("email") || "").trim(),
    service: serviceOption ? serviceOption.textContent : "",
    message: String(formData.get("message") || "").trim(),
  };
}

if (sendWhatsappBtn) {
  sendWhatsappBtn.addEventListener("click", () => {
    const { name, contact, service, message } = getInquiryValues();
    if (!name || !message) {
      showToast(translations[currentLanguage].toastMissingFields);
      inquiryForm.reportValidity();
      return;
    }
    const text =
      currentLanguage === "ar"
        ? `مرحبًا Q Soft،\nالاسم: ${name}\nالتواصل: ${contact || "-"}\nالخدمة: ${service}\nالتفاصيل:\n${message}`
        : `Hello Q Soft,\nName: ${name}\nContact: ${contact || "-"}\nService: ${service}\nProject details:\n${message}`;
    window.open(`https://wa.me/201020797948?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  });
}

inquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const { name, contact, service, message } = getInquiryValues();
  const subject = `Q Soft inquiry: ${service}`;
  const body = [
    `Name: ${name}`,
    `Contact: ${contact}`,
    `Service: ${service}`,
    "",
    "Project details:",
    message,
  ].join("\n");

  window.location.href = `mailto:ahmed8787758@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

/* LANGUAGE SWITCHER */
function applyLanguage(language) {
  const isArabic = language === "ar";
  currentLanguage = language;
  document.documentElement.lang = isArabic ? "ar" : "en";
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
  document.body.classList.toggle("rtl", isArabic);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = translations[language][element.dataset.i18n];
    if (value) element.innerHTML = value;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (translations[language][key]) {
      element.placeholder = translations[language][key];
    }
  });

  langButtons.forEach((btn) => {
    btn.textContent = isArabic ? "English" : "عربي";
    btn.setAttribute("aria-label", isArabic ? "Switch to English" : "Switch to Arabic");
  });

  menuToggle.setAttribute("aria-label", isArabic ? "فتح قائمة التنقل" : "Open navigation menu");
  navigation.setAttribute("aria-label", isArabic ? "التنقل الرئيسي" : "Main navigation");
  localStorage.setItem("qsoft-language", language);

  renderPosCatalog();
  renderPosCart();
  renderAnalytics(currentPeriod);
  updateEstimatorUI();
}

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    applyLanguage(currentLanguage === "ar" ? "en" : "ar");
  });
});

applyLanguage(currentLanguage);

/* REVEAL & METRIC COUNT-UP */
const revealTargets = document.querySelectorAll(
  ".section-heading, .service-card, .lab-shell, .work-card, .process-step, .about-mark, .about-copy, .estimator-controls, .estimator-summary, .faq-item, .contact-copy, .contact-form, .principles > div"
);

revealTargets.forEach((element) => element.classList.add("reveal-ready"));

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}

const counterEls = document.querySelectorAll(".metric-value[data-count]");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const countObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.count);
        const decimals = Number(el.dataset.decimals || 0);
        const suffix = el.dataset.suffix || "";
        const duration = 900;
        const start = performance.now();

        function tick(now) {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const val = (target * eased).toFixed(decimals);
          el.textContent = `${val}${suffix}`;
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        observer.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );
  counterEls.forEach((el) => countObserver.observe(el));
}
