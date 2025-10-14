<!-- src/views/HomePage.vue -->
<template>
  <div class="home-page">
    <!-- Header -->
    <HeaderNav />

    <!-- Hero Banner -->
    <HeroSection />

    <!-- Services Section -->
    <ServicesSection />

    <!-- Global Reach Section -->
    <GlobalReachSection />

    <!-- Fleet Showcase Section -->
    <FleetShowcaseSection />

    <!-- Technology Integration Section -->
    <TechnologyIntegrationSection />

    <!-- Partnerships Section -->
    <PartnershipsSection />

    <!-- Sustainability Commitment Section -->
    <SustainabilityCommitmentSection />

    <!-- Testimonials Section -->
    <TestimonialsSection />

    <!-- Footer -->
    <FooterSection />
  </div>
</template>

<script setup>
import HeaderNav from "../components/HeaderNav.vue";
import HeroSection from "../components/HeroSection.vue";
import ServicesSection from "../components/ServicesSection.vue";
import GlobalReachSection from "../components/GlobalReachSection.vue";
import FleetShowcaseSection from "../components/FleetShowcaseSection.vue";
import TechnologyIntegrationSection from "../components/TechnologyIntegrationSection.vue";
import PartnershipsSection from "../components/PartnershipsSection.vue";
import SustainabilityCommitmentSection from "../components/SustainabilityCommitmentSection.vue";
import TestimonialsSection from "../components/TestimonialsSection.vue";
import FooterSection from "../components/FooterSection.vue";
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  position: relative;
  overflow: visible;
}

.content-wrapper {
  position: relative;
  z-index: 100;
}

.content-wrapper.no-scroll {
  overflow: hidden;
  height: 100vh;
  position: fixed;
  width: 100%;
}
</style>
