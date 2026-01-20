let taskData = {}
const todo = document.getElementById('todo');
const progress = document.getElementById('progress');
const done = document.getElementById('done');
const columns = [todo, progress, done];
let dragElement = null;

function addTask(title, desc, column){
    const div = document.createElement('div');
    div.classList.add('task');
    div.setAttribute('draggable', 'true');      
    div.innerHTML = `<h2>${title}</h2><p>${desc}</p><button>Delete</button>`;
    column.appendChild(div); 

    div.addEventListener('drag', (e)=>{
        dragElement = div;          
    });

    const deleteBtn = div.querySelector('button');
    deleteBtn.addEventListener('click', ()=>{
        div.remove();
        updateTaskCount();
    });

    return div;
}

function updateTaskCount(){
    columns.forEach(col=>{
            const tasks = col.querySelectorAll('.task');
            const count = col.querySelector('.right');

            taskData[col.id] = Array.from(tasks).map(t =>{
                return{
                    title: t.querySelector('h2').innerText,
                    desc: t.querySelector('p').innerText
                }
            })
            
            localStorage.setItem('tasks', JSON.stringify(taskData));
            count.innerText = tasks.length;
        });

}

if(localStorage.getItem('tasks')){
    const data = JSON.parse(localStorage.getItem('tasks'));
    for(const col in data){
        const column = document.getElementById(col);
        data[col].forEach(task=>{
            addTask(task.title, task.desc, column); 
        })
    }
    updateTaskCount();
}

const tasks = document.querySelectorAll('.task');

tasks.forEach(task=>{
    task.addEventListener('drag', (e)=>{
        // console.log("dragging", e);
        dragElement = task;
    });
})

function addDragEventsOnColumn(column){
    column.addEventListener('dragenter', (e)=>{
        e.preventDefault(); // Necessary to allow drop
        column.classList.add('hover-over');
    });

    column.addEventListener('dragleave', (e)=>{
        column.classList.remove('hover-over');
    });

    column.addEventListener('dragover', (e)=>{  
        e.preventDefault(); // Necessary to allow drop
    });

    column.addEventListener('drop', (e)=>{
        e.preventDefault();

        column.appendChild(dragElement);
        column.classList.remove('hover-over');
        
        [todo, progress, done].forEach(col=>{
            const tasks = col.querySelectorAll('.task');
            const count = col.querySelector('.right');
            count.innerText = tasks.length;
        });
        updateTaskCount();
        
    });

}

addDragEventsOnColumn(todo);
addDragEventsOnColumn(progress);
addDragEventsOnColumn(done);


// Modal Functionality
const toggleModalBtn = document.getElementById('toggle-modal');
const modalBg = document.querySelector('.modal .bg');
const modal = document.querySelector('.modal')
const addTaskBtn = document.getElementById('add-new-task');

toggleModalBtn.addEventListener('click', ()=>{
    modal.classList.toggle('active');
});
modalBg.addEventListener('click', ()=>{
    modal.classList.remove('active');
});
addTaskBtn.addEventListener('click', ()=>{
    const title = modal.querySelector('input').value;
    const desc = modal.querySelector('textarea').value;

    const div = addTask(title, desc, todo);
    
     updateTaskCount();
    div.addEventListener('drag', (e)=>{
        dragElement = div;
    });
    modal.classList.remove('active');
    
});