
document.addEventListener('DOMContentLoaded', () => {
  const yearSpan = document.getElementById('year');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // Simple client-side form validation hint
  const form = document.querySelector('form[data-validate="true"]');
  if(form){
    form.addEventListener('submit', (e) => {
      const required = form.querySelectorAll('[required]');
      let ok = true;
      required.forEach(el => {
        if(!el.value.trim()){ ok = false; el.setAttribute('aria-invalid','true'); }
        else el.removeAttribute('aria-invalid');
      });
      if(!ok){
        e.preventDefault();
        alert('Please fill all required fields.');
      }
    });
  }
});
