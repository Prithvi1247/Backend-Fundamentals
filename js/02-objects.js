function createTask( id, title ){

    return{
        id : id,
        title: title,
        completed: false,
        createdAt: new Date()
    }
}

function updateTask(tasklist, newtask ){
    const task = tasklist.find( t => t.id === newtask.id);
    Object.assign(task, newtask);

    return {
        success:true,
        data : tasklist
    }
}
const user = {
    id: 1,
    username: "alex",
    email: "alex@example.com",
    password: "secret123"
};


function secureUserObj( user ){
    const { password, ...rest } = user;
    return rest;

}
console.log(secureUserObj(user));

// console.log(createTask(1,"learn js"));


const idandtitles = [
    {id : 1 , task: "task1"},
    {id : 2 , task: "task2"},
    {id : 3 , task: "task3"},
    {id : 4 , task: "task4"},
];

const tasks = [];

idandtitles.forEach( set => {
    tasks.push( createTask( set.id, set.task ) );
})

function removeTask( tasklist, task){

    return tasklist.filter( t => !(t.id === task.id) );

    return rest;
}

// console.log( tasks );

// console.log(tasks, {id:1, task:"newname"});

console.log(updateTask( tasks, {id : 1 , title: "new21"} ).data)
