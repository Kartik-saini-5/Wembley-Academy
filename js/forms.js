(function() {
  'use strict';
  
  var admissionForm = document.getElementById('admissionForm');
  if (!admissionForm) return;
  
  var submitBtn = document.getElementById('submitBtn');
  var otpSection = document.getElementById('otpSection');
  var sendOtpBtn = document.getElementById('sendOtpBtn');
  var verifyOtpBtn = document.getElementById('verifyOtpBtn');
  var phoneInput = document.getElementById('phone');
  var otpInput = document.getElementById('otpCode');
  var messageBox = document.getElementById('formMessage');
  
  var isOtpVerified = false;
  
  function showMessage(msg, type) {
    messageBox.textContent = msg;
    messageBox.style.display = 'block';
    messageBox.style.color = type === 'error' ? '#D9534F' : '#107C41';
    messageBox.style.background = type === 'error' ? '#FFF0F0' : '#F0FFF4';
  }
  
  // SEND OTP CLICK
  sendOtpBtn.addEventListener('click', function() {
    var phone = phoneInput.value.trim();
    if (phone.length !== 10) {
      showMessage('Please enter a 10-digit mobile number first.', 'error');
      return;
    }
    
    showMessage('Demo OTP sent! Enter 123456 below.', 'success');
    
    // MAGIC LINE: Displays the OTP box
    otpSection.style.display = 'block';
  });
  
  // VERIFY OTP CLICK
  verifyOtpBtn.addEventListener('click', function() {
    var otp = otpInput.value.trim();
    if (otp === '123456') {
      showMessage('Mobile number verified successfully! You can submit now.', 'success');
      isOtpVerified = true;
      
      // Hide OTP box and enable submit button
      otpSection.style.display = 'none';
      phoneInput.readOnly = true;
      submitBtn.disabled = false;
      submitBtn.style.opacity = '1';
      submitBtn.style.cursor = 'pointer';
    } else {
      showMessage('Invalid OTP. Please enter 123456.', 'error');
    }
  });
  
  // SUBMIT FORM
  admissionForm.addEventListener('submit', function(e) {
    e.preventDefault();
    if (!isOtpVerified) {
      showMessage('Please verify your mobile number first.', 'error');
      return;
    }
    submitBtn.textContent = 'Submitting...';
    setTimeout(function() {
      showMessage('Admission Form Submitted Successfully! (Demo)', 'success');
      admissionForm.reset();
      submitBtn.textContent = 'Submitted';
    }, 1000);
  });
  
})();