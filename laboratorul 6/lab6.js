
let students = JSON.parse(localStorage.getItem("students")) || [];

const content = document.getElementsByClassName("content")[0];

function valid(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}

// ADAUGARE STUDENT

function addStudent(e) {
    e.preventDefault();

    const firstname = document.getElementById("firstname");
    const lastname = document.getElementById("lastname");
    const age = document.getElementById("age");
    const clas = document.getElementById("class");
    const email = document.getElementById("email");

    const fname = firstname.value.trim();
    const lname = lastname.value.trim();
    const clasC = clas.value.trim();

    if (fname === "") EmptyError("firstname");
    if (lname === "") EmptyError("lastname");

    if (age.value === "") EmptyError("age");
    else if (age.value < 15 || age.value > 99) InvalidAgeError("age");

    if (clasC === "") EmptyError("class");

    if (email.value === "") EmptyError("email");
    else if (!valid(email.value)) InvalidEmailError("email");

    if (
        fname !== "" &&
        lname !== "" &&
        age.value !== "" &&
        age.value >= 15 &&
        age.value <= 99 &&
        clasC !== "" &&
        email.value !== "" &&
        valid(email.value)
    ) {
        let student = {
            firstname: fname,
            lastname: lname,
            age: age.value,
            class: clasC,
            email: email.value,
            date: Date.now()
        };

        students.push(student);

        localStorage.setItem("students", JSON.stringify(students));

        loadOnScreen();

        document.getElementById("addForm").reset();

        bootstrap.Modal.getInstance(
            document.getElementById("offcanvasAddStudent")
        ).hide();
    }
}

// EDITARE STUDENT

let currentEditId = null;

function openEditModal(student) {
    currentEditId = student.date;

    ["firstnameEdit", "lastnameEdit", "ageEdit", "classEdit", "emailEdit"].forEach(ClearError);

    document.getElementById("firstnameEdit").value = student.firstname;
    document.getElementById("lastnameEdit").value = student.lastname;
    document.getElementById("ageEdit").value = student.age;
    document.getElementById("classEdit").value = student.class;
    document.getElementById("emailEdit").value = student.email;
}

function editStudent(e) {
    e.preventDefault();

    const found = students.find(student => student.date === currentEditId);

    if (!found) return;

    const firstname = document.getElementById("firstnameEdit");
    const lastname = document.getElementById("lastnameEdit");
    const age = document.getElementById("ageEdit");
    const clas = document.getElementById("classEdit");
    const email = document.getElementById("emailEdit");

    const fname = firstname.value.trim();
    const lname = lastname.value.trim();
    const clasC = clas.value.trim();

    if (fname === "") EmptyError("firstnameEdit");
    if (lname === "") EmptyError("lastnameEdit");

    if (age.value === "") EmptyError("ageEdit");
    else if (age.value < 15 || age.value > 99) InvalidAgeError("ageEdit");

    if (clasC === "") EmptyError("classEdit");

    if (email.value === "") EmptyError("emailEdit");
    else if (!valid(email.value)) InvalidEmailError("emailEdit");

    if (
        fname !== "" &&
        lname !== "" &&
        age.value !== "" &&
        age.value >= 15 &&
        age.value <= 99 &&
        clasC !== "" &&
        email.value !== "" &&
        valid(email.value)
    ) {
        found.firstname = fname;
        found.lastname = lname;
        found.age = age.value;
        found.class = clasC;
        found.email = email.value;

        localStorage.setItem("students", JSON.stringify(students));

        loadOnScreen();

        document.getElementById("editForm").reset();

        bootstrap.Modal.getInstance(
            document.getElementById("offcanvasEditStudent")
        ).hide();
    }
}

// EVENT LISTENERS

document.getElementById("addForm").addEventListener("submit", addStudent);

document.getElementById("editForm").addEventListener("submit", editStudent);

[
    "firstname", "lastname", "age", "class", "email",
    "firstnameEdit", "lastnameEdit", "ageEdit", "classEdit", "emailEdit"
].forEach(id => {
    document.getElementById(id).addEventListener("input", () => ClearError(id));
});

// STERGERE STUDENT

function deleteStudent(id) {
    students = students.filter(student => student.date !== id);

    localStorage.setItem("students", JSON.stringify(students));

    loadOnScreen();
}

