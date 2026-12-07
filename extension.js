// Mornye Extension - Autor: Diego Fernández
class DiegoMusicExtension {
  constructor() {
    this.id = "com.diegofernandez.ytmusic";
    this.name = "Diego Fernández YT Music";
    this.author = "Diego Fernández";
    this.baseUrl = "https://pipedapi.kavin.rocks";
  }

  async searchTracks(query, page = 1) {
    try {
      const res = await fetch(
        `${this.baseUrl}/search?q=${encodeURIComponent(query)}&filter=music_songs`
      );
      const data = await res.json();

      if (!data.items) return [];

      return data.items.map((item) => ({
        id: item.url.replace("/watch?v=", ""),
        title: item.title,
        artist: item.uploaderName || "Artista Desconocido",
        album: "YouTube Music",
        artworkUrl: item.thumbnail,
        durationMs: (item.duration || 0) * 1000
      }));
    } catch (err) {
      console.error("[Diego Fernández - Mornye] Error en búsqueda:", err);
      return [];
    }
  }

  async getTrackStream(trackId) {
    try {
      const res = await fetch(`${this.baseUrl}/streams/${trackId}`);
      const data = await res.json();

      if (!data.audioStreams || data.audioStreams.length === 0) {
        return null;
      }

      const sortedStreams = data.audioStreams.sort((a, b) => b.bitrate - a.bitrate);
      const best = sortedStreams[0];

      return {
        url: best.url,
        format: best.format || "M4A",
        bitrate: best.bitrate
      };
    } catch (err) {
      console.error("[Diego Fernández - Mornye] Error en stream:", err);
      return null;
    }
  }
}

globalThis.extension = new DiegoMusicExtension();
