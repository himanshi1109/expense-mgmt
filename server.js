const express = require('express')
const connectDB = require('./config/dbConfig')
require('dotenv').config()


const PORT = process.env.PORT || 5000
const app = express()


//DB CONNECTION
connectDB()

app.use(express.json())
app.use(express.urlencoded({extended : true}))


app.get("/", (req, res) => {
    res.json("WELCOME TO EXPENSE MANAGEMENT BY HIMANSHI KHATRI!❤️")
})

app.use("/api/expenses" , require("./routes/transactionRoutes") )







app.listen(PORT, () => {
    console.log(`SERVER IS RUNNING AT : ${PORT}`)
})


// app.post("/products", (req, res) => {
//     res.send("ALL PRODUCTS!")
// })

// app.get("/user", (req, res) => {
//     res.json({
//         name: "hello",
//         email: "hello@gmail.com"
//     })
// })

