const fs = require('fs')

const v = fs.existsSync('config.json')

if(v){
    console.log("File Exists")
}
else{
    console.log("file does not exist")
}