// src/views/About.vue
<template>
  <div class="about-page">
    <HeaderNav />
    <main class="about-main">
      <section class="hero-section">
        <div class="hero-bg">
          <div class="hero-overlay"></div>
          <img
            src="@/assets/images/professional-logistics-hero-hd.jpg"
            alt="Professional Logistics Hero"
            class="hero-image"
          />
        </div>
        <div class="container">
          <div class="hero-content">
            <h1 class="hero-title">
              <span class="title-line">About</span>
              <span class="title-line">Courage Royal</span>
              <span class="title-line">Logistics</span>
            </h1>
            <p class="hero-subtitle">
              Pioneering excellence in global logistics with innovative solutions,
              unwavering reliability, and a passion for sustainability since 2010.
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

      <section class="mission-section">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">Our Core Pillars</h2>
            <p class="section-subtitle">
              Guiding principles that define every aspect of our operations.
            </p>
          </div>
          <div class="mission-grid">
            <div class="mission-card" v-for="(item, index) in missionItems" :key="index">
              <div class="card-3d">
                <div class="card-icon" :style="{ backgroundColor: item.color }">
                  <svg
                    v-if="item.icon === 'bullseye'"
                    class="icon-svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="12" cy="12" r="10" stroke="white" stroke-width="2" />
                    <circle cx="12" cy="12" r="6" stroke="white" stroke-width="2" />
                    <circle cx="12" cy="12" r="2" stroke="white" stroke-width="2" />
                  </svg>
                  <svg
                    v-else-if="item.icon === 'eye'"
                    class="icon-svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                      stroke="white"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="3"
                      stroke="white"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <svg
                    v-else-if="item.icon === 'heart'"
                    class="icon-svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                      stroke="white"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </div>
                <h3>{{ item.title }}</h3>
                <p>{{ item.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="history-section">
        <div class="container">
          <div class="history-content">
            <div class="history-text">
              <h2 class="section-title">Our Storied Journey</h2>
              <p class="section-subtitle history-subtitle">
                From humble beginnings in Indianapolis to a fleet powering North America.
              </p>
              <div class="milestone-list">
                <div
                  class="milestone-item"
                  v-for="(milestone, index) in milestones"
                  :key="index"
                >
                  <div
                    class="milestone-marker"
                    :style="{ backgroundColor: milestone.color }"
                  ></div>
                  <div class="milestone-details">
                    <span class="milestone-year">{{ milestone.year }}</span>
                    <h3>{{ milestone.title }}</h3>
                    <p>{{ milestone.description }}</p>
                  </div>
                </div>
              </div>
            </div>
            <div class="history-image">
              <div class="image-3d-container">
                <img
                  src="@/assets/images/truck-fleet-2.jpg"
                  alt="Our Fleet"
                  class="history-img"
                />
                <div class="image-overlay">
                  <p>Award-Winning Excellence: Green Logistics 2023</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="team-section">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">Leadership That Drives Us</h2>
            <p class="section-subtitle team-subtitle">
              Meet the visionaries behind our success.
            </p>
          </div>
          <div class="team-grid">
            <div class="team-member" v-for="(member, index) in teamMembers" :key="index">
              <div class="member-3d">
                <div class="member-image-container">
                  <img :src="member.image" :alt="member.name" loading="lazy" />
                  <div class="image-glow"></div>
                </div>
                <div class="member-info">
                  <h3>{{ member.name }}</h3>
                  <p class="role">{{ member.role }}</p>
                  <p class="bio">{{ member.bio }}</p>
                  <div class="social-links">
                    <a href="#" class="social-icon">
                      <svg
                        class="social-svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
                        />
                      </svg>
                    </a>
                    <a href="#" class="social-icon">
                      <svg
                        class="social-svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
                        />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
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
import { ref } from "vue";
import { useRouter } from "vue-router";
import HeaderNav from "../components/HeaderNav.vue";
import FooterSection from "../components/FooterSection.vue";
import team1 from "@/assets/images/team-1.jpg";
import team2 from "@/assets/images/team-2.jpg";
import team3 from "@/assets/images/team-3.jpg";

const router = useRouter();

const missionItems = [
  {
    title: "Our Mission",
    description:
      "To deliver seamless, reliable logistics solutions that empower businesses to thrive in a connected world.",
    icon: "bullseye",
    color: "var(--color-primary)",
  },
  {
    title: "Our Vision",
    description:
      "To become the global leader in innovative, technology-driven logistics with a focus on sustainability.",
    icon: "eye",
    color: "var(--color-accent)",
  },
  {
    title: "Our Values",
    description:
      "Integrity, Innovation, Customer Focus, and Sustainability guide every journey we undertake.",
    icon: "heart",
    color: "var(--color-primary-dark)",
  },
];

const milestones = [
  {
    year: "2010",
    title: "Founding Year",
    description:
      "Launched in Indianapolis as a small trucking operation with a vision to redefine logistics.",
    color: "var(--color-primary)",
  },
  {
    year: "2015",
    title: "Expansion",
    description:
      "Grew to 100+ vehicles, entering cross-border services across North America.",
    color: "var(--color-primary-dark)",
  },
  {
    year: "2020",
    title: "Innovation Leap",
    description: "Integrated AI-driven supply chain tech, enhancing efficiency by 40%.",
    color: "var(--color-accent)",
  },
  {
    year: "2023",
    title: "Award Recognition",
    description: "Received Green Logistics Excellence Award for sustainable practices.",
    color: "var(--color-primary)",
  },
];

const teamMembers = [
  {
    name: "John Doe",
    role: "CEO & Founder",
    bio:
      "Visionary leader with 20+ years in logistics, passionate about sustainable innovation.",
    image: team1,
  },
  {
    name: "Jane Smith",
    role: "Operations Director",
    bio: "Expert in supply chain optimization, ensuring seamless global operations.",
    image: team2,
  },
  {
    name: "Mike Johnson",
    role: "Logistics Manager",
    bio: "Strategic thinker driving efficiency and client satisfaction across fleets.",
    image: team3,
  },
];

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
</script>

<style scoped>
.about-page {
  font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
  line-height: 1.6;
  color: var(--color-dark-gray);
}

.about-main {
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
  text-align: center;
}

.section-subtitle {
  font-size: 1.2rem;
  color: var(--color-dark-gray);
  max-width: 600px;
  margin: 0 auto;
}

.history-subtitle,
.team-subtitle {
  color: var(--color-primary) !important;
  font-weight: 600;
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
.title-line:nth-child(3) {
  animation-delay: 0.6s;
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
  background: linear-gradient(
    135deg,
    var(--color-primary),
    var(--color-primary-dark)
  ) !important;
  color: white !important;
  box-shadow: 0 10px 30px rgba(34, 197, 94, 0.3);
  border: none;
}

.btn-primary:hover {
  transform: translateY(-4px) rotateX(10deg);
  box-shadow: 0 20px 40px rgba(34, 197, 94, 0.4);
}

/* Mission Section */
.mission-section {
  padding: 8rem 0;
  background: #ffffff;
}

.mission-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
}

.mission-card {
  perspective: 1200px;
}

.card-3d {
  background: white;
  padding: 3rem 2rem;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  transform-style: preserve-3d;
  transition: all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  text-align: center;
  height: 100%;
  position: relative;
  border: 1px solid var(--color-border);
}

.mission-card:hover .card-3d {
  transform: rotateY(8deg) rotateX(5deg) translateZ(40px) translateY(-10px);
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

.icon-svg,
.social-svg {
  width: 28px;
  height: 28px;
}

.card-3d h3 {
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--color-dark-gray);
  margin-bottom: 1rem;
}

.card-3d p {
  color: var(--color-dark-gray);
  font-size: 1.1rem;
}

/* History Section */
.history-section {
  padding: 8rem 0;
  background: linear-gradient(to bottom, var(--color-gray), #e2e8f0);
}

.history-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: stretch;
  min-height: 600px;
}

.history-text {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.history-text h2 {
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 800;
  background: linear-gradient(135deg, var(--color-primary-dark), var(--color-primary));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1rem;
  line-height: 1.1;
  letter-spacing: -0.025em;
  text-align: left;
}

.history-text .section-subtitle {
  margin-bottom: 2rem;
}

.milestone-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex-grow: 1;
}

.milestone-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1.5rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease;
}

.milestone-item:hover {
  transform: translateX(5px);
}

.milestone-marker {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-top: 0.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.milestone-details {
  flex: 1;
}

.milestone-year {
  display: inline-block;
  background: var(--color-primary);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.milestone-details h3 {
  font-size: 1.3rem;
  color: var(--color-dark-gray);
  margin-bottom: 0.25rem;
}

.milestone-details p {
  color: var(--color-dark-gray);
  margin: 0;
  font-size: 0.95rem;
}

.history-image {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
}

.image-3d-container {
  perspective: 1000px;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.history-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
  transition: all 0.6s ease;
  transform-style: preserve-3d;
}

.image-3d-container:hover .history-img {
  transform: rotateY(5deg) scale(1.02);
  filter: brightness(1.05);
}

.image-overlay {
  position: absolute;
  bottom: 20px;
  left: 20px;
  right: 20px;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 1rem;
  border-radius: 15px;
  font-weight: 600;
  opacity: 0;
  transition: opacity 0.3s ease;
  text-align: center;
}

.image-3d-container:hover .image-overlay {
  opacity: 1;
}

/* Team Section */
.team-section {
  padding: 8rem 0;
  background: #ffffff;
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.team-member {
  perspective: 1200px;
}

.member-3d {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  transition: all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  height: 100%;
  transform-style: preserve-3d;
  border: 1px solid var(--color-border);
}

.team-member:hover .member-3d {
  transform: rotateY(10deg) translateZ(30px) translateY(-10px);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.15);
}

.member-image-container {
  position: relative;
  overflow: hidden;
  height: 350px;
}

.member-image-container img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
  display: block;
}

.team-member:hover .member-image-container img {
  transform: scale(1.1);
}

.image-glow {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    135deg,
    transparent 0%,
    rgba(34, 197, 94, 0.1) 50%,
    transparent 100%
  );
  opacity: 0;
  transition: opacity 0.4s ease;
}

.team-member:hover .image-glow {
  opacity: 1;
}

.member-info {
  padding: 2rem;
  text-align: center;
}

.member-info h3 {
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--color-dark-gray);
  margin-bottom: 0.5rem;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.role {
  color: var(--color-primary);
  font-weight: 600;
  margin-bottom: 1rem;
  font-size: 1.1rem;
}

.bio {
  color: var(--color-dark-gray);
  margin-bottom: 1.5rem;
}

.social-links {
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.social-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--color-gray);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-dark-gray);
  text-decoration: none;
  transition: all 0.3s ease;
}

.social-icon:hover {
  background: var(--color-primary);
  color: white;
  transform: translateY(-2px);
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

  .section-title {
    font-size: 2rem;
  }

  .history-content {
    grid-template-columns: 1fr;
    gap: 2rem;
    min-height: auto;
  }

  .history-image {
    order: -1;
    height: auto;
  }

  .history-text h2 {
    text-align: center;
  }

  .mission-grid,
  .team-grid {
    grid-template-columns: 1fr;
  }

  .history-img {
    aspect-ratio: 16/9;
  }

  .milestone-item {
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

  .history-img {
    aspect-ratio: 4/3;
  }
}
</style>
