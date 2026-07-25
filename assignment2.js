//q1
const path = require("node:path");
console.log(__dirname);
console.log(__filename);

//q2

console.log(path.basename("/user/files/report.pdf"));

//q3
const obj ={
dir:"/folder",
name:"app",
ext:".js"
};
console.log(path.format(obj));

//q4
console.log(path.extname("/docs/readme.md"));

//q5
const file = path.parse("/home/app/main.js");
console.log({
name: file.name,
ext: file.ext
});

//q6
console.log(path.isAbsolute("/home/user/file.txt"));

//q7
console.log(path.join("src","components","app.js"));

//q8
console.log(path.resolve("./index.js"));

//q9
console.log(path.join("/folder1","folder2/file.txt"));

//q10
const fs = require("node:fs");
fs.unlink("file.txt" , (error) => {
    if (error) {
        console.log(error);
    } else {
        console.log("the file.txt is deleted");
    }
});

//q11
fs.mkdirSync("newFolder2");
console.log("Success");


//q12
const EventEmitter = require("node:events");
const event = new EventEmitter();
event.on("start", () => {
    console.log("Welcome event triggered!");
    });
event.emit("start");

//q13
event.on("login", (username) => {
    console.log("user logged in:", username);
});
event.emit("login", "Ahmed");

//q14
const data = fs.readFileSync("notes.txt", "utf8");
console.log(data);

//q15
fs.writeFile("async.txt", "Async save", (error) => {
    if (error) {
        console.log(error);
        } else {
            console.log("file saved successfuly");
        }
});

//q16
console.log(fs.existsSync("notes.txt"));

//q17
const os = require("node:os");
console.log({
    platform: os.platform(),
    Arch: os.arch()
});

//q18
const stream = fs.createReadStream(",big,txt", "utf8");
stream.on("data", (chunk) => {
    console.log(chunk);
});

//q19
const readStream = fs.createReadStream("source.txt", "utf8");
const writeStream = fs.createWriteStream("dest.txt");
readStream.pipe(writeStream);
console.log("file copied using stream");

//20
const zlib = require("zlib");
const { pipeline } = require("stream");

const readStream2 = fs.createReadStream("./data.txt");
const gzip = zlib.createGzip();
const writeStream2 = fs.createWriteStream("./data.txt.gz");
pipeline(
    readStream2,
    gzip,
    writeStream2,
    (err) => {
        if (err) {
            console.log("Error:", err);
        } else {
            console.log("File compressed successfully.");
        }
    }
);
