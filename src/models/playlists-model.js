const categoryTags = ["Rock", "Pop", "Indie", "Mpb"];
const { nanoid } = require("nanoid");

const playlists = [
  {
    playlistId: "1",
    playlistName: "Clássicos do Rock",
    tags: ["Rock"],
    musics: [
      {
        musicId: "m1",
        title: "Bohemian Rhapsody",
        year: new Date("1975-10-31"),
        artist: "Queen",
        album: "A Night at the Opera",
      },
      {
        musicId: "m2",
        title: "Hotel California",
        year: new Date("1976-12-08"),
        artist: "Eagles",
        album: "Hotel California",
      },
    ],
  },
  {
    playlistId: "2",
    playlistName: "Madrugada Indie & Pop",
    tags: ["Indie", "Pop"],
    musics: [
      {
        musicId: "m3",
        title: "Do I Wanna Know?",
        year: new Date("2013-06-19"),
        artist: "Arctic Monkeys",
        album: "AM",
      },
      {
        musicId: "m3",
        title: "Blinding Lights",
        year: new Date("2019-11-29"),
        artist: "The Weeknd",
        album: "After Hours",
      },
    ],
  },
  {
    playlistId: "3",
    playlistName: "Nostalgia MPB",
    tags: ["Mpb"],
    musics: [
      {
        musicId: "m4",
        title: "Águas de Março",
        year: new Date("1972-03-01"),
        artist: "Elis Regina & Tom Jobim",
        album: "Elis & Tom",
      },
      {
        musicId: "m5",
        title: "Anunciação",
        year: new Date("1983-04-01"),
        artist: "Alceu Valença",
        album: "Anjo Avesso",
      },
    ],
  },
];

class PlaylistsModel {
  getAllPlaylists() {
    console.log(playlists);
    return playlists;
  }

  getUniquePlaylist(id) {
    return playlists.find((playlist) => playlist.playlistId === id);
  }

  createNewPlaylist(data) {
    const newMusics = data.musics.map((music) => {
      const { title, year, artist, album } = music;
      return { musicId: nanoid(6), title, year: new Date(year), artist, album };
    });

    const newPlaylist = {
      playlistId: nanoid(6),
      playlistName: data.playlistName,
      tags: data.tags,
      musics: data.musics.length === 0 ? data.musics : newMusics,
    };
    playlists.push(newPlaylist);
    return newPlaylist;
  }

  createNewMusic(data, playlistId) {
    const playlist = playlists.find(
      (playlist) => playlist.playlistId === playlistId,
    );

    const newMusic = {
      musicId: nanoid(6),
      title: data.title,
      year: new Date(data.year),
      artist: data.artist,
      album: data.album,
    };

    playlist.musics.push(newMusic);
    return newMusic;
  }

  updatePlaylist(id, data) {
    const foundPlaylist = playlists.findIndex((p) => p.playlistId === id);

    if (foundPlaylist !== -1 || !foundPlaylist) {
      playlists[foundPlaylist] = { ...playlists[foundPlaylist], ...data };
      return playlists[foundPlaylist];
    }
  }

  removePlaylist(playlistId) {
    const foundPlaylist = playlists.findIndex(
      (p) => p.playlistId === playlistId,
    );

    if (foundPlaylist !== -1 || !foundPlaylist) {
      playlists.splice(foundPlaylist, 1);
      return true;
    }
  }

  removeMusic(playlistId, musicId) {
    const playlist = playlists.find(
      (playlist) => playlist.playlistId === playlistId,
    );
    if (!playlist) return null;

    const foundMusicIndex = playlist.musics.findIndex(
      (music) => music.musicId === musicId,
    );

    if (foundMusicIndex === -1) {
      return false;
    }

    playlist.musics.splice(foundMusicIndex, 1);
    return true;
  }
}

module.exports = new PlaylistsModel();
