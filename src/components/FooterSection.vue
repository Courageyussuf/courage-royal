<!-- src/components/FooterSection.vue -->
<template>
  <footer class="footer-section">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <div class="logo-row">
            <img
              src="@/assets/images/crl-logo.png"
              alt="Courage Royal Logistics Logo"
              class="logo-image"
            />
            <span class="logo-text">Courage Royal Logistics</span>
          </div>
          <p class="company-desc">
            Reliable truck freight solutions across the Midwest. We are committed to
            safety, efficiency, and on-time delivery for every shipment.
          </p>
          <div class="social-icons">
            <a href="#" class="social-btn" aria-label="Facebook"
              ><Facebook class="icon"
            /></a>
            <a href="#" class="social-btn" aria-label="Twitter"
              ><Twitter class="icon"
            /></a>
            <a href="#" class="social-btn" aria-label="LinkedIn"
              ><Linkedin class="icon"
            /></a>
            <a href="#" class="social-btn" aria-label="Youtube"
              ><Youtube class="icon"
            /></a>
          </div>
        </div>

        <div class="footer-col">
          <h3 class="col-title">Services</h3>
          <ul class="link-list">
            <li>
              <button
                @click="openModal('ftl')"
                class="link-item service-btn service-red-hover"
              >
                Full Truckload (FTL)
              </button>
            </li>
            <li>
              <button
                @click="openModal('ltl')"
                class="link-item service-btn service-red-hover"
              >
                Less-Than-Truckload (LTL)
              </button>
            </li>
            <li>
              <button
                @click="openModal('brokerage')"
                class="link-item service-btn service-red-hover"
              >
                Freight Brokerage
              </button>
            </li>
            <li>
              <button
                @click="openModal('flatbed')"
                class="link-item service-btn service-red-hover"
              >
                Flatbed Trucking
              </button>
            </li>
            <li>
              <button
                @click="openModal('reefer')"
                class="link-item service-btn service-red-hover"
              >
                Refrigerated Shipping
              </button>
            </li>
            <li>
              <button
                @click="openModal('expedited')"
                class="link-item service-btn service-red-hover"
              >
                Expedited Shipping
              </button>
            </li>
          </ul>
        </div>

        <div class="footer-col">
          <h3 class="col-title">Quick Links</h3>
          <ul class="link-list">
            <li>
              <router-link to="/about" class="link-item link-green-hover"
                >About Us</router-link
              >
            </li>
            <li>
              <router-link to="/services" class="link-item link-green-hover"
                >Our Services</router-link
              >
            </li>
            <li>
              <router-link to="/quote" class="link-item link-green-hover"
                >Get a Quote</router-link
              >
            </li>
            <li>
              <router-link to="/news" class="link-item link-green-hover"
                >News & Updates</router-link
              >
            </li>
            <li>
              <router-link to="/careers" class="link-item link-green-hover"
                >Careers</router-link
              >
            </li>
            <li>
              <router-link to="/contact" class="link-item link-green-hover"
                >Contact</router-link
              >
            </li>
          </ul>
        </div>

        <div class="footer-col">
          <h3 class="col-title">Contact Info</h3>
          <div class="contact-items">
            <div class="contact-item">
              <MapPin class="contact-icon contact-icon-green" />
              <div>
                <p>123 Logistics Lane</p>
                <p>Avon, IN 46123</p>
              </div>
            </div>
            <div class="contact-item">
              <Phone class="contact-icon contact-icon-green" />
              <div>
                <p>Office: +1 (317) 997-8303</p>
                <p>Personal: +1 (317) 666-0566</p>
              </div>
            </div>
            <div class="contact-item">
              <Mail class="contact-icon contact-icon-green" />
              <div>
                <p>operations@courageroyallogistics.com</p>
              </div>
            </div>
          </div>

          <div class="newsletter-section">
            <h4 class="newsletter-title">Join Our Newsletter</h4>
            <form class="newsletter-form" @submit.prevent="handleNewsletterSubmit">
              <input
                type="email"
                placeholder="Your email"
                class="email-input"
                v-model="newsletterEmail"
                required
              />
              <button class="subscribe-btn" aria-label="Subscribe" type="submit">
                <Mail class="mail-icon" />
              </button>
            </form>
          </div>
        </div>
      </div>

      <hr class="footer-divider" />

      <div class="footer-bottom">
        <div class="bottom-left">
          <p>&copy; 2025 Courage Royal Logistics LLC. All rights reserved.</p>
          <div class="cert-badge">
            <Truck class="truck-icon" />
            <span class="cert-text">USDOT #4464086</span>
          </div>
        </div>
        <div class="bottom-right">
          <router-link to="/privacy" class="policy-link link-green-hover"
            >Privacy Policy</router-link
          >
          <router-link to="/terms" class="policy-link link-green-hover"
            >Terms of Service</router-link
          >
          <router-link to="/cookies" class="policy-link link-green-hover"
            >Cookie Policy</router-link
          >
        </div>
      </div>
    </div>

    <button
      class="back-to-top"
      :class="{ visible: showScrollButton }"
      @click="scrollToTop"
      aria-label="Back to top"
      title="Back to top"
    >
      <ChevronUp class="back-icon" />
    </button>

    <div v-if="showModal" class="modal-overlay" @click="closeModal">
      <div class="modal-content" @click.stop>
        <button class="modal-close" @click="closeModal" aria-label="Close modal">
          ×
        </button>
        <h3 class="modal-title">{{ selectedService.title }}</h3>
        <p class="modal-description">{{ selectedService.description }}</p>
        <div class="modal-contact">
          <p><strong>Get a Quote:</strong></p>
          <p>
            Phone (Office):
            <a href="tel:+13179978303" class="modal-link modal-link-red"
              >+1 (317) 997-8303</a
            >
          </p>
          <p>
            Phone (Personal):
            <a href="tel:+13176660566" class="modal-link modal-link-red"
              >+1 (317) 666-0566</a
            >
          </p>
          <p>
            Email:
            <a href="mailto:operations@courageroyallogistics.com" class="modal-link modal-link-red"
              >operations@courageroyallogistics.com</a
            >
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import {
  Facebook,
  Twitter,
  Linkedin,
  Youtube,
  Truck,
  Mail,
  Phone,
  MapPin,
  ChevronUp,
} from "lucide-vue-next";

