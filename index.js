const express = require("express")
const app = express()
const port = 5000

app.get("/", (req, res) => {
    res.send("this is my second bak tak lag derver💞")
})

app.listen(port, () => {
    console.log(`server is runing on port ${port}`);
    
})