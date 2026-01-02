<!-- src/views/Contact.vue -->
<template>
  <div class="contact-page">
    <HeaderNav />
    <main class="contact-main">
      <section class="hero-section">
        <div class="hero-bg">
          <div class="hero-overlay"></div>
          <img
            src="@/assets/images/contact-hero-hd.jpg"
            alt="Contact Us Hero"
            class="hero-image"
          />
        </div>
        <div class="container">
          <div class="hero-content">
            <h1 class="hero-title">Contact Us</h1>
            <p class="hero-subtitle">
              Get in touch – we're here to help with your logistics needs.
            </p>
            <div class="hero-cta">
              <button class="btn-primary btn-3d" @click="scrollToForm">
                Start a Conversation
              </button>
            </div>
          </div>
        </div>
      </section>

      <section class="contact-section">
        <div class="container">
          <div class="contact-grid">
            <div class="contact-form" ref="formRef">
              <div class="form-3d">
                <h2 class="form-title">Send Us a Message</h2>
                <form @submit.prevent="submitForm">
                  <div class="form-group">
                    <input
                      type="text"
                      v-model="form.name"
                      placeholder="Your Name"
                      required
                    />
                  </div>
                  <div class="form-group">
                    <input
                      type="email"
                      v-model="form.email"
                      placeholder="Your Email"
                      required
                    />
                  </div>
                  <div class="form-group">
                    <input type="tel" v-model="form.phone" placeholder="Your Phone" />
                  </div>
                  <div class="form-group">
                    <textarea
                      v-model="form.message"
                      placeholder="Your Message"
                      rows="5"
                      required
                    ></textarea>
                  </div>
                  <button type="submit" class="submit-btn btn-3d">Send Message</button>
                </form>
              </div>
            </div>
            <div class="contact-info">
              <div class="info-3d">
                <h2 class="info-title">Our Contact Details</h2>
                <div class="info-item">
                  <div class="icon-wrapper">
                    <svg
                      class="info-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M22 16.92V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4.08a2 2 0 0 1 .9-1.68L11 10l6.1 4.24A2 2 0 0 1 22 16.92z"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M15 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>
                  <div class="info-text">
                    <h3>Phone (Click to Chat on WhatsApp)</h3>
                    <p>
                      <a href="https://wa.me/13179978303" target="_blank" rel="noopener">
                        Office: +1 (317) 997-8303
                      </a>
                    </p>
                    <p>
                      <a href="https://wa.me/13176660566" target="_blank" rel="noopener">
                        Personal: +1 (317) 666-0566
                      </a>
                    </p>
                  </div>
                </div>
                <div class="info-item">
                  <div class="icon-wrapper">
                    <svg
                      class="info-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="m22 6-5 5-4-4"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>
                  <div class="info-text">
                    <h3>Email</h3>
                    <p>
                      <a href="mailto:operations@courageroyallogistics.com">
                        operations@courageroyallogistics.com
                      </a>
                    </p>
                  </div>
                </div>
                <div class="info-item">
                  <div class="icon-wrapper">
                    <svg
                      class="info-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M20 10c0-5.523-4.477-10-10-10S0 4.477 0 10h2c0-4.97 3.03-9.17 7.35-10a2 2 0 0 1 1.3.5 2 2 0 0 1 1 1.73V10h2V6.5a2 2 0 0 1 1-1.73 2 2 0 0 1 1.3-.5C18.97.83 22 5.03 22 10h2z"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M6 10v11a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V10"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>
                  <div class="info-text">
                    <h3>Address</h3>
                    <p>123 Logistics Lane</p>
                    <p>Avon, IN 46123</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="map-section">
        <div class="full-width-map">
          <h2 class="section-title">Find Us</h2>
          <div class="map-container">
            <div class="map-3d">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3061.542362927158!2d-86.39958292384963!3d39.762779971523!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x886b5e7f1e4b9b8d%3A0x5e5f5e5f5e5f5e5f!2sAvon%2C%20IN%2046123!5e0!3m2!1sen!2sus!4v1728000000000"
                width="100%"
                height="100%"
                style="border: 0; border-radius: 0"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </main>
    <FooterSection />
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import HeaderNav from "../components/HeaderNav.vue";
import FooterSection from "../components/FooterSection.vue";

const form = ref({
  name: "",
  email: "",
  phone: "",
  message: "",
});

const formRef = ref(null);

const submitForm = () => {
  const subject = encodeURIComponent(`Inquiry from ${form.value.name}`);
  const body = encodeURIComponent(
    `Name: ${form.value.name}\n` +
    `Email: ${form.value.email}\n` +
    `Phone: ${form.value.phone || 'Not provided'}\n\n` +
    `Message:\n${form.value.message}`
  );

  const mailtoLink = `mailto:operations@courageroyallogistics.com?subject=${subject}&body=${body}`;

  // Open default email client with pre-filled details
  window.location.href = mailtoLink;

  // Optional: Show success message
  alert("Opening your email client to send the message. Thank you!");

  // Reset form
  form.value = { name: "", email: "", phone: "", message: "" };
};

const scrollToForm = () => {
  formRef.value?.scrollIntoView({ behavior: "smooth" });
};

