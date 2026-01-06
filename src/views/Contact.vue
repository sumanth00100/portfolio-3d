<template>
  <div class="contact">
    <div class="container">
      <header class="contact-header">
        <h1 class="page-title">Get In Touch</h1>
        <p class="page-description">
          Interested in collaborating or have a project in mind? Let's connect
          and build something great together!
        </p>
      </header>

      <div class="contact-content">
        <!-- Contact Info -->
        <div class="contact-info">
          <h2>Contact Information</h2>
          <div class="info-items">
            <a href="mailto:sgurram1107@gmail.com" class="info-item">
              <div class="info-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path
                    d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                  ></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </div>
              <div class="info-content">
                <h3>Email</h3>
                <p>sgurram1107@gmail.com</p>
              </div>
            </a>

            <a
              href="https://github.com/sumanth00100"
              target="_blank"
              rel="noopener noreferrer"
              class="info-item"
            >
              <div class="info-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path
                    d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"
                  ></path>
                </svg>
              </div>
              <div class="info-content">
                <h3>GitHub</h3>
                <p>github.com/sumanth00100</p>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/gurramsumanthreddy/"
              target="_blank"
              rel="noopener noreferrer"
              class="info-item"
            >
              <div class="info-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path
                    d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"
                  ></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </div>
              <div class="info-content">
                <h3>LinkedIn</h3>
                <p>linkedin.com/in/gurramsumanthreddy</p>
              </div>
            </a>

            <div class="info-item">
              <div class="info-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path
                    d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
                  ></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <div class="info-content">
                <h3>Location</h3>
                <p>United States</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Contact Form -->
        <form @submit.prevent="handleSubmit" class="contact-form" novalidate>
          <h2>Send a Message</h2>

          <div class="form-group">
            <label for="name">Name <span class="required">*</span></label>
            <input
              id="name"
              v-model="formData.name"
              type="text"
              required
              aria-required="true"
              :aria-invalid="errors.name ? 'true' : 'false'"
              @blur="validateField('name')"
              @input="clearError('name')"
            />
            <span v-if="errors.name" class="error-message" role="alert">{{
              errors.name
            }}</span>
          </div>

          <div class="form-group">
            <label for="email">Email <span class="required">*</span></label>
            <input
              id="email"
              v-model="formData.email"
              type="email"
              required
              aria-required="true"
              :aria-invalid="errors.email ? 'true' : 'false'"
              @blur="validateField('email')"
              @input="clearError('email')"
            />
            <span v-if="errors.email" class="error-message" role="alert">{{
              errors.email
            }}</span>
          </div>

          <div class="form-group">
            <label for="subject">Subject <span class="required">*</span></label>
            <input
              id="subject"
              v-model="formData.subject"
              type="text"
              required
              aria-required="true"
              :aria-invalid="errors.subject ? 'true' : 'false'"
              @blur="validateField('subject')"
              @input="clearError('subject')"
            />
            <span v-if="errors.subject" class="error-message" role="alert">{{
              errors.subject
            }}</span>
          </div>

          <div class="form-group">
            <label for="message">Message <span class="required">*</span></label>
            <textarea
              id="message"
              v-model="formData.message"
              rows="5"
              required
              aria-required="true"
              :aria-invalid="errors.message ? 'true' : 'false'"
              @blur="validateField('message')"
              @input="clearError('message')"
            ></textarea>
            <span v-if="errors.message" class="error-message" role="alert">{{
              errors.message
            }}</span>
          </div>

          <button
            type="submit"
            class="submit-btn"
            :disabled="isSubmitting"
            :aria-busy="isSubmitting"
          >
            <span v-if="!isSubmitting">Send Message</span>
            <span v-else>Sending...</span>
          </button>

          <div
            v-if="submitStatus === 'success'"
            class="success-message"
            role="status"
          >
            Message sent successfully! I'll get back to you soon.
          </div>

          <div
            v-if="submitStatus === 'error'"
            class="error-banner"
            role="alert"
          >
            Failed to send message. Please try emailing directly at
            sgurram1107@gmail.com
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";
import emailjs from "@emailjs/browser";
import type { ContactFormData } from "../types";

// EmailJS Configuration
// Get your keys from: https://www.emailjs.com/
const EMAILJS_SERVICE_ID = "service_6t11s26";
const EMAILJS_TEMPLATE_ID = "template_beoy7c4";
const EMAILJS_PUBLIC_KEY = "sHee_n30pV8l_2TNw";

const formData = reactive<ContactFormData>({
  name: "",
  email: "",
  subject: "",
  message: "",
});

const errors = reactive<Record<string, string>>({});
const isSubmitting = ref(false);
const submitStatus = ref<"idle" | "success" | "error">("idle");

