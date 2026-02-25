const express = require('express')
const app = express()
const cors = require('cors')
const session = require('express-session')


//Configurações
require('dotenv').config()
app.use(express.json())
app.use(cors())
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false
}))




app.listen(process.env.PORTA, ()=>{
    console.log(`Servidor rodando na url http://localhost:${process.env.PORTA}`)
})