<!-- src/components/HeaderNav.vue -->
<template>
  <header class="header-section" :class="{ scrolled: scrolled }">
    <div class="container">
      <div class="header-content" :style="{ height: headerHeight }">
        <router-link to="/" class="logo-row" @click="closeMenu">
          <img
            src="@/assets/images/crl-logo.png"
            alt="Courage Royal Logistics Logo"
            class="logo-image"
          />
          <span class="logo-text">Courage Royal Logistics</span>
        </router-link>

        <nav class="nav-menu">
          <ul class="nav-links-container">
            <li>
              <router-link to="/about" class="nav-link">About Us</router-link>
            </li>
            <li>
              <router-link to="/services" class="nav-link">Services</router-link>
            </li>
            <li>
              <router-link to="/why-us" class="nav-link">Why Choose Us?</router-link>
            </li>
            <li>
              <router-link to="/contact" class="nav-link">Contact</router-link>
            </li>
          </ul>
        </nav>

        <div class="header-right">
          <div class="contact-info">
            <Phone class="contact-icon" />
            <div class="phone-numbers">
              <a href="tel:+13179978303" class="contact-number">+1 (317) 997-8303</a>
              <a href="tel:+13176660566" class="contact-number secondary">+1 (317) 666-0566</a>
            </div>
          </div>
          <!-- Now directs to Contact page -->
          <router-link to="/contact" class="cta-button">Get Quote</router-link>
        </div>

        <button class="mobile-menu-btn" @click="toggleMenu">
          <div class="hamburger-wrapper">
            <Menu v-if="!isMenuOpen" class="menu-icon green-icon" />
            <X v-else class="menu-icon green-icon" />
            <ChevronDown class="dropdown-arrow green-icon" />
          </div>
        </button>
      </div>
    </div>

    <Transition name="slide">
      <div v-if="isMenuOpen" class="mobile-menu-overlay" :style="{ top: headerHeight }">
        <ul class="mobile-nav-links-container">
          <li>
            <router-link to="/about" class="mobile-nav-link" @click="closeMenu"
              >About Us</router-link
            >
          </li>
          <li>
            <router-link to="/services" class="mobile-nav-link" @click="closeMenu"
              >Services</router-link
            >
          </li>
          <li>
            <router-link to="/why-us" class="mobile-nav-link" @click="closeMenu"
              >Why Choose Us?</router-link
            >
          </li>
          <li>
            <router-link to="/contact" class="mobile-nav-link" @click="closeMenu"
              >Contact</router-link
            >
          </li>
        </ul>
        <div class="mobile-cta-section">
          <div class="mobile-contact-numbers">
            <a href="tel:+13179978303" class="mobile-contact-number">+1 (317) 997-8303</a>
            <a href="tel:+13176660566" class="mobile-contact-number secondary">+1 (317) 666-0566</a>
          </div>
          <!-- Mobile Get Quote also goes to Contact page -->
          <router-link to="/contact" class="cta-button mobile-cta-button" @click="closeMenu"
            >Get Quote</router-link
          >
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { Menu, Phone, X, ChevronDown } from "lucide-vue-next";
import { inject, ref, onMounted, onUnmounted } from "vue";

const { isMenuOpen, toggleMenu, closeMenu } = inject("menuState");

const scrolled = ref(false);
const headerHeight = ref(window.innerWidth > 991 ? "80px" : "60px");

const updateHeaderHeight = () => {
  headerHeight.value = window.innerWidth > 991 ? "80px" : "60px";
  document.body.style.paddingTop = headerHeight.value;
};

const handleScroll = () => {
  scrolled.value = window.scrollY > 0;
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll, { passive: true });
  window.addEventListener("resize", updateHeaderHeight);
  updateHeaderHeight();
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
  window.removeEventListener("resize", updateHeaderHeight);
  document.body.style.paddingTop = "";
});
</script>

<style scoped>
:root {
  --color-primary: #22c55e;
  --green-dark: #16a34a;
  --resolution-green: #15803d;
  --golden-yield: #eab308;
  --color-text: #ffffff;
  --color-border: rgba(255, 255, 255, 0.1);
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  --border-radius: 0.5rem;
  --transition: all 0.3s ease;
}

.header-section {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 100;
  background: transparent;
  transition: var(--transition);
  padding: 0.5rem 0;
}

.header-section.scrolled {
  background: var(--resolution-green, #15803d);
  box-shadow: 0 2px 15px rgba(0, 0, 0, 0.2);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  color: var(--color-text);
  transition: color var(--transition);
  margin-left: -8rem;
}

.logo-row:hover {
  color: var(--golden-yield);
}

@media (max-width: 991px) {
  .logo-row {
    margin-left: 0;
  }
}

.logo-image {
  height: 45px;
  width: auto;
}

@media (max-width: 991px) {
  .logo-image {
    height: 25px;
  }
}

.logo-text {
  font-size: 1.6rem;
  font-weight: 800;
  color: var(--color-text);
}

@media (max-width: 991px) {
  .logo-text {
    font-size: 1.1rem;
  }
}

.nav-menu {
  display: none;
  align-items: center;
  flex-grow: 1;
  justify-content: center;
}

@media (min-width: 992px) {
  .nav-menu {
    display: flex;
  }
}

.nav-links-container {
  list-style: none;
  display: flex;
  gap: 2.5rem;
  margin: 0;
  padding: 0;
}

.nav-link {
  color: var(--color-text);
  text-decoration: none;
  font-size: 1rem;
  font-weight: 600;
  position: relative;
  transition: var(--transition);
  padding: 0.25rem 0;
}

.nav-link:hover {
  color: var(--golden-yield);
}

.nav-link.router-link-exact-active {
  color: var(--golden-yield);
}

.nav-link.router-link-exact-active::after {
  content: "";
  position: absolute;
  bottom: -5px;
  left: 0;
  width: 100%;
  height: 3px;
  background: var(--golden-yield);
  border-radius: 2px;
}

.header-right {
  display: none;
  align-items: center;
  gap: 1.5rem;
  margin-right: -8rem;
}

@media (min-width: 992px) {
  .header-right {
    display: flex;
  }
}

@media (max-width: 991px) {
  .header-right {
    margin-right: 0;
  }
}

.contact-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1rem;
  color: var(--color-text);
}

