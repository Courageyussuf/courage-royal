// src/views/WhyUs.vue
<template>
  <div class="why-us-page">
    <HeaderNav />
    <main class="why-us-main">
      <section class="hero-section">
        <div class="hero-bg">
          <div class="hero-overlay"></div>
          <img
            src="@/assets/images/why-us-hero-hd.jpg"
            alt="Why Choose Us Hero"
            class="hero-image"
          />
        </div>
        <div class="container">
          <div class="hero-content">
            <h1 class="hero-title">
              <span class="title-line">Why</span>
              <span class="title-line">Choose Us?</span>
            </h1>
            <p class="hero-subtitle">
              Unmatched reliability, innovation, and customer satisfaction.
            </p>
            <div class="hero-cta">
              <button class="btn-primary btn-3d" @click="goToServices">
                Explore Our Services
              </button>
              <button class="btn-primary btn-3d" @click="openCaseStudiesModal">
                View Case Studies
              </button>
            </div>
          </div>
        </div>
      </section>

      <section class="advantages-section">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">What Sets Us Apart</h2>
            <p class="section-subtitle">
              Experience the difference with our commitment to excellence, sustainability,
              and seamless service.
            </p>
          </div>
          <div class="advantages-grid">
            <div
              class="advantage-card"
              v-for="(advantage, index) in advantages"
              :key="index"
            >
              <div class="card-3d">
                <div class="card-icon" :style="{ backgroundColor: advantage.color }">
                  <component :is="advantage.icon" class="icon-svg" />
                </div>
                <h3 class="card-title">{{ advantage.title }}</h3>
                <p class="card-description">{{ advantage.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="stats-section">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">Our Performance at a Glance</h2>
            <p class="section-subtitle">Proven results that speak for themselves.</p>
          </div>
          <div class="chart-container">
            <div class="chart-3d">
              <canvas ref="chartRef"></canvas>
            </div>
          </div>
        </div>
      </section>
    </main>
    <FooterSection />

    <!-- Case Studies Modal -->
    <div
      v-if="caseStudiesModalVisible"
      class="modal-overlay"
      @click.self="closeCaseStudiesModal"
    >
      <div class="modal-content">
        <div class="modal-header">
          <h3 class="modal-title">Our Success Stories: Case Studies</h3>
          <button @click="closeCaseStudiesModal" class="close-btn">&times;</button>
        </div>
        <div class="modal-body">
          <div class="modal-details">
            <p class="modal-description">
              Discover how Courage Royal Logistics has transformed challenges into
              triumphs for our clients. From optimizing supply chains to delivering
              sustainable solutions, our case studies showcase real-world impact and
              proven results across diverse industries.
            </p>
            <ul class="modal-features">
              <li>
                Reduced shipping costs by 35% for a Midwest manufacturer through
                AI-optimized routing.
              </li>
              <li>
                Achieved 99% on-time delivery for e-commerce giant, handling peak-season
                surges seamlessly.
              </li>
              <li>
                Implemented green logistics for a food distributor, cutting emissions by
                40% while maintaining freshness.
              </li>
              <li>
                Streamlined cross-border operations for automotive supplier, saving 25% in
                transit times.
              </li>
              <li>
                Custom brokerage solutions for retail chain, expanding market reach with
                zero compliance issues.
              </li>
            </ul>
          </div>
        </div>
        <div class="modal-footer">
          <button @click="goToContact" class="contact-btn btn-3d btn-primary">
            Request Full Case Study Access
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import Chart from "chart.js/auto";
import { Clock, Shield, Leaf, Headphones } from "lucide-vue-next";
import HeaderNav from "../components/HeaderNav.vue";
import FooterSection from "../components/FooterSection.vue";

const router = useRouter();
const chartRef = ref(null);

const advantages = ref([
  {
    title: "99.9% On-Time Delivery",
    description: "Your shipments arrive when promised, every time.",
    icon: Clock,
    color: "var(--color-primary)",
  },
  {
    title: "Advanced Security",
    description: "State-of-the-art tracking and protection for your cargo.",
    icon: Shield,
    color: "var(--color-accent)",
  },
  {
    title: "Eco-Friendly Fleet",
    description: "Reducing carbon footprint with electric and hybrid vehicles.",
    icon: Leaf,
    color: "var(--color-primary-dark)",
  },
  {
    title: "24/7 Support",
    description: "Dedicated team available round-the-clock for your needs.",
    icon: Headphones,
    color: "var(--color-primary)",
  },
]);

const caseStudiesModalVisible = ref(false);

const goToServices = () => {
  router.push("/services");
};

const openCaseStudiesModal = () => {
  caseStudiesModalVisible.value = true;
};

const closeCaseStudiesModal = () => {
  caseStudiesModalVisible.value = false;
};

const goToContact = () => {
  router.push("/contact");
};

onMounted(() => {
  const ctx = chartRef.value.getContext("2d");
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: [
        "On-Time Delivery",
        "Customer Satisfaction",
        "Safety Record",
        "Cost Efficiency",
      ],
      datasets: [
        {
          label: "Performance (%)",
          data: [99.9, 98.5, 99.2, 95.8],
          backgroundColor: [
            "rgba(34, 197, 94, 0.8)",
            "rgba(239, 68, 68, 0.8)",
            "rgba(21, 128, 61, 0.8)",
            "rgba(34, 197, 94, 0.8)",
          ],
          borderColor: [
            "rgba(34, 197, 94, 1)",
            "rgba(239, 68, 68, 1)",
            "rgba(21, 128, 61, 1)",
            "rgba(34, 197, 94, 1)",
          ],
          borderWidth: 2,
          borderRadius: 8,
          borderSkipped: false,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
          ticks: {
            callback: function (value) {
              return value + "%";
            },
            color: "var(--color-dark-gray)",
          },
          grid: {
            color: "rgba(0, 0, 0, 0.05)",
          },
        },
        x: {
          ticks: {
            color: "var(--color-dark-gray)",
          },
          grid: {
            display: false,
          },
        },
      },
      animation: {
        duration: 2000,
        easing: "easeInOutQuart",
      },
    },
  });
});
</script>

