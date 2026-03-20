// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Letras de "Te mando flores" sincronizadas por tiempo en segundos
var lyricsData = [
  { text: "Te mando flores",              time: 2   },
  { text: "Porque te quiero",             time: 7   },
  { text: "Flores amarillas",             time: 12  },
  { text: "Para ti que eres mi cielo",    time: 17  },
  { text: "Te mando flores",              time: 22  },
  { text: "Con todo mi amor",             time: 27  },
  { text: "Para que sepas",               time: 32  },
  { text: "Que eres lo mejor",            time: 37  },
  { text: "Que me ha pasado",             time: 42  },
  { text: "En esta vida",                 time: 47  },
  { text: "Te mando flores",              time: 52  },
  { text: "Mi amor, mi vida",             time: 57  },
  { text: "Cada pétalo",                  time: 62  },
  { text: "Guarda un te quiero",          time: 67  },
  { text: "En cada hoja",                 time: 72  },
  { text: "Va un pensamiento",            time: 77  },
  { text: "De que sin ti",                time: 82  },
  { text: "No puedo vivir",               time: 87  },
  { text: "Te mando flores",              time: 92  },
  { text: "Porque te quiero",             time: 97  },
  { text: "Flores amarillas",             time: 102 },
  { text: "Para ti que eres mi cielo",    time: 107 },
  { text: "Te mando flores",              time: 112 },
  { text: "Con todo mi amor",             time: 117 },
  { text: "Para que sepas",               time: 122 },
  { text: "Que eres lo mejor",            time: 127 },
  { text: "Que me ha pasado 💛",          time: 132 },
  { text: "En esta vida",                 time: 137 },
  { text: "Te mando flores",              time: 142 },
  { text: "Mi amor, mi vida",             time: 147 },
  { text: "Flores amarillas para ti",     time: 152 },
  { text: "Que eres mi cielo",            time: 157 },
  { text: "Te mando flores",              time: 162 },
  { text: "Con todo mi amor",             time: 167 },
  { text: "Para que sepas",               time: 172 },
  { text: "Que eres lo mejor 💛",         time: 177 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    var fadeInDuration = 0.1;
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards";
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000);
}

setTimeout(ocultarTitulo, 216000);