.phone-numbers {
  display: flex;
  flex-direction: column;
  text-align: right;
  line-height: 1.2;
}

.contact-number {
  color: var(--color-text);
  text-decoration: none;
  font-weight: 500;
  transition: color var(--transition);
  display: block;
}

.contact-number:hover {
  color: var(--golden-yield);
}

.contact-number.secondary {
  font-size: 0.9rem;
  opacity: 0.8;
}

.contact-icon {
  width: 18px;
  height: 18px;
  color: var(--golden-yield);
}

.cta-button {
  background: var(--golden-yield);
  color: var(--resolution-green);
  border: none;
  padding: 0.7rem 1.4rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  background: #facc15;
  transition: var(--transition);
  box-shadow: #22c55e;
  text-decoration: none;
  display: inline-block;
  text-align: center;
}

.cta-button:hover {
  background: #22c55e;
  transform: translateY(-2px);
  box-shadow: 0 6px 15px rgba(234, 179, 8, 0.6);
}

.mobile-menu-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 45px;
  height: 45px;
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 8px;
  cursor: pointer;
  transition: var(--transition);
  position: relative;
}

@media (max-width: 991px) {
  .mobile-menu-btn {
    width: 40px;
    height: 40px;
  }
}

.mobile-menu-btn:hover {
  background: rgba(255, 255, 255, 0.3);
}

@media (min-width: 992px) {
  .mobile-menu-btn {
    display: none;
  }
}

.hamburger-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: -2px;
}

.menu-icon {
  width: 22px;
  height: 22px;
  color: #fff;
}

@media (max-width: 991px) {
  .menu-icon {
    width: 20px;
    height: 20px;
  }
}

.green-icon {
  color: var(--color-primary) !important;
  stroke: var(--color-primary) !important;
  transition: var(--transition);
}

.dropdown-arrow {
  width: 16px;
  height: 16px;
  margin-top: -4px;
  opacity: 0.8;
  transform: rotate(0deg);
  transition: transform var(--transition);
}

@media (max-width: 991px) {
  .dropdown-arrow {
    width: 14px;
    height: 14px;
  }
}

.mobile-menu-btn:hover .dropdown-arrow {
  transform: rotate(180deg);
  opacity: 1;
}

.mobile-menu-overlay {
  position: fixed;
  left: 0;
  width: 100%;
  max-height: 80vh;
  background: #ffffff;
  z-index: 99;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  overflow-y: auto;
  border-bottom-left-radius: 15px;
  border-bottom-right-radius: 15px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
}

@media (max-width: 991px) {
  .mobile-menu-overlay {
    background: #ffffff;
  }
}

.mobile-nav-links-container {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex-grow: 0;
  padding-bottom: 1.5rem;
}

.mobile-nav-link {
  color: #333333;
  text-decoration: none;
  font-size: 1.5rem;
  font-weight: 700;
  display: block;
  padding: 0.5rem 0;
  transition: color var(--transition);
}

.mobile-nav-link:hover,
.mobile-nav-link.router-link-exact-active {
  color: var(--golden-yield);
}

.mobile-cta-section {
  padding-top: 1.5rem;
  border-top: 1px solid #e5e5e5;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.mobile-contact-numbers {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  text-align: center;
}

.mobile-contact-number {
  color: #333333;
  text-decoration: none;
  font-size: 1.1rem;
  font-weight: 600;
  transition: color var(--transition);
}

.mobile-contact-number:hover {
  color: var(--golden-yield);
}

.mobile-contact-number.secondary {
  font-size: 1rem;
  opacity: 0.8;
}

.mobile-cta-button {
  width: 100%;
  padding: 1rem;
  font-size: 1.1rem;
}

/* Vue Transition Styles */
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.4s cubic-bezier(0.25, 0.8, 0.5, 1), opacity 0.3s ease-out;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateY(-10px);
  opacity: 0;
}

.slide-enter-to,
.slide-leave-from {
  transform: translateY(0);
  opacity: 1;
}

/* Responsive */
@media (max-width: 1024px) {
  .mobile-menu-overlay {
    padding: 1.5rem;
  }
}

@media (min-width: 2560px) {
  .container {
    max-width: 1400px;
  }

  .logo-image {
    height: 50px;
  }

  .logo-text {
    font-size: 1.75rem;
  }

  .nav-link {
    font-size: 1.125rem;
  }
}

/* Accessibility */
@media (prefers-reduced-motion: reduce) {
  * {
    transition: none !important;
    animation: none !important;
  }
}
</style>