
let tasks = [];

const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

form.addEventListener("submit", function(event){

    event.preventDefault(); 

    const taskText = input.value;
    const taskPriority = document.getElementById("priority").value;

    tasks.push(taskText);

    const li = document.createElement("li");
    li.textContent = taskText;
    const status = document.createElement("span");
    status.classList.add("badge","bg-secondary","ms-2");
    status.textContent = "Pending";

    const priority = document.createElement("span");

    if(taskPriority === "low"){
        priority.classList.add("badge","bg-success","ms-2");
        priority.textContent = "Low";
    }
    else if(taskPriority === "medium"){
        priority.classList.add("badge","bg-warning","ms-2");
        priority.textContent = "Medium";
    }
    else{
        priority.classList.add("badge","bg-danger","ms-2");
        priority.textContent = "High";
    }

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";
    completeBtn.classList.add("btn","btn-success","ms-2");

    completeBtn.addEventListener("click", function(){
    li.classList.add("completed");

    status.textContent = "Completed";
    status.classList.remove("bg-secondary");
    status.classList.add("bg-success");
    completeBtn.remove();

    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("btn","btn-danger","ms-2");

    deleteBtn.addEventListener("click", function(){
        li.remove();
    });

    li.appendChild(priority);
    li.appendChild(status);
    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);

    list.appendChild(li);

    input.value = ""; 
});