require("dotenv").config();

const express = require("express");
const cors = require("cors")

const app = express();
app.use(cors());

const PORT = process.env.PORT || 3000

app.get('/', (req, res)=>{
    res.send("servidor rodando localmente")
})


app.get('/info', (req,res)=>{
    res.json( {
        escola:     process.env.ESCOLA,
        curso:      process.env.CURSO,
        professor:  process.env.PROFESSOR,
        ambiente:   process.env.AMBIENTE
    })

})
app.get('/alunos', (req, res)=>{
    res.json(
        [
            {nome: "Joao"},
            {nome: "Maria"},
            {nome: "Pedro"}
        ]
    )
})








app.listen(PORT, ()=>{
    console.log(`rodando em http://localhost:${PORT}`)
})
