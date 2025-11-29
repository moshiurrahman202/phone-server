const express = require("express")
const phone = require("/phones.json")
const app = express()
const port = 5000

app.get("/", (req, res) => {
    res.send("this is my second derver💞")
})

app.get("/phone", (req, res) => {
    res.send(phone)
})
app.listen(port, () => {
    console.log(`server is runing on port ${port}`);
    
})