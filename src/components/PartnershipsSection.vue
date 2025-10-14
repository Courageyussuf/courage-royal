<!-- src/components/PartnershipsSection.vue -->
<template>
  <section class="partnerships-section relative overflow-hidden">
    <!-- Soft background -->
    <div class="absolute inset-0 bg-white"></div>

    <div class="container relative z-10 mx-auto px-6 py-24 pb-32">
      <!-- Header -->
      <div class="header-wrapper text-center mb-20">
        <div class="title-wrapper">
          <h2 class="section-title text-green-600">
            Strategic Partnerships: Stronger Together
          </h2>
          <div class="title-underline"></div>
        </div>
        <p class="section-subtitle">
          We partner with leading innovators to enhance our capabilities, develop smarter
          solutions, and deliver exceptional value that defines excellence in logistics.
        </p>
      </div>

      <!-- Partnerships Grid -->
      <div class="partnerships-grid">
        <div v-for="(partner, index) in partners" :key="index" class="partner-card">
          <div class="logo-wrapper">
            <img :src="partner.logo" :alt="partner.name" class="partner-logo" />
          </div>
          <div class="partner-info">
            <h3 class="partner-name">{{ partner.name }}</h3>
            <p class="partner-role">{{ partner.role }}</p>
            <p class="partner-impact">{{ partner.impact }}</p>
          </div>
        </div>
      </div>

      <!-- CTA -->
      <div class="cta-container mt-16">
        <router-link to="/partnerships" class="cta-button">
          Become a Partner <span class="arrow">→</span>
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";
import partnerLogo1 from "@/assets/images/partner-1.png";
import partnerLogo2 from "@/assets/images/partner-2.png";
import partnerLogo3 from "@/assets/images/partner-3.png";

const partners = ref([
  {
    logo: partnerLogo1,
    name: "TechLogix Systems",
    role: "Technology Provider",
    impact:
      "Joint development of AI routing tools, reducing delivery times by 25% for shared clients.",
  },
  {
    logo: partnerLogo2,
    name: "GreenFuel Alliance",
    role: "Sustainability Partner",
    impact:
      "Co-created EV charging network, enabling zero-emission hauls across Midwest routes.",
  },
  {
    logo: partnerLogo3,
    name: "Midwest Ports Authority",
    role: "Infrastructure Collaborator",
    impact:
      "Streamlined port access protocols, cutting customs delays by 40% for international freight.",
  },
]);
</script>

<style scoped>
.partnerships-section {
  background: #ffffff;
  position: relative;
  padding-top: var(--section-gap);
  padding-bottom: var(--section-gap);
}

.header-wrapper {
  position: relative;
  z-index: 2;
}

/* Header */
.title-wrapper {
  position: relative;
  display: inline-block;
}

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

/* Partnerships Grid */
.partnerships-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto 4rem;
}

.partner-card {
  display: flex;
  align-items: flex-start;
  gap: 1.25rem;
  padding: 2rem 1.75rem;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  border-radius: 1.5rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.05);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid rgba(16, 185, 129, 0.1);
  position: relative;
  overflow: hidden;
}

.partner-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(135deg, #10b981, #34d399);
  transform: scaleX(0);
  transition: transform 0.4s ease;
}

.partner-card:hover::before {
  transform: scaleX(1);
}

.partner-card:hover {
  transform: translateY(-8px) scale(1.02);
  background: linear-gradient(180deg, #ffffff, #f0fdf4);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(16, 185, 129, 0.2);
}

.logo-wrapper {
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 1rem;
  background: linear-gradient(135deg, #10b981, #34d399);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
  transition: all 0.3s ease;
  position: relative;
  z-index: 2;
}

.partner-card:hover .logo-wrapper {
  transform: rotate(6deg) scale(1.05);
  box-shadow: 0 6px 20px rgba(16, 185, 129, 0.4);
}

.partner-logo {
  width: 2.5rem;
  height: 2.5rem;
  object-fit: contain;
  border-radius: 0.5rem;
}

.partner-info {
  flex: 1;
}

.partner-name {
  font-size: 1.25rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 0.4rem;
  line-height: 1.3;
}

.partner-role {
  font-size: 0.875rem;
  color: #6b7280;
  font-weight: 600;
  margin-bottom: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.partner-impact {
  font-size: 1rem;
  color: #6b7280;
  line-height: 1.6;
}

/* CTA Container */
.cta-container {
  max-width: 1200px;
  margin: 4rem auto 0;
  display: flex;
  justify-content: flex-start;
}

/* CTA BUTTON STYLES */
.cta-button {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  background: linear-gradient(135deg, #16a34a, #22c55e);
  color: white;
  padding: 1rem 2rem;
  border-radius: 50px;
  font-weight: 700;
  font-size: 1rem;
  text-decoration: none;
  transition: all 0.3s ease;
  box-shadow: 0 4px 14px rgba(22, 163, 74, 0.3);
  align-self: flex-start;
}

.cta-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(22, 163, 74, 0.4);
}

.arrow {
  transition: transform 0.3s ease;
  font-size: 1.125rem;
}

.cta-button:hover .arrow {
  transform: translateX(4px);
}

/* Responsive */
@media (max-width: 1024px) {
  .partnerships-grid {
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
  }
}

@media (max-width: 768px) {
  .partnerships-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
    margin-bottom: 2rem;
  }

  .partner-card {
    padding: 1.5rem 1.25rem;
  }

  .cta-container {
    justify-content: center;
  }

  .cta-button {
    width: 100%;
    max-width: 300px;
    justify-content: center;
  }

  .title-underline {
    margin: 0.5rem auto 0;
  }
}

/* 4K and HD Optimization */
@media (min-width: 1920px) {
  .partnerships-grid {
    max-width: 1400px;
    gap: 3rem;
  }

  .partner-card {
    padding: 2.5rem 2rem;
  }

  .cta-container {
    max-width: 1400px;
  }

  .section-title {
    font-size: 4rem;
  }
}
</style>
