<template>
  <div class="about-page">
    <div class="background-pattern"></div>
    <div class="animated-bg"></div>

    <div class="about-container">
      <!-- Header -->
      <div class="about-header">
        <router-link to="/" class="back-btn">
          <q-icon name="arrow_back" />
          العودة
        </router-link>
        <h1 class="page-title">معلومات</h1>
      </div>

      <!-- About Project -->
      <div class="about-card">
        <h2 class="section-title">عن هذا المشروع</h2>
        <p class="description">
          موقع اختبار الشخصية التقنية هو أداة تفاعلية مصممة لمساعدتك على اكتشاف المجال التقني الذي يناسبك بشكل أفضل.
        </p>
        <p class="description">
          من خلال مجموعة من الأسئلة المدروسة بعناية، يقيم الاختبار ميولك واهتماماتك في مجالات مختلفة من التكنولوجيا، ويقدم
          لك نتيجة شاملة تتضمن وصفاً لمجالك المثالي والمهارات المطلوبة.
        </p>
      </div>

      <!-- Features -->
      <div class="about-card">
        <h2 class="section-title">المميزات</h2>
        <ul class="features-list">
          <li v-for="feature in features" :key="feature">
            <q-icon name="check_circle" class="feature-icon" />
            <span>{{ feature }}</span>
          </li>
        </ul>
      </div>

      <!-- Technology Stack -->
      <div class="about-card">
        <h2 class="section-title">التقنيات المستخدمة</h2>
        <div class="tech-grid">
          <div class="tech-section">
            <h3 class="tech-title">Frontend</h3>
            <ul class="tech-list">
              <li v-for="tech in frontendTechs" :key="tech">• {{ tech }}</li>
            </ul>
          </div>
          <div class="tech-section">
            <h3 class="tech-title">State Management</h3>
            <ul class="tech-list">
              <li v-for="tech in stateTechs" :key="tech">• {{ tech }}</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Fields Description -->
      <div class="about-card">
        <h2 class="section-title">المجالات التقنية</h2>
        <div class="fields-list">
          <div v-for="field in techFields" :key="field.title" class="field-item">
            <div class="field-icon">{{ field.icon }}</div>
            <div class="field-content">
              <h3 class="field-title">{{ field.title }}</h3>
              <p class="field-description">{{ field.description }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- CTA -->
      <div class="cta-section">
        <p class="cta-text">هل أنت مستعد لاكتشاف مسارك التقني؟</p>
        <q-btn
          label="ابدأ الاختبار الآن"
          to="/"
          color="primary"
          class="cta-btn"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineOptions({ name: 'AboutPage' })

const features = [
  '10 أسئلة فقط: اختبار سريع وفعال لا يأخذ أكثر من 5 دقائق',
  'نتائج دقيقة: تحليل شامل لميولك التقنية مع توصيات مفصلة',
  '5 مجالات تقنية: Front-End, Back-End, UI/UX, Data Analysis, Mobile Development',
  'واجهة حديثة: تصميم جميل وتفاعلي يعكس عالم التكنولوجيا',
]

const frontendTechs = [
  'Vue 3 (Composition API)',
  'TypeScript',
  'Vite',
  'Responsive Design',
]

const stateTechs = [
  'Pinia',
  'Vue Router',
]

const techFields = [
  {
    icon: '🎨',
    title: 'مطور الواجهات الأمامية',
    description: 'متخصص في بناء واجهات مستخدم جميلة وتفاعلية باستخدام HTML و CSS و JavaScript',
  },
  {
    icon: '⚙️',
    title: 'مطور الخادم',
    description: 'متخصص في بناء الأنظمة القوية والموثوقة التي تشغل التطبيقات من الخلف',
  },
  {
    icon: '🎭',
    title: 'مصمم الواجهات وتجربة المستخدم',
    description: 'متخصص في تصميم واجهات بديهية وجميلة تحل مشاكل المستخدمين الحقيقية',
  },
  {
    icon: '📊',
    title: 'محلل البيانات',
    description: 'متخصص في استخراج الرؤى من البيانات واتخاذ قرارات قائمة على الأدلة',
  },
  {
    icon: '📱',
    title: 'مطور تطبيقات الهاتف',
    description: 'متخصص في بناء تطبيقات هاتفية تحسن حياة المستخدمين اليومية',
  },
]
</script>

<style scoped lang="scss">
.about-page {
  position: relative;
  min-height: 100vh;
  background: #0a0e27;
  color: #f0f4ff;
  overflow: hidden;
  padding: 2rem;
}

.background-pattern {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(0, 217, 255, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 217, 255, 0.05) 1px, transparent 1px);
  background-size: 50px 50px;
  pointer-events: none;
}

