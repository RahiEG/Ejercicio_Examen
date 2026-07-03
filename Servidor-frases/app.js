import http from "http";
import fs from "fs";

import { nombre, obtenerMensajeMotivacional } from "./frases.js";

const mensaje = `${obtenerMensajeMotivacional()} - Generada por ${nombre}`;

fs.writeFileSync("./datos/frase.txt", mensaje);

const texto = fs.readFileSync("./datos/frase.txt", "utf8");

const server = http.createServer((req, res) => {

    res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8"
    });

    const html = `
<!DOCTYPE html>

<html>

<head>

<meta charset="UTF-8">

<title>Mensaje Diario</title>

<style>

body{
font-family:'Georgia', serif;
background-color:#fafafa;
display:flex;
justify-content:center;
align-items:center;
height:100vh;
margin:0;
}

blockquote{
background:#fff;
padding:30px;
border-left:10px solid #754ba2;
box-shadow:2px 2px 15px rgba(0,0,0,0.05);
font-size:1.5em;
max-width:500px;
}

</style>

</head>

<body>

<blockquote>
${texto}
</blockquote>

</body>

</html>
`;

    res.end(html);

});

server.listen(3002, () => {
    console.log("Servidor 2 activo en http://localhost:3002");
});