// 1. Порахуємо кількість категорій в ul#categories
const categoriesList = document.querySelector('#categories');
const categoriesItems = categoriesList.querySelectorAll('.item');

console.log(`Number of categories: ${categoriesItems.length}`);

// 2. Для кожного елемента li.item знайдемо заголовок та кількість вкладених li
categoriesItems.forEach(item => {
  // Знаходимо текст заголовка h2
  const categoryName = item.querySelector('h2').textContent;

  // Знаходимо всі li, які знаходяться всередині поточного item
  const elementsCount = item.querySelectorAll('ul li').length;

  console.log(`Category: ${categoryName}`);
  console.log(`Elements: ${elementsCount}`);
});
