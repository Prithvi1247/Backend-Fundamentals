const path = require("path");

const datapath = path.join(__dirname,"data","tasks.json");
console.log(datapath);
const fs = require( "fs" )

const data = fs.readFileSync(datapath, "utf-8");

const jsondata = JSON.parse(data);

console.log(typeof jsondata)

const newtask= {
    id: 1,
    title: "Learn Node.js",
    completed: false
};
let id = 2;
jsondata.push(newtask);
jsondata.push({...newtask, id: id++});
jsondata.push({...newtask, id: id++});

console.log( jsondata)

const newdata= JSON.stringify(jsondata);
try{

    fs.writeFileSync("data/tasks.json", newdata);
}catch(err){
    console.log(err);
}
console.log(" Task added successfully!")
