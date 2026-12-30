import fs, { readdir, readFile } from "fs";
import path from "path"


const datapath = path.join(import.meta.dirname,"..", "data", "tasks.json");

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

export const readTasks =  async () => {
    const data = await readData(datapath);

    return data;
}
