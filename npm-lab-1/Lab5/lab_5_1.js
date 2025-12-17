const childProcess = require('child_process');
const { version } = require('os');

childProcess.exec("node --version",(error, stdout, stderr)=>{
    if(error){
        console.log("Error from error.");
    }
    if(stderr){
        console.log("Error from stderr.");
    }
    console.log(`Node Version : ${stdout}`)
})

childProcess.exec("python p1.py",(error, stdout, stderr)=>{
    if(error){
        console.log("Error from error.");
    }
    if(stderr){
        console.log("Error from stderr.");
    }
    console.log(`Python file : ${stdout}`)
})