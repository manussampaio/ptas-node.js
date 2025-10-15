import express from "express";
import users from "./users.json" with {type:"json"};

const app = express();

app.use(express.json())

app.listen(3333, () => {
    console.log("O server está rodando na porta '3333'.")
})

app.get('/usuario', (req, res) => {
    return res.json(users)
})

app.post('/usuario', (req, res) => {
    const {nome, idade} = req.body;
    const novoUser = {nome, idade};
    users.push(novoUser);
    return res.send('Usuário cadastrado!')
})