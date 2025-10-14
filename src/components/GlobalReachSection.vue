<!-- src/components/GlobalReachSection.vue -->
<template>
  <section class="global-reach-section">
    <div class="container mx-auto px-6 py-20 relative overflow-hidden">
      <!-- Subtle Background Pattern -->
      <div
        class="absolute inset-0 bg-gradient-to-br from-emerald-50 via-teal-50 to-emerald-100"
      ></div>
      <div class="absolute inset-0 opacity-5">
        <svg class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="#d1fae5"
                stroke-width="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <!-- Content -->
      <div class="relative z-10">
        <!-- Section Title -->
        <div class="text-center mb-16 max-w-4xl mx-auto">
          <h2 class="section-title">U.S. Reach, Indiana Expertise</h2>
          <p class="section-subtitle">
            Seamlessly manage your logistics with our advanced tools and unwavering
            support, connecting you to every corner of the U.S. with precision and care.
          </p>
        </div>

        <!-- Features Grid (Three Cards Side by Side) -->
        <div class="features-grid mb-16">
          <!-- TMS Card -->
          <div class="feature-card group">
            <div class="card-header">
              <div class="icon-wrapper">
                <svg
                  class="feature-icon"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2h10a2 2 0 012 2v2M9 9v2m0 0v2m0-2h2m-2 0H7m2 2h2m-2 0h-2"
                  />
                </svg>
              </div>
            </div>
            <h3 class="card-title">Transportation Management System</h3>
            <ul class="card-list">
              <li>• Financial and fleet control</li>
              <li>• Automated document workflow</li>
              <li>• Warehouse inventory optimization</li>
            </ul>
          </div>

          <!-- Support Card -->
          <div class="feature-card group">
            <div class="card-header">
              <div class="icon-wrapper">
                <svg
                  class="feature-icon"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
            </div>
            <h3 class="card-title">24/7 Technical Support</h3>
            <ul class="card-list">
              <li>• Round-the-clock assistance</li>
              <li>• Software updates and maintenance</li>
              <li>• Expert methodological guidance</li>
            </ul>
          </div>

          <!-- Sustainable Green Logistics Card -->
          <div class="feature-card group">
            <div class="card-header">
              <div class="icon-wrapper">
                <svg
                  class="feature-icon"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2zm0 0l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                  />
                </svg>
              </div>
            </div>
            <h3 class="card-title">Sustainable Green Logistics</h3>
            <ul class="card-list">
              <li>• EV and alternative fuel fleet integration for reduced emissions</li>
              <li>• Carbon footprint tracking and offset programs for every shipment</li>
              <li>
                • Eco-routing algorithms prioritizing low-impact highways and
                consolidation
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <!-- Full-Width Map Background -->
    <div class="map-background">
      <img
        src="@/assets/images/us-logistics-map.png"
        alt="U.S. Logistics Network Map Background"
        class="map-bg-image"
      />
      <div class="map-overlay">
        <div class="map-label">Nationwide U.S. Network</div>
      </div>
    </div>
  </section>
</template>

<script setup>
// No script needed
</script>

<style scoped>
.global-reach-section {
  background: linear-gradient(135deg, #f0fdf4 0%, #d1fae5 50%, #a7f3d0 100%);
  min-height: 600px;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
}

.container {
  max-width: 1400px;
  position: relative;
  z-index: 10;
  width: 100%;
}

.section-title {
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 800;
  background: linear-gradient(135deg, #15803d, #22c55e);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1rem;
  line-height: 1.1;
  letter-spacing: -0.025em;
  text-align: center;
}

.section-subtitle {
  font-size: clamp(1rem, 2.5vw, 1.25rem);
  color: #374151;
  font-weight: 400;
  line-height: 1.7;
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
  margin-bottom: 3rem;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto 4rem auto;
  z-index: 20;
}

.feature-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 2.5rem 2rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(34, 197, 94, 0.2);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.feature-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #22c55e, #6ee7b7);
  transform: scaleX(0);
  transition: transform 0.4s ease;
}

.feature-card:hover::before {
  transform: scaleX(1);
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.12);
  border-color: #22c55e;
}

.card-header {
  margin-bottom: 1.5rem;
}

.icon-wrapper {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #22c55e, #6ee7b7);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  box-shadow: 0 8px 20px rgba(34, 197, 94, 0.2);
  transition: transform 0.3s ease;
}

.group:hover .icon-wrapper {
  transform: scale(1.05) rotate(5deg);
}

.feature-icon {
  width: 24px;
  height: 24px;
  color: white;
}

.card-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 1rem;
  line-height: 1.3;
}

.card-list {
  list-style: none;
  padding: 0;
  margin: 0;
  text-align: left;
  width: 100%;
}

.card-list li {
  font-size: 0.95rem;
  color: #4b5563;
  line-height: 1.6;
  margin-bottom: 0.5rem;
  padding-left: 1rem;
  position: relative;
}

.card-list li::before {
  content: "→";
  position: absolute;
  left: 0;
  color: #22c55e;
  font-weight: bold;
}

.map-background {
  position: absolute;
  inset: 0;
  width: 100vw;
  height: 100%;
  z-index: 0;
}

.map-bg-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.map-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
  padding: 1rem;
}

.map-content {
  position: relative;
}

.map-label {
  background: rgba(0, 0, 0, 0.5);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
  color: white;
}

/* Responsive */
@media (max-width: 1024px) {
  .features-grid {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.5rem;
  }

  .feature-card {
    padding: 2rem 1.5rem;
  }
}

@media (max-width: 768px) {
  .py-20 {
    padding-top: 4rem !important;
    padding-bottom: 4rem !important;
  }

  .section-title {
    font-size: 2rem;
  }

  .section-subtitle {
    font-size: 1rem;
  }

  .features-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}

@media (min-width: 1400px) {
  .global-reach-section {
    min-height: 800px;
  }
}
</style>
