/* ==========================================================================
   WEMBLEY ACADEMY — ADMISSION FORM WITH OTP SIMULATION
   ========================================================================== */

(function() {
  'use strict';
  
  var form = document.getElementById('admission-form');
  if (!form) return;
  
  var status = form.querySelector('[data-form-status]');
  var submitBtn = form.querySelector('[type="submit"]');
  var submitting = false;
  
  // OTP Elements
  var mobileInput = document.getElementById('mobile');
  var btnSendOtp = document.getElementById('btn-send-otp');
  var otpWrapper = document.getElementById('otp-wrapper');
  var otpInput = document.getElementById('otp');
  var otpError = document.getElementById('otp-error');
  var otpHint = document.getElementById('otp-hint');
  
  var isMobileVerified = false;
  var generatedOtp = null;
  
  // --- 1. OTP SIMULATION LOGIC ---
  btnSendOtp.addEventListener('click', function() {
    var mobile = mobileInput.value.trim();
    
    if (mobile.length !== 10 || isNaN(mobile)) {
      alert("Please enter a valid 10-digit mobile number first.");
      return;
    }
    
    // Generate random 4-digit OTP
    generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();
    
    // Simulate SMS sent
    btnSendOtp.textContent = 'Sending...';
    btnSendOtp.disabled = true;
    
    setTimeout(function() {
      btnSendOtp.textContent = 'OTP Sent';
      btnSendOtp.style.backgroundColor = '#2E7D5B';
      btnSendOtp.style.color = 'white';
      
      otpWrapper.style.display = 'flex';
      otpHint.textContent = "Demo OTP: " + generatedOtp; // In real life, this goes via SMS
      otpHint.hidden = false;
      otpInput.focus();
    }, 800);
  });
  
  otpInput.addEventListener('input', function() {
    if (this.value === generatedOtp) {
      isMobileVerified = true;
      otpError.hidden = true;
      this.style.borderColor = '#2E7D5B';
      otpHint.textContent = "Mobile verified successfully!";
      otpHint.style.color = "#2E7D5B";
      btnSendOtp.textContent = "Verified ✓";
      btnSendOtp.style.backgroundColor = "#2E7D5B";
    } else {
      isMobileVerified = false;
      this.style.borderColor = '';
    }
  });
  
  // --- 2. FORM SUBMISSION OVERRIDE ---
  form.addEventListener('submit', function(event) {
    if (!isMobileVerified) {
      event.preventDefault();
      otpError.textContent = 'Please verify your mobile number using OTP.';
      otpError.hidden = false;
      return;
    }
    
    if (submitting) {
      event.preventDefault();
      return;
    }
    
    submitting = true;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.classList.add('is-loading');
    }
    if (status) {
      status.className = 'form-status form-status--info';
      status.textContent = 'Sending your enquiry… please wait.';
      status.removeAttribute('hidden');
    }
  });
  
  // (Baaki ka purana validation code yahan aayega - previous phase se)
  // ... [Standard Validation Code] ...
})();