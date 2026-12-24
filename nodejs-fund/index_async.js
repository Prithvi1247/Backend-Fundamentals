const path = require("path");
const fs = require("fs");

const datapath = path.join(__dirname, "data", "tasks.json");

async function getTasks() {
    // Read tasks.json asynchronously

    const data = await fs.promises.readFile(datapath, "utf-8");

    // Parse JSON
    const JSON_data= JSON.parse(data);

    // Return tasks
    return JSON_data;
}

async function addTask(title) {
    // Get existing tasks
    let tasks = await getTasks();

    // Create a new task
    const newtask = {"id":69,"title":title,"completed":false}

    // Add it to the array
    tasks.push( newtask );

    // Write updated tasks to tasks.json
    await fs.promises.writeFile(datapath, JSON.stringify(tasks, null, 2) );

    // return result;
}

async function main() {
    // Add a task
    try{

        const adding = await addTask("this is the new task added asynch-ly");
        // Retrieve all tasks
        const result = await getTasks();
        // Print them
        console.log(result);
    }catch(err){
        console.log(err.message);
    }
}

main();