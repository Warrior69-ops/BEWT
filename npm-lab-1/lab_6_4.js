const fs = require('fs')

fs.appendFile('output.txt','\nappended hi',(err)=>{
    if(err){
        console.log(err)
    }
    else{
        console.log("Text is appended")
    }
})

try {
    fs.appendFileSync('output.txt','\nappended hi with sync')
    console.log("sync appended")
} catch (error) {
    console.log(error)
}