const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const PORT = 3000;
const { validateTask } =  require("./validation");

const data_path = path.join(__dirname, "data", "tasks.json");

app.use(express.json());

app.get("/" , (req,res) =>{
    res.send("HELLO BIG G");
})

app.get("/about", (req,res) =>{
    res.send("inside about api");
})

app.get("/health", (req,res) =>{
    res.json({status: "OK"});
})

app.get("/tasks" , async (req,res) =>{
    const data = await fs.promises.readFile(data_path, "utf-8" );

    const result = JSON.parse(data);
    res.status(200).json(result);
})

app.get("/tasks/:id", async (req, res)=>{
    const taskliststr = await fs.promises.readFile(data_path, "utf-8" );
    const tasklist = JSON.parse(taskliststr);
    const task = tasklist.find(t => t.id === Number(req.params.id));

    if (!task) {
        return res.status(404).json({
            error: "Task not found"
        });
    }

    res.status(200).json(task);
})

app.get( "/search" ,async (req,res) =>{
    const { title } = req.query;
    if(!title){
        return res.status(400).json({ error: 'Search query (title) is required' });
    }

    const taskliststr= await fs.promises.readFile(data_path, "utf-8");
    const tasklist = JSON.parse(taskliststr);

    const result = tasklist.filter( t => 
        t.title.toLowerCase().includes(
            title.trim().toLowerCase()
        )
     );

    res.status(200).json(result);

})

app.post("/task", async (req,res) =>{
    const taskliststr = await fs.promises.readFile(data_path, "utf-8");
    const tasklist = JSON.parse(taskliststr);

    let idcount = tasklist.length+1;

    const newtask = {...req.body, id:idcount++ };
    if(validateTask(newtask).valid){

        
        
        await fs.promises.writeFile(data_path, {...tasklist, newtask});

        res.status(201).json(
            {
                message: "Task Successfully created"
            }
        );

    }else{
        res.status(400).json(
            {
                message:validateTask(newtask).message
            }
        );
    }
})

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})