const express = require("express");
const process = require("process");
const playlistsController = require("./controllers/playlists-controller");
const router = require("./routes/playslists-routes");

const app = express();
app.use(express.json());
app.use(router);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor Rodando na porta ${PORT} ..`));
