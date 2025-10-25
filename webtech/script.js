console.log("Student: Zhuparbay Erkebulan");
console.log("Group: SE-2423");
document.getElementById("consoleText").textContent = "Open console for variables.";

document.getElementById("alertBtn").onclick = () => alert("Hello, JavaScript World!");

const s = "string", n = 5, b = true;
document.getElementById("showVars").onclick = () => {
  console.log(s, n, b);
  console.log("Sum:", n + 10);
  console.log("Concat:", s + " " + "concat");
};

document.getElementById("changePara").onclick = () =>
  (document.getElementById("para").textContent = "Текст изменён");

const box = document.getElementById("box");
document.getElementById("bgBtn").onclick = () =>
  (box.style.background = box.style.background ? "" : "#cfe3ff");
document.getElementById("fontBtn").onclick = () =>
  (box.style.fontSize = box.style.fontSize ? "" : "18px");

const list = document.getElementById("list");
document.getElementById("addItem").onclick = () => {
  const li = document.createElement("li");
  li.textContent = "New item";
  list.appendChild(li);
};
document.getElementById("removeItem").onclick = () => {
  if (list.lastElementChild) list.removeChild(list.lastElementChild);
};

const hover = document.getElementById("hoverBox");
hover.onmouseover = () => hover.style.background = "#fde68a";
hover.onmouseout = () => hover.style.background = "";

const input = document.getElementById("textInput");
const live = document.getElementById("liveValue");
input.addEventListener("keyup", () => live.textContent = input.value);

const form = document.getElementById("simpleForm");
const err = document.getElementById("formError");
form.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const pass = document.getElementById("pass").value.trim();
  if (!name || !email || !pass) {
    err.textContent = "All fields are required";
    return;
  }
  err.textContent = "";
  alert("Form submitted");
});

const tasks = [];
const tasksUl = document.getElementById("tasks");
function renderTasks() {
  tasksUl.innerHTML = "";
  tasks.forEach((t, i) => {
    const li = document.createElement("li");
    li.textContent = t.text;
    if (t.done) li.classList.add("completed");
    const del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => { tasks.splice(i,1); renderTasks(); };
    const cmp = document.createElement("button");
    cmp.textContent = t.done ? "Undo" : "Done";
    cmp.onclick = () => { t.done = !t.done; renderTasks(); };
    li.appendChild(del);
    li.appendChild(cmp);
    tasksUl.appendChild(li);
  });
}
document.getElementById("addTask").onclick = () => {
  const v = document.getElementById("taskText").value.trim();
  if (!v) return;
  tasks.push({ text: v, done: false });
  document.getElementById("taskText").value = "";
  renderTasks();
};