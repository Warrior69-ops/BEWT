const fs = require("fs")

fs.readFile('hell.txt',(err,data)=>{
    if(err){
        console.log(err)
    }
    console.log(data.toString())
})