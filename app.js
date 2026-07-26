function addTodo() {

    var input = document.getElementById("todo");

    if (input.value == "") {
        alert("Please Enter Todo");
        return;
    }

    var li = document.createElement("li");
    li.innerHTML = input.value;

    var editBtn = document.createElement("button");
    editBtn.innerHTML = "Edit";

    editBtn.onclick = function () {

        var newTodo = prompt("Edit Todo", li.firstChild.textContent);

        if (newTodo != "") {
            li.firstChild.textContent = newTodo;
        }

    };

    var deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "Delete";

    deleteBtn.onclick = function () {
        li.remove();
    };

    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    document.getElementById("list").appendChild(li);

    input.value = "";
}