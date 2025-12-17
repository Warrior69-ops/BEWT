const url = require("url")

const newURL = new URL("https://github.com")

newURL.pathname = "https://github.com"

newURL.searchParams.append("name","ved")
newURL.searchParams.append("age","19")

console.log(`Final URL : ${newURL.href}`)