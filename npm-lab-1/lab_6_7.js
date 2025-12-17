const fs = require('fs')

fs.readdir('Lab5',(err,data)=>{
    if(err){
        console.log(err)
    }
    data.forEach(data=>{
        console.log(data.toString())
    })
})