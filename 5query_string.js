const express = require("express");
const app = express();


//query string example 
app.get("/search",(req,res) => {
    res.send("search name:"+ req.query.name)
})






const PORT = 3000;
app.listen(PORT,()=>{
    console.log(`server running at http://localhost:${PORT}`);
})
