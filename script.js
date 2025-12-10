const students = [
  { id: 1, name: "Tom", age: 18, city: "Bishkek", grades: [5, 4, 3, 5], hobbies: ["football", "gaming"], isGraduated: false },
  { id: 2, name: "Anna", age: 20, city: "Osh", grades: [3, 2, 4, 3], hobbies: ["reading", "painting", "yoga"], isGraduated: true },
  { id: 3, name: "Bob", age: 19, city: "Karakol", grades: [5, 5, 5, 4], hobbies: [], isGraduated: false },
  { id: 4, name: "Lisa", age: 22, city: "Bishkek", grades: [4, 5, 5, 5], hobbies: ["volleyball", "travel"], isGraduated: true },
  { id: 5, name: "John", age: 21, city: "Talas", grades: [2, 3, 2, 4], hobbies: ["movies", "football"], isGraduated: false },
  { id: 6, name: "Mila", age: 23, city: "Osh", grades: [5, 4, 4, 5], hobbies: ["reading", "cooking"], isGraduated: true },
  { id: 7, name: "Alex", age: 19, city: "Naryn", grades: [3, 3, 4, 3], hobbies: ["music", "football"], isGraduated: false },
  { id: 8, name: "Kate", age: 20, city: "Bishkek", grades: [4, 4, 5, 5], hobbies: ["dance", "photography"], isGraduated: true },
  { id: 9, name: "Nick", age: 18, city: "Talas", grades: [5, 5, 4, 5], hobbies: ["gaming", "reading"], isGraduated: false },
  { id: 10, name: "Sara", age: 21, city: "Osh", grades: [4, 5, 3, 4], hobbies: ["travel", "yoga"], isGraduated: true }
];

const container = document.getElementById("studentsContainer");

function renderStudents(arr) {
  container.innerHTML = "";

  arr.forEach(student => {
    const card = document.createElement("div");
    card.className = "card";
    const avgGrade = (student.grades.reduce((a, b) => a + b, 0) / student.grades.length).toFixed(2);

    card.innerHTML = `
      <h3>${student.name} 
        <span class="status ${student.isGraduated ? "green" : "red"}"></span>
      </h3>
      <p><b>Возраст:</b> ${student.age}</p>
      <p><b>Город:</b> ${student.city}</p>
      <p><b>Оценки:</b> ${student.grades.join(", ")}</p>
      <p><b>Хобби:</b> ${student.hobbies.length ? student.hobbies.join(", ") : "нет"}</p>
      <p><b>Средний балл:</b> ${avgGrade}</p>
    `;

    container.appendChild(card);
  });
}

renderStudents(students);

document.getElementById("searchBtn").onclick = () => {
  const value = document.getElementById("searchInput").value.trim().toLowerCase();
  const index = students.findIndex(s => s.name.toLowerCase() === value);

  if (index !== -1) {
    alert(`Индекс найденного студента: ${index}`);
  } else {
    alert("Пользователь не найден");
  }
};

// массив с именами
const names = students.map(s => s.name);
console.log("Имена студентов:", names);

// студенты не старше 19
const young = students.filter(s => s.age <= 19);
console.log("Студенты младше 19:", young);

// массив с name и средним баллом
const withAvgGrade = students.map(s => ({
  id: s.id,
  name: s.name,
  grade: s.grades.reduce((a, b) => a + b, 0) / s.grades.length
}));
console.log("Студенты + средний балл:", withAvgGrade);

// разница между самым младшим и самым старшим
const minAge = Math.min(...students.map(s => s.age));
const maxAge = Math.max(...students.map(s => s.age));
console.log("Разница возраста:", maxAge - minAge);

// количество выпускников
const graduatedCount = students.filter(s => s.isGraduated).length;
console.log("Количество выпускников:", graduatedCount);

// перевернутый массив
const reversed = [...students].reverse();
console.log("Перевернутый массив:", reversed);