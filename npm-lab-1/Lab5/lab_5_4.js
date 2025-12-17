const url = require("url")
const myURL = "https://github.com?name=Warrior69-ops&age=19"

const parsedURL = new URL(myURL);

console.log(`Protocol name : ${parsedURL.protocol}`)
console.log(`Host name : ${parsedURL.hostname}`)
console.log(`Path name : ${parsedURL.pathname}`)

console.log("Query Param : ")
parsedURL.searchParams.forEach(((value, key)=>{
    console.log(`Key ${key} : value ${value}`)
}))