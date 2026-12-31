import express from "express"

const server = express()

server.get("/",(req,res)=>{
    // res.end("Hey,This is express server")
    res.send("Hey,This is express server")
})

server.get("/users",(req,res)=>{
res.json({name:"Suraj" ,age:17})
})
server.listen(8000,()=>{
    console.log("Server is running on port",8000);
})