const playlistsModel = require("../models/playlists-model");

module.exports = {
  // GET /playlists
  index: (req, res) => {
    try {
      const playlists = playlistsModel.getAllPlaylists();
      res.status(200).json(playlists);
    } catch (err) {
      console.error(`Erro na controller: ${err.message} `);
      res.status(500).json({
        error: "Erro interno na requisição",
      });
    }
  },
  //GET /playslists/:id
  show: (req, res) => {
    try {
      const { id } = req.params;
      const playlist = playlistsModel.getUniquePlaylist(id);

      if (!playlist) {
        res.status(200).json({ message: "Playlist not found!" });
      }

      return res.status(200).json(playlist);
    } catch (err) {
      console.error("Erro no controller: ", error.message);
      return res.status(500).json({ error: `Internal server error` });
    }
  },

  //POST /playlists
  create: (req, res) => {
    const { playlistName, tags, musics } = req.body;
    if (!playlistName || !tags || !musics) {
      return res.status(400).json({ erro: "Campos obrigatórios faltando." });
    }

    const newPlaylist = playlistsModel.createNewPlaylist({
      playlistName,
      tags,
      musics,
    });

    return res.status(201).json({
      message: "Playlist criada com sucesso!",
      data: newPlaylist,
    });
  },

  //UPDATE /playlists/:id
  edit: (req, res) => {
    const { playlistName, tags } = req.body;
    const { id } = req.params;
    if (!playlistName || !tags) {
      return res.status(400).json({ erro: "Campos obrigatórios faltando." });
    }

    const newPlaylist = playlistsModel.updatePlaylist(id, {
      playlistName,
      tags,
    });

    return res.status(200).json({
      message: "Playlist editada com sucesso!",
      data: newPlaylist,
    });
  },

  //DELETE /playlists/:id
  remove: (req, res) => {
    const { id } = req.params;
    playlistsModel.removePlaylist(id);
    return res.status(200).json({
      message: "Playlist removida com sucesso!",
    });
  },

  //POST /playlists/:playlistId/musics
  addMusic: (req, res) => {
    try {
      const { playlistId } = req.params;
      const { title, year, artist, album } = req.body;

      if (!title || !year || !artist || !album) {
        return res.status(400).json({ erro: "Campos obrigatórios da música faltando." });
      }

      const playlist = playlistsModel.getUniquePlaylist(playlistId);
      if (!playlist) {
        return res.status(404).json({ error: "Playlist não encontrada." });
      }

      const newMusic = playlistsModel.createNewMusic({ title, year, artist, album }, playlistId);

      return res.status(201).json({
        message: "Música adicionada com sucesso!",
        data: newMusic,
      });
    } catch (err) {
      console.error(`Erro na controller ao adicionar música: ${err.message}`);
      return res.status(500).json({
        error: "Erro interno na requisição",
      });
    }
  },

  //DELETE /playlists/:playlistId/musics/:musicId
  removeMusic: (req, res) => {
    try {
      const { playlistId, musicId } = req.params;

      const playlist = playlistsModel.getUniquePlaylist(playlistId);
      if (!playlist) {
        return res.status(404).json({ error: "Playlist não encontrada." });
      }

      const result = playlistsModel.removeMusic(playlistId, musicId);
      if (result === false) {
        return res.status(404).json({ error: "Música não encontrada na playlist." });
      }

      return res.status(200).json({
        message: "Música removida com sucesso!",
      });
    } catch (err) {
      console.error(`Erro na controller ao remover música: ${err.message}`);
      return res.status(500).json({
        error: "Erro interno na requisição",
      });
    }
  },
};
