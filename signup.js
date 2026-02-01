// Pre-defined gallery images (from website admin)
const galleryImages = [
    { id: 1, url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop&crop=face' },
    { id: 2, url: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=200&h=200&fit=crop&crop=face' },
    { id: 3, url: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face' },
    { id: 4, url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face' },
    { id: 5, url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face' },
    { id: 6, url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face' },
    { id: 7, url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face' },
    { id: 8, url: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=200&h=200&fit=crop&crop=face' },
    { id: 9, url: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=200&h=200&fit=crop&crop=face' }
];

// Variables
let selectedGalleryImage = null;
let profileImageSelected = false;

// Ultra Light Background Animation
function createLightBackground() {
    const container = document.getElementById('bgAnimation');
    
    // Create only 15 very light particles for performance
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Very small size
        const size = Math.random() * 4 + 1;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Random position
        particle.style.left = `${Math.random() * 20}%`;
        particle.style.top = `${Math.random() * 100 + 100}%`;
        
        // Very low opacity
        particle.style.opacity = Math.random() * 0.1 + 0.05;
        
        // Slow animation (20-40 seconds)
        const duration = Math.random() * 20 + 20;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        
        container.appendChild(particle);
    }
}

// Password Strength Checker
function checkPasswordStrength(password) {
    const bars = document.querySelectorAll('.password-strength span');
    bars.forEach(bar => bar.classList.remove('active'));

    if (!password) return 0;

    let strength = 0;
    // Length check
    if (password.length >= 8) strength++;
    // Number check
    if (/\d/.test(password)) strength++;
    // Special character check
    if (/[!@#$%^&*]/.test(password)) strength++;
    // Uppercase letter check
    if (/[A-Z]/.test(password)) strength++;
    // Lowercase letter check
    if (/[a-z]/.test(password)) strength++;

    // Activate bars based on strength
    if (strength >= 1) bars[0].classList.add('active');
    if (strength >= 3) bars[1].classList.add('active');
    if (strength >= 5) bars[2].classList.add('active');

    return strength;
}

// Field Validation Functions
function validateField(fieldId, errorId, validationFn, errorMessage = null) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(errorId);
    const inputGroup = field.closest('.input-group');
    
    if (validationFn(field.value)) {
        inputGroup.classList.remove('error');
        inputGroup.classList.add('success');
        error.style.display = 'none';
        return true;
    } else {
        inputGroup.classList.add('error');
        inputGroup.classList.remove('success');
        if (field.value || field.type === 'select-one') {
            if (errorMessage) error.textContent = errorMessage;
            error.style.display = 'block';
        }
        return false;
    }
}

// Specific Validation Functions
function validateFirstName() {
    return validateField('firstName', 'firstNameError', 
        (v) => v.trim().length >= 2,
        'First name must be at least 2 characters'
    );
}

function validateLastName() {
    return validateField('lastName', 'lastNameError', 
        (v) => v.trim().length >= 2,
        'Last name must be at least 2 characters'
    );
}

function validateUsername() {
    return validateField('username', 'usernameError', 
        (v) => v.trim().length >= 3,
        'Username must be at least 3 characters'
    );
}

function validateEmail() {
    return validateField('email', 'emailError', 
        (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
        'Please enter a valid email address'
    );
}

function validateGender() {
    return validateField('gender', 'genderError', 
        (v) => v !== "",
        'Please select your gender'
    );
}

function validateAddress() {
    return validateField('address', 'addressError', 
        (v) => v.trim().length >= 10,
        'Address must be at least 10 characters'
    );
}

function validateCountry() {
    return validateField('country', 'countryError', 
        (v) => v !== "",
        'Please select your country'
    );
}

function validatePhone() {
    return validateField('phone', 'phoneError', 
        (v) => /^\d{10,15}$/.test(v.replace(/\D/g, '')),
        'Phone number must be 10-15 digits'
    );
}

function validatePassword() {
    const password = document.getElementById('password').value;
    const isValid = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/.test(password);
    checkPasswordStrength(password);
    
    return validateField('password', 'passwordError', 
        () => isValid,
        'Password must contain: 8+ chars, 1 uppercase, 1 number, 1 special character'
    );
}

function validateConfirmPassword() {
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    return validateField('confirmPassword', 'confirmPasswordError', 
        (v) => v === password,
        'Passwords do not match'
    );
}

function validateProfilePic() {
    const error = document.getElementById('profilePicError');
    
    if (!profileImageSelected) {
        error.style.display = 'block';
        return false;
    }
    
    error.style.display = 'none';
    return true;
}

function validateTerms() {
    const termsChecked = document.getElementById('rememberMe').checked;
    const error = document.getElementById('termsError');
    
    if (!termsChecked) {
        error.style.display = 'block';
        return false;
    }
    
    error.style.display = 'none';
    return true;
}

// Gallery Functions
function openGalleryModal() {
    document.getElementById('galleryModal').style.display = 'flex';
    // Reset selections
    selectedGalleryImage = null;
    document.getElementById('galleryImages').style.display = 'none';
    document.getElementById('selectGalleryImageBtn').style.display = 'none';
    document.getElementById('fileUploadSection').style.display = 'none';
}

function closeGalleryModal() {
    document.getElementById('galleryModal').style.display = 'none';
}

function loadGalleryImages() {
    const galleryContainer = document.getElementById('galleryImages');
    galleryContainer.innerHTML = '';
    
    galleryImages.forEach(image => {
        const imageItem = document.createElement('div');
        imageItem.className = 'gallery-image-item';
        imageItem.dataset.id = image.id;
        
        const img = document.createElement('img');
        img.src = image.url;
        img.alt = `Gallery Image ${image.id}`;
        
        imageItem.appendChild(img);
        imageItem.addEventListener('click', () => selectGalleryImage(image.id, image.url));
        
        galleryContainer.appendChild(imageItem);
    });
}

function selectGalleryImage(imageId, imageUrl) {
    // Remove previous selection
    document.querySelectorAll('.gallery-image-item').forEach(item => {
        item.classList.remove('selected');
    });
    
    // Add selection to clicked image
    const selectedItem = document.querySelector(`.gallery-image-item[data-id="${imageId}"]`);
    selectedItem.classList.add('selected');
    
    selectedGalleryImage = { id: imageId, url: imageUrl };
    
    // Show select button
    document.getElementById('selectGalleryImageBtn').style.display = 'flex';
}

function useSelectedGalleryImage() {
    if (selectedGalleryImage) {
        const preview = document.getElementById('profilePreview');
        preview.src = selectedGalleryImage.url;
        preview.style.display = 'block';
        document.querySelector('.upload-icon').style.display = 'none';
        
        profileImageSelected = true;
        document.getElementById('profilePicError').style.display = 'none';
        
        closeGalleryModal();
    }
}

function showGalleryImages() {
    document.getElementById('galleryImages').style.display = 'grid';
    document.getElementById('fileUploadSection').style.display = 'none';
    document.getElementById('selectGalleryImageBtn').style.display = 'none';
    selectedGalleryImage = null;
    loadGalleryImages();
}

function showFileUpload() {
    document.getElementById('galleryImages').style.display = 'none';
    document.getElementById('fileUploadSection').style.display = 'block';
    document.getElementById('selectGalleryImageBtn').style.display = 'none';
    selectedGalleryImage = null;
}

// File Upload Handling
function handleFileUpload(event) {
    const file = event.target.files[0];
    if (file) {
        // Validate file type
        if (!file.type.startsWith('image/')) {
            alert('❌ Please upload an image file (JPG, PNG, etc.)');
            return;
        }
        
        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            alert('❌ Image size should be less than 5MB');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(ev) {
            const preview = document.getElementById('profilePreview');
            preview.src = ev.target.result;
            preview.style.display = 'block';
            document.querySelector('.upload-icon').style.display = 'none';
            
            profileImageSelected = true;
            document.getElementById('profilePicError').style.display = 'none';
            
            closeGalleryModal();
        };
        reader.readAsDataURL(file);
    }
}

// Real-time Validation Setup
function setupRealTimeValidation() {
    // First Name
    document.getElementById('firstName').addEventListener('input', validateFirstName);
    document.getElementById('firstName').addEventListener('blur', validateFirstName);
    
    // Last Name
    document.getElementById('lastName').addEventListener('input', validateLastName);
    document.getElementById('lastName').addEventListener('blur', validateLastName);
    
    // Username
    document.getElementById('username').addEventListener('input', validateUsername);
    document.getElementById('username').addEventListener('blur', validateUsername);
    
    // Email
    document.getElementById('email').addEventListener('input', validateEmail);
    document.getElementById('email').addEventListener('blur', validateEmail);
    
    // Gender
    document.getElementById('gender').addEventListener('change', validateGender);
    
    // Address
    document.getElementById('address').addEventListener('input', validateAddress);
    document.getElementById('address').addEventListener('blur', validateAddress);
    
    // Country
    document.getElementById('country').addEventListener('change', validateCountry);
    
    // Phone
    document.getElementById('phone').addEventListener('input', function(e) {
        // Format phone number (only digits)
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            value = value.substring(0, 15);
        }
        e.target.value = value;
        validatePhone();
    });
    document.getElementById('phone').addEventListener('blur', validatePhone);
    
    // Password
    document.getElementById('password').addEventListener('input', function() {
        validatePassword();
        // Also validate confirm password when password changes
        validateConfirmPassword();
    });
    document.getElementById('password').addEventListener('blur', validatePassword);
    
    // Confirm Password
    document.getElementById('confirmPassword').addEventListener('input', validateConfirmPassword);
    document.getElementById('confirmPassword').addEventListener('blur', validateConfirmPassword);
    
    // Terms
    document.getElementById('rememberMe').addEventListener('change', validateTerms);
}

// Loading Functions
function showLoading() {
    document.getElementById('loadingOverlay').style.display = 'flex';
}

function hideLoading() {
    document.getElementById('loadingOverlay').style.display = 'none';
}

// Redirect to login page
function redirectToLoginPage() {
    // Redirect to login.html page
    window.location.href = 'login.html';
}

// Form Validation and Submission
async function submitForm() {
    // Validate all fields
    const validations = [
        validateFirstName(),
        validateLastName(),
        validateUsername(),
        validateEmail(),
        validateGender(),
        validateAddress(),
        validateCountry(),
        validatePhone(),
        validatePassword(),
        validateConfirmPassword(),
        validateProfilePic(),
        validateTerms()
    ];
    
    const allValid = validations.every(v => v === true);
    
    if (!allValid) {
        alert('❌ Please fix all validation errors before submitting.');
        return false;
    }
    
    showLoading();
    
    try {
        // Simulate API call (2 seconds)
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        hideLoading();
        
        // Show success animation
        const card = document.getElementById('signupCard');
        card.style.transform = 'scale(0.98)';
        setTimeout(() => {
            card.style.transform = 'scale(1)';
        }, 100);
        
        // Show success message
        alert('🎉 Account created successfully! Welcome to CryptoX!');
        
        // Redirect to login page after 1 second
        setTimeout(() => {
            redirectToLoginPage();
        }, 1000);
        
        return true;
    } catch (error) {
        hideLoading();
        alert('❌ Registration failed. Please try again.');
        return false;
    }
}

// Google Signup Handler
function setupGoogleSignup() {
    document.getElementById('googleSignupBtn').addEventListener('click', function() {
        showLoading();
        
        // Simulate Google OAuth process
        setTimeout(() => {
            hideLoading();
            alert('🔐 Redirecting to Google authentication...\n\nNote: This is a demo. In production, this would redirect to Google OAuth.');
            // In real implementation: window.location.href = 'google-oauth-url';
        }, 1500);
    });
}

// Login Link Handler
function setupLoginLink() {
    document.getElementById('loginLink').addEventListener('click', function(e) {
        e.preventDefault();
        redirectToLoginPage();
    });
}

// Form Submit Handler
function setupFormSubmit() {
    document.getElementById('signupForm').addEventListener('submit', function(e) {
        e.preventDefault();
        submitForm();
    });
}

// Gallery Event Handlers
function setupGalleryHandlers() {
    // Open gallery modal when clicking on profile upload area
    document.getElementById('openGalleryBtn').addEventListener('click', openGalleryModal);
    
    // Close gallery modal
    document.getElementById('closeGalleryBtn').addEventListener('click', closeGalleryModal);
    
    // Close modal when clicking outside
    document.getElementById('galleryModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeGalleryModal();
        }
    });
    
    // Choose from gallery option
    document.getElementById('chooseFromGallery').addEventListener('click', showGalleryImages);
    
    // Upload your own option
    document.getElementById('uploadYourOwn').addEventListener('click', showFileUpload);
    
    // Select gallery image button
    document.getElementById('selectGalleryImageBtn').addEventListener('click', useSelectedGalleryImage);
    
    // File upload handling
    document.getElementById('profilePic').addEventListener('change', handleFileUpload);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    createLightBackground();
    setupGalleryHandlers();
    setupRealTimeValidation();
    setupGoogleSignup();
    setupLoginLink();
    setupFormSubmit();
    
    console.log('🚀 CryptoX Signup Page Loaded with Complete Features');
    console.log('✅ Features: Full form validation, gallery option, password strength, login redirection');
    console.log('✅ Gallery Feature: Choose from pre-defined images or upload your own');
});