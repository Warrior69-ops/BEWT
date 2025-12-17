const http = require('http')
const fs = require('fs')
const vedServer = http.createServer((req, res) => {
    if (req.url === '/') {
        fs.readFile('home.txt', 'utf8', (err, data) => {
            res.end(data)
        })
    }
    else if (req.url === '/about') {
        fs.readFile('about.txt', 'utf8', (err, data) => {
            res.end(data)
        })
    }
    else if (req.url === '/contact') {
        fs.readFile('contact.txt', 'utf8', (err, data) => {
            res.end(data)
        })
    }
    else if (req.url === '/service') {
        fs.readFile('service.txt', 'utf8', (err, data) => {
            res.end(data)
        })
    }
    else if (req.url === '/help') {
        fs.readFile('help.txt', 'utf8', (err, data) => {
            res.end(data)
        })
    }
    else {
        res.end('404 Page Not Found')
    }
    console.log("new req");
})

vedServer.listen(3000, () => {
    console.log("server started")
})



