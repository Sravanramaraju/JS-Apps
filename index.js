// 1.Import express
const express=require("express");
// 2.Create app
const app=express();
// 3.Normal function instead of array function
function helloHandler(req,res){ 
    res.send("Hello World");
}
// 4.route
app.get('/',helloHandler)
// 5. Start server
app.listen(3000, function () {
    console.log("http://localhost:3000");
});