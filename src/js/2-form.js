

const storageKey= "feedback-form-state";


const formData = {
    email: '',
    message: '',
};

const form = document.querySelector('.feedback-form');

const savedData = localStorage.getItem(storageKey);

if (savedData) {
    const parsedData = JSON.parse(savedData);
    formData.email = parsedData.email || '';
    formData.message = parsedData.message || '';
    form.elements.email.value = formData.email;
    form.elements.message.value = formData.message;
}

form.addEventListener('input', event => {
    const name = event.target.name;
    const value = event.target.value;
    formData[name] = value.trim();
    localStorage.setItem(storageKey, JSON.stringify(formData));
});

form.addEventListener('submit', event => {
    event.preventDefault();
    if (!formData.email || !formData.message) {
    return alert('Заповніть будь ласка поле!')
}

    console.log(formData);
    localStorage.removeItem(storageKey);
    formData.email = '';
    formData.message = '';
    form.reset();
});


