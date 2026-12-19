import { OFFICIAL_SLOGAN } from "@/lib/constants";

export type Locale = "ar" | "en";

const ar = {
  meta: {
    siteName: "أمان إكس",
    titleTemplate: "%s | أمان إكس",
    homeTitle: "أمان إكس",
    homeDescription:
      "من بيتك لمشروعك وشركتك، AMAN X معك. خدمات منزلية ومشاريع وشركات ودعم فني، ومتجر منتجات تقنية.",
    servicesTitle: "الخدمات",
    servicesDescription:
      "خدمات منزلية، مشاريع، شركات، ودعم فني يجي لمكانك، مع متجر للمنتجات التقنية.",
    supportTitle: "طلب دعم فني",
    supportDescription:
      "أرسل طلب خدمة. مثال الدعم الفني: أعطال شبكة الإنترنت. الفني المناسب ينختار ويجيك.",
    storeTitle: "المتجر",
    storeDescription: "منتجات تقنية. السعر يظهر إذا أضافه المالك، والمحتوى التجريبي موضّح بعلامة.",
    aboutTitle: "عن أمان إكس",
    aboutDescription: "أمان إكس اسمه من كلمة الأمان. من البيت إلى المشروع والشركة.",
    contactTitle: "تواصل معنا",
    contactDescription: "أرسل رسالة لأمان إكس. بيانات التواصل الرسمية تنضاف لما يزوّدنا بها المالك.",
    notFoundTitle: "الصفحة غير موجودة",
  },
  skip: "تخطَّ إلى المحتوى",
  logoAlt: "شعار أمان إكس",
  homeLinkLabel: "أمان إكس، الرئيسية",
  navLabel: "التنقل الرئيسي",
  nav: {
    home: "الرئيسية",
    services: "الخدمات",
    support: "الدعم الفني",
    store: "المتجر",
    about: "عنّا",
    contact: "تواصل معنا",
  },
  menuOpen: "افتح القائمة",
  menuClose: "إغلاق القائمة",
  languageLabel: "اللغة",
  sloganLead: "من بيتك لمشروعك وشركتك، ",
  sloganTail: " معك",
  heroKicker: "من البيت إلى الشركة",
  heroLede:
    "اسم أمان إكس جاي من كلمة «الأمان». نخدمك في بيتك، ومشروعك، وشركتك. وإذا تبي دعم فني، مثل أعطال شبكة الإنترنت، أرسل الطلب والفني المناسب يجيك.",
  ctaSupport: "اطلب دعم فني",
  ctaServices: "شوف الخدمات",
  ctaStore: "شوف المتجر",
  points: {
    visit: {
      title: "الفني يجيك",
      body: "مو بس نموذج تواصل. تطلب الخدمة، والفني المناسب يجي لمكانك.",
    },
    range: {
      title: "من البيت للشركة",
      body: "خدمات منزلية، مشاريع، شركات، ودعم فني. تختار النوع وأنت ترسل الطلب.",
    },
    store: {
      title: "متجر تقني",
      body: "منتجات تقنية تقدر تسأل عنها. السعر يبين إذا كان مضاف، وما نكتبه من عندنا.",
    },
  },
  servicesHeading: "وش نقدمه",
  servicesIntro: "أربع خدمات ميدانية، ومتجر للمنتجات التقنية.",
  serviceDetails: {
    home: {
      title: "خدمات منزلية",
      summary: "شغل البيت اللي يبي فني يجي لمكانك.",
      body: "نغطي الطلبات المنزلية اللي تحتاج زيارة. اكتب وش تحتاج والمنطقة، وإذا فيه فني متاح لخدمات البيت ينربط طلبك فيه. تفاصيل الشغل والموعد تتفق بعد الطلب، وما نعرض أسعار زيارات تقديرية هنا.",
    },
    projects: {
      title: "مشاريع",
      summary: "دعم وتنسيق فني لمشروعك.",
      body: "إذا عندك مشروع وتبي خدمة فنية، أرسل الطلب ووضّح المطلوب. ما نعد في الموقع بمخرجات أو مدد ما نقدر نثبتها. بعد ما يوصل الطلب يصير التنسيق معك.",
    },
    companies: {
      title: "شركات",
      summary: "طلبات الشركات والجهات.",
      body: "الخدمة متاحة للشركات، والطلب يتسجل ببيانات الشخص اللي يتواصل. نطاق التغطية وأي اتفاق لاحق يضيفه المالك، وما نعرضه هنا كأنه جاهز.",
    },
    technical_support: {
      title: "الدعم الفني",
      summary: "مثال: أعطال شبكة الإنترنت. الفني يجيك.",
      body: "الدعم الفني يشمل أعطال مثل شبكة الإنترنت، وضعف الاتصال، وإعداد الأجهزة. تختار نوع العطل، والفني يجيك للموقع. أمان إكس يختار الفني المناسب من المتاحين بنفس التخصص.",
    },
    store: {
      title: "متجر منتجات تقنية",
      summary: "منتجات تقنية، والسعر ينضاف لما يكون جاهز.",
      body: "المتجر يعرض منتجات تقنية. إذا ربط قاعدة البيانات مو مفعّل، تشوف نماذج عرض مكتوب عليها إنها تجريبية. السعر والعملة ما نختلقها. الدفع الإلكتروني مو مفعّل في هالنسخة، وتقدر ترسل استفسار عن المنتج.",
    },
  },
  requestThis: "اطلب هالخدمة",
  openStore: "افتح المتجر",
  howHeading: "كيف يمشي الطلب",
  howIntro: "ثلاث خطوات، من غير مواعيد أو أرقام مخترعة.",
  steps: {
    send: {
      title: "أرسل الطلب",
      body: "اكتب اسمك، ورقم جوالك، ونوع الخدمة، ووصف مختصر، والمنطقة.",
    },
    match: {
      title: "اختيار الفني",
      body: "أمان إكس يدور على فني متاح بنفس التخصص ويربطه بالطلب. إذا ما لقى، الطلب يبقى جديد وما ينحذف.",
    },
    visit: {
      title: "الزيارة",
      body: "الفني يجيك. وقت الزيارة ما يتحدد تلقائيًا من الموقع، ويتفق عليه معك.",
    },
  },
  supportBandTitle: "عطل في الشبكة؟",
  supportBandBody:
    "ابدأ بطلب دعم فني. مثال على الأعطال: شبكة الإنترنت. صف اللي حاصل، واكتب المنطقة والوقت اللي يناسبك.",
  storeHeading: "من المتجر",
  storeIntro:
    "أجهزة ومستلزمات تقنية. إذا شفت علامة «تجريبي» فالمحتوى للعرض فقط، مو سعر ولا منتج مؤكد.",
  aboutTeaserTitle: "الاسم من الأمان",
  aboutTeaserBody:
    "أمان إكس مأخوذ من كلمة «الأمان». الخدمة من بيتك لمشروعك وشركتك، والفني المناسب يجيك إذا كان متاح.",
  aboutMore: "عن أمان إكس",
  contactTeaserTitle: "تبي تكلمنا؟",
  contactTeaserBody:
    "أرسل رسالة من نموذج التواصل. رقم الجوال والبريد والعنوان الرسمي لسّه ما انضافوا، وبنحطهم لما يزوّدنا بهم المالك.",
  contactMore: "تواصل معنا",
  sampleFallback:
    "ربط Supabase مو مفعّل حاليًا. المنتجات اللي تحت محتوى تجريبي للعرض فقط، مو أسعار ولا منتجات مؤكدة.",
  sampleError:
    "ما قدرنا نقرأ المنتجات من قاعدة البيانات. اللي تشوفه محتوى تجريبي للعرض، مو كتالوج مؤكد.",
  sampleMixed: "بعض المنتجات معلّمة كتجريبية، وليست الكتالوج النهائي.",
  sampleBadge: "تجريبي",
  priceMissing: "السعر غير مضاف",
  emptyStoreTitle: "ما فيه منتجات منشورة حاليًا",
  emptyStoreBody:
    "الربط مع قاعدة البيانات شغال، وما فيه منتجات عامة بعد. أضف المنتجات من لوحة Supabase، وبتظهر هنا.",
  paymentNote:
    "الشراء المباشر والدفع الإلكتروني مو مفعّلين. تقدر تسأل عن المنتج، والسعر ينعرض إذا أضافه المالك.",
  inquire: "اسأل عن المنتج",
  categories: {
    network: "شبكات",
    devices: "أجهزة",
    accessories: "إكسسوارات",
  },
  footerBlurb: "من بيتك لمشروعك وشركتك. خدمات ميدانية، دعم فني، ومتجر منتجات تقنية.",
  footerNote: "أي منتج عليه علامة «تجريبي» فهو للعرض فقط.",
  footerOwnerLink: "بيانات التواصل الرسمية",
  footerMark: "أمان إكس",
  about: {
    nameTitle: "الاسم",
    nameBody:
      "أمان إكس، وبالإنجليزي AMAN X، مأخوذ من كلمة «الأمان». الاسم يعكس إن الخدمة تقف معك من البيت إلى المشروع والشركة.",
    sloganTitle: "الشعار",
    sloganNote: "هذا نص الشعار كما يظهر في شاشة بداية التطبيق.",
    workTitle: "وش نسوي",
    workBody:
      "نستقبل طلبات الخدمات المنزلية والمشاريع والشركات، وطلبات الدعم الفني. الفني يجيك للموقع. وفي المتجر نعرض منتجات تقنية بدون ما نختلق أسعار أو تفاصيل تواصل.",
    assignTitle: "كيف ينختار الفني",
    assignBody:
      "إذا كان فيه فني متاح وتخصصه يوافق نوع الطلب، النظام يربطه بالطلب تلقائيًا ويأخذ الأقل تعيينًا مؤخرًا. إذا ما فيه فني متاح، الطلب ينحفظ بحالة جديدة لين يتم التعيين. أسماء الفنيين وأرقامهم ما تننشر في الموقع.",
  },
  supportPage: {
    lede: "اطلب دعم فني، أو اختَر خدمة ثانية من نفس النموذج. مثال الأعطال: شبكة الإنترنت. الفني يجيك، وأمان إكس يختار الفني المناسب إذا كان متاح.",
    asideTitle: "وش يصير بعد الإرسال",
    aside1: "ينحفظ الطلب برقم مرجعي.",
    aside2: "إذا فيه فني متاح بنفس التخصص، ينربط بالطلب. بياناته ما تظهر لك هنا.",
    aside3: "إذا ما فيه فني حاليًا، الطلب يبقى جديد وما يروح عليك.",
  },
  contactPage: {
    lede: "اكتب رسالتك هنا. بيانات التواصل الرسمية تحت، وبانتظار ما يضيفها المالك، عشان ما نحط رقم أو عنوان غير حقيقي.",
    productNote: "استفسارك عن: {product}",
  },
  owner: {
    heading: "بيانات التواصل الرسمية",
    intro: "هالحقول فاضية عمدًا. المالك يضيفها، وما نعرض بدالها أرقام أو عناوين تقديرية.",
    fields: {
      phone: { label: "الجوال", status: "غير مضاف — يضيفه المالك" },
      email: { label: "البريد الإلكتروني", status: "غير مضاف — يضيفه المالك" },
      coverage: { label: "العنوان أو نطاق التغطية", status: "غير مضاف — يضيفه المالك" },
      hours: { label: "ساعات العمل", status: "غير مضاف — يضيفها المالك" },
      registry: { label: "السجل التجاري", status: "غير مضاف — يضيفه المالك إذا رغب" },
      social: { label: "حسابات التواصل", status: "غير مضافة — يضيفها المالك إذا رغب" },
    },
  },
  form: {
    requiredLegend: "الحقول بعلامة * مطلوبة.",
    name: "الاسم",
    phone: "رقم الجوال",
    email: "البريد الإلكتروني",
    emailOptional: "اختياري",
    unspecified: "بدون تحديد",
    serviceType: "نوع الخدمة",
    issueType: "نوع العطل",
    issueHint: "مطلوب للدعم الفني، واختياري لباقي الخدمات.",
    description: "وصف الطلب",
    descriptionPlaceholder: "مثال: الشبكة تقطع في أكثر من غرفة",
    area: "المنطقة",
    areaHint: "اسم الحي أو المنطقة. ما نطلب عنوانًا كاملًا في هالخطوة.",
    areaPlaceholder: "اسم الحي أو المنطقة",
    preferredTime: "الوقت المناسب",
    preferredHint: "اختياري. وقت الزيارة يتفق عليه لاحقًا.",
    preferredPlaceholder: "مثال: باكر بعد العصر",
    location: "تفاصيل الموقع",
    locationHint: "اختياري. تقدر تكتفي باسم المنطقة الحين.",
    subject: "الموضوع",
    message: "الرسالة",
    contactChannelHint: "اكتب الجوال أو البريد، أو الاثنين. عشان نقدر نرد.",
    submitRequest: "أرسل الطلب",
    submitContact: "أرسل الرسالة",
    sending: "جاري الإرسال",
    anotherRequest: "إرسال طلب ثاني",
    anotherMessage: "إرسال رسالة ثانية",
    successRequestTitle: "تم استلام طلبك",
    referenceLabel: "الرقم المرجعي",
    statusAssigned: "انربط فني مناسب بالطلب. بيانات الفني ما تنعرض هنا.",
    statusWaiting: "ما فيه فني متاح بهالتخصص الحين. الطلب محفوظ لين يتم التعيين.",
    successContactTitle: "وصلت رسالتك",
    successContactBody: "استلمنا الرسالة. الرد بيصير على الجوال أو البريد اللي كتبته.",
    notConfigured:
      "الإرسال مو مفعّل الحين لأن ربط Supabase ما اكتمل. اللي كتبته ما انحفظ.",
    notConfiguredNotice:
      "حفظ الطلبات مو مفعّل حاليًا. تقدر تجرب النموذج، بس الإرسال ما ينحفظ لين يكتمل الربط.",
    migration:
      "الربط موجود، بس دالة الحفظ ما انوجدت في قاعدة البيانات. شغّل ملف الهجرة في Supabase.",
    genericError: "ما قدرنا نرسل الحين. حاول مرة ثانية.",
    errors: {
      name: "اكتب الاسم، من حرفين إلى ١٢٠ حرف.",
      phone: "اكتب رقم جوال صحيح، من ٨ إلى ١٥ رقم.",
      email: "البريد غير واضح.",
      service: "اختر نوع الخدمة.",
      issue: "اختر نوع العطل للدعم الفني.",
      description: "وضّح الطلب، من ١٠ حروف إلى ٢٠٠٠.",
      area: "اكتب المنطقة، من حرفين إلى ١٦٠.",
      location: "تفاصيل الموقع طويلة. الحد ٣٠٠ حرف.",
      preferredTime: "الوقت المكتوب طويل. الحد ١٦٠ حرف.",
      subject: "اكتب موضوع، من حرفين إلى ١٦٠.",
      message: "اكتب الرسالة، من ١٠ حروف إلى ٢٠٠٠.",
      contactChannel: "اكتب جوال أو بريد عشان نقدر نرد.",
    },
  },
  issues: {
    internet_network: "أعطال شبكة الإنترنت",
    connection: "ضعف أو انقطاع في الاتصال",
    device_setup: "إعداد جهاز",
    other: "شيء ثاني",
  },
  notFoundBody: "ما لقينا هالصفحة. ارجع للرئيسية أو اختَر صفحة من القائمة.",
  backHome: "الرجوع للرئيسية",
  errorTitle: "صار خلل غير متوقع",
  errorBody: "الصفحة ما اكتملت. حاول مرة ثانية، وإذا استمر الخلل أعد تحميل الصفحة.",
  errorRetry: "حاول مرة ثانية",
} as const;

