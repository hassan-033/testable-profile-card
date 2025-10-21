// Form validation for Contact Page
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const nameInput = document.querySelector('[data-testid="test-contact-name"]');
    const emailInput = document.querySelector('[data-testid="test-contact-email"]');
    const subjectInput = document.querySelector('[data-testid="test-contact-subject"]');
    const messageInput = document.querySelector('[data-testid="test-contact-message"]');
    const submitBtn = document.querySelector('[data-testid="test-contact-submit"]');
    const successMessage = document.querySelector('[data-testid="test-contact-success"]');

    // Error message elements
    const nameError = document.querySelector('[data-testid="test-contact-error-name"]');
    const emailError = document.querySelector('[data-testid="test-contact-error-email"]');
    const subjectError = document.querySelector('[data-testid="test-contact-error-subject"]');
    const messageError = document.querySelector('[data-testid="test-contact-error-message"]');

    // Validation functions
    function validateName() {
        const value = nameInput.value.trim();
        if (value === '') {
            showError(nameInput, nameError, 'Full name is required');
            return false;
        }
        clearError(nameInput, nameError);
        return true;
    }

    function validateEmail() {
        const value = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (value === '') {
            showError(emailInput, emailError, 'Email address is required');
            return false;
        }
        
        if (!emailRegex.test(value)) {
            showError(emailInput, emailError, 'Please enter a valid email address (e.g., name@example.com)');
            return false;
        }
        
        clearError(emailInput, emailError);
        return true;
    }

    function validateSubject() {
        const value = subjectInput.value.trim();
        if (value === '') {
            showError(subjectInput, subjectError, 'Subject is required');
            return false;
        }
        clearError(subjectInput, subjectError);
        return true;
    }

    function validateMessage() {
        const value = messageInput.value.trim();
        
        if (value === '') {
            showError(messageInput, messageError, 'Message is required');
            return false;
        }
        
        if (value.length < 10) {
            showError(messageInput, messageError, `Message must be at least 10 characters (currently ${value.length})`);
            return false;
        }
        
        clearError(messageInput, messageError);
        return true;
    }

    function showError(input, errorElement, message) {
        input.classList.add('error');
        input.setAttribute('aria-invalid', 'true');
        errorElement.textContent = message;
    }

    function clearError(input, errorElement) {
        input.classList.remove('error');
        input.setAttribute('aria-invalid', 'false');
        errorElement.textContent = '';
    }

    function clearAllErrors() {
        clearError(nameInput, nameError);
        clearError(emailInput, emailError);
        clearError(subjectInput, subjectError);
        clearError(messageInput, messageError);
    }

    // Real-time validation on blur
    nameInput.addEventListener('blur', validateName);
    emailInput.addEventListener('blur', validateEmail);
    subjectInput.addEventListener('blur', validateSubject);
    messageInput.addEventListener('blur', validateMessage);

    // Clear error on input
    nameInput.addEventListener('input', function() {
        if (nameInput.classList.contains('error')) {
            validateName();
        }
    });

    emailInput.addEventListener('input', function() {
        if (emailInput.classList.contains('error')) {
            validateEmail();
        }
    });

    subjectInput.addEventListener('input', function() {
        if (subjectInput.classList.contains('error')) {
            validateSubject();
        }
    });

    messageInput.addEventListener('input', function() {
        if (messageInput.classList.contains('error')) {
            validateMessage();
        }
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Hide success message if visible
        successMessage.classList.add('hidden');

        // Validate all fields
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isSubjectValid = validateSubject();
        const isMessageValid = validateMessage();

        // If all valid, show success
        if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
            // Disable submit button temporarily
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';

            // Simulate sending (in real app, this would be an API call)
            setTimeout(function() {
                // Show success message
                successMessage.classList.remove('hidden');
                successMessage.focus();

                // Reset form
                form.reset();
                clearAllErrors();

                // Re-enable submit button
                submitBtn.disabled = false;
                submitBtn.textContent = 'Send Message';

                // Scroll to success message
                successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 1000);
        } else {
            // Focus on first error field
            if (!isNameValid) {
                nameInput.focus();
            } else if (!isEmailValid) {
                emailInput.focus();
            } else if (!isSubjectValid) {
                subjectInput.focus();
            } else if (!isMessageValid) {
                messageInput.focus();
            }
        }
    });
});