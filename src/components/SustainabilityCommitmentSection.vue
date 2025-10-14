<!-- src/components/SustainabilityCommitmentSection.vue -->
<template>
  <section class="sustainability-section">
    <div class="container mx-auto px-6 py-24">
      <div class="inner-container">
        <div class="content-wrapper">
          <div class="text-content">
            <div class="title-wrapper">
              <h2 class="section-title">Committed to Green Logistics</h2>
              <div class="title-underline"></div>
            </div>
            <p class="section-subtitle">
              At Courage Royal, sustainability isn't a buzzword—it's our blueprint. We're
              reducing carbon footprints one route at a time, partnering with you for a
              cleaner tomorrow.
            </p>
            <div class="sustainability-metrics">
              <div class="metric-card">
                <div class="metric-icon">🌿</div>
                <div class="metric-number">1M+</div>
                <div class="metric-label">Tons CO₂ Reduced</div>
              </div>
              <div class="metric-card">
                <div class="metric-icon">⚡</div>
                <div class="metric-number">50%</div>
                <div class="metric-label">EV Fleet Adoption</div>
              </div>
              <div class="metric-card">
                <div class="metric-icon">♻️</div>
                <div class="metric-number">100%</div>
                <div class="metric-label">Recyclable Packaging</div>
              </div>
            </div>
            <router-link to="/sustainability" class="cta-button">
              Our Green Initiatives
              <span class="arrow">→</span>
            </router-link>
          </div>
          <div class="image-content">
            <div class="image-frame">
              <img
                src="@/assets/images/sustainability-illustration.png"
                alt="Sustainability Illustration"
                class="sustainability-image"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// No script needed
</script>

<style scoped>
.sustainability-section {
  background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 50%, #bbf7d0 100%);
  position: relative;
  overflow: hidden;
  padding-top: var(--section-gap);
  padding-bottom: var(--section-gap);
}

.sustainability-section::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(
      circle at 20% 80%,
      rgba(16, 185, 129, 0.1) 0%,
      transparent 50%
    ),
    radial-gradient(circle at 80% 20%, rgba(34, 197, 94, 0.1) 0%, transparent 50%);
  pointer-events: none;
}

.inner-container {
  max-width: 1200px;
  margin: 0 auto;
}

.content-wrapper {
  display: grid;
  grid-template-columns: 1fr;
  gap: 4rem;
  align-items: center;
  position: relative;
  z-index: 1;
}

@media (min-width: 1024px) {
  .content-wrapper {
    grid-template-columns: 1fr 1fr;
    gap: 6rem;
  }
}

.text-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.title-wrapper {
  position: relative;
}

.section-title {
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 800;
  color: #065f46;
  margin-bottom: 1rem;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.title-underline {
  width: 4rem;
  height: 4px;
  background: linear-gradient(135deg, #16a34a, #22c55e);
  border-radius: 2px;
  margin-top: 0.5rem;
}

.section-subtitle {
  font-size: 1.125rem;
  color: #047857;
  line-height: 1.8;
  max-width: 500px;
}

.sustainability-metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1.5rem;
  margin: 2rem 0;
}

.metric-card {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(16, 185, 129, 0.2);
  border-radius: 1rem;
  padding: 1.5rem;
  text-align: center;
  transition: all 0.3s ease;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
}

.metric-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 30px rgba(16, 185, 129, 0.15);
  border-color: #16a34a;
}

.metric-icon {
  font-size: 2rem;
  margin-bottom: 0.5rem;
  display: block;
}

.metric-number {
  font-size: 2rem;
  font-weight: 900;
  color: #16a34a;
  line-height: 1;
  margin-bottom: 0.25rem;
}

.metric-label {
  font-size: 0.875rem;
  color: #065f46;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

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
  margin-top: 1rem;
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

.image-content {
  display: flex;
  justify-content: center;
}

.image-frame {
  position: relative;
  width: 100%;
  max-width: 500px;
  aspect-ratio: 3/4;
}

.sustainability-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 1.5rem;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  transition: all 0.4s ease;
}

.image-content:hover .sustainability-image {
  transform: scale(1.05);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.15);
}

/* Responsive */
@media (max-width: 1024px) {
  .content-wrapper {
    gap: 3rem;
  }

  .sustainability-metrics {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .py-24 {
    padding-top: 4rem !important;
    padding-bottom: 4rem !important;
  }

  .content-wrapper {
    gap: 2rem;
  }

  .sustainability-metrics {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .metric-card {
    padding: 1.25rem;
  }

  .cta-button {
    width: 100%;
    justify-content: center;
  }

  .image-frame {
    max-width: 100%;
    aspect-ratio: 3/4;
  }
}

@media (min-width: 1920px) {
  .inner-container {
    max-width: 1400px;
  }

  .content-wrapper {
    gap: 8rem;
  }

  .sustainability-image {
    border-radius: 2rem;
  }
}
</style>
