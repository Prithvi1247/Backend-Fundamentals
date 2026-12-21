const tasks = [
    { id: 1, title: "Learn JavaScript", completed: true },
    { id: 2, title: "Learn Node.js", completed: false },
    { id: 3, title: "Learn Express", completed: false },
    { id: 4, title: "Learn MongoDB", completed: true }
];

let idCount = 4;
function validateTitle( title ){
    if(typeof title !== "string") return false;
    if(title.trim().length === 0) return false;
    return true;
}
function createTask(  title ){
    if( !validateTitle(title)) {
        return  {
            success: false,
            message: "Invalid title"
        };
    }

    const newtask =  {
        id: idCount++,
        title: title,
        completed: false
    };

    tasks.push( newtask);

    return {
        success: true,
        data: tasks
    };
}

console.log(createTask("this is my new task"));

console.log(tasks);

function getAllTasks() {
    return tasks;
}

function updateTask(id, task){
    const task = tasks.find( t => t.id === id );

    if (!task) {
        return null;
    }

    Object.assign(task, updates);

    return task;
}