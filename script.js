let taskInput=document.getElementById("taskinput");
let addBtn=document.getElementById("btn");
let taskList=document.getElementById("list");
addBtn.addEventListener("click",function(){
    const taskText=taskInput.value;
    if(taskText==''){
        alert("please enter a task!");
        return;
    }
const li=document.createElement('li');
li.textContent=taskText;
taskList.appendChild(li);
taskInput.value='';
li.addEventListener("click",function(){
  li.style.textDecoration = li.style.textDecoration === 'line-through' ? 'none' : 'line-through';  
})
const deleteBtn=document.createElement('button');
deleteBtn.textContent='delete';
li.appendChild(deleteBtn);
deleteBtn.addEventListener( "click",function(){
    taskList.removeChild(li);
})
})