onMounted(() => {
  // Any initialization
});
</script>

<style scoped>
.contact-page {
  font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
  line-height: 1.6;
  color: var(--color-dark-gray);
}

.contact-main {
  background: linear-gradient(to bottom, var(--color-gray), #ffffff);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.full-width-map {
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: linear-gradient(to bottom, var(--color-gray), #e2e8f0);
}

.full-width-map .section-title {
  padding: 1rem 1.5rem 0;
  flex-shrink: 0;
}

.map-container {
  flex: 1;
  perspective: 1000px;
  border-radius: 0;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  transition: all 0.6s ease;
  margin: 0;
  height: 100%;
  display: flex;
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

/* Contact Section */
.contact-section {
  padding: 8rem 0;
  background: #ffffff;
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: stretch;
}

.contact-form {
  perspective: 1200px;
}

.form-3d {
  background: white;
  padding: 3rem;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  transform-style: preserve-3d;
  transition: all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  border: 1px solid var(--color-border);
  height: 100%;
  display: flex;
  flex-direction: column;
}

.contact-form:hover .form-3d {
  transform: rotateY(5deg) translateZ(20px) translateY(-10px);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.15);
}

.form-title {
  font-size: 2rem;
  color: var(--color-primary);
  margin-bottom: 2rem;
  text-align: center;
}

.form-group {
  margin-bottom: 1.5rem;
  position: relative;
  flex: 1;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 1rem;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: white;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1);
  transform: translateY(-2px);
}

.submit-btn {
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 100%;
  margin-top: auto;
}

.submit-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(34, 197, 94, 0.3);
}

.contact-info {
  perspective: 1200px;
}

.info-3d {
  background: white;
  padding: 3rem;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  transform-style: preserve-3d;
  transition: all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  border: 1px solid var(--color-border);
  height: 100%;
  display: flex;
  flex-direction: column;
}

.contact-info:hover .info-3d {
  transform: rotateY(-5deg) translateZ(20px) translateY(-10px);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.15);
}

.info-title {
  font-size: 2rem;
  color: var(--color-primary);
  margin-bottom: 2rem;
  text-align: center;
}

.info-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1.5rem;
  background: var(--color-gray);
  border-radius: 12px;
  transition: all 0.3s ease;
  margin-bottom: 1rem;
}

.info-item:hover {
  transform: translateX(5px);
  background: rgba(34, 197, 94, 0.05);
}

.icon-wrapper {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 5px 15px rgba(34, 197, 94, 0.2);
  transition: transform 0.3s ease;
}

.info-item:hover .icon-wrapper {
  transform: rotate(10deg) scale(1.05);
}

.info-icon {
  width: 24px;
  height: 24px;
  color: white;
}

.info-text h3 {
  font-size: 1.1rem;
  color: var(--color-primary);
  margin-bottom: 0.5rem;
  font-weight: 600;
}

.info-text p {
  margin: 0;
  color: var(--color-dark-gray);
  line-height: 1.6;
}

.info-text a {
  color: var(--color-primary);
  text-decoration: none;
  transition: color 0.3s ease;
}

.info-text a:hover {
  color: var(--color-primary-dark);
  text-decoration: underline;
}

/* Map Section */
.map-section {
  height: 100vh;
  padding: 0;
  background: linear-gradient(to bottom, var(--color-gray), #e2e8f0);
  overflow: hidden;
  position: relative;
}

.section-title {
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 800;
  background: linear-gradient(135deg, var(--color-primary-dark), var(--color-primary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
  text-align: center;
  padding: 1rem 1.5rem 1rem;
  flex-shrink: 0;
  z-index: 2;
}

.map-container {
  perspective: 1000px;
  border-radius: 0;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  transition: all 0.6s ease;
  margin: 0;
  height: 100%;
  flex: 1;
}

.map-3d {
  transform-style: preserve-3d;
  transition: all 0.6s ease;
  width: 100%;
  height: 100%;
}

.map-container:hover .map-3d {
  transform: rotateY(2deg) scale(1.01);
}

.map-container iframe {
  display: block;
  border-radius: 0;
  height: 100%;
  width: 100%;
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

/* Responsive */
@media (max-width: 768px) {
  .hero-section {
    height: 80vh;
    padding: 0;
  }

  .hero-title {
    font-size: 3rem;
  }

  .contact-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .form-3d,
  .info-3d {
    padding: 2rem;
  }

  .section-title {
    font-size: 2rem;
    padding: 1rem 1rem 0.5rem;
  }

  .info-item {
    padding: 1rem;
  }

  .full-width-map .section-title {
    padding-left: 1rem;
    padding-right: 1rem;
    padding-top: 0.5rem;
  }

  .map-section {
    height: 100vh;
  }

  .map-container {
    height: 100%;
  }

  .map-container iframe {
    height: 100%;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 0 1rem;
  }

  .hero-title {
    font-size: 2.5rem;
  }

  .section-title {
    font-size: 1.8rem;
    padding: 0.5rem 1rem 0.5rem;
  }

  .map-section {
    height: 100vh;
  }

  .map-container {
    height: 100%;
  }

  .map-container iframe {
    height: 100%;
  }
}
</style>