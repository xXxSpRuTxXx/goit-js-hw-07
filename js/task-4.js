const loginForm = document.querySelector('.login-form');

loginForm.addEventListener('submit', event => {
  // 1. Зупиняємо перезавантаження сторінки
  event.preventDefault();

  // 2. Отримуємо доступ до елементів форми
  const { email, password } = event.currentTarget.elements;

  // 3. Перевіряємо на порожні поля (обов'язково з .trim())
  if (email.value.trim() === '' || password.value.trim() === '') {
    return alert('All form fields must be filled in');
  }

  // 4. Створюємо об'єкт із даними
  const formData = {
    email: email.value.trim(),
    password: password.value.trim(),
  };

  // 5. Виводимо результат у консоль
  console.log(formData);

  // 6. Очищаємо форму
  event.currentTarget.reset();
});