import { ref, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const showModal = ref(false);
const newsletterEmail = ref("");
const selectedService = ref({ title: "", description: "" });
// Reactive state for the scroll button
const showScrollButton = ref(false);

const services = {
  ftl: {
    title: "Full Truckload (FTL)",
    description:
      "Dedicated trailers for your large shipments, ensuring exclusive space, faster transit, and door-to-door reliability across regional routes.",
  },
  ltl: {
    title: "Less-Than-Truckload (LTL)",
    description:
      "Economical shared freight for smaller loads, with consolidated shipping, real-time tracking, and flexible pickup schedules to optimize costs.",
  },
  brokerage: {
    title: "Freight Brokerage",
    description:
      "Expert matchmaking between shippers and carriers, handling negotiations, compliance, and nationwide capacity for seamless supply chain integration.",
  },
  flatbed: {
    title: "Flatbed Trucking",
    description:
      "Open-deck transport for oversized or irregularly shaped cargo like machinery and construction materials, with secure tarping and permitting expertise.",
  },
  reefer: {
    title: "Refrigerated Shipping",
    description:
      "Temperature-controlled trailers for perishable goods like food and pharmaceuticals, maintaining precise conditions with 24/7 monitoring.",
  },
  expedited: {
    title: "Expedited Shipping",
    description:
      "Priority same-day or next-day delivery for time-sensitive freight, leveraging our network for rapid response and minimal delays.",
  },
};

const openModal = (serviceKey) => {
  selectedService.value = services[serviceKey];
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  selectedService.value = { title: "", description: "" };
};

const handleNewsletterSubmit = () => {
  alert(
    `Thank you for subscribing, ${newsletterEmail.value}! Stay updated on logistics tips and promotions.`
  );
  newsletterEmail.value = "";
};

/**
 * The functional scroll to top logic.
 */
const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
  // Fallback for older browsers
  if (!("scrollBehavior" in document.documentElement.style)) {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }
};

// Scroll handler to show/hide the button after scrolling 200px
const handleScroll = () => {
  // Sets showScrollButton to true if we scroll more than 200px
  showScrollButton.value = window.scrollY > 200;
};

