const express = require ("express")
const app =express()

app.get("/",(req,res)=>{
    res.send("This is teh dashboard")
})
app.get("/home",(req,res)=>{
    res.send("This is home")
})
app.get("/about",(req,res)=>{
    res.send("This is aboutrtyuikljhghgfgvhbjtyuhjklkjuyftdrtfhjkl;kjifuegf8 ")
})


app.listen(4000,()=>{
    console.log("Happy backend")
})


// const hello =()=>{

// }

// function helloo(){

// }