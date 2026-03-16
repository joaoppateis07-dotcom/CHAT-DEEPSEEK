// Integração com DeepSeek API
const sendBtn = document.getElementById('sendBtn');
const chatInput = document.getElementById('chatInput');
const chatMessages = document.getElementById('chatMessages');

function appendMessage(text, sender) {
    const msg = document.createElement('div');
    msg.className = sender === 'user' ? 'user-msg' : 'ai-msg';
    msg.textContent = text;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

sendBtn.addEventListener('click', sendMessage);
chatInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') sendMessage();
});

function sendMessage() {
    const userMsg = chatInput.value.trim();
    if (!userMsg) return;
    appendMessage(userMsg, 'user');
    chatInput.value = '';
    appendMessage('Pensando...', 'ai');
    fetchDeepSeek(userMsg);
}

function fetchDeepSeek(message) {
    fetch('https://api.deepseek.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer sk-976009e560834f1e8ecc3c07a4d78d51'
        },
        body: JSON.stringify({
            model: 'deepseek-chat',
            messages: [
                { role: 'system', content: 'Você é o Chat Secreto Jota, um assistente jovem, divertido e moderno.' },
                { role: 'user', content: message }
            ]
        })
    })
    .then(res => res.json())
    .then(data => {
        const aiMsg = data.choices?.[0]?.message?.content || 'Erro ao responder.';
        // Remove "Pensando..."
        const last = chatMessages.querySelector('.ai-msg:last-child');
        if (last && last.textContent === 'Pensando...') last.remove();
        appendMessage(aiMsg, 'ai');
    })
    .catch(() => {
        const last = chatMessages.querySelector('.ai-msg:last-child');
        if (last && last.textContent === 'Pensando...') last.remove();
        appendMessage('Erro de conexão com a IA.', 'ai');
    });
}
