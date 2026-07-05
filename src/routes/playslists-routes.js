const express = require("express");
const router = express.Router();
const playlistsController = require("../controllers/playlists-controller");

router.get("/playlists", playlistsController.index);
router.get("/playlists/:id", playlistsController.show);
router.post("/playlists/", playlistsController.create);
router.put("/playlists/:id", playlistsController.edit);
router.delete("/playlists/:id", playlistsController.remove);

router.post("/playlists/:playlistId/musics", playlistsController.addMusic);
router.delete("/playlists/:playlistId/musics/:musicId", playlistsController.removeMusic);

module.exports = router;
