const fs = require('fs')

fs.watch('watchme.txt', (eventType, filename)=>{
    console.log(eventType, filename)
})