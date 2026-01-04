const express = require("express");
const app = express();
const db = require("./db");
const User =require("./Model/User");
const Note  = require("./Model/Notes");
var cors = require("cors");
db();

app.use(express.json());
app.use(cors())

//Available Routes

// 1 For Authentication and Singup User Post - /api/auth/createUser and /login and /getuser Complete
app.use("/api/auth",require("./Routes/auth"));

app.use("/api/notes",require("./Routes/notes"));

app.get("/",(req,res)=>{
    res.send("Working")
})

app.listen(5000,()=>{
    console.log("Server Is Start at http://localhost:5000/");
    
});