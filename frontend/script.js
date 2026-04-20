document.getElementById('submitBtn').addEventListener('click', async () => {
  const nickname = document.getElementById('nickname').value.trim();
  const message = document.getElementById('fanmessage').value.trim();

  if (!nickname || !message) {
    alert('Please fill both fields!');
    return;
  }

  const res = await fetch('http://localhost:5000/api/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nickname, message })
  });

  if (res.ok) {
    alert('Message submitted!');
    location.reload();
  } else {
    alert('Error submitting message!');
  }
});

window.onload = async () => {
  const res = await fetch('http://localhost:5000/api/messages');
  const messages = await res.json();
  const container = document.getElementById('messages-container');

  messages.forEach(msg => {
    const card = `<div class="card-body">
      <blockquote class="blockquote mb-0">
        <p>${msg.message}</p>
        <footer class="blockquote-footer">${msg.nickname}</footer>
      </blockquote>
    </div>`;
    container.innerHTML += card;
  });
};