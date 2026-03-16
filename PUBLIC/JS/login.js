// Login simples com usuário fixo
const loginPage = document.getElementById('loginPage');
const dashboardPage = document.getElementById('dashboardPage');
const cardLogin = document.getElementById('cardLogin');
const usernameInput = document.getElementById('username');
const senhaInput = document.getElementById('senha');
const entrarBtn = document.getElementById('entrar');

entrarBtn.addEventListener('click', function () {
    const username = usernameInput.value.trim();
    const senha = senhaInput.value;
    if (username === 'Jota' && senha === '11072010') {
        loginPage.style.display = 'none';
        dashboardPage.style.display = 'block';
        document.getElementById('dashboardBg').style.display = 'block';
        document.getElementById('chatPage').style.display = 'none';
    } else {
        cardLogin.classList.remove('shake');
        void cardLogin.offsetWidth; // restart animation
        cardLogin.classList.add('shake');
        senhaInput.value = '';
    }
});

// Enter para login
senhaInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') entrarBtn.click();
});

// Navbar: Chat
const navChat = document.getElementById('nav-chat');
navChat.addEventListener('click', function(e) {
    e.preventDefault();
    document.getElementById('dashboardBg').style.display = 'none';
    document.getElementById('chatPage').style.display = 'flex';
});
