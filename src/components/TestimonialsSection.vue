<!-- src/components/TestimonialsSection.vue -->
<template>
  <section class="testimonials-section relative overflow-hidden">
    <!-- Soft background -->
    <div class="absolute inset-0 bg-white"></div>

    <div class="container relative z-10 mx-auto px-6 py-24 pb-32">
      <!-- Header -->
      <div class="header-wrapper text-center mb-20">
        <div class="title-wrapper">
          <h2 class="section-title text-green-600">What Our Partners Say</h2>
          <div class="title-underline"></div>
        </div>
        <p class="section-subtitle">
          Hear from the businesses we’ve empowered across the Midwest and beyond, whose
          success stories reflect the impact of our commitment to excellence.
        </p>
      </div>

      <!-- Testimonials Grid -->
      <div class="testimonials-grid">
        <div
          v-for="(testimonial, index) in testimonials"
          :key="index"
          class="testimonial-card"
        >
          <div class="testimonial-content">
            <div class="quote-wrapper">
              <span class="quote-icon">"</span>
              <p class="quote">{{ testimonial.quote }}</p>
            </div>
            <div class="stars">★★★★★</div>
          </div>
          <div class="testimonial-author">
            <img :src="testimonial.avatar" :alt="testimonial.name" class="avatar" />
            <div class="author-info">
              <h4 class="name">{{ testimonial.name }}</h4>
              <p class="role">{{ testimonial.role }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import avatar1 from "@/assets/images/avatar-1.png";
import avatar2 from "@/assets/images/avatar-2.png";
import avatar3 from "@/assets/images/avatar-3.png";

const testimonials = [
  {
    avatar: avatar1,
    name: "Sarah Johnson",
    role: "Operations Manager, Midwest Manufacturing",
    quote:
      "Courage Royal transformed our logistics challenges into a smooth, efficient operation. Their reliability and speed are unmatched, making them the top choice for any Midwest shipper.",
  },
  {
    avatar: avatar2,
    name: "Ebele Afolake",
    role: "Supply Chain Director, AgriTech Inc.",
    quote:
      "Courage Royal’s innovative solutions seamlessly integrated with our supply chain, increasing our efficiency by 30% and proving to be true partners in progress.",
  },
  {
    avatar: avatar3,
    name: "Mariam Amusa",
    role: "Logistics Coordinator, Retail Giant",
    quote:
      "Exceptional service and proactive problem-solving. They've transformed our delivery timelines, making us more competitive in a fast-paced market.",
  },
];
</script>

<style scoped>
.testimonials-section {
  background: #ffffff;
  position: relative;
  padding-top: var(--section-gap);
  padding-bottom: var(--section-gap);
}

.header-wrapper {
  position: relative;
  z-index: 2;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

/* Header */
.title-wrapper {
  position: relative;
  display: block;
  margin-bottom: 0.5rem;
}

.section-title {
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 800;
  color: #16a34a;
  text-align: center;
  letter-spacing: -0.02em;
  margin-bottom: 0.25rem;
  line-height: 1.1;
}

.title-underline {
  width: 4rem;
  height: 4px;
  background: linear-gradient(135deg, #10b981, #34d399);
  border-radius: 2px;
  margin: 0 auto;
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

/* Testimonials Grid */
.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.testimonial-card {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  border-radius: 1.5rem;
  padding: 2.5rem 2rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.05);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid rgba(16, 185, 129, 0.1);
  position: relative;
  overflow: hidden;
}

.testimonial-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(135deg, #10b981, #34d399);
  transform: scaleX(0);
  transition: transform 0.4s ease;
}

.testimonial-card:hover::before {
  transform: scaleX(1);
}

.testimonial-card:hover {
  transform: translateY(-8px) scale(1.02);
  background: linear-gradient(180deg, #ffffff, #f0fdf4);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(16, 185, 129, 0.2);
}

.testimonial-content {
  margin-bottom: 2rem;
}

.quote-wrapper {
  position: relative;
  margin-bottom: 1rem;
}

.quote-icon {
  position: absolute;
  font-size: 4rem;
  color: #10b981;
  left: -0.75rem;
  top: -1rem;
  font-family: serif;
  line-height: 1;
  opacity: 0.8;
}

.quote {
  font-size: 1.125rem;
  font-style: italic;
  color: #374151;
  line-height: 1.7;
  margin: 0;
  padding-left: 1rem;
  position: relative;
  z-index: 2;
}

.stars {
  color: #eab308;
  font-size: 1.25rem;
  margin-top: 0.5rem;
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
}

.avatar {
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border: 2px solid #f3f4f6;
}

.author-info {
  flex: 1;
}

.name {
  font-size: 1.125rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 0.25rem;
  line-height: 1.3;
}

.role {
  font-size: 0.875rem;
  color: #6b7280;
  font-weight: 500;
  margin: 0;
}

/* Responsive */
@media (max-width: 1024px) {
  .testimonials-grid {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.5rem;
  }
}

@media (max-width: 768px) {
  .testimonials-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .testimonial-card {
    padding: 2rem 1.5rem;
  }

  .quote {
    font-size: 1rem;
    padding-left: 0.75rem;
  }

  .quote-icon {
    font-size: 3rem;
    left: -0.5rem;
  }

  .title-underline {
    margin: 0 auto;
  }
}

/* 4K and HD Optimization */
@media (min-width: 1920px) {
  .testimonials-grid {
    max-width: 1400px;
    gap: 3rem;
  }

  .testimonial-card {
    padding: 3rem 2.5rem;
  }

  .section-title {
    font-size: 4rem;
  }
}
</style>
