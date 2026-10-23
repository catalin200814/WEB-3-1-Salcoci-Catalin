let students = [
  { id: 1, name: "Ion Popescu", group: "TI-21", age: 19, specialty: "Informatica", avatar: "https://i.pravatar.cc/100?img=1" },
  { id: 2, name: "Maria Rusu", group: "TI-21", age: 20, specialty: "Informatica", avatar: "https://i.pravatar.cc/100?img=5" },
  { id: 3, name: "Andrei Munteanu", group: "SI-22", age: 18, specialty: "Securitate", avatar: "https://i.pravatar.cc/100?img=8" },
  { id: 4, name: "Elena Ceban", group: "SI-22", age: 19, specialty: "Securitate informationala", avatar: "https://i.pravatar.cc/100?img=9" },
  { id: 5, name: "Vlad Lungu", group: "TI-23", age: 21, specialty: "Informatica", avatar: "https://i.pravatar.cc/100?img=12" },
  { id: 6, name: "Cristina Botnaru", group: "TI-23", age: 18, specialty: "Tehnologii web", avatar: "https://i.pravatar.cc/100?img=16" },
  { id: 7, name: "Dumitru Gutu", group: "IA-22", age: 22, specialty: "Inteligenta artificiala", avatar: "https://i.pravatar.cc/100?img=15" }
];

let nextId = 8;

const list = document.getElementById("list");
const count = document.getElementById("count");
const error = document.getElementById("error");

function render() {
  list.innerHTML = "";

  if (students.length === 0) {
    list.innerHTML = "<p>Nu există studenți în listă.</p>";
  }

  for (let i = 0; i < students.length; i++) {
    const s = students[i];
    list.innerHTML += `
      <div class="card">
        <img src="${s.avatar}" alt="avatar">
        <h3>${s.name}</h3>
        <p>Grupa: ${s.group}</p>
        <p>Vârsta: ${s.age}</p>
        <p>Specialitatea: ${s.specialty}</p>
        <button onclick="deleteStudent(${s.id})">Șterge</button>
      </div>`;
  }

  count.textContent = students.length;
}

document.getElementById("studentForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const group = document.getElementById("group").value.trim();
  const ageText = document.getElementById("age").value.trim();
  const specialty = document.getElementById("specialty").value.trim();
  let avatar = document.getElementById("avatar").value.trim();

  if (name === "" || group === "" || ageText === "" || specialty === "") {
    error.textContent = "Completați toate câmpurile!";
    return;
  }

  const age = Number(ageText);
  if (!Number.isInteger(age) || age < 14 || age > 100) {
    error.textContent = "Vârsta trebuie să fie un număr întreg între 14 și 100!";
    return;
  }

  if (avatar === "") {
    avatar = "https://i.pravatar.cc/100?img=" + nextId;
  }

  students.push({ id: nextId, name, group, age, specialty, avatar });
  nextId++;

  error.textContent = "";
  this.reset();
  render();
});

function deleteStudent(id) {
  students = students.filter(function (s) {
    return s.id !== id;
  });
  render();
}

const buttons = document.querySelectorAll("[data-prop]");

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    list.style[this.dataset.prop] = this.dataset.value;
  });
}

document.getElementById("gap").addEventListener("input", function () {
  list.style.gap = this.value + "px";
  document.getElementById("gapValue").textContent = this.value;
});

list.style.justifyContent = "flex-start";
list.style.alignItems = "stretch";
list.style.flexWrap = "wrap";
list.style.gap = "15px";
render();