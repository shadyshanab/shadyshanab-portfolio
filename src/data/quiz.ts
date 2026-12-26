import type { Locale } from '@/i18n/config';

export interface QuizQuestion {
  question: string;
  options: { id: string; text: string; isCorrect: boolean }[];
}

const en: QuizQuestion[] = [
  {
    question: "What are the two broad categories of performance issues in React applications?",
    options: [
      { id: "A", text: "Big bottlenecks and small accumulated issues", isCorrect: true },
      { id: "B", text: "Memory leaks and network latency", isCorrect: false },
      { id: "C", text: "Synchronous blocks and asynchronous delays", isCorrect: false },
      { id: "D", text: "Client-side errors and server-side errors", isCorrect: false },
    ]
  },
  {
    question: "What feature in React Developer Tools helps identify unnecessary re-renders?",
    options: [
      { id: "A", text: "Component highlighting that flashes when re-rendering occurs", isCorrect: true },
      { id: "B", text: "Automatic code refactoring suggestions for components", isCorrect: false },
      { id: "C", text: "Real-time API call monitoring and response times", isCorrect: false },
      { id: "D", text: "Memory usage graphs for each component instance", isCorrect: false },
    ]
  },
  {
    question: "What React features introduced in versions 18 and 19 help solve major performance problems?",
    options: [
      { id: "A", text: "Automatic code splitting and lazy loading modules", isCorrect: false },
      { id: "B", text: "Server-side rendering and static site generation", isCorrect: false },
      { id: "C", text: "Built-in state management and global context stores", isCorrect: false },
      { id: "D", text: "Transitions and React Fiber architecture improvements", isCorrect: true },
    ]
  },
  {
    question: "Why are accumulated small performance issues considered more insidious than single large bottlenecks?",
    options: [
      { id: "A", text: "They are impossible to detect with profiling tools", isCorrect: false },
      { id: "B", text: "They require complete application rewrites to resolve", isCorrect: false },
      { id: "C", text: "They only affect older browsers and mobile devices", isCorrect: false },
      { id: "D", text: "They accumulate gradually and become difficult to refactor", isCorrect: true },
    ]
  },
  {
    question: "What approach can help prevent the accumulation of small performance issues?",
    options: [
      { id: "A", text: "Using only class components instead of functional components", isCorrect: false },
      { id: "B", text: "Rewriting components every month to maintain freshness", isCorrect: false },
      { id: "C", text: "Identifying and addressing issues early during code reviews", isCorrect: true },
      { id: "D", text: "Avoiding the use of third-party libraries entirely", isCorrect: false },
    ]
  },
  {
    question: "What is the golden rule of performance optimization?",
    options: [
      { id: "A", text: "Not doing stuff is faster than doing stuff", isCorrect: true },
      { id: "B", text: "Caching everything is always the best approach", isCorrect: false },
      { id: "C", text: "Re-rendering frequently improves user experience", isCorrect: false },
      { id: "D", text: "Always use memoization for better performance", isCorrect: false },
    ]
  },
  {
    question: "What is one of the main risks of overusing React.memo and memoization?",
    options: [
      { id: "A", text: "Cache invalidation bugs can be extremely difficult to debug", isCorrect: true },
      { id: "B", text: "It can improve performance in all cases", isCorrect: false },
      { id: "C", text: "It makes the application run faster automatically", isCorrect: false },
      { id: "D", text: "It reduces the complexity of the codebase", isCorrect: false },
    ]
  },
  {
    question: "Why is 'feeling fast' considered almost as valuable as actually being fast?",
    options: [
      { id: "A", text: "It eliminates the need for code optimization", isCorrect: false },
      { id: "B", text: "It automatically reduces the application's bundle size", isCorrect: false },
      { id: "C", text: "It requires less server resources to implement", isCorrect: false },
      { id: "D", text: "Preloading and optimistic UI updates improve perceived performance without actual speed gains", isCorrect: true },
    ]
  },
  {
    question: "What problem do React's useTransition and similar hooks primarily solve?",
    options: [
      { id: "A", text: "They eliminate the need for state management", isCorrect: false },
      { id: "B", text: "They reduce server response times significantly", isCorrect: false },
      { id: "C", text: "They provide the ability to prioritize urgent updates over less important ones", isCorrect: true },
      { id: "D", text: "They automatically memoize all components", isCorrect: false },
    ]
  },
  {
    question: "When might paying a slight performance cost upfront be beneficial?",
    options: [
      { id: "A", text: "When the application has minimal user interaction requirements", isCorrect: false },
      { id: "B", text: "When users will spend extended time in an application and benefit from snappy interactions", isCorrect: true },
      { id: "C", text: "When building content sites that need fast initial page loads", isCorrect: false },
      { id: "D", text: "When server resources are unlimited and cost is not a factor", isCorrect: false },
    ]
  }
];

