const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask() {
    if (inputBox.value === '') {
        alert("You must write something!");
    } else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        
        let completeBtn = document.createElement("button");
        completeBtn.innerHTML = "Done";
        completeBtn.style.marginLeft = "10px"; // Quick spacing without changing CSS file
        completeBtn.classList.add("complete-btn"); 
        li.appendChild(completeBtn);

        let span = document.createElement("span");
        span.innerHTML = "\u00d7"; 
        li.appendChild(span);

        listContainer.appendChild(li);
    }
    inputBox.value = ""; 
    saveData();
}

listContainer.addEventListener("click", function(e) {

    if (e.target.classList.contains("complete-btn")) {
        e.target.parentElement.classList.toggle("checked");
        saveData();
    } 

    else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData();
    }
}, false);

function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask() {
    const savedData = localStorage.getItem("data");
    if(savedData) {
        listContainer.innerHTML = savedData;
    }
}
showTask();

