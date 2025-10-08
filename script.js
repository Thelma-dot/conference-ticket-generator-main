const form = document.getElementById('ticket-form');
const avatarInput = document.getElementById('avatar');
const avatarDrop = document.getElementById('avatar-drop');
const avatarError = document.getElementById('avatar-error');
const avatarPreviewWrap = document.getElementById('avatar-preview');
const avatarImg = document.getElementById('avatar-img');
const removeAvatarBtn = document.getElementById('remove-avatar');
const changeAvatarBtn = document.getElementById('change-avatar');

const nameInput = document.getElementById('fullName');
const nameError = document.getElementById('name-error');

const emailInput = document.getElementById('email');
const emailError = document.getElementById('email-error');

const githubInput = document.getElementById('github');
const githubError = document.getElementById('github-error');

const container = document.querySelector('.container');
const ticketFirstName = document.getElementById('ticket-first-name');
const ticketLastName = document.getElementById('ticket-last-name');
const ticketEmail = document.getElementById('ticket-email');
const ticketAvatar = document.getElementById('ticket-avatar');
const ticketUserName = document.getElementById('ticket-user-name');
const ticketUserHandle = document.getElementById('ticket-user-handle');

const formErrors = document.getElementById('form-errors');

function setError(el, msg) {
  el.textContent = msg;
}

function clearError(el) {
  el.textContent = '';
}

function validateEmail(value) {
  // Basic email pattern suitable for client-side hints
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function validateAvatar(file) {
  if (!file) return 'Please upload an avatar image.';
  const validTypes = ['image/jpeg', 'image/png'];
  if (!validTypes.includes(file.type)) return 'Avatar must be a JPG or PNG image.';
  const maxBytes = 500 * 1024; // 500KB
  if (file.size > maxBytes) return 'Avatar must be 500KB or smaller.';
  return '';
}

function updateAvatarPreview(file) {
  const reader = new FileReader();
  reader.onload = () => {
    avatarImg.src = reader.result;
    avatarPreviewWrap.hidden = false;
    avatarDrop.classList.remove('is-error');
    avatarDrop.classList.add('has-image');
  };
  reader.readAsDataURL(file);
}

function resetAvatar() {
  avatarInput.value = '';
  avatarPreviewWrap.hidden = true;
  avatarImg.removeAttribute('src');
  avatarDrop.classList.remove('has-image');
}

// Drag & drop events
['dragenter', 'dragover'].forEach(evt => {
  avatarDrop.addEventListener(evt, e => { e.preventDefault(); avatarDrop.classList.add('is-dragover'); });
});
['dragleave', 'drop'].forEach(evt => {
  avatarDrop.addEventListener(evt, e => { e.preventDefault(); avatarDrop.classList.remove('is-dragover'); });
});
avatarDrop.addEventListener('drop', e => {
  const file = e.dataTransfer.files?.[0];
  if (!file) return;
  const err = validateAvatar(file);
  if (err) { setError(avatarError, err); avatarDrop.classList.add('is-error'); resetAvatar(); return; }
  clearError(avatarError);
  updateAvatarPreview(file);
});

// Click to open file dialog
avatarDrop.addEventListener('click', () => avatarInput.click());
avatarDrop.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); avatarInput.click(); } });

avatarInput.addEventListener('change', () => {
  const file = avatarInput.files?.[0];
  if (!file) { setError(avatarError, 'Please upload an avatar image.'); return; }
  const err = validateAvatar(file);
  if (err) { setError(avatarError, err); avatarDrop.classList.add('is-error'); resetAvatar(); return; }
  clearError(avatarError);
  updateAvatarPreview(file);
});

// remove button removed
if (removeAvatarBtn) {
  removeAvatarBtn.addEventListener('click', e => {
    e.stopPropagation();
    resetAvatar();
  });
}

if (changeAvatarBtn) {
  changeAvatarBtn.addEventListener('click', e => {
    e.stopPropagation();
    avatarInput.click();
  });
}

// Real-time validation helpers
nameInput.addEventListener('input', () => {
  if (nameInput.value.trim().length === 0) setError(nameError, 'Full name is required.'); else clearError(nameError);
});

emailInput.addEventListener('input', () => {
  const value = emailInput.value.trim();
  if (value.length === 0) setError(emailError, 'Email is required.');
  else if (!validateEmail(value)) setError(emailError, 'Enter a valid email address.');
  else clearError(emailError);
});

githubInput.addEventListener('input', () => {
  const value = githubInput.value.trim();
  if (value.startsWith('@')) githubInput.value = value.replace(/^@+/, '');
  if (githubInput.value.trim().length === 0) setError(githubError, 'GitHub username is required.'); else clearError(githubError);
});

form.addEventListener('submit', e => {
  e.preventDefault();
  let hasError = false;

  // Avatar validation
  const file = avatarInput.files?.[0];
  let err = validateAvatar(file);
  if (err) { setError(avatarError, err); hasError = true; }
  else clearError(avatarError);

  // Name validation
  if (nameInput.value.trim().length === 0) { setError(nameError, 'Full name is required.'); hasError = true; } else clearError(nameError);

  // Email validation
  const emailVal = emailInput.value.trim();
  if (emailVal.length === 0) { setError(emailError, 'Email is required.'); hasError = true; }
  else if (!validateEmail(emailVal)) { setError(emailError, 'Enter a valid email address.'); hasError = true; }
  else clearError(emailError);

  // GitHub validation
  if (githubInput.value.trim().length === 0) { setError(githubError, 'GitHub username is required.'); hasError = true; } else clearError(githubError);

  if (hasError) {
    formErrors.classList.remove('visually-hidden');
    formErrors.textContent = 'Please fix the errors in the form.';
    return;
  }
  formErrors.textContent = '';
  formErrors.classList.add('visually-hidden');

  // Save data and redirect to ticket page
  const full = nameInput.value.trim();
  const [first = full, ...rest] = full.split(/\s+/);
  const last = rest.join(' ');
  const data = { full, first, last, email: emailVal, handle: '@' + githubInput.value.trim() };

  if (file) {
    const reader = new FileReader();
    reader.onload = () => {
      data.avatar = reader.result;
      localStorage.setItem('ticketData', JSON.stringify(data));
      window.location.href = 'ticket.html';
    };
    reader.readAsDataURL(file);
  } else {
    localStorage.setItem('ticketData', JSON.stringify(data));
    window.location.href = 'ticket.html';
  }
});


