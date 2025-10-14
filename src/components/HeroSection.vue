<template>
  <section id="home" class="hero-section">
    <!-- Overlay -->
    <div class="hero-overlay"></div>

    <!-- Content -->
    <div class="hero-container">
      <div class="hero-content">
        <h1 class="hero-title">
          <span>Affordable</span>
          <span>and</span>
          <span>Reliable</span>
          <span>Logistics</span>
        </h1>

        <p class="hero-subtitle">Delivering Excellence Across the Midwest</p>

        <p class="hero-description">
          At <strong>Courage Royal Logistics LLC</strong>, we deliver affordable and
          efficient freight services across the Midwest. From full truckload to brokerage,
          we handle your shipments with care and speed. Our mission is simple:
          <em>reliable transport, on-time delivery, and customer satisfaction</em>.
        </p>

        <!-- Tagline badges -->
        <div class="hero-badges">
          <span class="badge">🚚 Full Truckload</span>
          <span class="badge">📦 Brokerage Services</span>
          <span class="badge">⚡ Fast & Reliable</span>
        </div>

        <!-- Buttons -->
        <div class="hero-buttons">
          <router-link to="/quote" class="btn-primary inline-block">
            Get a Free Quote
          </router-link>
          <button class="btn-secondary">Learn More</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// No script logic needed
</script>

<style scoped>
/* ===========================
   Hero Section
=========================== */
.hero-section {
  position: relative;
  min-height: 100vh;
  background-image: url("@/assets/images/trucks-hero.png");
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

/* Overlay with gradient mix */
.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(rgba(34, 197, 94, 0.2), rgba(16, 163, 74, 0.1));
  z-index: 1;
}

.hero-container {
  position: relative;
  z-index: 2;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  width: 100%;
  text-align: center;
}

/* ===========================
   Text
=========================== */
.hero-content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  color: #fff;
}

.hero-title {
  font-size: clamp(2.7rem, 6vw, 4.5rem);
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: -1px;
  color: #fff;
  text-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}
.hero-title span {
  display: block;
}

.hero-subtitle {
  font-size: clamp(1.8rem, 4vw, 2.5rem);
  font-weight: 700;
  color: #eab308;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
}

.hero-description {
  font-size: 1.125rem;
  line-height: 1.7;
  color: #1f2937; /* Changed to requested color */
  max-width: 700px;
  margin: 0 auto;
  font-weight: 600;
  background: rgba(255, 255, 255, 0.75);
  padding: 1rem 1.5rem;
  border-radius: 12px;
  text-shadow: none;
}

/* ===========================
   Badges
=========================== */
.hero-badges {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.8rem;
  margin-top: 1rem;
}
.badge {
  background: rgba(255, 255, 255, 0.15);
  color: #4ddba0; /* Changed to requested color */
  padding: 0.75rem 1.25rem;
  border-radius: 30px;
  font-size: 1.1rem;
  font-weight: 700;
  backdrop-filter: blur(6px);
  border: 1px solid rgba(255, 255, 255, 0.25);
  transition: all 0.3s ease;
}
.badge:hover {
  background: rgba(234, 179, 8, 0.2);
  border-color: #eab308;
  transform: translateY(-2px);
}

/* ===========================
   Buttons
=========================== */
.hero-buttons {
  display: flex;
  gap: 1.2rem;
  margin-top: 2rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-primary,
.btn-secondary {
  padding: 1rem 2.2rem;
  font-size: 1rem;
  font-weight: 700;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.35s ease;
  border: none;
  min-width: 170px;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  letter-spacing: 0.025em;
}

/* Primary button */
.btn-primary {
  background: linear-gradient(45deg, #22c55e, #16a34a);
  color: #fff;
  box-shadow: 0 6px 20px rgba(34, 197, 94, 0.35);
}
.btn-primary:hover {
  background: linear-gradient(45deg, #16a34a, #22c55e);
  transform: translateY(-3px) scale(1.03);
  box-shadow: 0 8px 26px rgba(34, 197, 94, 0.5);
}

/* Secondary button */
.btn-secondary {
  background: transparent;
  color: #fff;
  border: 2px solid #eab308;
  backdrop-filter: blur(8px);
}
.btn-secondary:hover {
  background: #eab308;
  color: #1f2937;
  transform: translateY(-3px) scale(1.03);
}

/* ===========================
   Responsive
=========================== */
@media (max-width: 768px) {
  .hero-container {
    padding: 0 1rem;
  }

  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }

  .btn-primary,
  .btn-secondary {
    width: 100%;
    max-width: 280px;
  }

  .hero-section {
    background-attachment: scroll;
  }
}
</style>
