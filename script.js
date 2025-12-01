// script.js (FINAL VERSION TERBARU)

// Variabel untuk 7 Background
const backgroundImages = [
  "assets/images/cover1.jpg",
  "assets/images/cover2.jpg",
  "assets/images/cover3.jpg",
  "assets/images/cover4.jpg",
  "assets/images/cover5.jpg",
  "assets/images/cover6.jpg",
  "assets/images/cover7.jpg",
];

// 1. Definisikan Playlist dan Variabel Utama (Data Lirik Dihapus)
const playlist = [
  {
    name: "Terhubung",
    artist: "Yeshua Abraham",
    url: "https://res.cloudinary.com/dzf8k6xcp/video/upload/v1763807995/Yeshua-Abraham-Terhubung_krk78b.mp3",
    cover: "assets/images/cover1.jpg",
    bgImage: backgroundImages[0],
  },
  {
    name: "KAU MENGENAL HATIKU",
    artist: "Yeshua Abraham",
    url: "https://res.cloudinary.com/dzf8k6xcp/video/upload/v1763807992/KAU-MENGENAL-HATIKU_wa4orx.mp3",
    cover: "assets/images/cover2.jpg",
    bgImage: backgroundImages[1],
  },
  {
    name: "MengenalMu",
    artist: "Yeshua Abraham",
    url: "https://res.cloudinary.com/dzf8k6xcp/video/upload/v1763808000/MengenalMu-Yeshua-Abraham_m5xk7e.mp3",
    cover: "assets/images/cover5.jpg",
    bgImage: backgroundImages[2],
  },
  {
    name: "Saat Teduh: Yesusku Kau Terindah",
    artist: "Yeshua Abraham",
    url: "https://res.cloudinary.com/dzf8k6xcp/video/upload/v1763808023/Saat-Teduh-Yesusku-Kau-Terindah_zkf29l.mp3",
    cover: "assets/images/cover3.jpg",
    bgImage: backgroundImages[3],
  },
  {
    name: "Kumilik-Mu",
    artist: "JPCC-Worship",
    url: "https://res.cloudinary.com/dzf8k6xcp/video/upload/v1763807996/Kumilik-Mu-JPCC_qnlw9f.mp3",
    cover: "assets/images/cover5.jpg",
    bgImage: backgroundImages[4],
  },
];

// Variabel status pemutar
let currentSongIndex = 0;
let isPlaying = false;
const audio = new Audio();
audio.crossOrigin = "anonymous";

// 2. Ambil Elemen HTML yang Dibutuhkan
const playPauseBtn = document.querySelector(".play-pause-btn");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");
const songTitle = document.querySelector(".song-title");
const artistName = document.querySelector(".artist-name");
const progressBarTrack = document.querySelector(".progress-bar-track");
const progressBarFill = document.querySelector(".progress-bar-fill");
const timeCurrent = document.querySelector(".time-current");
const timeDuration = document.querySelector(".time-duration");
const playlistUl = document.querySelector(".song-list");
const coverImage = document.getElementById("cover-image");

// Variabel VIDEO VISUALIZER BARU
const videoVisualizer = document.getElementById("video-visualizer");

// Variabel baru untuk background dinamis
const playlistColumn = document.querySelector(".column.playlist");

// Fungsi utilitas untuk format waktu
function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
}

// --- FUNGSI BACKGROUND DINAMIS ---

function updateBackground(bgUrl) {
  if (bgUrl) {
    playlistColumn.style.backgroundImage = `url('${bgUrl}')`;
  } else {
    playlistColumn.style.backgroundImage = "none";
  }
}

// --- FUNGSI UTAMA PLAYER ---

// Fungsi untuk menandai lagu yang sedang diputar di daftar
function updatePlaylistHighlight() {
  document.querySelectorAll(".song-list li").forEach((li) => {
    li.classList.remove("playing");
  });
  const playingLi = document.querySelector(
    `[data-index="${currentSongIndex}"]`
  );
  if (playingLi) {
    playingLi.classList.add("playing");
  }
}

