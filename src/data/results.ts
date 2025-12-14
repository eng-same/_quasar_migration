import type { TechField, TechResult } from 'src/types/quiz'

export const TECH_RESULTS: Record<TechField, TechResult> = {
  frontend: {
    field: 'frontend',
    title: 'Front-End Developer',
    titleAr: 'مطور الواجهات الأمامية',
    description:
      'You are a Front-End Developer! You have a passion for creating beautiful, interactive user interfaces that users love. You excel at turning designs into reality using HTML, CSS, and JavaScript. Your focus is on making web applications responsive, fast, and enjoyable to use.',
    descriptionAr:
      'أنت مطور واجهات أمامية! لديك شغف بإنشاء واجهات مستخدم جميلة وتفاعلية يحبها المستخدمون. تتفوق في تحويل التصاميم إلى واقع باستخدام HTML و CSS و JavaScript. تركيزك على جعل تطبيقات الويب متجاوبة وسريعة وممتعة الاستخدام.',
    skills: [
      'HTML & CSS',
      'JavaScript / TypeScript',
      'React / Vue / Angular',
      'Responsive Design',
      'Web Performance',
      'User Experience',
    ],
    skillsAr: [
      'HTML و CSS',
      'JavaScript / TypeScript',
      'React / Vue / Angular',
      'التصميم المتجاوب',
      'أداء الويب',
      'تجربة المستخدم',
    ],
    icon: '🎨',
    color: '#00D9FF',
  },
  backend: {
    field: 'backend',
    title: 'Back-End Developer',
    titleAr: 'مطور الخادم',
    description:
      'You are a Back-End Developer! You love building robust, scalable systems that power applications. You excel at working with databases, APIs, and server logic. Your focus is on performance, security, and reliability of the entire system.',
    descriptionAr:
      'أنت مطور خادم! تحب بناء أنظمة قوية وقابلة للتوسع تشغل التطبيقات. تتفوق في العمل مع قواعد البيانات والواجهات البرمجية ومنطق الخادم. تركيزك على أداء النظام وأمنه وموثوقيته.',
    skills: [
      'Node.js / Python / Java',
      'Databases (SQL & NoSQL)',
      'API Design',
      'Server Architecture',
      'System Design',
      'Security',
    ],
    skillsAr: [
      'Node.js / Python / Java',
      'قواعد البيانات (SQL و NoSQL)',
      'تصميم الواجهات البرمجية',
      'معمارية الخادم',
      'تصميم الأنظمة',
      'الأمان',
    ],
    icon: '⚙️',
    color: '#A78BFA',
  },
  uiux: {
    field: 'uiux',
    title: 'UI/UX Designer',
    titleAr: 'مصمم الواجهات وتجربة المستخدم',
    description:
      'You are a UI/UX Designer! You have an eye for aesthetics and a deep understanding of user needs. You excel at creating intuitive, beautiful interfaces that solve real problems. Your focus is on making technology accessible and enjoyable for everyone.',
    descriptionAr:
      'أنت مصمم واجهات وتجربة مستخدم! لديك عين فنية وفهم عميق لاحتياجات المستخدمين. تتفوق في إنشاء واجهات بديهية وجميلة تحل مشاكل حقيقية. تركيزك على جعل التكنولوجيا في متناول الجميع وممتعة.',
    skills: [
      'UI Design',
      'UX Research',
      'Prototyping',
      'Figma / Adobe XD',
      'User Testing',
      'Design Systems',
    ],
    skillsAr: [
      'تصميم الواجهات',
      'بحث تجربة المستخدم',
      'النماذج الأولية',
      'Figma / Adobe XD',
      'اختبار المستخدمين',
      'أنظمة التصميم',
    ],
    icon: '🎭',
    color: '#FF6B9D',
  },
  data: {
    field: 'data',
    title: 'Data Analyst',
    titleAr: 'محلل البيانات',
    description:
      'You are a Data Analyst! You love uncovering insights hidden in data. You excel at analyzing trends, creating visualizations, and making data-driven decisions. Your focus is on turning raw data into actionable intelligence.',
    descriptionAr:
      'أنت محلل بيانات! تحب اكتشاف الرؤى المخفية في البيانات. تتفوق في تحليل الاتجاهات وإنشاء التصورات واتخاذ قرارات قائمة على البيانات. تركيزك على تحويل البيانات الخام إلى ذكاء قابل للتنفيذ.',
    skills: [
      'Python / R / SQL',
      'Data Visualization',
      'Statistical Analysis',
      'Excel / Power BI',
      'Machine Learning Basics',
      'Data Storytelling',
    ],
    skillsAr: [
      'Python / R / SQL',
      'تصور البيانات',
      'التحليل الإحصائي',
      'Excel / Power BI',
      'أساسيات التعلم الآلي',
      'سرد البيانات',
    ],
    icon: '📊',
    color: '#FFD700',
  },
  mobile: {
    field: 'mobile',
    title: 'Mobile App Developer',
    titleAr: 'مطور تطبيقات الهاتف',
    description:
      'You are a Mobile App Developer! You love creating apps that fit in users\' pockets and improve their daily lives. You excel at building for iOS and Android platforms. Your focus is on creating seamless, fast, and intuitive mobile experiences.',
    descriptionAr:
      'أنت مطور تطبيقات هاتف! تحب إنشاء تطبيقات تناسب جيوب المستخدمين وتحسن حياتهم اليومية. تتفوق في البناء لمنصات iOS و Android. تركيزك على إنشاء تجارب هاتفية سلسة وسريعة وبديهية.',
    skills: [
      'Swift / Kotlin',
      'React Native / Flutter',
      'Mobile UI/UX',
      'App Performance',
      'API Integration',
      'Mobile Security',
    ],
    skillsAr: [
      'Swift / Kotlin',
      'React Native / Flutter',
      'واجهات الهاتف',
      'أداء التطبيقات',
      'دمج الواجهات البرمجية',
      'أمان الهاتف',
    ],
    icon: '📱',
    color: '#00FF88',
  },
}