// Lifecycle hooks to manage the scroll listener
onMounted(() => {
  window.addEventListener("scroll", handleScroll);
  handleScroll(); // Initial check
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<style scoped>
/* Define Courage Royal Logistics brand colors */
:root {
  --color-primary-green: #22c55e; /* Primary Green */
  --color-green-dark: #15803d; /* Green Dark */
  --color-accent-red: #ef4444; /* Accent Red */
  --color-red-dark: #b91c1c; /* Red Dark */
  --color-red-light: #fecaca; /* Red Light */
  --color-neutral-gray: #f3f4f6; /* Neutral Gray */
  --color-dark-gray: #1f2937; /* Dark Gray */
  --color-background-soft: var(--color-neutral-gray);
  --color-text: var(--color-dark-gray);
  --color-heading: var(--color-primary-green);
  --color-text-light: #6b7280; /* Light Gray */
  --color-border: #e5e7eb;
}
.footer-section {
  background: linear-gradient(145deg, #f0fdf4 0%, #dcfce7 50%, #bbf7d0 100%);
  color: var(--color-text);
  font-family: "Inter", sans-serif;
  padding-top: 4rem;
  padding-bottom: 2rem;
  position: relative;
  box-shadow: 0 20px 40px rgba(16, 185, 129, 0.1), inset 0 -2px 0 rgba(16, 185, 129, 0.2);
  border-top: 1px solid rgba(16, 185, 129, 0.1);
}

/* Grid */
.footer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
}
@media (min-width: 768px) {
  .footer-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (min-width: 1024px) {
  .footer-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

/* Columns */
.footer-col {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}
.logo-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.logo-image {
  height: 40px;
  width: auto;
}
.logo-text {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-heading);
  white-space: nowrap;
}

.company-desc {
  font-size: 0.95rem;
  line-height: 1.5;
  color: var(--color-text-light);
}

/* Social */
.social-icons {
  display: flex;
  gap: 0.5rem;
}
.social-btn {
  width: 36px;
  height: 36px;
  border: 1px solid var(--color-primary-green);
  background: var(--color-primary-green);
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  transition: all 0.2s ease;
}
.social-btn:hover {
  background: var(--color-green-dark);
  color: #fff;
  border-color: var(--color-green-dark);
  transform: scale(1.05);
}
.icon {
  width: 16px;
  height: 16px;
  color: #fff;
}

/* Titles */
.col-title {
  font-size: 1.1rem;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--color-heading);
  margin-bottom: 0.5rem;
  position: relative;
}
.col-title::after {
  content: "";
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 28px;
  height: 2px;
  background: var(--color-primary-green);
}

/* Links */
.link-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}
.link-item {
  color: var(--color-text-light);
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.2s ease;
}
/* GREEN HOVER FOR QUICK LINKS (router-link tags) */
.link-green-hover:hover {
  color: var(--color-primary-green);
  text-shadow: 0 0 1px rgba(34, 197, 94, 0.5);
}
/* Removed original link-item hover as it was overwritten */
.link-item:hover {
  color: var(--color-text-light); /* Reverted default to prevent overriding */
}

.service-btn {
  background: none;
  border: none;
  cursor: pointer;
  text-align: left;
  width: 100%;
  padding: 0;
}
/* RED HOVER FOR SERVICE BUTTONS (button tags) */
.service-red-hover:hover {
  color: var(--color-accent-red);
  padding-left: 5px;
}
/* Removed original service-btn hover */
.service-btn:hover {
  color: inherit; /* Reverted default to prevent overriding */
}

/* Contact */
.contact-items {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}
.contact-item {
  display: flex;
  gap: 0.75rem;
  align-items: flex-start;
}
/* GREEN CONTACT ICONS (MapPin, Phone, Mail) */
.contact-icon-green {
  width: 18px;
  height: 18px;
  color: var(--color-primary-green) !important;
  flex-shrink: 0;
  margin-top: 2px;
}
.contact-item div {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}
/* Original contact-icon is overridden by contact-icon-green */
.contact-icon {
  width: 18px;
  height: 18px;
  color: var(--color-primary-green);
  flex-shrink: 0;
}
.contact-item p {
  margin: 0;
  font-size: 0.9rem;
  color: var(--color-text-light);
}

/* Newsletter */
.newsletter-section {
  background: #fff;
  padding: 1rem;
  border-radius: 6px;
  border: 1px solid var(--color-border);
}
.newsletter-title {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
  color: var(--color-heading);
}
.newsletter-form {
  display: flex;
  /* Reverted to original Green border */
  border: 1px solid var(--color-primary-green);
  border-radius: 4px;
  overflow: hidden;
}
.email-input {
  flex: 1;
  border: none;
  padding: 0.75rem;
  font-size: 0.9rem;
  outline: none;
}
/* Reverted Newsletter Button to Green */
.subscribe-btn {
  background: var(--color-primary-green);
  border: none;
  padding: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.subscribe-btn:hover {
  background: var(--color-green-dark);
}
/* Reverted Newsletter Icon to White on Green button */
.mail-icon {
  width: 18px;
  height: 18px;
  color: #fff;
}

/* Bottom Footer */
.footer-divider {
  height: 1px;
  background: var(--color-border);
  margin: 2.5rem 0;
  border: none;
}
.footer-bottom {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
  justify-content: space-between;
}
@media (min-width: 768px) {
  .footer-bottom {
    flex-direction: row;
  }
}
.bottom-left {
  display: flex;
  align-items: center;
  gap: 1rem;
}
.bottom-left p {
  font-size: 0.85rem;
  color: var(--color-text-light);
}
.cert-badge {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  background: var(--color-accent-red);
  padding: 0.4rem 0.6rem;
  border-radius: 4px;
  font-size: 0.8rem;
  color: #fff;
}
.truck-icon {
  width: 14px;
  height: 14px;
  color: #fff;
}
.bottom-right {
  display: flex;
  gap: 1.5rem;
}
.policy-link {
  font-size: 0.85rem;
  color: var(--color-text-light);
  text-decoration: none;
  transition: color 0.2s ease;
}
/* GREEN HOVER FOR POLICY LINKS */
.policy-link:hover {
  color: var(--color-primary-green);
}

/* --- Back to Top Button: Thick Green with Arrow Inside --- */
.back-to-top {
  position: fixed;
  bottom: 25px;
  right: 25px;
  width: 50px;
  height: 50px;
  background: var(--color-primary-green);
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
  z-index: 1000;
  box-shadow: 0 4px 12px rgba(34, 197, 94, 0.4);
}

.back-to-top.visible {
  opacity: 1;
  visibility: visible;
  animation: pulse 2s infinite ease-in-out;
  box-shadow: 0 6px 20px rgba(34, 197, 94, 0.6);
}

.back-to-top:hover {
  background: var(--color-green-dark);
  transform: scale(1.1);
  box-shadow: 0 8px 25px rgba(21, 128, 61, 0.6);
}

.back-icon {
  width: 24px;
  height: 24px;
  color: #fff;
  stroke: #fff;
  transition: all 0.3s ease;
}

/* Animations */
@keyframes pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
  animation: fadeIn 0.3s ease;
}
.modal-content {
  background: var(--color-background-soft);
  padding: 1.5rem;
  border-radius: 12px;
  max-width: 90%;
  width: 400px;
  position: relative;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
  animation: slideIn 0.3s ease;
  text-align: center;
  color: var(--color-text);
}
.modal-close {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  background: none;
  border: none;
  font-size: 1.5rem;
  color: var(--color-text);
  cursor: pointer;
}
/* Red Modal Close Hover */
.modal-close:hover {
  color: var(--color-accent-red);
}
.modal-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--color-heading);
  margin-bottom: 1rem;
}
.modal-description {
  font-size: 0.95rem;
  color: var(--color-text-light);
  line-height: 1.6;
  margin-bottom: 1.5rem;
}
.modal-contact {
  font-size: 0.95rem;
  color: var(--color-text);
}
.modal-contact p {
  margin-bottom: 0.75rem;
}
/* RED MODAL LINKS (email and phone) */
.modal-link-red {
  color: var(--color-accent-red);
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;
}
.modal-link-red:hover {
  color: var(--color-red-dark);
}

/* Removed original modal-link styles to prevent overriding red */
.modal-link {
  color: var(--color-text);
  text-decoration: none;
  transition: color 0.3s ease;
}
.modal-link:hover {
  color: var(--color-green-dark);
}

/* Animations (Modal) */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(50px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Mobile Styles */
@media (max-width: 768px) {
  .back-to-top {
    width: 45px;
    height: 45px;
    bottom: 15px;
    right: 15px;
  }
  .back-icon {
    width: 20px;
    height: 20px;
  }
  .modal-content {
    padding: 1rem;
    width: 95%;
    max-width: 350px;
  }
  .modal-title {
    font-size: 1rem;
  }
  .modal-description {
    font-size: 0.9rem;
  }
  .modal-contact {
    font-size: 0.9rem;
  }
  .modal-close {
    font-size: 1.2rem;
  }
}
</style>