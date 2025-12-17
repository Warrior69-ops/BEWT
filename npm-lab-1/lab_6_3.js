const fs = require("fs")

fs.writeFile('output.txt','hiiiii',(err)=>{
    if(err){
        console.log(err)
    }
    else{
        console.log("file successfully written")
    }
})