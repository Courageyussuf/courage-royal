// src/views/Services.vue
<template>
  <div class="services-page">
    <HeaderNav />
    <main class="services-main">
      <section class="hero-section">
        <div class="hero-bg">
          <div class="hero-overlay"></div>
          <img
            src="@/assets/images/services-hero-hd.jpg"
            alt="Our Services Hero"
            class="hero-image"
          />
        </div>
        <div class="container">
          <div class="hero-content">
            <h1 class="hero-title">
              <span class="title-line">Our</span>
              <span class="title-line">Services</span>
            </h1>
            <p class="hero-subtitle">
              Comprehensive logistics solutions tailored to your needs.
            </p>
            <div class="hero-cta">
              <button class="btn-primary btn-3d" @click="openExploreModal">
                Explore Solutions
              </button>
            </div>
          </div>
        </div>
      </section>

      <section class="services-section">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">Tailored Freight Solutions for Every Journey</h2>
            <p class="section-subtitle">
              Discover how our Midwest-focused services drive efficiency, cut costs, and
              keep your operations moving forward with unmatched reliability.
            </p>
          </div>
          <div class="services-grid">
            <div v-for="(service, index) in services" :key="index" class="service-card">
              <div class="card-3d">
                <div class="service-image-container">
                  <img
                    :src="getImage(service.image)"
                    :alt="service.title"
                    class="service-image"
                  />
                  <div class="image-overlay">
                    <div class="overlay-content">
                      <h3 class="overlay-title">{{ service.title }}</h3>
                    </div>
                  </div>
                </div>
                <div class="service-content">
                  <h3 class="service-title">{{ service.title }}</h3>
                  <p class="service-description">{{ service.description }}</p>
                  <button class="service-btn btn-3d" @click="openServiceModal(service)">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
    <FooterSection />

    <!-- Service Details Modal -->
    <div v-if="serviceModalVisible" class="modal-overlay" @click.self="closeServiceModal">
      <div class="modal-content">
        <div class="modal-header">
          <h3 class="modal-title">{{ currentService.title }}</h3>
          <button @click="closeServiceModal" class="close-btn">&times;</button>
        </div>
        <div class="modal-body">
          <img
            :src="getImage(currentService.image)"
            :alt="currentService.title"
            class="modal-image"
          />
          <div class="modal-details">
            <p class="modal-description">{{ currentService.detailedDescription }}</p>
            <ul class="modal-features">
              <li v-for="(feature, idx) in currentService.features" :key="idx">
                {{ feature }}
              </li>
            </ul>
          </div>
        </div>
        <div class="modal-footer">
          <button @click="goToContact" class="contact-btn btn-3d btn-primary">
            Contact Us for Quote
          </button>
        </div>
      </div>
    </div>

    <!-- Explore Solutions Modal -->
    <div v-if="exploreModalVisible" class="modal-overlay" @click.self="closeExploreModal">
      <div class="modal-content">
        <div class="modal-header">
          <h3 class="modal-title">Explore Our Comprehensive Solutions</h3>
          <button @click="closeExploreModal" class="close-btn">&times;</button>
        </div>
        <div class="modal-body">
          <div class="modal-details">
            <p class="modal-description">
              Dive deeper into how Courage Royal Logistics crafts bespoke solutions for
              your unique challenges. Whether it's optimizing routes, integrating
              technology, or scaling operations, we're your Midwest partner in success.
            </p>
            <ul class="modal-features">
              <li>Customized logistics strategies tailored to your industry</li>
              <li>Real-time tracking and analytics for proactive decisions</li>
              <li>Scalable services from small shipments to full supply chains</li>
              <li>24/7 support with dedicated account managers</li>
              <li>Sustainable practices to reduce your carbon footprint</li>
            </ul>
          </div>
        </div>
        <div class="modal-footer">
          <button @click="goToContact" class="contact-btn btn-3d btn-primary">
            Get Personalized Consultation
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import HeaderNav from "../components/HeaderNav.vue";
import FooterSection from "../components/FooterSection.vue";

const getImage = (name) => {
  return new URL(`../assets/images/${name}`, import.meta.url).href;
};

