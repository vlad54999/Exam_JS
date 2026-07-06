document.addEventListener('DOMContentLoaded', () => {
// Знаходимо елементи за id
    const pairInput = document.getElementById('pairInput');
    const btnAdd = document.getElementById('btnAdd');
    const pairList = document.getElementById('pairList');
    const sortNameBtn = document.getElementById('sortNameBtn');
    const sortValueBtn = document.getElementById('sortValueBtn');
    const deleteBtn = document.getElementById('deleteBtn');

// Порожній масив для зберігання обьектів
    let pairsArray = [];



// Функція для додавання нових елементів в список
    function renderList() {
        pairList.innerHTML = '';

        pairsArray.forEach((pair, index) => {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = `${pair.name}=${pair.value}`;
            pairList.appendChild(option);
        });
    }

// Функція для перевірки та додавання нових пар
    function addPair() {
        const inputValue = pairInput.value.trim();

// Перевірка на наявність занака '='
        if (!inputValue.includes('=')) {
            alert('Помилка: Рядок повинен містити "=" (наприклад, Name=Value).');
            return;
        }

// Ділемо строку на дві частини по знак '='
        const firstEqualIndex = inputValue.indexOf('=');
        const namePart = inputValue.substring(0, firstEqualIndex).trim();
        const valuePart = inputValue.substring(firstEqualIndex + 1).trim();

// Перевірка на символи (кирилицю та латиницю)
        const testSymbol = /^[a-zA-Z0-9а-яА-ЯёЁ]+$/;

// Перевірка ім'я та вивід alert
        if (!namePart || !testSymbol.test(namePart)) {
            alert('Помилка: Ім`я має містити лише літери або цифри та не бути порожнім.');
            return;
        }

// Перевірка значення та вивід alert
        if (!valuePart || !testSymbol.test(valuePart)) {
            alert('Помилка: Значення має містити лише літери або цифри та не бути порожнім.');
            return;
        }

// Додаю пару в загальний масив
        pairsArray.push({
            name: namePart,
            value: valuePart
        });

// Чистимо input
        renderList();
        pairInput.value = '';
        pairInput.focus();
    }

// Функція сортування списку
    function sortPairs(key) {
        if (pairsArray.length === 0) return;

        pairsArray.sort((itemA, itemB) => {
            if (itemA[key] > itemB[key]) return 1;
            if (itemA[key] < itemB[key]) return -1;
            return 0;
        });

        renderList();
    }
// Функція видаленя вибраних елемнтів списку
    function deletePairs() {

        const selectedPairs = Array.from(pairList.selectedOptions);

        if (selectedPairs.length === 0) {
            alert('Будь ласка, обери хоча б один елемент для видалення.');
            return;
        }

        const indicesToDelete = selectedPairs.map(option => parseInt(option.value, 10));

        // Фильтруем массив, оставляя только те элементы, чьих индексов нет в списке на удаление
        const updatedPairs = [];

        for (let i = 0; i < pairsArray.length; i++) {
            // Если текущего индекса 'i' нет в списке на удаление
            if (!indicesToDelete.includes(i)) {
                // Копируем элемент в новый массив
                updatedPairs.push(pairsArray[i]);
            }
        }

        pairsArray = updatedPairs;

        renderList();
    }

// Підключаємо кнопки

 // Кнопка "Add"
    btnAdd.addEventListener('click', addPair);

// Додаємо натискання клавіши Enter для активації вводу замість Add
    pairInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            addPair();
        }
    });

// Кнопка "Sort by Name"
    sortNameBtn.addEventListener('click', () => sortPairs('name'));

// Кнопка "Sort by Value"
    sortValueBtn.addEventListener('click', () => sortPairs('value'));

// Кнопка "Delete"
    deleteBtn.addEventListener('click', deletePairs);
});