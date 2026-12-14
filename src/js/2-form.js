

const storageKey= "feedback-form-state";

const formState = {
    email: '',
    message: '',
};

const form = document.querySelector('.feedback-form');

const savedData = localStorage.getItem(storageKey);

if (savedData) {
  const parsedData = JSON.parse(savedData);
  formState.email = parsedData.email || '';
  formState.message = parsedData.message || '';

  form.elements.email.value = formState.email;
  form.elements.message.value = formState.message;
}

form.addEventListener('input', (event) => {
    const name = event.target.name;
    const value = event.target.value;
    formState[name] = value.trim();
    localStorage.setItem(storageKey, JSON.stringify(formState));

})

form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!formState.email || !formState.message) {
        return alert('Заповніть будь ласка поле!')
    }
    console.log(formState);
    localStorage.removeItem(storageKey);
    formState.email = '';
    formState.message = '';
    form.reset();
});