const services = ref([
  {
    image: "full-truckload.png",
    title: "Full Truckload Shipping",
    description:
      "Secure your entire truck for maximum efficiency and speed. Enjoy dedicated lanes, faster transit times, and reduced handling risks for your high-volume freight across the Midwest.",
    detailedDescription:
      "Our Full Truckload (FTL) Shipping service ensures your cargo travels exclusively in a dedicated trailer, eliminating the delays and risks associated with shared loads. Ideal for shipments over 15,000 lbs, we leverage our extensive Midwest network for rapid, door-to-door delivery.",
    features: [
      "Dedicated trailer for your freight only",
      "Priority scheduling and expedited transit",
      "Real-time GPS tracking and temperature control options",
      "Cost-effective for bulk shipments with no consolidation fees",
      "Coverage across 12 Midwest states with 48-hour guarantees",
    ],
  },
  {
    image: "ltl-freight.png",
    title: "LTL Freight Services",
    description:
      "Ship smarter, not harder. Our LTL services pool your freight with compatible loads, cutting costs while ensuring reliable, on-time delivery for shipments under 15,000 lbs.",
    detailedDescription:
      "Less Than Truckload (LTL) is perfect for partial loads, where we consolidate your shipment with others for optimal space utilization. This service slashes costs by up to 60% compared to FTL while maintaining high standards of security and timeliness.",
    features: [
      "Flexible pallet and skid options for various shipment sizes",
      "Warehouse consolidation to minimize handling",
      "On-time delivery rate exceeding 98%",
      "Competitive rates with volume discounts",
      "Comprehensive insurance and freight protection",
    ],
  },
  {
    image: "brokerage.png",
    title: "Brokerage Services",
    description:
      "Unlock the power of our vast carrier network. As your trusted freight broker, we negotiate the best rates, manage logistics, and keep your supply chain running smoothly without the burden of fleet ownership.",
    detailedDescription:
      "Our brokerage expertise connects you to over 5,000 vetted carriers, ensuring the right match for every load. We handle all the paperwork, negotiations, and compliance, so you focus on your core business.",
    features: [
      "Access to nationwide and international carriers",
      "Transparent pricing with no hidden fees",
      "24/7 load board monitoring for spot rates",
      "Compliance with FMCSA and DOT regulations",
      "Custom reporting and analytics for cost savings",
    ],
  },
  {
    image: "supply-chain.png",
    title: "Supply Chain Management",
    description:
      "From procurement to final delivery, we orchestrate your entire supply chain. Optimize inventory, reduce delays, and boost profitability with our integrated management expertise.",
    detailedDescription:
      "End-to-end Supply Chain Management (SCM) transforms your operations with data-driven insights. We integrate ERP systems, forecast demand, and mitigate risks for seamless flow from supplier to customer.",
    features: [
      "Inventory optimization and just-in-time delivery",
      "Vendor management and procurement support",
      "Advanced forecasting with AI-powered tools",
      "Risk assessment and contingency planning",
      "Performance KPIs and continuous improvement audits",
    ],
  },
]);

const serviceModalVisible = ref(false);
const exploreModalVisible = ref(false);
const currentService = ref({});

const openServiceModal = (service) => {
  currentService.value = service;
  serviceModalVisible.value = true;
};

const closeServiceModal = () => {
  serviceModalVisible.value = false;
};

const openExploreModal = () => {
  exploreModalVisible.value = true;
};

const closeExploreModal = () => {
  exploreModalVisible.value = false;
};

const goToContact = () => {
  // Assuming Vue Router is set up, navigate to contact page
  // router.push('/contact');
  // For demo, alert or console
  window.location.href = "/contact"; // Replace with actual navigation
};
</script>

<style scoped>
.services-page {
  font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
  line-height: 1.6;
  color: var(--color-dark-gray);
}

.services-main {
  background: linear-gradient(to bottom, var(--color-gray), #ffffff);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.section-title {
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 800;
  background: linear-gradient(135deg, var(--color-primary-dark), var(--color-primary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1rem;
  line-height: 1.1;
  letter-spacing: -0.025em;
}

.section-subtitle {
  font-size: 1.2rem;
  color: var(--color-dark-gray);
  max-width: 600px;
  margin: 0 auto;
}

/* Hero Section */
.hero-section {
  position: relative;
  height: 100vh;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}

.hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.6) contrast(1.1);
  transition: transform 0.6s ease;
}

.hero-section:hover .hero-image {
  transform: scale(1.02);
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.4), rgba(34, 197, 94, 0.2));
  z-index: 2;
}

.hero-content {
  position: relative;
  z-index: 3;
  text-align: center;
  color: white;
  max-width: 800px;
  margin: 0 auto;
  animation: fadeInUp 1s ease-out;
}

.hero-title {
  font-size: 4.5rem;
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 1.5rem;
  color: var(--color-primary);
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
}

.title-line {
  display: block;
  opacity: 0;
  animation: slideInUp 0.8s ease-out forwards;
}

.title-line:nth-child(1) {
  animation-delay: 0.2s;
}
.title-line:nth-child(2) {
  animation-delay: 0.4s;
}