const validateField = (field: keyof ContactFormData) => {
  switch (field) {
    case "name":
      if (!formData.name.trim()) {
        errors.name = "Name is required";
      } else if (formData.name.trim().length < 2) {
        errors.name = "Name must be at least 2 characters";
      }
      break;
    case "email":
      if (!formData.email.trim()) {
        errors.email = "Email is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        errors.email = "Please enter a valid email address";
      }
      break;
    case "subject":
      if (!formData.subject.trim()) {
        errors.subject = "Subject is required";
      } else if (formData.subject.trim().length < 3) {
        errors.subject = "Subject must be at least 3 characters";
      }
      break;
    case "message":
      if (!formData.message.trim()) {
        errors.message = "Message is required";
      } else if (formData.message.trim().length < 10) {
        errors.message = "Message must be at least 10 characters";
      }
      break;
  }
};

const clearError = (field: keyof ContactFormData) => {
  delete errors[field];
};

const validateForm = (): boolean => {
  Object.keys(formData).forEach((key) => {
    validateField(key as keyof ContactFormData);
  });
  return Object.keys(errors).length === 0;
};

const handleSubmit = async () => {
  submitStatus.value = "idle";

  if (!validateForm()) {
    return;
  }

  isSubmitting.value = true;

  try {
    // Method 1: Using EmailJS (Direct email sending - No email client popup)
    // Replace the credentials above after setting up EmailJS
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
        to_email: "sgurram1107@gmail.com",
      },
      EMAILJS_PUBLIC_KEY
    );

    // Reset form
    Object.keys(formData).forEach((key) => {
      formData[key as keyof ContactFormData] = "";
    });

    submitStatus.value = "success";

    // Clear success message after 5 seconds
    setTimeout(() => {
      submitStatus.value = "idle";
    }, 5000);
  } catch (error) {
    console.error("Failed to send message:", error);
    submitStatus.value = "error";

    // Clear error message after 5 seconds
    setTimeout(() => {
      submitStatus.value = "idle";
    }, 5000);
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<style scoped>
.contact {
  min-height: calc(100vh - 140px);
  padding: 3rem 2rem;
  background: linear-gradient(180deg, #0a0a0a 0%, #0f0f0f 50%, #0a0a0a 100%);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.contact-header {
  text-align: center;
  margin-bottom: 4rem;
  animation: fadeInDown 0.6s ease-out;
}

@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.page-title {
  color: #42b883;
  margin-bottom: 1rem;
}

.page-description {
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.7);
  max-width: 700px;
  margin: 0 auto;
}

.contact-content {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 3rem;
  animation: fadeIn 0.8s ease-out 0.2s both;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* Contact Info */
.contact-info h2 {
  color: #42b883;
  margin-bottom: 2rem;
  font-size: 1.75rem;
}

.info-items {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
  text-decoration: none;
  color: inherit;
}

.info-item:hover {
  background: rgba(255, 255, 255, 0.05);
  border-color: rgba(66, 184, 131, 0.3);
  transform: translateX(8px);
}

.info-icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(66, 184, 131, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #42b883;
  flex-shrink: 0;
}

.info-content h3 {
  color: #fff;
  margin-bottom: 0.25rem;
  font-size: 1rem;
}

.info-content p {
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.95rem;
}

/* Contact Form */
.contact-form {
  background: rgba(255, 255, 255, 0.03);
  padding: 2.5rem;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.contact-form h2 {
  color: #42b883;
  margin-bottom: 2rem;
  font-size: 1.75rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 500;
}

.required {
  color: #ef4444;
}

input,
textarea {
  width: 100%;
  padding: 0.875rem 1rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  color: #fff;
  font-family: inherit;
  font-size: 1rem;
  transition: all 0.3s ease;
}

input:focus,
textarea:focus {
  outline: none;
  border-color: #42b883;
  box-shadow: 0 0 0 3px rgba(66, 184, 131, 0.1);
  background: rgba(255, 255, 255, 0.08);
}

input[aria-invalid="true"],
textarea[aria-invalid="true"] {
  border-color: #ef4444;
}

textarea {
  resize: vertical;
  min-height: 120px;
}

.error-message {
  display: block;
  margin-top: 0.5rem;
  color: #ef4444;
  font-size: 0.875rem;
}

.submit-btn {
  width: 100%;
  padding: 1rem 2rem;
  background: #42b883;
  color: white;
  border: 2px solid #42b883;
  border-radius: 8px;
  font-size: 1.125rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1rem;
}

.submit-btn:hover:not(:disabled) {
  background: #35a372;
  border-color: #35a372;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(66, 184, 131, 0.3);
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.success-message {
  margin-top: 1.5rem;
  padding: 1rem;
  background: rgba(34, 197, 94, 0.1);
  border: 1px solid rgba(34, 197, 94, 0.3);
  border-radius: 8px;
  color: #4ade80;
  text-align: center;
}

.error-banner {
  margin-top: 1.5rem;
  padding: 1rem;
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 8px;
  color: #ef4444;
  text-align: center;
}

@media (max-width: 968px) {
  .contact-content {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .contact-form {
    padding: 2rem;
  }
}

@media (max-width: 768px) {
  .contact {
    padding: 2rem 1rem;
  }

  .page-description {
    font-size: 1rem;
  }

  .contact-form {
    padding: 1.5rem;
  }

  .info-item {
    padding: 1rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .contact-header,
  .contact-content {
    animation: none;
  }

  .info-item:hover {
    transform: none;
  }
}
</style>