type Widen<T> = T extends string ? string : { [K in keyof T]: Widen<T[K]> };

const en: Widen<typeof ar> = {
  meta: {
    siteName: "AMAN X",
    titleTemplate: "%s | AMAN X",
    homeTitle: "AMAN X",
    homeDescription:
      "From your home to your project and your company, AMAN X is with you. Home services, projects, companies, technical support, and a tech store.",
    servicesTitle: "Services",
    servicesDescription:
      "Home services, projects, companies, and technical support that comes to you, plus a tech store.",
    supportTitle: "Technical support request",
    supportDescription:
      "Send a service request. An internet network fault is one example. A suitable technician is chosen and comes to you.",
    storeTitle: "Store",
    storeDescription:
      "Tech products. A price appears only after the owner adds it. Sample content is labeled.",
    aboutTitle: "About AMAN X",
    aboutDescription:
      "AMAN X takes its name from the Arabic word الأمان. From the home to the project and the company.",
    contactTitle: "Contact",
    contactDescription:
      "Send AMAN X a message. Official contact details will be added when the owner provides them.",
    notFoundTitle: "Page not found",
  },
  skip: "Skip to content",
  logoAlt: "AMAN X logo",
  homeLinkLabel: "AMAN X, home",
  navLabel: "Main",
  nav: {
    home: "Home",
    services: "Services",
    support: "Support",
    store: "Store",
    about: "About",
    contact: "Contact",
  },
  menuOpen: "Open menu",
  menuClose: "Close menu",
  languageLabel: "Language",
  sloganLead: "From your home to your project and your company, ",
  sloganTail: " is with you.",
  heroKicker: "From home to company",
  heroLede:
    "AMAN X takes its name from the Arabic word «الأمان». We serve your home, your project, and your company. For technical support, such as an internet network fault, send a request and a suitable technician comes to you.",
  ctaSupport: "Request support",
  ctaServices: "View services",
  ctaStore: "View the store",
  points: {
    visit: {
      title: "A technician comes to you",
      body: "This is a service request, not only a contact note. A suitable technician comes to your location.",
    },
    range: {
      title: "Home to company",
      body: "Home services, projects, companies, and technical support. You choose the type when you send the request.",
    },
    store: {
      title: "Tech store",
      body: "Ask about tech products. A price is shown only when one has been added.",
    },
  },
  servicesHeading: "What we offer",
  servicesIntro: "Four field services, and a store for tech products.",
  serviceDetails: {
    home: {
      title: "Home services",
      summary: "Work at home that needs a technician on site.",
      body: "Home requests that need a visit. Describe what you need and the area. If a home-services technician is available, the request is linked to them. The visit details are agreed after the request. This site does not list estimated visit prices.",
    },
    projects: {
      title: "Projects",
      summary: "Technical support and coordination for a project.",
      body: "If a project needs technical help, send a request and describe the work. The site does not promise deliverables or timelines it cannot stand behind. Coordination starts after the request arrives.",
    },
    companies: {
      title: "Companies",
      summary: "Requests for companies and organizations.",
      body: "Companies can send a request through the person making contact. Coverage and any later agreement are added by the owner. They are not presented here as if they were already set.",
    },
    technical_support: {
      title: "Technical support",
      summary: "Example: internet network faults. A technician comes to you.",
      body: "Technical support includes faults such as the internet network, a weak or dropped connection, and device setup. You choose the fault type, and a technician comes to the location. AMAN X picks a suitable available technician in that specialty.",
    },
    store: {
      title: "Tech product store",
      summary: "Tech products. Prices are added when they are ready.",
      body: "The store lists tech products. Until the database is connected, you will see display samples marked as samples. Prices and currency are not invented. Online payment is not part of this version. You can ask about a product.",
    },
  },
  requestThis: "Request this service",
  openStore: "Open the store",
  howHeading: "How a request moves",
  howIntro: "Three steps, with no invented appointments or figures.",
  steps: {
    send: {
      title: "Send the request",
      body: "Add your name, mobile number, service type, a short description, and the area.",
    },
    match: {
      title: "Technician match",
      body: "AMAN X looks for an available technician in the same specialty and links them to the request. If none is available, the request stays new.",
    },
    visit: {
      title: "The visit",
      body: "The technician comes to you. The visit time is not set automatically on the site. It is agreed with you.",
    },
  },
  supportBandTitle: "Network trouble?",
  supportBandBody:
    "Start with a technical support request. An internet network fault is one example. Describe what is happening, and add the area and a time that suits you.",
  storeHeading: "From the store",
  storeIntro:
    "Devices and network supplies. A “Sample” label means the item is display content, not a confirmed product or price.",
  aboutTeaserTitle: "The name comes from الأمان",
  aboutTeaserBody:
    "AMAN X is taken from the Arabic word for safety and peace of mind. The service runs from your home to your project and your company, and a suitable technician comes to you when one is available.",
  aboutMore: "About AMAN X",
  contactTeaserTitle: "Want to talk to us?",
  contactTeaserBody:
    "Send a message with the contact form. The official mobile number, email, and address are not added yet. They will be placed here when the owner provides them.",
  contactMore: "Contact us",
  sampleFallback:
    "Supabase is not connected yet. The products below are sample display content, not confirmed products or prices.",
  sampleError:
    "The products could not be read from the database. What you see is sample display content, not a confirmed catalog.",
  sampleMixed: "Some products are marked as samples. They are not the final catalog.",
  sampleBadge: "Sample",
  priceMissing: "Price not added yet",
  emptyStoreTitle: "No published products yet",
  emptyStoreBody:
    "The database connection works, and there are no public products yet. Add them in the Supabase dashboard and they will show here.",
  paymentNote:
    "Direct checkout and online payment are not enabled. You can ask about a product. A price is shown only after the owner adds it.",
  inquire: "Ask about this product",
  categories: {
    network: "Networks",
    devices: "Devices",
    accessories: "Accessories",
  },
  footerBlurb:
    "From your home to your project and your company. Field services, technical support, and a tech store.",
  footerNote: "A product marked “Sample” is display content only.",
  footerOwnerLink: "Official contact details",
  footerMark: "AMAN X",
  about: {
    nameTitle: "The name",
    nameBody:
      "AMAN X comes from the Arabic word الأمان, a word for safety and peace of mind. The name reflects a service that stays with you from the home to the project and the company.",
    sloganTitle: "Slogan",
    sloganNote: "This is the slogan as it appears on the app splash screen.",
    workTitle: "What we do",
    workBody:
      "We take requests for home services, projects, companies, and technical support. A technician comes to the location. The store lists tech products without invented prices or contact details.",
    assignTitle: "How a technician is chosen",
    assignBody:
      "If an available technician’s specialty matches the request, the system links them automatically and prefers the one who was assigned least recently. If nobody is available, the request is kept as new until someone is assigned. Technician names and numbers are not published on the site.",
    },
  supportPage: {
    lede: "Request technical support, or choose another service in the same form. An internet network fault is one example. A technician comes to you, and AMAN X selects a suitable technician when one is available.",
    asideTitle: "What happens after you send",
    aside1: "The request is saved with a reference code.",
    aside2: "If a technician in that specialty is available, they are linked to the request. Their details are not shown here.",
    aside3: "If nobody is available right now, the request stays new.",
  },
  contactPage: {
    lede: "Write your message here. Official contact details are listed below and are waiting for the owner, so the site does not show a made-up number or address.",
    productNote: "Your question is about: {product}",
  },
  owner: {
    heading: "Official contact details",
    intro:
      "These fields are empty on purpose. The owner adds them. The site does not fill the gap with estimated numbers or addresses.",
    fields: {
      phone: { label: "Mobile", status: "Not added — the owner provides it" },
      email: { label: "Email", status: "Not added — the owner provides it" },
      coverage: { label: "Address or coverage area", status: "Not added — the owner provides it" },
      hours: { label: "Working hours", status: "Not added — the owner provides them" },
      registry: { label: "Commercial registration", status: "Not added — the owner provides it if they want it shown" },
      social: { label: "Social accounts", status: "Not added — the owner provides them if they want them shown" },
    },
  },
  form: {
    requiredLegend: "Fields marked * are required.",
    name: "Name",
    phone: "Mobile number",
    email: "Email",
    emailOptional: "Optional",
    unspecified: "Not specified",
    serviceType: "Service type",
    issueType: "Fault type",
    issueHint: "Required for technical support. Optional for other services.",
    description: "Request details",
    descriptionPlaceholder: "Example: the internet drops in more than one room",
    area: "Area",
    areaHint: "Neighborhood or area name. A full address is not required at this step.",
    areaPlaceholder: "Neighborhood or area",
    preferredTime: "A suitable time",
    preferredHint: "Optional. The visit time is agreed later.",
    preferredPlaceholder: "Example: tomorrow afternoon",
    location: "Location details",
    locationHint: "Optional. The area name is enough for now.",
    subject: "Subject",
    message: "Message",
    contactChannelHint: "Add a mobile number or an email, or both, so we can reply.",
    submitRequest: "Send request",
    submitContact: "Send message",
    sending: "Sending",
    anotherRequest: "Send another request",
    anotherMessage: "Send another message",
    successRequestTitle: "Your request was received",
    referenceLabel: "Reference code",
    statusAssigned: "A suitable technician was linked to this request. Technician details are not shown here.",
    statusWaiting: "No technician is available for this specialty right now. The request is kept until one is assigned.",
    successContactTitle: "Your message arrived",
    successContactBody: "We received the message. A reply can go to the mobile number or email you entered.",
    notConfigured:
      "Sending is not enabled yet because Supabase is not connected. What you entered was not saved.",
    notConfiguredNotice:
      "Saving requests is not enabled yet. You can try the form, but nothing is stored until the connection is in place.",
    migration:
      "The connection exists, but the save function was not found in the database. Run the migration file in Supabase.",
    genericError: "We could not send this right now. Try again.",
    errors: {
      name: "Enter a name, from 2 to 120 characters.",
      phone: "Enter a valid mobile number, 8 to 15 digits.",
      email: "That email does not look valid.",
      service: "Choose a service type.",
      issue: "Choose a fault type for technical support.",
      description: "Describe the request, from 10 to 2000 characters.",
      area: "Enter the area, from 2 to 160 characters.",
      location: "Location details are too long. The limit is 300 characters.",
      preferredTime: "The time text is too long. The limit is 160 characters.",
      subject: "Enter a subject, from 2 to 160 characters.",
      message: "Enter a message, from 10 to 2000 characters.",
      contactChannel: "Enter a mobile number or an email so we can reply.",
    },
  },
  issues: {
    internet_network: "Internet network faults",
    connection: "Weak or dropped connection",
    device_setup: "Device setup",
    other: "Something else",
  },
  notFoundBody: "That page is not here. Go back home or pick a page from the menu.",
  backHome: "Back to home",
  errorTitle: "Something unexpected went wrong",
  errorBody: "This page did not finish loading. Try again, and reload the page if it keeps happening.",
  errorRetry: "Try again",
};

if (`${ar.sloganLead}AMAN X${ar.sloganTail}` !== OFFICIAL_SLOGAN) {
  throw new Error("Arabic slogan does not match the approved wording");
}

export const dictionary = { ar, en };

export function fill(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? "");
}
