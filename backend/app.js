// Dotenv
require("dotenv").config();
// express
const express= require("express");
const app =express();
// middleware json
app.use(express.json());
// Db CONNECTION
const db=require("./config/db");
db();


// simple logger
if (process.env.NODE_ENV==="dev"){
    app.use((req,res,next)=>{


console.log(`${req.method} ${req.originalUrl}`)
next();
    })
}
// test route 
app.get("/test",(req,res)=>{
    res.json({msg:"test route"})
});

// port 
const port =process.env.PORT||3000;


// run server
app.listen(port,()=>{

    console.log(`server is running in port ${port}`)
})