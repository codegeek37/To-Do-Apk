const inputField = document.getElementById("input-field");
const addBtn = document.getElementById("add-btn");
const listItems = document.querySelector(".list-items");

addBtn.addEventListener("click", (e) => {
  e.preventDefault();
  addTask();
});

const addTask = () => {
  let task = inputField.value.trim();

  if (task === "") {
    alert("Enter Task");
  } else {
    let newTask = document.createElement("li");
    newTask.innerHTML = task;
    listItems.appendChild(newTask);

    let delBtn = document.createElement("span");
    delBtn.innerHTML = " delete ";
    delBtn.classList.add("material-symbols-outlined");
    newTask.appendChild(delBtn);
  }

  inputField.value = "";
  saveData();
};

listItems.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");
    saveData();
  } else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
    saveData();
  }
});

function saveData() {
  localStorage.setItem("data", listItems.innerHTML);
}

function getData() {
  listItems.innerHTML = localStorage.getItem("data");
}

getData();
