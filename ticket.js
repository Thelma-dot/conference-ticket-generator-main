document.addEventListener('DOMContentLoaded', () => {
    const dataRaw = localStorage.getItem('ticketData');
    if (!dataRaw) {
        window.location.replace('./index.html');
        return;
    }
    const data = JSON.parse(dataRaw);
    const firstEl = document.getElementById('ticket-first-name');
    const lastEl = document.getElementById('ticket-last-name');
    const emailEl = document.getElementById('ticket-email');
    const avatarEl = document.getElementById('ticket-avatar');
    const nameEl = document.getElementById('ticket-user-name');
    const handleEl = document.getElementById('ticket-user-handle');

    firstEl.textContent = data.first || data.full || '';
    lastEl.textContent = data.last || '';
    emailEl.textContent = data.email || '';
    emailEl.href = data.email ? 'mailto:' + data.email : '#';
    nameEl.textContent = data.full || '';
    handleEl.textContent = data.handle || '';
    if (data.avatar) avatarEl.src = data.avatar;

});


