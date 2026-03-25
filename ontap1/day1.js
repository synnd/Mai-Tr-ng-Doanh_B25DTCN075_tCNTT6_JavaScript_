// let todos=[
//     {id: 1, name: "Học", deadline:"2026-03-27 ",status:"to do"},
//     {id: 2, name: "Chơi", deadline:"2026-03-27 ",status:"pending"},
//     {id: 3, name: "Làm việc nhà", deadline:"2026-03-28 ",status:"to do"},
// ];
// localStorage.setItem("todos",JSON.stringify(todos));

let todos=JSON.parse(localStorage.getItem("todos"))|| [];
let editId=null;
function renderTodos(todos) {
    let todosList=document.getElementById("todos-list");
    todosList.innerHTML="";
    todos.forEach((ele,index)=>{
        let li=document.createElement("li");
        li.innerHTML=`
    ${ele.name} - ${ele.deadline} - ${ele.status} 
    <button class="btn-update" onclick=" updateTodo(${ele.id})">Sửa</button>
    <button class="btn-delete" onclick=" deleteTodo(${ele.id})">Xóa</button>
    </br>   
`
    todosList.appendChild(li);
    })
};

renderTodos(todos);
function addTodosList(){
    // e.prevenDefault();
    let todosValue=document.getElementById("name-todo").value;
    let deadlineValue=document.getElementById("deadline").value;
    let statusValue=document.getElementById("status").value;

  if (editId!==null) {
    let findIndex=todos.findIndex(ele=>ele.id===editId);
    if (findIndex === -1) return;
    todos[findIndex].name=todosValue;
    todos[findIndex].deadline=deadlineValue;
    todos[findIndex].status=statusValue;
    localStorage.setItem("todos", JSON.stringify(todos));
    renderTodos(todos);
    resetForm();
  } else {
      let newTodos={
        id:todos.length===0 ? 1: todos[todos.length-1].id+1,
        name:todosValue,
        deadline:deadlineValue,
        status:statusValue,
    }
    todos.push(newTodos);
    localStorage.setItem("todos", JSON.stringify(todos));

    document.getElementById("name-todo").value="";
    document.getElementById("deadline").value="";
    document.getElementById("status").value="";
    renderTodos(todos);
  }
}
function resetForm() {
    document.getElementById("btn-add").innerHTML="Thêm công việc";
    editId=null;
    document.getElementById("name-todo").value="";
    document.getElementById("deadline").value="";
    document.getElementById("status").value="";
}
function deleteTodo(id) {
    let findId=todos.findIndex(ele=>ele.id===id);
    let check=confirm("Xác nhận xóa công việc?");
    if (check) {
        todos.splice(findId,1);
        alert("Xóa thành công");
        renderTodos(todos);
        localStorage.setItem("todos",JSON.stringify(todos));

    }else{
        alert("Hủy xóa!");
        return;
    }
}

function updateTodo(id) {
    let findId=todos.find(ele=>ele.id===id);
    if (!findId) {
        return;
    }
    editId=id;
    document.getElementById("name-todo").value=findId.name;
    document.getElementById("deadline").value=findId.deadline;
    document.getElementById("status").value=findId.status;

    document.getElementById("btn-add").innerHTML="Cập nhật";

}

function findTodoByName() {
    let findTodo=document.getElementById("findTodo");
    let findTodoValue=findTodo.value;
    let findTodos=todos.filter(todo=>todo.name.toLowerCase().includes(findTodoValue.toLowerCase()));
    renderTodos(findTodos);      
  
}