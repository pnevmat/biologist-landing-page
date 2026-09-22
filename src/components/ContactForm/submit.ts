import { formFields } from '../../utils/contact/formFields';

const contactForm = document.getElementById('contact-form');
const textArea = document.getElementById('message');
const submitBtn = document.getElementById('submit');
const thanksElement = document.getElementById('thanks');

let form = { name: '', org: '', date: '', message: '', submitted: false };

formFields.forEach(field => {
  const element = document.getElementById(field.id);

  element?.addEventListener('change', e => {
    form[field.id] = e.target.value;
  });
});

textArea?.addEventListener('change', e => {
  form.message = e.target.value;
});

submitBtn?.addEventListener('click', handleSubmit);

function handleSubmit() {
  form.submitted = true;

  if (form.submitted) {
    contactForm?.classList.add('display-none');
    thanksElement?.classList.remove('display-none');
  }
}
