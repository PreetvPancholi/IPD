(() => {
  const loginTab = document.getElementById('tab-login');
  const signupTab = document.getElementById('tab-signup');
  const title = document.getElementById('authTitle');
  const subtitle = document.querySelector('.auth-subtitle');
  const submitBtn = document.getElementById('submitBtn');
  const form = document.getElementById('authForm');

  function setMode(mode){
    const isLogin = mode === 'login';
    loginTab.classList.toggle('active', isLogin);
    signupTab.classList.toggle('active', !isLogin);
    loginTab.setAttribute('aria-selected', String(isLogin));
    signupTab.setAttribute('aria-selected', String(!isLogin));
    title.textContent = isLogin ? 'Welcome back' : 'Create your account';
    subtitle.textContent = isLogin ? 'Enter your details to continue' : 'Start your journey with us';
    submitBtn.textContent = isLogin ? 'Login' : 'Sign-Up';
    form.setAttribute('data-mode', mode);
  }

  loginTab.addEventListener('click', () => setMode('login'));
  signupTab.addEventListener('click', () => setMode('signup'));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const mode = form.getAttribute('data-mode') || 'login';
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    if(!email || !password){
      alert('Please enter email and password.');
      return;
    }
    // Placeholder only; integrate Firebase later
    console.log(`[Auth:${mode}]`, { email, password: password.replace(/./g,'•') });
    submitBtn.disabled = true;
    submitBtn.textContent = 'Please wait...';
    setTimeout(() => {
      submitBtn.disabled = false;
      setMode(mode);
      alert(`${mode === 'login' ? 'Logged in' : 'Account created'} (placeholder)`);
    }, 800);
  });

  document.getElementById('googleBtn').addEventListener('click', () => {
    alert('Google sign-in coming soon (placeholder)');
  });

  // Default mode
  setMode('login');
})();