.animated-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;

  &::before {
    content: '';
    position: absolute;
    top: 20%;
    right: 20%;
    width: 300px;
    height: 300px;
    background: rgba(0, 217, 255, 0.1);
    border-radius: 50%;
    filter: blur(80px);
    animation: pulse 4s ease-in-out infinite;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 20%;
    left: 20%;
    width: 400px;
    height: 400px;
    background: rgba(167, 139, 250, 0.1);
    border-radius: 50%;
    filter: blur(80px);
    animation: pulse 4s ease-in-out infinite 1s;
  }
}

@keyframes pulse {
  0%,
  100% {
    opacity: 0.5;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.1);
  }
}

.about-container {
  position: relative;
  z-index: 10;
  max-width: 900px;
  margin: 0 auto;
}

.about-header {
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-bottom: 3rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(0, 217, 255, 0.1);
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #9ca3af;
  text-decoration: none;
  transition: color 0.3s ease;

  &:hover {
    color: #f0f4ff;
  }
}

.page-title {
  font-size: 2.5rem;
  font-weight: 700;
  background: linear-gradient(135deg, #00d9ff 0%, #a78bfa 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
}

.about-card {
  padding: 2rem;
  border-radius: 0.75rem;
  border: 1px solid rgba(0, 217, 255, 0.2);
  background: linear-gradient(135deg, rgba(26, 31, 58, 0.8) 0%, rgba(42, 36, 74, 0.6) 100%);
  backdrop-filter: blur(10px);
  margin-bottom: 2rem;
}

.section-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0 0 1.5rem 0;
  color: #f0f4ff;
}

.description {
  font-size: 1rem;
  line-height: 1.8;
  color: #d1d5db;
  margin: 0 0 1rem 0;

  &:last-child {
    margin-bottom: 0;
  }
}

.features-list {
  list-style: none;
  padding: 0;
  margin: 0;

  li {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
    margin-bottom: 1rem;
    color: #d1d5db;
    font-size: 1rem;
    line-height: 1.6;

    &:last-child {
      margin-bottom: 0;
    }
  }
}

.feature-icon {
  color: #00d9ff;
  flex-shrink: 0;
  margin-top: 0.25rem;
}

.tech-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.tech-section {
  space: 1rem;
}

.tech-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #00d9ff;
  margin: 0 0 1rem 0;
}

.tech-list {
  list-style: none;
  padding: 0;
  margin: 0;

  li {
    font-size: 0.95rem;
    color: #9ca3af;
    margin-bottom: 0.5rem;

    &:last-child {
      margin-bottom: 0;
    }
  }
}

.fields-list {
  space: 1.5rem;
}

.field-item {
  display: flex;
  gap: 1.5rem;
  padding: 1.5rem;
  border-radius: 0.5rem;
  background: rgba(0, 0, 0, 0.2);
  border-left: 4px solid #00d9ff;
  margin-bottom: 1rem;

  &:last-child {
    margin-bottom: 0;
  }
}

.field-icon {
  font-size: 2rem;
  flex-shrink: 0;
}

.field-content {
  flex: 1;
}

.field-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #f0f4ff;
  margin: 0 0 0.5rem 0;
}

.field-description {
  font-size: 0.95rem;
  color: #9ca3af;
  margin: 0;
  line-height: 1.6;
}

.cta-section {
  text-align: center;
  padding: 2rem;
  margin-top: 2rem;
}

.cta-text {
  font-size: 1.25rem;
  color: #d1d5db;
  margin: 0 0 1.5rem 0;
}

.cta-btn {
  background: linear-gradient(135deg, rgba(0, 217, 255, 0.1) 0%, rgba(167, 139, 250, 0.1) 100%) !important;
  border: 1px solid rgba(0, 217, 255, 0.3) !important;
  color: #f0f4ff !important;
  padding: 0.75rem 2rem !important;
  font-weight: 600 !important;
  transition: all 0.3s ease !important;

  &:hover {
    background: linear-gradient(135deg, rgba(0, 217, 255, 0.2) 0%, rgba(167, 139, 250, 0.2) 100%) !important;
    border-color: rgba(0, 217, 255, 0.6) !important;
    box-shadow: 0 0 20px rgba(0, 217, 255, 0.3) !important;
    transform: translateY(-2px) !important;
  }
}

@media (max-width: 768px) {
  .about-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .page-title {
    font-size: 1.75rem;
  }

  .field-item {
    flex-direction: column;
    align-items: center;
    text-align: center;
    border-left: none;
    border-top: 4px solid #00d9ff;
  }

  .tech-grid {
    grid-template-columns: 1fr;
  }
}
</style>
