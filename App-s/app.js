const app = require('http');
const fs = require('fs');

function loadPage(filename, res) {
    fs.readFile(filename,"utf-8",(err,data) =>{
        if(err){
            fs.readFile("Error...!");
            return res.end();
        }
        console.log("File..",filename);
        res.write(data);
        res.end();
    });
}
const server = app.createServer((req,res)=>{
    if(req.url == "/home" || req.url == "/"){
        loadPage("home.html",res);
    }
    else if(req.url == "/about"){
        loadPage("about.html",res);
    }
    else if(req.url == "/contact"){
        loadPage("contact.html",res);
    }
    else{
        res.end("404 Page Not Found...!");
    }
});
server.listen(3000,(err)=>{
    console.log("Server is starting ...");
    if(!err){
        console.log("Server started successfully");
    }
})