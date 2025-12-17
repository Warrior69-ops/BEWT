const childProcess = require("child_process")

const data = process.cwd(); 
const c = childProcess.spawn("cmd.exe")
c.stderr.on('data', (data)=>{
    console.log("stderror")
})
c.stdout.on('data', (data)=>{
    console.log(`Current working directory : ${data}`)
})
c.on('data', (data)=>{
    console.log(`Current working directory : ${data}`)
})