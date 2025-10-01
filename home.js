(() => {
  const sidebar = document.querySelector('.sidebar');
  const hamburger = document.getElementById('hamburger');
  const overlay = document.getElementById('overlay');
  const closeSidebar = document.getElementById('closeSidebar');
  const form = document.getElementById('messageForm');
  const input = document.getElementById('messageInput');
  const chatArea = document.getElementById('chatArea');

  function openSidebar(){
    sidebar.classList.add('open');
    overlay.classList.add('show');
    hamburger.setAttribute('aria-expanded','true');
  }
  function closeSidebarFn(){
    sidebar.classList.remove('open');
    overlay.classList.remove('show');
    hamburger.setAttribute('aria-expanded','false');
  }

  hamburger.addEventListener('click', openSidebar);
  overlay.addEventListener('click', closeSidebarFn);
  closeSidebar.addEventListener('click', closeSidebarFn);

  function appendUserMessage(text){
    if(!text) return;
    const bubble = document.createElement('div');
    bubble.className = 'bubble user';
    bubble.textContent = text;
    chatArea.appendChild(bubble);
    chatArea.scrollTop = chatArea.scrollHeight;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if(!text) return;
    appendUserMessage(text);
    input.value = '';
    input.focus();
  });
})();


