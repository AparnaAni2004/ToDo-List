function addTask(){
    task = taskInput.value
    console.log(task);
    if(task==""){
        alert("please fill the form")
    }
    else{
        //add todo list
        let li=document.createElement('li')
        li.innerHTML=`
        <div class="flex justify-evenly mt-6 item-center">
        <img src="https://images.vexels.com/media/users/3/143372/isolated/preview/6e633a235ea0d523078e667b9f84f15b-blue-check-mark.png" width="30px">
        ${task}
        <button type="button" onclick="editTask(this)">
       <img src="https://icons.veryicon.com/png/o/miscellaneous/blue-soft-fillet-icon/edit-173.png" width="30px">
        </button>
        <button type="button" onclick="deleteTask(this)">
        <img src="https://icons.veryicon.com/png/o/education-technology/learning-to-bully-the-king/delete-351.png" width="30px">
        </button>
        </div>`
        taskList.appendChild(li)
        taskInput.value=" "
    }
    
}
function editTask(button){
    console.log(button);
    li=button.parentNode
    console.log(li);
    console.log(li.childNodes[2]);
    currentText=li.childNodes[2].textContent
    console.log(currentText);
  newText=prompt("enter task ",currentText)
  if(newText){
    li.childNodes[2].textContent=newText
  }
}
function deleteTask(button){
    console.log(button);
    console.log(button.closest("li"));
    let li = button.closest("li")
    li.remove()
    
    
}