// const title = document.getElementById("title");
// // const button = document.querySelector("#changeBtn");

// const colours = ["red", "green", "blue", "gold", "purple"];

// button.addEventListener("click", function() {
//     let randomIndex = Math.floor(Math.random() * colours.length);
//     title.style.color = colours[randomIndex];
// });

// const list = document.getElementById("list");
// const button = document.getElementById("addBtn");
// const delbutton = document.getElementById("delBtn");

// button.addEventListener("click", function() {
//     const newItem = document.createElement("li");
//     newItem.textContent = "Learn PHP";
//     list.appendChild(newItem);
// });

// delbutton.addEventListener("click", function() {
//     list.removeChild(list.lastElementChild);
// });

// const newHeading = document.createElement("h2");
// newHeading.textContent = "Updated To-Do List";
// const oldHeading = document.querySelector("h2");
// document.body.replaceChild(newHeading, oldHeading);

const input = document.getElementById("taskInput");
const button = document.getElementById('addBtn');
const list = document.getElementById('list');

button.addEventListener("click", function() {
    const taskText = input.value.trim();
    if (taskText === "") {
        return alert("please enter a task");
    }

    const newItem = document.createElement("li");
    newItem.textContent = taskText;

    const delBtn = document.createElement('button');
    delBtn.textContent = "❌";
    delBtn.style.marginLeft = "20px";

    newItem.appendChild(delBtn);

    list.appendChild(newItem);
    input.value = "";

    delBtn.addEventListener("click", function() {
        list.removeChild(newItem);
    });

    newItem.addEventListener("click", function() {
        newItem.style.textDecoration = "line-through";
    });
});

input.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        button.click();
    }
});