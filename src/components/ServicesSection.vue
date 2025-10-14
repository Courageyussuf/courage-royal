<template>
  <section class="services-section">
    <div class="container mx-auto px-6">
      <!-- Section Title -->
      <div class="text-center mb-56 max-w-4xl mx-auto">
        <h2 class="section-title">Tailored Freight Solutions for Every Journey</h2>
        <p class="section-subtitle">
          Discover how our Midwest-focused services drive efficiency, cut costs, and keep
          your operations moving forward with unmatched reliability.
        </p>
      </div>

      <!-- Services Grid -->
      <div class="services-grid">
        <div v-for="(service, index) in services" :key="index" class="service-item group">
          <div class="service-title-box">
            <h3 class="service-title">{{ service.title }}</h3>
          </div>
          <div class="service-image-container">
            <img
              :src="getImage(service.image)"
              :alt="service.title"
              class="service-image transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div class="service-description">
            <p class="service-desc-text">{{ service.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
/* ✅ Use require() for image paths to resolve correctly */
const getImage = (name) => {
  return new URL(`../assets/images/${name}`, import.meta.url).href;
};

const services = [
  {
    image: "full-truckload.png",
    title: "Full Truckload Shipping",
    description:
      "Secure your entire truck for maximum efficiency and speed. Enjoy dedicated lanes, faster transit times, and reduced handling risks for your high-volume freight across the Midwest.",
  },
  {
    image: "ltl-freight.png",
    title: "LTL Freight Services",
    description:
      "Ship smarter, not harder. Our LTL services pool your freight with compatible loads, cutting costs while ensuring reliable, on-time delivery for shipments under 15,000 lbs.",
  },
  {
    image: "brokerage.png",
    title: "Brokerage Services",
    description:
      "Unlock the power of our vast carrier network. As your trusted freight broker, we negotiate the best rates, manage logistics, and keep your supply chain running smoothly without the burden of fleet ownership.",
  },
  {
    image: "supply-chain.png",
    title: "Supply Chain Management",
    description:
      "From procurement to final delivery, we orchestrate your entire supply chain. Optimize inventory, reduce delays, and boost profitability with our integrated management expertise.",
  },
];
</script>

<style scoped>
/* ==========================
   Courage Royal Logistics Theme - Base Variables and Globals
   ========================== */

/* Brand Colors */
:root {
  --color-primary: #22c55e; /* Primary Green */
  --color-primary-dark: #15803d;
  --color-primary-light: #6ee7b7;

  --color-accent: #ef4444; /* Accent Red */
  --color-accent-dark: #b91c1c;
  --color-accent-light: #fecaca;

  --color-gray: #f3f4f6; /* Neutral Gray */
  --color-dark-gray: #1f2937; /* Dark Gray for text */

  /* Backgrounds */
  --color-background: #ffffff;
  --color-background-soft: #f8f8f8;
  --color-background-mute: #f2f2f2;

  /* Borders */
  --color-border: rgba(60, 60, 60, 0.12);
  --color-border-hover: rgba(60, 60, 60, 0.29);

  /* Text */
  --color-heading: var(--color-dark-gray);
  --color-text: var(--color-dark-gray);

  --section-gap: 160px;
}

.services-section {
  background-color: var(--color-background);
  position: relative;
  padding-top: var(--section-gap);
  padding-bottom: var(--section-gap);
}

.section-title {
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 900;
  color: var(--color-primary);
  margin-bottom: 1.5rem;
  line-height: 1.1;
  hyphens: none;
  word-break: keep-all;
  overflow-wrap: break-word;
  white-space: nowrap;
  text-align: center;
  letter-spacing: -0.02em;
  text-shadow: 0 2px 4px rgba(34, 197, 94, 0.1);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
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

.services-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(2, 1fr);
  gap: 3rem;
  max-width: 1400px;
  margin: 0 auto;
}

.service-item {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--color-gray);
  border-radius: 20px;
  border: 1px solid var(--color-border);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  height: 100%;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.service-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
  border-color: var(--color-primary);
}

.service-title-box {
  border: 2px solid var(--color-primary);
  padding: 1.5rem;
  text-align: center;
  position: relative;
  z-index: 2;
  margin-bottom: -2px;
  background: var(--color-background);
}

.service-title {
  font-size: clamp(1.25rem, 3vw, 1.75rem);
  font-weight: 700;
  color: var(--color-primary);
  margin: 0;
  line-height: 1.2;
  letter-spacing: -0.01em;
}

.service-image-container {
  width: 100%;
  height: 350px;
  border-left: 2px solid var(--color-primary);
  border-right: 2px solid var(--color-primary);
  overflow: hidden;
  position: relative;
  z-index: 1;
  flex-shrink: 0;
}

.service-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.service-description {
  padding: 2.5rem;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: var(--color-gray);
  border-bottom: 2px solid var(--color-primary);
}

.service-desc-text {
  font-size: 1.125rem;
  color: #4b5563;
  line-height: 1.7;
  flex-grow: 1;
  margin: 0;
}

/* Mobile and Tablet */
@media (max-width: 1024px) {
  .services-grid {
    grid-template-columns: 1fr;
    grid-template-rows: repeat(4, auto);
    gap: 2rem;
    max-width: 100%;
  }

  .service-item {
    height: auto;
  }

  .service-image-container {
    height: 280px;
  }

  .service-description {
    padding: 2rem;
  }
}

@media (max-width: 768px) {
  .services-section {
    padding-top: 4rem;
    padding-bottom: 4rem;
  }

  .container {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }

  .section-title {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    white-space: normal;
  }

  .section-subtitle {
    font-size: 1rem;
    max-width: 100%;
  }

  .services-grid {
    gap: 1.5rem;
  }

  .service-image-container {
    height: 220px;
  }

  .service-description {
    padding: 1.5rem;
  }

  .service-title {
    font-size: 1.25rem;
  }

  .service-desc-text {
    font-size: 1rem;
  }
}

/* Large Screens */
@media (min-width: 1400px) {
  .services-grid {
    gap: 4rem;
  }

  .service-description {
    padding: 3rem;
  }

  .service-image-container {
    height: 400px;
  }
}
</style>