.hero-subtitle {
  font-size: 1.3rem;
  margin-bottom: 2.5rem;
  opacity: 0.95;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
}

.hero-cta {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-3d {
  padding: 1rem 2rem;
  border: none;
  border-radius: 50px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  transform-style: preserve-3d;
  position: relative;
  overflow: hidden;
}

.btn-3d::before {
  content: "";
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s;
}

.btn-3d:hover::before {
  left: 100%;
}

.btn-primary {
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  color: white;
  box-shadow: 0 10px 30px rgba(34, 197, 94, 0.3);
}

.btn-primary:hover {
  transform: translateY(-4px) rotateX(10deg);
  box-shadow: 0 20px 40px rgba(34, 197, 94, 0.4);
}

/* Services Section */
.services-section {
  padding: 8rem 0;
  background: #ffffff;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(2, 1fr);
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  justify-content: center;
  width: 100%;
}

.service-card {
  perspective: 1200px;
}

.card-3d {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  transition: all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  height: 100%;
  transform-style: preserve-3d;
  border: 1px solid var(--color-border);
}

.service-card:hover .card-3d {
  transform: rotateY(10deg) translateZ(30px) translateY(-10px);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.15);
}

.service-image-container {
  position: relative;
  overflow: hidden;
  height: 250px;
}

.service-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.service-card:hover .service-image {
  transform: scale(1.1);
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(34, 197, 94, 0.8), rgba(21, 128, 61, 0.8));
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.4s ease;
}

.service-card:hover .image-overlay {
  opacity: 1;
}

.overlay-content {
  text-align: center;
  color: white;
  padding: 1rem;
}

.overlay-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
}

.service-content {
  padding: 2rem;
  text-align: center;
}

.service-title {
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--color-dark-gray);
  margin-bottom: 1rem;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.service-description {
  color: var(--color-dark-gray);
  margin-bottom: 1.5rem;
  line-height: 1.6;
}

.service-btn {
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  width: auto;
}

.service-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(34, 197, 94, 0.3);
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(4px);
  animation: fadeIn 0.3s ease;
}

.modal-content {
  background: var(--color-background);
  border-radius: 20px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.25);
  transform-style: preserve-3d;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  animation: slideInUp 0.4s ease-out;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-gray);
  border-radius: 20px 20px 0 0;
}

.modal-title {
  font-size: 1.75rem;
  color: var(--color-primary);
  margin: 0;
  font-weight: 700;
}

.close-btn {
  background: none;
  border: none;
  font-size: 2rem;
  color: #6b7280;
  cursor: pointer;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.close-btn:hover {
  background: var(--color-accent-light);
  color: var(--color-accent);
}

.modal-body {
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.modal-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 12px;
}

.modal-details {
  flex-grow: 1;
}

.modal-description {
  font-size: 1.125rem;
  color: var(--color-dark-gray);
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.modal-features {
  list-style: none;
  padding: 0;
  margin: 0;
}

.modal-features li {
  padding: 0.75rem 0;
  padding-left: 1.5rem;
  position: relative;
  color: #4b5563;
  font-size: 1rem;
  line-height: 1.5;
}

.modal-features li::before {
  content: "→";
  position: absolute;
  left: 0;
  color: var(--color-primary);
  font-weight: bold;
}

.modal-footer {
  padding: 1.5rem;
  border-top: 1px solid var(--color-border);
  text-align: center;
  background: var(--color-gray);
  border-radius: 0 0 20px 20px;
}

.contact-btn {
  width: 100%;
  padding: 1rem;
  font-size: 1.125rem;
  font-weight: 600;
}

/* Animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* Responsive */
@media (max-width: 768px) {
  .hero-section {
    height: 80vh;
    padding: 0;
  }

  .hero-title {
    font-size: 3rem;
  }

  .hero-cta {
    flex-direction: column;
    align-items: center;
  }

  .services-grid {
    grid-template-columns: 1fr;
    grid-template-rows: repeat(4, auto);
    gap: 1.5rem;
  }

  .service-image-container {
    height: 200px;
  }

  .service-content {
    padding: 1.5rem;
  }

  .section-title {
    font-size: 2.2rem;
  }

  .modal-content {
    width: 95%;
    max-height: 90vh;
  }

  .modal-body {
    padding: 1.5rem;
  }

  .modal-image {
    height: 150px;
  }

  .modal-title {
    font-size: 1.5rem;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 0 1rem;
  }

  .hero-title {
    font-size: 2.5rem;
  }

  .service-image-container {
    height: 180px;
  }
}
</style>
