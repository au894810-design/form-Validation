// =====================
//  AUTO-CALCULATE AGE
// =====================
document.getElementById('dob').addEventListener('change', function () {
  const dobValue = this.value;
  const ageField = document.getElementById('age');
  const ageError = document.getElementById('err-age');

  if (!dobValue) {
    ageField.value = '';
    ageError.textContent = '';
    return;
  }

  const dob = new Date(dobValue);
  const today = new Date();

  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();
  const dayDiff = today.getDate() - dob.getDate();

  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
    age--;
  }

  if (age < 15) {
    ageField.value = '';
    ageField.classList.add('invalid');
    ageError.textContent = '❌ Age must be between 15 and 120.';
  } else if (age > 120) {
    ageField.value = '';
    ageField.classList.add('invalid');
    ageError.textContent = '❌ Age must be between 15 and 120.';
  } else {
    ageField.value = age;
    ageField.classList.remove('invalid');
    ageError.textContent = '';
  }
});

// =====================
//  PASSWORD TOGGLE
// =====================
document.querySelectorAll('.toggle-pw').forEach(btn => {
  btn.addEventListener('click', function () {
    const targetId = this.getAttribute('data-target');
    const input = document.getElementById(targetId);
    if (input.type === 'password') {
      input.type = 'text';
      this.textContent = '🙈';
    } else {
      input.type = 'password';
      this.textContent = '👁';
    }
  });
});

// =====================
//  VALIDATION HELPERS
// =====================
function showError(fieldId, message) {
  const input = document.getElementById(fieldId);
  const err = document.getElementById('err-' + fieldId);
  if (input) input.classList.add('invalid');
  if (err) err.textContent = message;
}

function clearError(fieldId) {
  const input = document.getElementById(fieldId);
  const err = document.getElementById('err-' + fieldId);
  if (input) input.classList.remove('invalid');
  if (err) err.textContent = '';
}

function clearAll() {
  const ids = ['firstName', 'lastName', 'username', 'dob', 'email', 'contact', 'age', 'password', 'confirmPassword'];
  ids.forEach(clearError);
  document.getElementById('err-gender').textContent = '';
  document.getElementById('err-prefix').textContent = '';
}


function getValue(id) {
  return document.getElementById(id).value.trim();
}

// =====================
//  FORM VALIDATION
// =====================
function validateForm() {
  clearAll();
  let valid = true;

  // First Name
  // Prefix
  const prefixSelected = document.querySelector('input[name="prefix"]:checked');
  if (!prefixSelected) {
    document.getElementById('err-prefix').textContent = '❌ Please select a prefix.';
    valid = false;
  }
  if (!getValue('firstName')) {
    showError('firstName', '❌ First name is required.');
    valid = false;
  } else if (!/^[a-zA-Z\s]{2,}$/.test(getValue('firstName'))) {
    showError('firstName', '❌ Enter a valid first name (letters only).');
    valid = false;
  }

  // Last Name
  if (!getValue('lastName')) {
    showError('lastName', '❌ Last name is required.');
    valid = false;
  } else if (!/^[a-zA-Z\s]{2,}$/.test(getValue('lastName'))) {
    showError('lastName', '❌ Enter a valid last name (letters only).');
    valid = false;
  }

  // Username
  if (!getValue('username')) {
    showError('username', '❌ Username is required.');
    valid = false;
  } else if (!/^[a-zA-Z0-9_]{4,20}$/.test(getValue('username'))) {
    showError('username', '❌ 4–20 chars. Letters, numbers, underscore only.');
    valid = false;
  }

  // DOB
  if (!getValue('dob')) {
    showError('dob', '❌ Date of birth is required.');
    valid = false;
  }

  // Email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!getValue('email')) {
    showError('email', '❌ Email is required.');
    valid = false;
  } else if (!emailRegex.test(getValue('email'))) {
    showError('email', '❌ Enter a valid email address.');
    valid = false;
  }

  // Contact
  const contactRegex = /^[+]?[\d\s\-()]{7,15}$/;
  if (!getValue('contact')) {
    showError('contact', '❌ Contact number is required.');
    valid = false;
  } else if (!contactRegex.test(getValue('contact'))) {
    showError('contact', '❌ Enter a valid contact number.');
    valid = false;
  }

  // Age
  const ageVal = parseInt(document.getElementById('age').value);
  if (!ageVal || ageVal < 15 || ageVal > 120) {
    showError('age', '❌ Age must be between 15 and 120.');
    valid = false;
  }

  // Gender
  document.querySelectorAll('input[name="gender"]').forEach(r => {
  r.addEventListener('change', () => {
    document.getElementById('err-gender').textContent = '';
  });
});

document.querySelectorAll('input[name="prefix"]').forEach(r => {
  r.addEventListener('change', () => {
    document.getElementById('err-prefix').textContent = '';
  });
});

  // Password
  if (!getValue('password')) {
    showError('password', '❌ Password is required.');
    valid = false;
  } else if (getValue('password').length < 8) {
    showError('password', '❌ Password must be at least 8 characters.');
    valid = false;
  }

  // Confirm Password
  if (!getValue('confirmPassword')) {
    showError('confirmPassword', '❌ Please confirm your password.');
    valid = false;
  } else if (getValue('password') !== getValue('confirmPassword')) {
    showError('confirmPassword', '❌ Passwords do not match.');
    valid = false;
  }

  return valid;
}

// =====================
//  FORM SUBMIT
// =====================
document.getElementById('registrationForm').addEventListener('submit', function (e) {
  e.preventDefault();
  if (validateForm()) {
    showSuccess();
  }
});

// =====================
//  SUCCESS OVERLAY
// =====================
function showSuccess() {
  let overlay = document.querySelector('.success-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'success-overlay';
    overlay.innerHTML = `
      <div class="success-box">
        <div class="checkmark">✅</div>
        <h3>Account Created!</h3>
        <p>Welcome aboard. Your registration was successful.</p>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) overlay.classList.remove('show');
    });
  }
  overlay.classList.add('show');
}

// =====================
//  REAL-TIME CLEAR ON INPUT
// =====================
['firstName', 'lastName', 'username', 'email', 'contact', 'password', 'confirmPassword'].forEach(id => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener('input', () => clearError(id));
  }
});

document.getElementById('dob').addEventListener('change', () => clearError('dob'));

document.querySelectorAll('input[name="gender"]').forEach(r => {
  r.addEventListener('change', () => {
    document.getElementById('err-gender').textContent = '';
  });
});