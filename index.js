// Данi студентiв
const students = [
	{ name: 'Andriy', surname: 'Yampil', year: 2008, mark: 100 },
	{ name: 'Alex', surname: 'Boyko', year: 2014, mark: 95 },
	{ name: 'Marina', surname: 'Boyko', year: 2021, mark: 90 },
	{ name: 'Sergiy', surname: 'Andrushko', year: 2008, mark: 67 }
];

// Відобразити список студентів у tbody
function displayStudents(list) {
	const tbody = document.querySelector('table tbody');
	if (!tbody) return;
	tbody.innerHTML = '';
	list.forEach(s => {
		const tr = document.createElement('tr');
		tr.innerHTML = `<td>${s.name}</td><td>${s.surname}</td><td>${s.year}</td><td>${s.mark}</td>`;
		tbody.appendChild(tr);
	});
}

// Обробник пошуку: якщо введено число — фільтруємо по 4 колонці (mark), інакше по перших 3 колонках
function filterStudents(e) {
	e.preventDefault();
	const inputEl = document.getElementById('search');
	if (!inputEl) return;
	const raw = inputEl.value.trim();
	if (raw === '') {
		displayStudents(students);
		return;
	}

	const isNumber = /^\d+$/.test(raw);
	let filtered;
	if (isNumber) {
		// Якщо число — шукаємо по 4-тій колонці (mark).
		// Використовую partial match (includes) щоб дозволити вводити наприклад "9" щоб знайти 90 та 95.
		filtered = students.filter(s => s.mark.toString().includes(raw));
	} else {
		const q = raw.toLowerCase();
		filtered = students.filter(s =>
			s.name.toLowerCase().includes(q) ||
			s.surname.toLowerCase().includes(q) ||
			s.year.toString().includes(q)
		);
	}

	displayStudents(filtered);
}

// Ініціалізація: відмалювати початковий список і підв'язати форму
document.addEventListener('DOMContentLoaded', () => {
	displayStudents(students);
	const form = document.querySelector('form');
	if (form) form.addEventListener('submit', filterStudents);
});