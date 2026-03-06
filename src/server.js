//libs
require("dotenv").config();
const express = require("express");
const app = express();

//validacoes
function emailValidation(email) {
  const REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return REGEX.test(email);
}
function telValidation(tel) {
  const REGEX = /^[0-9]{10,11}$/;
  return REGEX.test(tel); // checks if is a number
}

//middlewares

function validadeRegister(req, res, next) {
  if (!req.body) {
    return res.status(400).json({ error: "Body obrigatorio!" });
  }

  const { name, email, tel, message } = req.body;

  if (!name || name.length < 3) {
    return res.status(400).json({ error: "Nome Obrigatorio e ter pelo menos 3 caracteres" });
  }

  if (!email || !emailValidation(email)) {
    return res.status(400).json({ error: "Email è obrigatorio e deve ser valido!" });
  }

  if (!tel || !telValidation(tel)) {
    return res.status(400).json({ error: "Telefone obrigatorio é deve ser valido!" });
  }

  if (message && message.length > 500) {
    return res.status(400).json({ error: "Menssagem deve conter no maximo 500 caracteres" });
  }

  next();
}

//db
const db = [];
let firstId = 1;

//api
app.use(express.json());
app.get("/", (req, res) => {
  res.redirect("/register");
});
app.get("/register", (req, res) => {
  res.status(200).json(db);
});

app.post("/register", validadeRegister, (req, res) => {
  const { name, email, tel, message } = req.body;

  const newRegister = {
    id: firstId++,
    name,
    email,
    tel,
    message: message || null,
  };

  db.push(newRegister);

  res.status(201).json({ message: "Registro criado com sucesso" });
});

//listen api
app.listen(process.env.PORT, console.log(`Servidor rodando na parta ${process.env.PORT}`));
