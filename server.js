const express = require("express") 
const app=express();
const port = process.env.PORT || 3000;
app.use(express.static("frontend"));
app.use(express.json());
 var users = [
    {
        "id":1,
        "name": "John Doe",
        "gender": "Male",
        "image": "john.png"
      },
      {
        "id":2,
        "name": "Jane Doe",
        "gender": "Female",
        "image": "jane.png"
    }
]
app.get("/api/users",function(req,res){
  if(users.length==0){
    res.status(200).json({
      "message" : "0 users found"
    })
  }
  res.status(200).json(users);
});
var newId=3;
app.post("/api/users",function(req,res){
  var newUser = {
    "id" : newId++,
    "name" : req.body.name,
    "gender" : req.body.gender,
    "image" : req.body.image
  }
  users.push(newUser);
  return res.status(201).json({
    "message" : "Users Created Succesfully",
    newUser
  })
});
function findIndex(id){
    for(var i=0;i<users.length;i++){
        if(users[i].id==id){
            return i;
        }
    }
    return -1;
}

app.patch("/api/users/:id",function(req,res){
      var id=Number(req.params.id);
      var index = findIndex(id);
      if(index==-1){
         return res.status(404).json({
            "message":"user not found"
         });
      }
      if(req.body.name){
         users[index].name=req.body.name;
      }
      if(req.body.gender){
         users[index].gender=req.body.gender;
      }
      if(req.body.image){
         users[index].image=req.body.image;
      }
      return res.status(200).json({
         "message":"Updated values"
      });
   })

app.delete("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index==-1){
        res.status(400,json({"message":"user not found"}));
    }
    users.splice(index,id);
  return res.status(200).json({
    "message":"User deleted"
  });
})

app.get("/api/users/randomuser",function(req,res){
  var randomIndex = Math.floor(Math.random() * users.length);
  return res.status(200).json(users[randomIndex]);
});

app.get("/api/users/:id",function(req,res){
    var id =Number(req.params.id);
    var index =findIndex(id);
    if(index==-1){
        res.status(400).json({"message":"user not found"});
    }
    return res.status(200).json(users[index]);
})

 app.listen(port, function(){
    console.log("server is running on : http://localhost:" + port);
 })