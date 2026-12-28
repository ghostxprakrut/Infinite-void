// These exercises demonstrate validation locally without transmitting any entries.
for (const form of document.forms) {
    const message = form.querySelector('output');
    const arrival = form.elements.namedItem('date');
    const departure = form.elements.namedItem('odate');
    function checkDates() {
        if (!arrival || !departure) return;
        const invalid = arrival.value && departure.value && departure.value <= arrival.value;
        departure.setCustomValidity(invalid ? 'Check-out must be after check-in.' : '');
    }
    form.addEventListener('input', () => {
        message.value = '';
        checkDates();
    });
    form.addEventListener('reset', () => {
        if (departure) departure.setCustomValidity('');
        message.value = 'Demo only. Use sample data.';
    });
    form.addEventListener('submit', event => {
        event.preventDefault();
        checkDates();
        if (!form.reportValidity()) return;
        if (form.role === 'search') {
            const term = form.elements.q.value.trim().toLowerCase();
            const results = [...document.querySelectorAll('h1, nav a')].filter(
                el => term && el.textContent.toLowerCase().includes(term)
            );
            message.value = results.map(el => el.textContent).join(', ') || 'No matching page headings or links.';
        } else {
            message.value = 'Validation passed. No data was sent or saved.';
        }
    });
}
