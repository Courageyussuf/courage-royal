<!-- src/components/TechnologyIntegrationSection.vue -->
<template>
  <section class="tech-section relative overflow-hidden">
    <!-- Soft background gradient -->
    <div
      class="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-100"
    ></div>

    <div class="container relative z-10 mx-auto px-6 py-24 pb-32">
      <!-- Header -->
      <div class="header-wrapper text-center mb-20">
        <div class="title-wrapper">
          <h2 class="section-title text-green-600">Technology That Drives Us Forward</h2>
          <div class="title-underline"></div>
          <p class="section-subtitle">
            We combine AI, IoT, and blockchain innovation to create a logistics ecosystem
            that’s intelligent, transparent, and built for the future of supply chain
            efficiency.
          </p>
        </div>
      </div>

      <!-- Main Content: Left (features) | Right (image) -->
      <div class="main-content">
        <!-- Left Content -->
        <div class="text-content">
          <div class="feature-block" v-for="(feature, index) in features" :key="index">
            <div class="icon-wrapper">
              <component :is="feature.icon" class="feature-icon" />
            </div>
            <div class="feature-text">
              <h3 class="feature-title">{{ feature.title }}</h3>
              <p class="feature-desc">{{ feature.desc }}</p>
            </div>
          </div>
        </div>

        <!-- Right Image -->
        <div class="image-wrapper relative">
          <div
            class="absolute -inset-2 rounded-3xl bg-gradient-to-r from-green-300 via-emerald-200 to-green-400 blur-2xl opacity-30"
          ></div>
          <img
            src="@/assets/images/tech-dashboard.png"
            alt="Technology Dashboard"
            class="tech-image relative z-10"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Rocket, Link, Smartphone } from "lucide-vue-next";

const features = [
  {
    icon: Rocket,
    title: "AI Route Optimization",
    desc:
      "Real-time algorithms adjust routes dynamically to minimize fuel usage and delay.",
  },
  {
    icon: Link,
    title: "Blockchain Tracking",
    desc:
      "Every shipment is secured with immutable blockchain records for transparent auditing.",
  },
  {
    icon: Smartphone,
    title: "Smart Mobile Access",
    desc:
      "Manage, monitor, and interact with logistics data anytime from your mobile device.",
  },
];
</script>

<style scoped>
.tech-section {
  background: linear-gradient(145deg, #f9fafb 0%, #ffffff 100%);
  position: relative;
  margin-bottom: 4rem; /* Added bottom margin for spacing from next section */
  padding-top: var(--section-gap);
  padding-bottom: var(--section-gap);
}

/* Header */
.section-title {
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 800;
  color: #16a34a;
  text-align: center;
  letter-spacing: -0.02em;
  margin-bottom: 1rem;
  line-height: 1.1;
}

.title-underline {
  width: 4rem;
  height: 4px;
  background: linear-gradient(135deg, #10b981, #34d399);
  border-radius: 2px;
  margin: 0.5rem auto 0;
}

.section-subtitle {
  font-size: clamp(1.125rem, 2.5vw, 1.25rem);
  color: #6b7280;
  font-weight: 400;
  line-height: 1.6;
  max-width: 800px;
  margin: 0 auto;
  hyphens: auto;
  word-break: break-word;
  overflow-wrap: break-word;
  white-space: normal;
  text-align: center;
  margin-bottom: 3rem;
}

/* Main Content */
.main-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0;
  display: flex;
  align-items: stretch;
  gap: 0;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

/* Features */
.text-content {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 2.5rem;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.feature-block {
  display: flex;
  align-items: flex-start;
  gap: 1.25rem;
  padding: 1.75rem 1.5rem;
  background: linear-gradient(180deg, #ffffff, #f3f4f6);
  border-radius: 1.5rem;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.05);
  transition: all 0.4s ease;
  border: 1px solid rgba(0, 0, 0, 0.05);
  margin-bottom: 1rem;
}

.feature-block:hover {
  transform: translateY(-8px) scale(1.02);
  background: linear-gradient(180deg, #ffffff, #e8f5e9);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.08);
}

.icon-wrapper {
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 1rem;
  background: linear-gradient(135deg, #10b981, #34d399);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
  transition: transform 0.3s ease;
}

.feature-block:hover .icon-wrapper {
  transform: rotate(6deg) scale(1.05);
}

.feature-icon {
  width: 1.75rem;
  height: 1.75rem;
  color: white;
}

.feature-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 0.4rem;
}

.feature-desc {
  font-size: 1rem;
  color: #6b7280;
  line-height: 1.6;
}

/* Image */
.image-wrapper {
  position: relative;
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.tech-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 0;
  box-shadow: none;
  transition: transform 0.5s ease, box-shadow 0.5s ease;
}

.image-wrapper:hover .tech-image {
  transform: scale(1.03) rotate(0.3deg);
  box-shadow: 0 35px 80px rgba(0, 0, 0, 0.15);
}

/* Responsive */
@media (max-width: 1024px) {
  .main-content {
    flex-direction: column;
    box-shadow: none;
    gap: 0;
  }

  .text-content {
    padding: 2.5rem 1.5rem;
    order: 1;
  }

  .image-wrapper {
    height: 300px;
    order: 2;
    margin-top: 2rem;
  }

  .feature-block {
    text-align: left;
  }
}

@media (max-width: 768px) {
  .main-content,
  .text-content {
    padding: 0 1.5rem;
  }

  .image-wrapper {
    height: 200px;
  }

  .feature-block {
    padding: 1.5rem 1rem;
  }
}

/* 4K and HD Optimization */
@media (min-width: 1920px) {
  .main-content {
    max-width: 1600px;
  }

  .text-content {
    padding: 3rem;
  }

  .feature-block {
    padding: 2rem 1.75rem;
  }

  .image-wrapper {
    min-height: 600px;
  }
}
</style>
