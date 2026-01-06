const express = require("express");
const app = express();

//custom middleware function 

app.use((req,res,next)=>{
    console.log("middleware executed");
    next();
})

app.get("/",(req,res)=>{
    res.send("welcome to express.js");
})

const PORT = 3000;
app.listen(PORT,()=>{
    console.log(`server running at http://localhost:${PORT}`);
})




