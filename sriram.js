
const songs = [
    {
        name: "Thalli Pogathey",
        movie: "Achcham Yenbadhu Madamaiyada",
        year: 2016,
        language: "Tamil"
    },
    {
        name: "Maruvaarthai",
        movie: "Enai Noki Paayum Thota",
        year: 2019,
        language: "Tamil"
    },
    {
        name: "Adiye",
        movie: "Bachelor",
        year: 2021,
        language: "Tamil"
    },
    {
        name: "Srivalli",
        movie: "Pushpa: The Rise",
        year: 2021,
        language: "Telugu"
    },
    {
        name: "Kannukkulle",
        movie: "Pattampoochi",
        year: 2022,
        language: "Tamil"
    },
    {
        name: "Kaadhal En Kaviye",
        movie: "Salmon 3D",
        year: 2023,
        language: "Tamil"
    }
];

const songList = document.getElementById("song-list");

function displaySongs() {
    let search = document.getElementById("search").value.toLowerCase();
    let language = document.getElementById("language").value;

    let filtered = songs.filter(song =>
        (song.name.toLowerCase().includes(search) ||
        song.movie.toLowerCase().includes(search)) &&
        (language === "all" || song.language === language)
    );

    songList.innerHTML = "";

    if (filtered.length === 0) {
        songList.innerHTML = "<p>No songs found.</p>";
        return;
    }

    filtered.forEach(song => {
        songList.innerHTML += `
            <div class="card">
                <h3>${song.name}</h3>
                <p>Movie: ${song.movie}</p>
                <p>Year: ${song.year}</p>
                <p>Language: ${song.language}</p>
            </div>
        `;
    });
}

document.getElementById("search")
    .addEventListener("input", displaySongs);

document.getElementById("language")
    .addEventListener("change", displaySongs);

document.getElementById("feedbackForm")
    .addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;

    document.getElementById("message").innerHTML =
        "Thank you " + name + "! Your feedback has been submitted.";

    this.reset();
});

displaySongs();
