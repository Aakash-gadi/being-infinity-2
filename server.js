const express= require("express");
const app=express();
    const port =process.env.PORT || 3000;
    app.use(express.static("frontend"));
    console.log("I am in server.js")
    console.log("i am in earth");
    app.get("/api/users",function(req,res){
        res.status(200).json(users);
    });
    app.listen(port,function(){
        console.log("server is running on port : http://localhost:" +port);
    });


