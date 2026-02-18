/* ─── FORM → WHATSAPP ───────────────────────────────────────────── */
document.getElementById('sendFormBtn').addEventListener('click', () => {
    const name = document.getElementById('fname').value.trim();
    const phone = document.getElementById('fphone').value.trim();
    const email = document.getElementById('femail').value.trim();
    const msg = document.getElementById('fmsg').value.trim();

    if (!name) { alert('Por favor ingresa tu nombre.'); return; }

    const text = `Hola Abril, mi nombre es *${name}*.` +
        (phone ? `\nTeléfono: ${phone}` : '') +
        (email ? `\nCorreo: ${email}` : '') +
        (msg ? `\n\n${msg}` : '');

    const url = `https://wa.me/522221234567?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
});

