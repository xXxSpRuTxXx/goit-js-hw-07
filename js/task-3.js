class StringBuilder {
  // 1. Оголошуємо приватну властивість value
  #value;

  // 2. Конструктор приймає початковий рядок
  constructor(initialValue) {
    this.#value = initialValue;
  }

  // 3. Метод повертає поточне значення приватної властивості value
  getValue() {
    return this.#value;
  }

  // 4. Метод додає рядок str у кінець
  padEnd(str) {
    this.#value += str;
  }

  // 5. Метод додає рядок str на початок
  padStart(str) {
    this.#value = str + this.#value;
  }

  // 6. Метод додає рядок str і на початок, і в кінець
  padBoth(str) {
    this.#value = str + this.#value + str;
  }
}

// Код для перевірки
const builder = new StringBuilder('.');
console.log(builder.getValue()); // "."

builder.padStart('^');
console.log(builder.getValue()); // "^."

builder.padEnd('^');
console.log(builder.getValue()); // "^.^"

builder.padBoth('=');
console.log(builder.getValue()); // "=^.^="
