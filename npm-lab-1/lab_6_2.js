const fs = require("fs")
try {
    const data = fs.readFileSync('hell.txt','utf-8')
    console.log(data)
} catch (error) {
    console.log(error)
}
