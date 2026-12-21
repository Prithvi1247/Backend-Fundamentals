let tasks = [
    { id: 1, title: "Learn JavaScript", completed: true },
    { id: 2, title: "Learn Node.js", completed: false },
    { id: 3, title: "Learn Express", completed: false },
    { id: 4, title: "Learn MongoDB", completed: true }
];

let idCount = tasks.length;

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

function updateTask(id, newtask){
    const task = tasks.find( t => t.id === id );

    if (!task) {
        return null;
    }

    Object.assign(task, newtask);
    // Object.assign() copies properties from one object into another. Notice that this example modifies the original task.
    return task;
}

function deleteTask(id) {
    const initialLength = tasks.length;

    tasks = tasks.filter(task => task.id !== id);

    return tasks.length < initialLength;
}