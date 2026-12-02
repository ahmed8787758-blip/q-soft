const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const inquiryForm = document.querySelector("#inquiry-form");
const year = document.querySelector("#year");
const languageToggle = document.querySelector("#language-toggle");

year.textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  if (currentLanguage === "ar") {
    menuToggle.setAttribute("aria-label", isExpanded ? "فتح قائمة التنقل" : "إغلاق قائمة التنقل");
  } else {
    menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  }
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", currentLanguage === "ar" ? "فتح قائمة التنقل" : "Open navigation menu");
    navigation.classList.remove("is-open");
  }
});

inquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(inquiryForm);
  const subject = `Q Soft inquiry: ${formData.get("service")}`;
  const body = [
    `Name: ${formData.get("name")}`,
    `Email: ${formData.get("email")}`,
    `Service: ${formData.get("service")}`,
    "",
    "Project details:",
    formData.get("message"),
  ].join("\n");

  window.location.href = `mailto:ahmed8787758@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

const translations = {
  en: {
    navServices: "Services",
    navAbout: "About",
    navContact: "Let’s talk",
    skip: "Skip to content",
    eyebrowHero: "Technology that works for you",
    heroTitle: "Better tech.<br><span>Better business.</span>",
    heroIntro: "From custom software to the hardware at your counter, Q Soft helps your business run smoothly, securely, and confidently.",
    heroCta: "Start a conversation",
    heroLink: "Explore our services",
    heroNote: "Practical technology, thoughtful service, lasting support.",
    servicesEyebrow: "What we do",
    servicesTitle: "One partner for your<br>essential technology.",
    servicesIntro: "We bring your software, point of sale, and hardware together—so you can focus on the work that matters.",
    softwareTitle: "Software development",
    softwareDesc: "Custom software shaped around the way your business actually works.",
    softwareList1: "Business applications",
    softwareList2: "Websites and web apps",
    softwareList3: "Integrations and improvements",
    posTitle: "POS systems",
    posDesc: "Reliable point-of-sale solutions that keep everyday transactions moving.",
    posList1: "POS setup and configuration",
    posList2: "Hardware and software support",
    posList3: "Workflows tailored to your needs",
    hardwareTitle: "Hardware maintenance",
    hardwareDesc: "Practical care and troubleshooting to keep your essential equipment working.",
    hardwareList1: "Computer diagnostics",
    hardwareList2: "Maintenance and upgrades",
    hardwareList3: "Hardware troubleshooting",
    aboutEyebrow: "The Q Soft approach",
    aboutTitle: "Good technology<br>should feel simple.",
    aboutDesc: "Every business has its own way of doing things. We take time to understand yours, then recommend and build technology that makes sense—without making it complicated.",
    principle1Title: "Understand first",
    principle1Desc: "We start with your goals and day-to-day needs.",
    principle2Title: "Build what fits",
    principle2Desc: "We focus on useful, dependable solutions.",
    principle3Title: "Stay by your side",
    principle3Desc: "Support continues after setup and delivery.",
    contactEyebrow: "Have a project in mind?",
    contactTitle: "Let’s make your<br>next move a smart one.",
    contactDesc: "Tell us what you’re working on. We’ll get back to you and explore the right solution together.",
    nameLabel: "Your name",
    emailLabel: "Email address",
    serviceLabel: "What can we help with?",
    selectService: "Select a service",
    optionSoftware: "Software development",
    optionPos: "POS systems",
    optionHardware: "Hardware maintenance",
    optionOther: "Something else",
    messageLabel: "A little about your project",
    submitLabel: "Prepare your message",
    formNote: "Your default email app will open with your inquiry ready to send.",
    footerText: "Thoughtful technology. Dependable support.",
  },
  ar: {
    navServices: "الخدمات",
    navAbout: "من نحن",
    navContact: "تواصل معنا",
    skip: "انتقل إلى المحتوى",
    eyebrowHero: "تقنية تعمل لأجل نجاحك",
    heroTitle: "تقنية أفضل.<br><span>أعمال أكثر نجاحًا.</span>",
    heroIntro: "من تطوير البرمجيات المخصصة إلى الأجهزة في محلّك، تساعدك Q Soft على تشغيل أعمالك بسلاسة وأمان وثقة.",
    heroCta: "ابدأ المحادثة",
    heroLink: "استكشف خدماتنا",
    heroNote: "تقنية عملية، وخدمة مدروسة، ودعم مستمر.",
    servicesEyebrow: "ماذا نقدم",
    servicesTitle: "شريك واحد لكل<br>احتياجاتك التقنية.",
    servicesIntro: "نوحّد البرمجيات وأنظمة نقاط البيع والأجهزة—لتتمكن من التركيز على العمل الذي يهمك.",
    softwareTitle: "تطوير البرمجيات",
    softwareDesc: "برمجيات مخصصة مصممة بالطريقة التي تعمل بها أعمالك فعلًا.",
    softwareList1: "تطبيقات الأعمال",
    softwareList2: "المواقع وتطبيقات الويب",
    softwareList3: "التكامل والتحسينات",
    posTitle: "أنظمة نقاط البيع",
    posDesc: "حلول موثوقة لنقاط البيع تجعل المعاملات اليومية تعمل دون توقف.",
    posList1: "إعداد وضبط أنظمة نقاط البيع",
    posList2: "دعم الأجهزة والبرمجيات",
    posList3: "تدفقات عمل تناسب احتياجاتك",
    hardwareTitle: "صيانة الأجهزة",
    hardwareDesc: "صيانة عملية وتشخيص أعطال للحفاظ على أداء معداتك الأساسية.",
    hardwareList1: "تشخيص أعطال الحواسيب",
    hardwareList2: "الصيانة والترقية",
    hardwareList3: "استكشاف أعطال الأجهزة وإصلاحها",
    aboutEyebrow: "نهج Q Soft",
    aboutTitle: "التقنية الجيدة<br>يجب أن تكون بسيطة.",
    aboutDesc: "لكل نشاط تجاري طريقته الخاصة في العمل. نأخذ الوقت لفهم احتياجاتك، ثم نوصي ونبني التقنية المناسبة—دون تعقيد.",
    principle1Title: "نفهم أولًا",
    principle1Desc: "نبدأ بأهدافك واحتياجاتك اليومية.",
    principle2Title: "نبني ما يناسبك",
    principle2Desc: "نركز على حلول عملية وموثوقة.",
    principle3Title: "نبقى إلى جانبك",
    principle3Desc: "يستمر الدعم بعد التركيب والتسليم.",
    contactEyebrow: "هل لديك مشروع قيد التفكير؟",
    contactTitle: "لنحوّل خطوتك التالية<br>إلى خطوة ذكية.",
    contactDesc: "أخبرنا بما تعمل عليه. سنتواصل معك ونستكشف معًا الحل الأنسب.",
    nameLabel: "الاسم",
    emailLabel: "البريد الإلكتروني",
    serviceLabel: "كيف نستطيع مساعدتك؟",
    selectService: "اختر خدمة",
    optionSoftware: "تطوير البرمجيات",
    optionPos: "أنظمة نقاط البيع",
    optionHardware: "صيانة الأجهزة",
    optionOther: "شيء آخر",
    messageLabel: "نبذة مختصرة عن مشروعك",
    submitLabel: "جهّز رسالتك",
    formNote: "سيتم فتح تطبيق البريد الافتراضي مع تجهيز طلبك للإرسال.",
    footerText: "تقنية مدروسة. دعم موثوق.",
  },
};

let currentLanguage = localStorage.getItem("qsoft-language") || "en";

function applyLanguage(language) {
  const isArabic = language === "ar";
  document.documentElement.lang = isArabic ? "ar" : "en";
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
  document.body.classList.toggle("rtl", isArabic);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = translations[language][element.dataset.i18n];
    if (value) element.innerHTML = value;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    const placeholders = {
      en: {
        namePlaceholder: "How should we address you?",
        messagePlaceholder: "What are you looking to build, fix, or improve?",
      },
      ar: {
        namePlaceholder: "كيف نُخاطبك؟",
        messagePlaceholder: "ماذا ترغب في البناء أو الإصلاح أو التحسين؟",
      },
    };
    element.placeholder = placeholders[language][key];
  });

  languageToggle.textContent = isArabic ? "English" : "عربي";
  languageToggle.setAttribute(
    "aria-label",
    isArabic ? "Switch to English" : "Switch to Arabic"
  );
  menuToggle.setAttribute(
    "aria-label",
    isArabic ? "فتح قائمة التنقل" : "Open navigation menu"
  );
  document.querySelector(".navigation").setAttribute(
    "aria-label",
    isArabic ? "التنقل الرئيسي" : "Main navigation"
  );
  localStorage.setItem("qsoft-language", language);
  currentLanguage = language;
}

languageToggle.addEventListener("click", () => {
  applyLanguage(currentLanguage === "ar" ? "en" : "ar");
});

applyLanguage(currentLanguage);

const revealTargets = document.querySelectorAll(
  ".section-heading, .service-card, .about-mark, .about-copy, .contact-copy, .contact-form, .principles > div"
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
    { threshold: 0.14 }
  );

  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}

const heroArt = document.querySelector(".hero-art");
const artFrame = document.querySelector(".art-frame");

if (heroArt && artFrame && window.matchMedia("(pointer: fine)").matches) {
  heroArt.addEventListener("pointermove", (event) => {
    const bounds = heroArt.getBoundingClientRect();
    const offsetX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const offsetY = (event.clientY - bounds.top) / bounds.height - 0.5;

    artFrame.style.setProperty("--pointer-x", `${offsetX * 10}px`);
    artFrame.style.setProperty("--pointer-y", `${offsetY * 10}px`);
  });

  heroArt.addEventListener("pointerleave", () => {
    artFrame.style.setProperty("--pointer-x", "0px");
    artFrame.style.setProperty("--pointer-y", "0px");
  });
}
