const tasks = [
    { id: 1, title: "Learn JavaScript", completed: true },
    { id: 2, title: "Learn Node.js", completed: false },
    { id: 3, title: "Learn Express", completed: false },
    { id: 4, title: "Learn MongoDB", completed: true }
];

function searchTask( tasklist, id ){
    // for( const task of  tasklist ){
    //     if(task.id == id){
    //         return task;
    //     }
    // }

    // return null;
    return tasklist.find( task => task.id === id );
}

function getTaskTitles( tasklist){

    // const titles = [] ;
    // for( const task of tasklist ){
    //     titles.push(task.title);
    // }
    // return titles;

    return tasklist.map( task => task.title);

}

function searchTaskbyTitle(tasklist, title){

    return tasklist.filter( task => task.title.toLowerCase() === title.toLowerCase() );

}


const tasks2 = tasks.filter( task => (! task.completed) )

console.log(searchTask(tasks2, 3));
console.log( getTaskTitles(tasks) );
console.log( searchTaskbyTitle(tasks, "learn javascript") );