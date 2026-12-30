import fs, { readdir, readFile } from "fs";
import express from "express";
import path from "path"

const app = express();
const PORT = 1247;

const datapath = path.join(import.meta.dirname, "data", "tasks.json");

async function readData (datapath){

    try{
        const result = await fs.promises.readFile(datapath, "utf-8");
        const jsonData = JSON.parse(result);
        console.log("Read Data File successfully! ")
        return jsonData;
    }catch(err){
        console.log(`Unable to read datafile due to error : ${err.message}`);
    }
}



function logger( req, res, next){
    console.log(`${req.method} ${req.url}`);

    next();
}

function authentication(req, res,next){
    
    const key = req.get("x-api-key");
    
    if(key !== "mysecret123") {
        return res.status(401).json({
            "message": "Unauthorized"
        });
    }
    // temporarily api key saved - usually in env 
    
    next();
}

app.use(express.json());
app.use(logger)
app.use("/admin" , authentication); //route-specific middleware:
// only on req.url == /admin
// app.use(authentication);

app.get("/", (req,res)=>{
    res.json(
        {Alive : "true"}
    );
})

app.get("/alltasks", async (req, res) => {
    const data = await readData(datapath);
    res.status(200).json(data);
})

app.post("/createTask", async (req, res) => {

    const title = req.body?.title;

    if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
            message: "A valid title is required"
        });
    }

    const newtitle = title.trim();

    let currdata = await readData(datapath);
    // let idcount = readData.length;
    let idcount = currdata.length > 0
                    ? Math.max(...currdata.map(task => task.id))
                    : 0;

    const newtask = { 
        id: idcount +1,
        completed: false,
        title: newtitle
    };
    currdata.push( newtask);

    await fs.promises.writeFile(datapath, JSON.stringify(currdata , null , 2));

    res.status(201).json({message: "Task Successfully created !"});
})

// PUT generally represents replacing the resource's editable representation. We preserve the ID because the client shouldn't be allowed to change a resource's identity.

app.put("/tasks/:id" , async (req, res) => {
    const id = Number(req.params.id);
    const {title, completed}= req.body;

    if(!id || id <0 ||  !Number.isInteger(id)){
        return res.status(400).json({
            message: "Invalid task ID"
        });
    }

    if(!title.trim() || typeof title !== "string" || typeof completed !== "boolean"){
        return res.status(400).json({
            message: "Valid title and completed status are required"
        });
    }

    try{
        let currdata = await readData(datapath);
        
        const dataIndex = currdata.findIndex(task => task.id === id);

        if(dataIndex === -1){
            return res.status(404).json({
                message: "Task not found"
            });
        }

        if(currdata[dataIndex].title.trim() != title.trim()){
            return res.status(404).json({
                message: "Task titles not matching"
            });
        }

        const newdata = {...currdata[dataIndex], completed : completed};
        currdata[dataIndex] = newdata;

        await fs.promises.writeFile(datapath, JSON.stringify(currdata, null ,2));

        return res.status(200).json({
            message: "Task replaced successfully",
            task: currdata[dataIndex]
        });

    } catch(err){
        return res.status(500).json({
            message: err.message
        });
    }

})

app.patch( "/tasks/:id" , async (req, res) =>{

    const id = Number(req.params.id);
    const {completed} = req.body;
    
    try{
        let currData = await readData(datapath);
        const dataIndex = currData.findIndex(task => task.id === id);
        if(dataIndex === -1 ){
            return res.status(404).json({
                message: "Task not found"
            });
        }
        const data = currData[dataIndex];

        const newdata = {...data, completed: completed};
        currData[dataIndex] = newdata;
        await fs.promises.writeFile(datapath, JSON.stringify(currData,null,2));

        return res.status(200).json({
            message: "Task updated successfully",
            task: currData[dataIndex]
        });

    }catch(err){
        res.status(500).json({
            message: err.message
        });
    }

})

app.delete("/tasks/:id" , async (req,res) =>{
    const id = Number(req.params.id);

    try{
        let currData = await readData(datapath);
        const dataIndex = currData.findIndex(t => t.id === id);

        if(dataIndex === -1 ){
            return res.status(404).json({
                message: "Task not found"
            });
        }

        let newarr= currData.filter(task => task.id !== id);

        await fs.promises.writeFile(datapath, JSON.stringify( newarr, null,2 ));

        return res.status(200).json({
            message: "Task Deleted successfully",
            
        });

    }catch(err){
        res.status(500).json({
            message: err.message
        });
    }
})

app.get("/admin" , async (req, res) =>{

    return res.json({
        "message": "admin Page"
    })

})

app.listen(PORT, () =>{
    console.log("App listening on port "+PORT);
})

