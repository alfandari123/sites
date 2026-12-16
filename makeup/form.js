// Lead form -> ready WhatsApp message. Nothing is stored or sent by the site itself.
(function () {
  const PHONE = '972587618561';
  const form = document.getElementById('lead-form');
  if (!form) return;
  function show(id, on, input) {
    document.getElementById(id).hidden = !on;
    input.setAttribute('aria-invalid', String(on));
    if (on) input.setAttribute('aria-describedby', id); else input.removeAttribute('aria-describedby');
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = form.name.value.trim();
    const date = form.date.value;
    const badName = !name, badDate = !date;
    show('e-name', badName, form.name);
    show('e-date', badDate, form.date);
    if (badName) { form.name.focus(); return; }
    if (badDate) { form.date.focus(); return; }
    const d = date.split('-').reverse().join('.');
    const lines = ['היי, אני ' + name + ' (פנייה מהאתר לדוגמה של ליבנה)', 'תאריך: ' + d, 'צריך: ' + form.type.value];
    if (form.city.value.trim()) lines.push('עיר: ' + form.city.value.trim());
    window.open('https://wa.me/' + PHONE + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  });
})();
