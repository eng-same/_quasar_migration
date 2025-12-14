<template>
  <div class="home-page">
    <div class="background-pattern"></div>
    <div class="animated-bg"></div>

    <div class="content">
      <div class="header-section">
        <div class="title-wrapper">
          <q-icon name="bolt" size="lg" class="glow-icon" />
          <h1 class="main-title">اختبر شخصيتك التقنية</h1>
          <q-icon name="bolt" size="lg" class="glow-icon" />
        </div>

        <p class="subtitle">اكتشف المجال التقني الذي يناسبك بشكل أفضل</p>
      </div>

      <div class="description-section">
        <p class="description-text">
          هل أنت مطور واجهات أمامية؟ أم مطور خادم؟ أم مصمم واجهات؟ أم محلل بيانات؟ أم مطور تطبيقات هاتف؟
        </p>

        <p class="description-text secondary">
          من خلال هذا الاختبار البسيط والممتع، ستكتشف المجال التقني الذي يتناسب مع شخصيتك وميولك. يتكون الاختبار من 10
          أسئلة فقط، وستحصل على نتيجة دقيقة تعكس ملفك التقني.
        </p>
      </div>

      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon">⚡</div>
          <p class="feature-title">سريع وسهل</p>
          <p class="feature-subtitle">10 أسئلة فقط</p>
        </div>

        <div class="feature-card">
          <div class="feature-icon">🎯</div>
          <p class="feature-title">دقيق وموثوق</p>
          <p class="feature-subtitle">نتائج مفصلة</p>
        </div>

        <div class="feature-card">
          <div class="feature-icon">🚀</div>
          <p class="feature-title">مفيد وعملي</p>
          <p class="feature-subtitle">نصائح مهنية</p>
        </div>
      </div>

      <div class="cta-section">
        <q-btn
          label="ابدأ الاختبار الآن"
          to="/quiz"
          color="primary"
          size="lg"
          class="start-btn"
          icon-right="bolt"
        />
      </div>

      <p class="footer-note">لا توجد إجابات صحيحة أو خاطئة • جميع النتائج متساوية في الأهمية</p>
    </div>
  </div>
</template>

<script setup lang="ts">
defineOptions({ name: 'HomePage' })
</script>

<style scoped lang="scss">
.home-page {
  position: relative;
  min-height: 100vh;
  background: #0a0e27;
  color: #f0f4ff;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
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

.content {
  position: relative;
  z-index: 10;
  max-width: 800px;
  width: 100%;
  text-align: center;
  animation: fadeIn 0.8s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.header-section {
  margin-bottom: 3rem;
}

.title-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.glow-icon {
  color: #00d9ff;
  text-shadow: 0 0 20px rgba(0, 217, 255, 0.5);
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.main-title {
  font-size: 3.5rem;
  font-weight: 700;
  background: linear-gradient(135deg, #00d9ff 0%, #a78bfa 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
  letter-spacing: -0.02em;
}

.subtitle {
  font-size: 1.5rem;
  color: #9ca3af;
  margin: 1rem 0 0 0;
  font-weight: 300;
}

.description-section {
  margin-bottom: 3rem;
  space: 1rem;
}

.description-text {
  font-size: 1.1rem;
  line-height: 1.8;
  color: #d1d5db;
  margin: 1rem 0;

  &.secondary {
    color: #9ca3af;
    font-size: 1rem;
  }
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.feature-card {
  padding: 1.5rem;
  border-radius: 0.75rem;
  border: 1px solid rgba(0, 217, 255, 0.2);
  background: linear-gradient(135deg, rgba(26, 31, 58, 0.8) 0%, rgba(42, 36, 74, 0.6) 100%);
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;

  &:hover {
    border-color: rgba(0, 217, 255, 0.4);
    box-shadow: 0 8px 32px rgba(0, 217, 255, 0.1);
    transform: translateY(-4px);
  }
}

.feature-icon {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.feature-title {
  font-weight: 600;
  font-size: 1rem;
  margin: 0.5rem 0 0 0;
  color: #f0f4ff;
}

.feature-subtitle {
  font-size: 0.875rem;
  color: #9ca3af;
  margin: 0.25rem 0 0 0;
}

.cta-section {
  margin-bottom: 2rem;
}

.start-btn {
  background: linear-gradient(135deg, rgba(0, 217, 255, 0.1) 0%, rgba(167, 139, 250, 0.1) 100%) !important;
  border: 1px solid rgba(0, 217, 255, 0.3) !important;
  color: #f0f4ff !important;
  padding: 1rem 2rem !important;
  font-size: 1.1rem !important;
  font-weight: 600 !important;
  transition: all 0.3s ease !important;

  &:hover {
    background: linear-gradient(135deg, rgba(0, 217, 255, 0.2) 0%, rgba(167, 139, 250, 0.2) 100%) !important;
    border-color: rgba(0, 217, 255, 0.6) !important;
    box-shadow: 0 0 20px rgba(0, 217, 255, 0.3) !important;
    transform: translateY(-2px) !important;
  }
}

.footer-note {
  font-size: 0.875rem;
  color: #9ca3af;
  margin: 0;
}

@media (max-width: 768px) {
  .main-title {
    font-size: 2.5rem;
  }

  .subtitle {
    font-size: 1.25rem;
  }

  .features-grid {
    grid-template-columns: 1fr;
  }
}
</style>
