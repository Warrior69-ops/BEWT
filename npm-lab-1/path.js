const { log } = require('console');
const path = require('path');
const os = require('os');

console.log(__dirname);
console.log(__filename);
console.log(path.basename(__filename));
console.log(path.extname(__filename));

console.log(path.join("users", "arjun", "documents", "project"));

console.log(path.normalize("//folder//subfolder////file.txt"));

console.log(path.isAbsolute("C:/Users/VED/OneDrive/Desktop/Sem 4/Back End Web Technology/Lab/npm-lab-1"))

console.log(path.relative('C:/Users/VED/OneDrive/Desktop/Sem 4/Back End Web Technology/Lab/npm-lab-1', 'C:/Users/VED/OneDrive/Desktop/Sem 4/DBMS-II/Lab'));

console.log(path.resolve('folder', 'subfolder', 'app.js'));

console.log(os.type());
console.log(os.version());
console.log(os.platform());
console.log(os.arch());

console.log(os.totalmem()/1073741824)
console.log(os.freemem()/1073741824)

// console.log(os.userInfo())

console.log(os.uptime()/86400)

// console.log(os.networkInterfaces());

const cores = os.cpus();
const count = cores.length
console.log("No. of Cores : "+count);



