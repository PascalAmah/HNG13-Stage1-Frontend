
  
      document
        .getElementById("contact-form")
        .addEventListener("submit", function (e) {
          e.preventDefault();

          // Reset previous errors and success message
          document.querySelectorAll(".error").forEach((error) => {
            error.style.display = "none";
          });
          document.querySelectorAll("input, textarea").forEach((field) => {
            field.classList.remove("error-input");
          });
          document.querySelector(
            '[data-testid="test-contact-success"]'
          ).style.display = "none";

          let isValid = true;

          // Full Name Validation
          const nameInput = document.getElementById("full-name");
          const name = nameInput.value.trim();
          if (!name) {
            showError(
              "test-contact-error-name",
              "Full name is required.",
              nameInput
            );
            isValid = false;
          }

          // Email Validation
          const emailInput = document.getElementById("email");
          const email = emailInput.value.trim();
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!email) {
            showError(
              "test-contact-error-email",
              "Email is required.",
              emailInput
            );
            isValid = false;
          } else if (!emailRegex.test(email)) {
            showError(
              "test-contact-error-email",
              "Please enter a valid email address.",
              emailInput
            );
            isValid = false;
          }

          // Subject Validation
          const subjectInput = document.getElementById("subject");
          const subject = subjectInput.value.trim();
          if (!subject) {
            showError(
              "test-contact-error-subject",
              "Subject is required.",
              subjectInput
            );
            isValid = false;
          }

          // Message Validation
          const messageInput = document.getElementById("message");
          const message = messageInput.value.trim();
          if (!message) {
            showError(
              "test-contact-error-message",
              "Message is required.",
              messageInput
            );
            isValid = false;
          } else if (message.length < 10) {
            showError(
              "test-contact-error-message",
              "Message must be at least 10 characters long.",
              messageInput
            );
            isValid = false;
          }

          // Show Success Message
          if (isValid) {
            const successElement = document.querySelector(
              '[data-testid="test-contact-success"]'
            );
            successElement.textContent =
              "Form submitted successfully! I'll get back to you soon.";
            successElement.style.display = "block";
            this.reset();

            // Scroll to success message
            successElement.scrollIntoView({
              behavior: "smooth",
              block: "nearest",
            });

            // Hide success message after 5 seconds
            setTimeout(() => {
              successElement.style.display = "none";
            }, 5000);
          }

          function showError(testId, message, inputElement) {
            const errorElement = document.querySelector(
              `[data-testid="${testId}"]`
            );
            errorElement.textContent = message;
            errorElement.style.display = "block";
            inputElement.classList.add("error-input");
          }
        });

      // Real-time validation on blur
      document.querySelectorAll("input, textarea").forEach((field) => {
        field.addEventListener("blur", function () {
          if (this.value.trim() === "") return;

          const errorElement = this.nextElementSibling;

          if (this.id === "email") {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(this.value.trim())) {
              errorElement.textContent = "Please enter a valid email address.";
              errorElement.style.display = "block";
              this.classList.add("error-input");
            } else {
              errorElement.style.display = "none";
              this.classList.remove("error-input");
            }
          } else if (this.id === "message") {
            if (this.value.trim().length < 10) {
              errorElement.textContent =
                "Message must be at least 10 characters long.";
              errorElement.style.display = "block";
              this.classList.add("error-input");
            } else {
              errorElement.style.display = "none";
              this.classList.remove("error-input");
            }
          }
        });

        // Clear error on input
        field.addEventListener("input", function () {
          if (this.classList.contains("error-input")) {
            this.classList.remove("error-input");
            this.nextElementSibling.style.display = "none";
          }
        });
      });
    