document.addEventListener('DOMContentLoaded', () => {
    // === 1. KOPÍROVÁNÍ E-MAILU DO SCHRÁNKY ===
    const copyBtn = document.getElementById('copy-email-btn');
    const copyText = document.getElementById('copy-email-text');
    const adminEmail = document.getElementById('admin-email');

    if (copyBtn && adminEmail) {
        copyBtn.addEventListener('click', async () => {
            const email = adminEmail.textContent.trim();
            try {
                await navigator.clipboard.writeText(email);
            } catch {
                // Záložní metoda pro starší prohlížeče nebo lokální file://
                const tempInput = document.createElement('input');
                tempInput.value = email;
                document.body.appendChild(tempInput);
                tempInput.select();
                document.execCommand('copy');
                document.body.removeChild(tempInput);
            }

            copyBtn.classList.add('copied');
            copyText.textContent = 'Zkopírováno ✓';

            setTimeout(() => {
                copyBtn.classList.remove('copied');
                copyText.textContent = 'Kopírovat';
            }, 2200);
        });
    }

    // === 2. POČÍTADLO ZNAKŮ VE ZPRÁVĚ ===
    const messageInput = document.getElementById('sender-message');
    const charCounter = document.getElementById('char-counter');

    if (messageInput && charCounter) {
        const maxLen = messageInput.getAttribute('maxlength') || 500;
        messageInput.addEventListener('input', () => {
            const len = messageInput.value.length;
            charCounter.textContent = `${len} / ${maxLen}`;
            charCounter.classList.toggle('near-limit', len >= maxLen * 0.85);
        });
    }

    // === 3. VALIDACE FORMULÁŘE + PŘEDVYPLNĚNÝ E-MAIL ===
    const form = document.getElementById('contact-form');
    const successBox = document.getElementById('form-success');
    const successSummary = document.getElementById('success-summary');
    const mailtoLaunch = document.getElementById('mailto-launch');
    const resetFormBtn = document.getElementById('reset-form-btn');

    if (!form) return;

    // Vypne výchozí bubliny prohlížeče jen tehdy, když běží JS (bez JS funguje HTML5 validace)
    form.setAttribute('novalidate', '');

    const nameInput = document.getElementById('sender-name');
    const emailInput = document.getElementById('sender-email');
    const topicInput = document.getElementById('sender-topic');

    const errorName = document.getElementById('error-name');
    const errorEmail = document.getElementById('error-email');
    const errorMessage = document.getElementById('error-message');

    function setError(input, errorEl, msg) {
        const field = input.closest('.form-field');
        if (msg) {
            field.classList.add('has-error');
            errorEl.textContent = msg;
        } else {
            field.classList.remove('has-error');
            errorEl.textContent = '';
        }
    }

    // Průběžné mazání chyb při psaní
    nameInput.addEventListener('input', () => setError(nameInput, errorName, ''));
    emailInput.addEventListener('input', () => setError(emailInput, errorEmail, ''));
    messageInput.addEventListener('input', () => setError(messageInput, errorMessage, ''));

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const topic = topicInput.value;
        const message = messageInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        let isValid = true;

        if (name.length < 2) {
            setError(nameInput, errorName, 'Zadejte prosím své jméno (alespoň 2 znaky).');
            isValid = false;
        } else {
            setError(nameInput, errorName, '');
        }

        if (!emailRegex.test(email)) {
            setError(emailInput, errorEmail, 'Zadejte prosím platnou e-mailovou adresu.');
            isValid = false;
        } else {
            setError(emailInput, errorEmail, '');
        }

        if (message.length < 10) {
            setError(messageInput, errorMessage, 'Zpráva musí mít alespoň 10 znaků.');
            isValid = false;
        } else {
            setError(messageInput, errorMessage, '');
        }

        if (!isValid) return;

        // Sestavení předvyplněného mailto odkazu na svobodad@vosis.cz
        const subject = encodeURIComponent(`[Web Pavel Francouz] ${topic}`);
        const body = encodeURIComponent(
            `Odesílatel: ${name} (${email})\nTéma: ${topic}\n\nZpráva:\n${message}`
        );
        mailtoLaunch.href = `mailto:svobodad@vosis.cz?subject=${subject}&body=${body}`;

        successSummary.textContent = `Děkujeme, ${name}. Formulář je správně vyplněný – kliknutím níže otevřete předvyplněnou zprávu ve svém e-mailovém klientu pro adresu svobodad@vosis.cz.`;

        form.hidden = true;
        successBox.hidden = false;
    });

    if (resetFormBtn) {
        resetFormBtn.addEventListener('click', () => {
            form.reset();
            if (charCounter) {
                charCounter.textContent = '0 / 500';
                charCounter.classList.remove('near-limit');
            }
            successBox.hidden = true;
            form.hidden = false;
            nameInput.focus();
        });
    }
});