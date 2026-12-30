import {readTasks} from "../services/task.js";

export async function getTasks(req, res, next){
    try{
        const data = await readTasks();

        return res.status(200).json(data);
    }catch(err){
        return next(err);
    }
}