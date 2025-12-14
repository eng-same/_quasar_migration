import type { QuizQuestion } from 'src/types/quiz'

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: 'ما الذي يثير اهتمامك أكثر في مجال التكنولوجيا؟',
    options: [
      { id: 'q1-1', text: 'تصميم الواجهات الجميلة والتفاعلية', field: 'frontend' },
      { id: 'q1-2', text: 'بناء الأنظمة والخوادم القوية', field: 'backend' },
      { id: 'q1-3', text: 'تحليل البيانات واستخراج الرؤى', field: 'data' },
      { id: 'q1-4', text: 'تطوير تطبيقات الهاتف الذكي', field: 'mobile' },
    ],
  },
  {
    id: 2,
    text: 'عند حل مشكلة برمجية، ما أسلوبك المفضل؟',
    options: [
      { id: 'q2-1', text: 'أركز على تجربة المستخدم والواجهة', field: 'uiux' },
      { id: 'q2-2', text: 'أفكر في الأداء والكفاءة من الخلف', field: 'backend' },
      { id: 'q2-3', text: 'أبحث عن الأنماط والعلاقات في البيانات', field: 'data' },
      { id: 'q2-4', text: 'أركز على سهولة الاستخدام والتصميم', field: 'frontend' },
    ],
  },
  {
    id: 3,
    text: 'ما المشروع الذي تود أن تعمل عليه؟',
    options: [
      { id: 'q3-1', text: 'موقع ويب جميل وتفاعلي', field: 'frontend' },
      { id: 'q3-2', text: 'نظام قاعدة بيانات معقد', field: 'backend' },
      { id: 'q3-3', text: 'لوحة تحكم لتحليل البيانات', field: 'data' },
      { id: 'q3-4', text: 'تطبيق جوال مبتكر', field: 'mobile' },
    ],
  },
  {
    id: 4,
    text: 'كيف تفضل قضاء وقتك في العمل؟',
    options: [
      { id: 'q4-1', text: 'بناء واجهات مستخدم رائعة', field: 'frontend' },
      { id: 'q4-2', text: 'التعامل مع المنطق المعقد والخوارزميات', field: 'backend' },
      { id: 'q4-3', text: 'استكشاف البيانات وإنشاء تقارير', field: 'data' },
      { id: 'q4-4', text: 'تصميم تجارب مستخدم مميزة', field: 'uiux' },
    ],
  },
  {
    id: 5,
    text: 'ما أهم مهارة تود تطويرها؟',
    options: [
      { id: 'q5-1', text: 'JavaScript و React والتقنيات الحديثة', field: 'frontend' },
      { id: 'q5-2', text: 'قواعد البيانات والخوادم', field: 'backend' },
      { id: 'q5-3', text: 'Python و SQL وتحليل البيانات', field: 'data' },
      { id: 'q5-4', text: 'Swift أو Kotlin وتطوير التطبيقات', field: 'mobile' },
    ],
  },
  {
    id: 6,
    text: 'كيف تتعامل مع الأخطاء والمشاكل؟',
    options: [
      { id: 'q6-1', text: 'أتحقق من الواجهة والتصميم أولاً', field: 'frontend' },
      { id: 'q6-2', text: 'أبحث في السجلات والخوادم', field: 'backend' },
      { id: 'q6-3', text: 'أحلل البيانات للعثور على السبب', field: 'data' },
      { id: 'q6-4', text: 'أختبر على أجهزة مختلفة', field: 'mobile' },
    ],
  },
  {
    id: 7,
    text: 'ما نوع التعاون الذي تفضله؟',
    options: [
      { id: 'q7-1', text: 'العمل مع المصممين والعملاء', field: 'frontend' },
      { id: 'q7-2', text: 'العمل مع فريق الخادم والبنية التحتية', field: 'backend' },
      { id: 'q7-3', text: 'العمل مع محللي الأعمال والإحصائيين', field: 'data' },
      { id: 'q7-4', text: 'العمل مع فريق التصميم والمنتج', field: 'uiux' },
    ],
  },
  {
    id: 8,
    text: 'ما الذي يعجبك أكثر في المشاريع الناجحة؟',
    options: [
      { id: 'q8-1', text: 'الواجهة الجميلة والتجربة السلسة', field: 'frontend' },
      { id: 'q8-2', text: 'الأداء العالي والاستقرار', field: 'backend' },
      { id: 'q8-3', text: 'الرؤى المهمة والتنبؤات الدقيقة', field: 'data' },
      { id: 'q8-4', text: 'سهولة الاستخدام والتصميم الذكي', field: 'uiux' },
    ],
  },
  {
    id: 9,
    text: 'أين تود أن تكون خبرتك الرئيسية؟',
    options: [
      { id: 'q9-1', text: 'HTML و CSS و JavaScript', field: 'frontend' },
      { id: 'q9-2', text: 'Node.js و Python و Java', field: 'backend' },
      { id: 'q9-3', text: 'Machine Learning و Big Data', field: 'data' },
      { id: 'q9-4', text: 'iOS و Android', field: 'mobile' },
    ],
  },
  {
    id: 10,
    text: 'ما الذي يحفزك أكثر في العمل؟',
    options: [
      { id: 'q10-1', text: 'رؤية المستخدمين يستمتعون بما بنيته', field: 'frontend' },
      { id: 'q10-2', text: 'بناء أنظمة قوية وموثوقة', field: 'backend' },
      { id: 'q10-3', text: 'اكتشاف أنماط جديدة في البيانات', field: 'data' },
      { id: 'q10-4', text: 'تطوير تطبيقات تحسن حياة الناس', field: 'mobile' },
    ],
  },
]
