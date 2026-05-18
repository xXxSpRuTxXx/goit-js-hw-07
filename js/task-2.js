class Storage {
  // 1. Оголошуємо приватну властивість items
  #items;

  // 2. Конструктор приймає початковий масив товарів
  constructor(items) {
    this.#items = items;
  }

  // 3. Метод повертає масив поточних товарів
  getItems() {
    return this.#items;
  }

  // 4. Метод додає новий товар до масиву
  addItem(newItem) {
    this.#items.push(newItem);
  }

  // 5. Метод видаляє товар з масиву
  removeItem(itemToRemove) {
    this.#items = this.#items.filter(item => item !== itemToRemove);
  }
}

// Код для перевірки (встав його після класу)
const storage = new Storage(['Nanitoids', 'Prolonger', 'Antigravitator']);
console.log(storage.getItems()); // ["Nanitoids", "Prolonger", "Antigravitator"]

storage.addItem('Droid');
console.log(storage.getItems()); // ["Nanitoids", "Prolonger", "Antigravitator", "Droid"]

storage.removeItem('Prolonger');
console.log(storage.getItems()); // ["Nanitoids", "Antigravitator", "Droid"]

storage.removeItem('Scaner');
console.log(storage.getItems()); // ["Nanitoids", "Antigravitator", "Droid"]
