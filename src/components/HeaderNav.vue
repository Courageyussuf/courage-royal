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
              <a href="tel:+13175551234" class="contact-number">+1 (317) 555-1234</a>
            </div>
          </div>
          <router-link to="/quote" class="cta-button">Get Quote</router-link>
          <button
            class="jingle-btn desktop-jingle-btn"
            @click="toggleJingle"
            title="Play Jingle"
            :aria-label="isPlaying ? 'Pause Jingle' : 'Play Jingle'"
          >
            <Truck class="truck-icon" />
            <Play v-if="!isPlaying" class="play-icon" />
            <Pause v-else class="pause-icon" />
          </button>
        </div>

        <button class="mobile-jingle-btn" @click="toggleJingle" title="Play Jingle">
          <Truck class="truck-icon mobile-truck-icon" />
          <Play v-if="!isPlaying" class="play-icon mobile-play-icon green-icon" />
          <Pause v-else class="pause-icon mobile-pause-icon green-icon" />
        </button>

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
            <a href="tel:+13175551234" class="mobile-contact-number">+1 (317) 555-1234</a>
            <a href="tel:+13175551235" class="mobile-contact-number secondary"
              >+1 (317) 555-1235</a
            >
          </div>
          <router-link to="/quote" class="cta-button mobile-cta-button" @click="closeMenu"
            >Get Quote</router-link
          >
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { Menu, Phone, X, ChevronDown, Truck, Play, Pause } from "lucide-vue-next";
import { inject, ref, onMounted, onUnmounted } from "vue";

const { isMenuOpen, toggleMenu, closeMenu } = inject("menuState");

const audio = ref(new Audio("/audio/courage-logistics-jingle.mp3"));
const isPlaying = ref(false);
const scrolled = ref(false);
const headerHeight = ref(window.innerWidth > 991 ? "80px" : "60px");

const updateHeaderHeight = () => {
  headerHeight.value = window.innerWidth > 991 ? "80px" : "60px";
  document.body.style.paddingTop = headerHeight.value;
};

const toggleJingle = () => {
  if (isPlaying.value) {
    audio.value.pause();
    audio.value.currentTime = 0;
  } else {
    audio.value.play().catch((e) => console.error("Audio play failed:", e));
  }
  isPlaying.value = !isPlaying.value;
};

const handleAudioEnd = () => {
  isPlaying.value = false;
};

const handleScroll = () => {
  scrolled.value = window.scrollY > 0;
};

onMounted(() => {
  audio.value.addEventListener("ended", handleAudioEnd);
  window.addEventListener("scroll", handleScroll, { passive: true });
  window.addEventListener("resize", updateHeaderHeight);
  updateHeaderHeight();
});

onUnmounted(() => {
  audio.value.removeEventListener("ended", handleAudioEnd);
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

.desktop-jingle-btn {
  display: none;
  align-items: center;
  justify-content: center;
  width: 45px;
  height: 45px;
  background: var(--color-primary);
  border: 1px solid var(--golden-yield);
  border-radius: 50%;
  cursor: pointer;
  transition: var(--transition);
  position: relative;
  box-shadow: 0 4px 12px rgba(34, 197, 94, 0.3);
}

.desktop-jingle-btn:hover {
  background: var(--green-dark);
  transform: scale(1.1);
  border-color: var(--golden-yield);
  box-shadow: 0 6px 15px rgba(34, 197, 94, 0.4);
}

.desktop-jingle-btn:active {
  animation: flash 0.2s ease;
}

@keyframes flash {
  0% {
    opacity: 0.7;
  }
  50% {
    opacity: 1;
    transform: scale(1.2);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

.truck-icon {
  width: 20px;
  height: 20px;
  color: #fff !important;
  stroke: #fff !important;
  transition: color var(--transition);
}

.desktop-jingle-btn:hover .truck-icon {
  color: var(--golden-yield) !important;
  stroke: var(--golden-yield) !important;
}

.play-icon,
.pause-icon {
  position: absolute;
  font-size: 0.6rem;
  color: #fff !important;
  stroke: #fff !important;
  transform: translate(-50%, -50%);
  top: 50%;
  left: 50%;
  transition: color var(--transition);
  width: 12px;
  height: 12px;
}

.desktop-jingle-btn:hover .play-icon,
.desktop-jingle-btn:hover .pause-icon {
  color: var(--golden-yield) !important;
  stroke: var(--golden-yield) !important;
}

@media (min-width: 992px) {
  .desktop-jingle-btn {
    display: flex;
  }
}

.mobile-jingle-btn {
  display: none;
  align-items: center;
  justify-content: center;
  width: 45px;
  height: 45px;
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 50%;
  cursor: pointer;
  transition: var(--transition);
  position: relative;
  color: var(--color-primary);
  margin: 0 1rem;
  box-shadow: 0 4px 12px rgba(34, 197, 94, 0.1);
}

@media (max-width: 991px) {
  .mobile-jingle-btn {
    width: 40px;
    height: 40px;
    margin: 0 0.5rem;
  }
}

.mobile-jingle-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: scale(1.1);
  box-shadow: 0 6px 15px rgba(34, 197, 94, 0.2);
}

.mobile-jingle-btn:active {
  animation: flash 0.2s ease;
}

.mobile-truck-icon {
  width: 20px;
  height: 20px;
  color: var(--color-primary) !important;
  stroke: var(--color-primary) !important;
  transition: color var(--transition);
}

@media (max-width: 991px) {
  .mobile-truck-icon {
    width: 18px;
    height: 18px;
  }
}

.mobile-jingle-btn:hover .mobile-truck-icon {
  color: var(--golden-yield) !important;
  stroke: var(--golden-yield) !important;
}

.mobile-play-icon,
.mobile-pause-icon {
  position: absolute;
  width: 12px;
  height: 12px;
  color: var(--color-primary) !important;
  stroke: var(--color-primary) !important;
  transform: translate(-50%, -50%);
  top: 50%;
  left: 50%;
  transition: color var(--transition);
}

@media (max-width: 991px) {
  .mobile-play-icon,
  .mobile-pause-icon {
    width: 10px;
    height: 10px;
  }
}

.mobile-jingle-btn:hover .mobile-play-icon,
.mobile-jingle-btn:hover .mobile-pause-icon {
  color: var(--golden-yield) !important;
  stroke: var(--golden-yield) !important;
}

@media (max-width: 991px) {
  .mobile-jingle-btn {
    display: flex;
  }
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
