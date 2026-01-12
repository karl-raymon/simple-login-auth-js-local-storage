const loginForm = document.getElementById('login-form');
const userName = document.getElementById('username');
const password = document.getElementById('password');
const users = JSON.parse(localStorage.getItem('users')) || [];
// const users = [{ username: 'user', password: 'hello' }];

const signupContainer = document.getElementById('signup-page');
const loginContainer = document.getElementById('login-page');
const signupLink = document.getElementById('to-signup');
const loginLink = document.getElementById('to-login');

if (signupLink && loginLink) {
  signupLink.addEventListener('click', () => showForm(signupContainer));
  loginLink.addEventListener('click', () => showForm(loginContainer));
}

function showForm(formContainer) {
  signupContainer.classList.add('hidden');
  loginContainer.classList.add('hidden');

  formContainer.classList.remove('hidden');
}
// LOGIN

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  getUserCredentials();
});

function getUserCredentials() {
  const loginUserName = userName.value.trim();
  const loginPassword = password.value.trim();

  if (!loginUserName || !loginPassword)
    return alert('Missing login credentials');

  checkUser(loginUserName, loginPassword);
}

function checkUser(username, password) {
  const isUserExist = users.find(
    (user) => user.username === username && user.password === password
  );

  if (!isUserExist) return alert('User not found, please try again!');

  window.location.href = 'dashboard.html';
}

// END OF LOGIN

// SIGNUP
const signupFullname = document.getElementById('signup-fullname');
const signupUsername = document.getElementById('signup-username');
const signupPassword = document.getElementById('signup-password');
const signupForm = document.getElementById('signup-page');

signupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  getSignUpDetails();
});

const isUserExist = (username) =>
  users.some((user) => user.username === username);

function getSignUpDetails() {
  const fullname = signupFullname.value.trim();
  const username = signupUsername.value.trim();
  const password = signupPassword.value.trim();

  if (!fullname || !username || !password) {
    return alert(
      'Missing information, please complete the form first to proceed!'
    );
  }

  validateUser(fullname, username, password);
}

function validateUser(fullname, username, password) {
  if (isUserExist(username)) {
    return alert('This username already exist, please try again!');
  }
  users.push({
    name: fullname,
    username: username,
    password: password,
  });
  saveUser();
}

function saveUser() {
  localStorage.setItem('users', JSON.stringify(users));
}
// END OF SIGNUP
