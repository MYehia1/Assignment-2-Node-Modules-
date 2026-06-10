const path = require("node:path");

/* //1.
function getCurrentPathInfo(){
    return {file:__filename, dir:__dirname};
}
console.log(getCurrentPathInfo()); */

/* //2.
 function getFileName(filePath) {
  return path.basename(filePath);
}
console.log(getFileName('/user/files/report.pdf')); */

/*//3.
 function createPath(object) {
  return path.format(object);
}
console.log(createPath({ dir: "/folder", name: "app", ext: ".js" }));*/

/* //4.
function getFileExt(filePath) {
    return path.extname(filePath)
}
console.log(getFileExt("/docs/readme.md")); */

/* //5.
function getPathInfo(filePath) {
  const { name, ext }  = path.parse(filePath);
  return { name, ext };
}
console.log(getPathInfo("/home/app/main.js")); */

/* // 6.
function CheckIsAbsolute(filePath) {
  return path.isAbsolute(filePath)
}
console.log(CheckIsAbsolute('/home/user/file.txt')); */

/*7.
function createPath(...segments) {
    return path.join(...segments)
}
console.log(createPath("src","components", "App.js")); */

/* //8.
function createAbsolutePath(relativePath) {
  return path.resolve(relativePath);
}
console.log(createAbsolutePath('./index.js')); */

/* //9.
function joinPaths(...filePaths) {
    return path.join(...filePaths);
}
console.log(joinPaths('/folder1', 'folder2/file.txt')); */

/*//10.
const fs = require('node:fs')
const filePath = __dirname + '/file.txt'
function deleteFile(filePath){
    fs.unlink(filePath,(err)=>{
        if(err){
            console.error(`Error deleting file: ${err}`);
        }
        else{
            console.log(`The {path.basename(filePath)}`);
        }
    })
}
deleteFile(filePath) */

/* //11.
const fs = require("node:fs");
const pathFolder = __dirname + "/folder/folder2/folder3";
function createFolder(pathFolder) {
  try {
    fs.mkdirSync(pathFolder, { recursive: true });
    console.log("Success");
  } catch (err) {
    console.error(`Error creating folder: ${err}`);
  }
}
createFolder(pathFolder); */

/* //12.
const { EventEmitter } = require("node:events");
const event = new EventEmitter();
event.on('start',()=>{
  console.log("Welcome event triggered!");
})
event.emit('start'); */

/* //13.
const { EventEmitter } = require("node:events");
const event = new EventEmitter();
event.on('login',(username)=>{
  console.log(`User logged in: ${username}`);
})
event.emit('login','Ahmed') */

/* //14.
const fs = require("node:fs");
const filePath = __dirname + "/test.txt";
try {
  const data = fs.readFileSync(filePath, { encoding: "utf-8" });
  console.log(data);
} catch (error) {
  console.log(error);
} */

/* //15.
const fs = require("node:fs");
const filePath = __dirname + "/async.txt";
fs.writeFile(filePath,'Async save',(err)=>{
    if(err){
        console.error('Error');
    }
    else{
        console.log('File saved successfully');
    }
}) */

/* //16.
const fs = require("node:fs");
const filePath = __dirname + "/test.txt";
fs.exists(filePath, (exists) => {
  exists?console.log(true):console.log(false)
}) */

/* // 17.
const os = require("node:os");
function getSystemInfo() {
  return {
    Platform: os.platform(),
    Arch: os.arch(),
  };
}
console.log(getSystemInfo()); */