/** Same questions and options, in the same order. */
const ar: [question: string, options: string[]][] = [
  ["ما الفئتان الرئيسيتان لمشكلات الأداء في تطبيقات React؟", [
    "اختناقات كبيرة ومشكلات صغيرة متراكمة",
    "تسريبات الذاكرة وبطء الشبكة",
    "التنفيذ المتزامن الحاجب والتأخيرات غير المتزامنة",
    "أخطاء من جهة العميل وأخطاء من جهة الخادم",
  ]],
  ["ما الميزة في React Developer Tools التي تساعد على اكتشاف عمليات إعادة العرض غير الضرورية؟", [
    "تمييز المكوّنات بوميض عند إعادة عرضها",
    "اقتراحات آلية لإعادة هيكلة كود المكوّنات",
    "مراقبة فورية لطلبات API وأزمنة استجابتها",
    "رسوم بيانية لاستهلاك كل مكوّن من الذاكرة",
  ]],
  ["ما مزايا React في الإصدارين 18 و19 التي تساعد على حل مشكلات الأداء الكبيرة؟", [
    "تقسيم الكود التلقائي والتحميل الكسول للوحدات",
    "العرض من جهة الخادم وتوليد المواقع الثابتة",
    "إدارة حالة مدمجة ومخازن سياق عامة",
    "الانتقالات (Transitions) وتحسينات بنية React Fiber",
  ]],
  ["لماذا تُعد مشكلات الأداء الصغيرة المتراكمة أخطر من الاختناقات الكبيرة المنفردة؟", [
    "لأن أدوات التحليل لا تستطيع اكتشافها",
    "لأن حلها يتطلب إعادة كتابة التطبيق بالكامل",
    "لأنها لا تؤثر إلا في المتصفحات القديمة والأجهزة المحمولة",
    "لأنها تتراكم تدريجيًا وتصبح إعادة هيكلتها صعبة",
  ]],
  ["ما الأسلوب الذي يساعد على منع تراكم مشكلات الأداء الصغيرة؟", [
    "استخدام مكوّنات الأصناف (Class) فقط بدلًا من المكوّنات الدالية",
    "إعادة كتابة المكوّنات كل شهر لتبقى حديثة",
    "اكتشاف المشكلات ومعالجتها مبكرًا أثناء مراجعة الكود",
    "الامتناع التام عن استخدام مكتبات الطرف الثالث",
  ]],
  ["ما القاعدة الذهبية لتحسين الأداء؟", [
    "عدم تنفيذ العمل أسرع من تنفيذه",
    "تخزين كل شيء مؤقتًا هو الخيار الأفضل دائمًا",
    "إعادة العرض المتكررة تحسّن تجربة المستخدم",
    "استخدم الحفظ المؤقت للنتائج (memoization) دائمًا لأداء أفضل",
  ]],
  ["ما أحد المخاطر الرئيسية للإفراط في استخدام React.memo والحفظ المؤقت للنتائج (memoization)؟", [
    "قد يكون تتبع أخطاء إبطال البيانات المخزّنة مؤقتًا بالغ الصعوبة",
    "يحسّن الأداء في جميع الحالات",
    "يجعل التطبيق أسرع تلقائيًا",
    "يقلل تعقيد الكود",
  ]],
  ["لماذا يُعد «الشعور بالسرعة» ذا قيمة تكاد تعادل السرعة الفعلية؟", [
    "لأنه يغني عن تحسين الكود",
    "لأنه يقلل حجم حزمة التطبيق تلقائيًا",
    "لأن تنفيذه يحتاج إلى موارد أقل من الخادم",
    "لأن التحميل المسبق وتحديثات الواجهة المتفائلة يحسّنان الأداء الملموس دون زيادة فعلية في السرعة",
  ]],
  ["ما المشكلة الأساسية التي يحلها useTransition والخطافات (Hooks) المشابهة في React؟", [
    "تغني عن إدارة الحالة",
    "تقلل زمن استجابة الخادم كثيرًا",
    "تتيح تقديم التحديثات العاجلة على الأقل أهمية",
    "تحفظ نتائج جميع المكوّنات تلقائيًا",
  ]],
  ["متى يكون من المفيد تحمّل تكلفة أداء بسيطة في البداية؟", [
    "عندما لا يحتاج التطبيق إلا إلى الحد الأدنى من تفاعل المستخدم",
    "عندما يقضي المستخدمون وقتًا طويلًا في التطبيق ويستفيدون من سرعة التفاعل",
    "عند بناء مواقع محتوى تحتاج إلى تحميل أولي سريع للصفحات",
    "عندما تكون موارد الخادم غير محدودة والتكلفة غير مهمة",
  ]],
];

export const getQuiz = (locale: Locale) =>
  locale === 'en' ? en : en.map(({ options }, i) => ({
    question: ar[i][0],
    options: options.map((option, k) => ({ ...option, text: ar[i][1][k] })),
  }));
