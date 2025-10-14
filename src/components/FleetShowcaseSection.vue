<!-- src/components/FleetShowcaseSection.vue -->
<template>
  <section class="fleet-section">
    <div class="section-header">
      <h2 class="section-title">OUR FLEET</h2>
      <p class="section-subtitle">
        Explore our versatile fleet designed for secure, efficient transport across land,
        air, and sea—tailored to your logistics needs with unmatched reliability.
      </p>
      <router-link to="/fleet" class="see-all-button">
        See All <span class="arrow">→</span>
      </router-link>
    </div>
    <div class="fleet-grid">
      <div class="fleet-item">
        <img src="@/assets/images/land-fleet.png" alt="Land Fleet" class="fleet-image" />
        <div class="fleet-label">Land Fleet</div>
      </div>
      <div class="fleet-item">
        <img src="@/assets/images/air-fleet.png" alt="Air Fleet" class="fleet-image" />
        <div class="fleet-label">Air Fleet</div>
      </div>
      <div class="fleet-item">
        <img src="@/assets/images/sea-fleet.png" alt="Sea Fleet" class="fleet-image" />
        <div class="fleet-label">Sea Fleet</div>
      </div>
    </div>
  </section>
</template>

<script setup>
// No script needed
</script>

<style scoped>
.fleet-section {
  position: relative;
  background: white;
  overflow: hidden;
  position: relative;
  padding-top: var(--section-gap);
  padding-bottom: var(--section-gap);
}

.section-header {
  text-align: center;
  max-width: 800px;
  margin: 0 auto 4rem;
  color: #1f2937;
}

.section-title {
  font-size: clamp(2.5rem, 6vw, 4rem);
  font-weight: 900;
  margin-bottom: 1rem;
  line-height: 1.1;
  letter-spacing: -0.05em;
  color: #22c55e;
}

.section-subtitle {
  font-size: clamp(1rem, 2.5vw, 1.25rem);
  font-weight: 400;
  line-height: 1.6;
  color: #6b7280;
  margin-bottom: 2rem;
}

.see-all-button {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: #22c55e;
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 50px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
}

.see-all-button:hover {
  background: #16a34a;
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(34, 197, 94, 0.3);
}

.arrow {
  transition: transform 0.3s ease;
}

.see-all-button:hover .arrow {
  transform: translateX(4px);
}

.fleet-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.fleet-item {
  position: relative;
  height: 600px;
  overflow: hidden;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.fleet-item:hover {
  transform: scale(1.02);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.15);
}

.fleet-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: bottom;
  transition: transform 0.3s ease;
}

.fleet-item:hover .fleet-image {
  transform: scale(1.05);
}

.fleet-label {
  position: absolute;
  bottom: 1rem;
  left: 1rem;
  right: 1rem;
  background: rgba(34, 197, 94, 0.9);
  color: white;
  padding: 0.75rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1.1rem;
  text-align: center;
}

/* Responsive */
@media (max-width: 1024px) {
  .fleet-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }

  .fleet-item {
    height: 500px;
  }
}

@media (max-width: 768px) {
  .fleet-section {
    padding: 3rem 1rem;
  }

  .fleet-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .fleet-item {
    height: 400px;
  }

  .section-title {
    font-size: 2.5rem;
  }

  .section-subtitle {
    font-size: 1rem;
  }
}
</style>
