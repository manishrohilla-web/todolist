const listcontener = document.getElementById("comment");
const input = document.getElementById("tasklist");

function addtask(){
    if(listcontener.value === ""){
        alert("add Task");
    }
        let li = document.createElement('li');
        li.textContent=listcontener.value;
        input.appendChild(li);

        let delbtn = document.createElement("button");
        delbtn.textContent = 'X';
        li.appendChild(delbtn);
    
    delbtn.addEventListener("click",()=>{
    li.remove();
    saveTasks();
    })
    listcontener.value="";
    
    saveTasks();
}

function saveTasks() {
  localStorage.setItem("li", tasklist.innerHTML);
}

function showdata(){
    tasklist.innerHTML = localStorage.getItem('li');
}

showdata();