<style scoped>
.why-us-page {
  font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
  line-height: 1.6;
  color: var(--color-dark-gray);
}

.why-us-main {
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

/* Advantages Section */
.advantages-section {
  padding: 8rem 0;
  background: linear-gradient(to bottom, #ffffff, var(--color-gray));
}

.advantages-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
  max-width: 800px;
  margin: 0 auto;
}

.advantage-card {
  perspective: 1200px;
}

.card-3d {
  background: white;
  border-radius: 20px;
  padding: 2.5rem;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  transform-style: preserve-3d;
  transition: all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  text-align: center;
  height: 100%;
  border: 1px solid var(--color-border);
}

.advantage-card:hover .card-3d {
  transform: rotateY(8deg) translateZ(40px) translateY(-10px);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.15);
}

.card-icon {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}

.icon-svg {
  width: 32px;
  height: 32px;
  color: white;
}

.card-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-dark-gray);
  margin-bottom: 1rem;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.card-description {
  color: var(--color-dark-gray);
  font-size: 1.1rem;
  line-height: 1.6;
  margin: 0;
}

/* Stats Section */
.stats-section {
  padding: 8rem 0;
  background: #ffffff;
}

.chart-container {
  max-width: 800px;
  margin: 0 auto;
  position: relative;
  height: 400px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  padding: 2rem;
  perspective: 1000px;
}

.chart-3d {
  transform-style: preserve-3d;
  transition: all 0.6s ease;
  height: 100%;
}

.chart-container:hover .chart-3d {
  transform: rotateY(5deg) translateZ(20px);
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

  .advantages-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .card-3d {
    padding: 2rem;
  }

  .section-title {
    font-size: 2.2rem;
  }

  .chart-container {
    height: 300px;
    padding: 1rem;
  }

  .modal-content {
    width: 95%;
    max-height: 90vh;
  }

  .modal-body {
    padding: 1.5rem;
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

  .card-icon {
    width: 60px;
    height: 60px;
  }

  .icon-svg {
    width: 24px;
    height: 24px;
  }
}
</style>
