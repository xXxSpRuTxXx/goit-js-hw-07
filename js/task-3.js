// Знаходимо обидва елементи в DOM
const nameInput = document.querySelector('#name-input');
const nameOutput = document.querySelector('#name-output');

// Додаємо слухач події 'input'
nameInput.addEventListener('input', event => {
  // Отримуємо значення, обрізаючи пробіли по краях
  const trimmedValue = event.currentTarget.value.trim();

  // Перевіряємо, чи інпут не порожній
  if (trimmedValue === '') {
    nameOutput.textContent = 'Anonymous';
  } else {
    nameOutput.textContent = trimmedValue;
  }
});