// Fungsi untuk memuat dan menampilkan detail lagu
function loadSong(index) {
  const song = playlist[index];
  audio.src = song.url;
  songTitle.textContent = song.name;
  artistName.textContent = song.artist;

  // Set cover image dan tambahkan error handling
  coverImage.src = song.cover;
  coverImage.alt = `Album cover for ${song.name}`;

  // Jika gambar cover gagal dimuat, gunakan warna placeholder
  coverImage.onerror = () => {
    coverImage.src = "";
    coverImage.style.backgroundColor = "#3f2a68";
    coverImage.alt = "Cover tidak ditemukan";
  };

  // UPDATE BACKGROUND DINAMIS
  updateBackground(song.bgImage);

  // Reset visual
  progressBarFill.style.width = "0%";
  timeCurrent.textContent = "0:00";
  timeDuration.textContent = "0:00";

  updatePlaylistHighlight();

  if (isPlaying) {
    audio.play().catch((error) => {
      console.error("Autoplay diblokir oleh browser.", error);
    });
    playPauseBtn.classList.add("playing");
  } else {
    playPauseBtn.classList.remove("playing");
  }
}

// Fungsi Play/Pause yang sudah diperbarui untuk mengontrol Video
function playPauseSong() {
  if (isPlaying) {
    audio.pause();
    videoVisualizer.pause();

    playPauseBtn.classList.remove("playing");
    isPlaying = false;
  } else {
    if (
      audio.readyState === 0 ||
      audio.currentSrc !== playlist[currentSongIndex].url
    ) {
      loadSong(currentSongIndex);
    }

    audio
      .play()
      .then(() => {
        playPauseBtn.classList.add("playing");
        isPlaying = true;

        videoVisualizer.play();
      })
      .catch((error) => {
        console.error("Gagal memutar audio:", error);
        alert(
          "❌ Gagal memutar audio. Pastikan URL lagu valid dan Anda menjalankan proyek ini menggunakan Live Server!"
        );

        playPauseBtn.classList.remove("playing");
        isPlaying = false;
      });
  }
}

// Fungsi Navigasi
function nextSong() {
  currentSongIndex = (currentSongIndex + 1) % playlist.length;
  loadSong(currentSongIndex);
}

function prevSong() {
  currentSongIndex = (currentSongIndex - 1 + playlist.length) % playlist.length;
  loadSong(currentSongIndex);
}

// Mengisi daftar lagu di Kolom 2
function renderPlaylist() {
  playlist.forEach((song, index) => {
    const li = document.createElement("li");
    li.textContent = `${index + 1}. ${song.name} - ${song.artist}`;
    li.setAttribute("data-index", index);

    li.addEventListener("click", () => {
      const wasPlaying = isPlaying;
      currentSongIndex = index;
      loadSong(currentSongIndex);

      if (wasPlaying || !isPlaying) {
        playPauseSong();
      }
    });

    playlistUl.appendChild(li);
  });
}

// --- Event Listeners Audio & Kontrol ---

audio.addEventListener("timeupdate", () => {
  const { currentTime, duration } = audio;
  if (duration) {
    const progressPercent = (currentTime / duration) * 100;
    progressBarFill.style.width = `${progressPercent}%`;
    timeCurrent.textContent = formatTime(currentTime);
  }
});

audio.addEventListener("loadedmetadata", () => {
  timeDuration.textContent = formatTime(audio.duration);
});

audio.addEventListener("ended", nextSong);

progressBarTrack.addEventListener("click", (e) => {
  const totalWidth = progressBarTrack.offsetWidth;
  const clickX = e.offsetX;
  const seekTime = (clickX / totalWidth) * audio.duration;

  if (audio.readyState >= 2) {
    audio.currentTime = seekTime;
  }
});

playPauseBtn.addEventListener("click", playPauseSong);
nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

// 4. Inisialisasi Aplikasi
document.addEventListener("DOMContentLoaded", () => {
  renderPlaylist();
  loadSong(currentSongIndex);

  // INISIALISASI ANIMASI GSAP TATA LETAK
  if (typeof gsap !== "undefined") {
    gsap.set(".now-playing, .playlist", { y: 50, opacity: 0 });
    gsap
      .timeline()
      .to(
        ".now-playing",
        { duration: 1.2, y: 0, opacity: 1, ease: "power2.out" },
        0
      )
      .to(
        ".playlist",
        { duration: 1.2, y: 0, opacity: 1, ease: "power2.out" },
        0.2
      );
  }
});
