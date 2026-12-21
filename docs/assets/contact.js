const contactValidation = document.getElementById('contact-validation');
const contactForm = document.getElementById('contact-demo');
const topic = document.getElementById('topic');
const checkButton = contactForm.querySelector('button[type="submit"]');
const contactResult = document.getElementById('contact-result');

function enableContactDemo() {
  if (!checkButton.disabled) {
    return;
  }

  contactForm.addEventListener('submit', event => {
    // WET cancels invalid submissions before this listener runs.
    if (event.defaultPrevented) {
      if (topic.validity.valueMissing) {
        topic.setAttribute('aria-invalid', 'true');
      }
      return;
    }
    event.preventDefault();
    contactResult.textContent = 'Selections checked locally.';
  });
  contactForm.addEventListener('change', () => {
    contactResult.textContent = '';
    if (!topic.validity.valueMissing) {
      topic.removeAttribute('aria-invalid');
    }
  });
  document.getElementById('form-availability').hidden = true;
  checkButton.disabled = false;
}

window.jQuery(contactValidation).one('wb-ready.wb-frmvld', enableContactDemo);
if (window.jQuery(contactForm).data('validator')) {
  enableContactDemo();
}