// AFISARE STUDENTI

function addStudentOnPage(e) {
    const section = document.createElement("div");
    section.className = "student-card";

    const icon = document.createElement("div");
    icon.className = "student-icon";
    icon.innerHTML = '<i class="bi bi-person-fill"></i>';

    const name = document.createElement("h5");
    name.className = "card-student-name";
    name.innerText = e.lastname + " " + e.firstname;

    const group = document.createElement("p");
    group.className = "student-info";
    group.innerHTML = '<i class="bi bi-people"></i>';
    group.append("Grupa: " + e.class);

    const age = document.createElement("p");
    age.className = "student-info";
    age.innerHTML = '<i class="bi bi-calendar"></i>';
    age.append("Vârsta: " + e.age);

    const email = document.createElement("p");
    email.className = "student-info";
    email.innerHTML = '<i class="bi bi-envelope"></i>';
    email.append(" " + e.email);

    const actions = document.createElement("div");
    actions.className = "student-actions";

    const btnEdit = document.createElement("button");
    btnEdit.className = "btn btn-edit";
    btnEdit.innerHTML = '<i class="bi bi-pencil-square"></i> Editează';

    btnEdit.setAttribute("data-bs-toggle", "modal");
    btnEdit.setAttribute("data-bs-target", "#offcanvasEditStudent");

    btnEdit.addEventListener("click", () => openEditModal(e));

    const btnDelete = document.createElement("button");
    btnDelete.className = "btn btn-delete";
    btnDelete.innerHTML = '<i class="bi bi-trash"></i> Șterge';

    btnDelete.addEventListener("click", () => deleteStudent(e.date));

    actions.appendChild(btnEdit);
    actions.appendChild(btnDelete);

    section.appendChild(icon);
    section.appendChild(name);
    section.appendChild(group);
    section.appendChild(age);
    section.appendChild(email);
    section.appendChild(actions);

    content.appendChild(section);
}

// INCARCARE PE PAGINA

function loadOnScreen() {
    content.innerHTML = "";

    document.getElementById("studentCount").innerText = students.length;

    if (students.length === 0) {
        const message = document.createElement("p");

        message.className = "empty-message";
        message.innerHTML = '<i class="bi bi-people"></i>Nu există studenți înregistrați';

        content.appendChild(message);
    } else {
        students.forEach(e => addStudentOnPage(e));
    }
}

// VALIDARE ERORI

const capitalize = (e) => {
    return e.charAt(0).toUpperCase() + e.slice(1);
};

const formatFieldName = (e) => {
    return capitalize(e.replace("Edit", ""));
};

function ErrorOnPage(e) {
    const div = document.getElementById(e + "Div");

    div.classList.add("border-start", "border-danger", "border-4", "ps-2");

    const input = div.getElementsByTagName("input")[0];
    input.classList.add("is-invalid");

    const p = div.getElementsByTagName("p")[0];
    p.classList.add("text-danger");
}

function EmptyError(e) {
    ErrorOnPage(e);

    const p = document.getElementById(e + "Div").getElementsByTagName("p")[0];

    p.innerHTML = '<i class="bi bi-exclamation-triangle"></i> ' +
        formatFieldName(e) + " este obligatoriu";
}

function InvalidEmailError(e) {
    ErrorOnPage(e);

    const p = document.getElementById(e + "Div").getElementsByTagName("p")[0];

    p.innerHTML = '<i class="bi bi-exclamation-triangle"></i> Email invalid";
}

function InvalidAgeError(e) {
    ErrorOnPage(e);

    const p = document.getElementById(e + "Div").getElementsByTagName("p")[0];

    p.innerHTML = '<i class="bi bi-exclamation-triangle"></i> Vârsta trebuie să fie între 15 și 99";
}

function ClearError(e) {
    const div = document.getElementById(e + "Div");

    div.classList.remove("border-start", "border-danger", "border-4", "ps-2");

    const input = div.getElementsByTagName("input")[0];
    input.classList.remove("is-invalid");

    const p = div.getElementsByTagName("p")[0];

    p.classList.remove("text-danger");
    p.innerHTML = "";
}

// AFISARE INITIALA

loadOnScreen();
