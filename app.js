function jsonp(url) {
  return new Promise((resolve, reject) => {
    const callbackName = "jsonp_callback_" + Math.round(Math.random() * 100000);

    // Add callback name to URL
    const fullUrl = `${url}&callback=${callbackName}`;

    // Create the callback function
    window[callbackName] = function(data) {
      resolve(data);
      delete window[callbackName];
      script.remove();
    };

    // Create script tag
    const script = document.createElement("script");
    script.src = fullUrl;
    script.onerror = reject;
    document.body.appendChild(script);
  });
}


async function loadPopularMusic() {
  try {
    const data = await jsonp("https://api.deezer.com/chart?output=jsonp&limit=50");
    console.log("Deezer data:", data);
    
    loadData(data)
;
  } catch (err) {
    console.error("Error loading JSONP:", err);
  }
}

function createCard({ image, title, subtitle, link }) {
    let card = document.createElement("div");
    card.className = "card";

    let artistLink = document.createElement("a");
    artistLink.className = "artist-link";
    artistLink.href = link;

    let imgContainer = document.createElement("div");
    imgContainer.className = "img-container";

    let img = document.createElement("img");
    img.src = image;

    let descBox = document.createElement("div");
    descBox.className = "description";

    let titleEl = document.createElement("h2");
    titleEl.className = "artist-name";
    titleEl.innerText = title;
    if (title.length > 25) {
        titleEl.innerHTML = title.slice(0, 22) + "..."
    }

    let subtitleEl = document.createElement("div");
    subtitleEl.className = "description";
    subtitleEl.innerText = subtitle;
    if (subtitle.length > 25) {
        subtitleEl.innerHTML = subtitle.slice(0, 22) + "..."
    }

    let playButton = document.createElement("div");
    playButton.className = "play-button";
    playButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" height="48px" viewBox="0 -960 960 960" width="48px" fill="#000000"><path d="M320-200v-560l440 280-440 280Z"/></svg>`;
    


    let audioPlayer = document.createElement("audio")
    audioPlayer.src  = (data.song_preview ? data.song_preview : "https://cdnt-preview.dzcdn.net/api/1/1/4/2/4/0/4248b99b2d0450e4cb0e4c811e422d1b.mp3?hdnea=exp=1773776994~acl=/api/1/1/4/2/4/0/4248b99b2d0450e4cb0e4c811e422d1b.mp3*~data=user_id=0,application_id=42~hmac=e923162d026a2bd425651c08857894376ff34004de2e8fc0a5848eddc156c8dc")
    playButton.appendChild(audioPlayer)
    

    playButton.addEventListener("click", (e) => {
        e.preventDefault();   // stop the <a> navigation
        e.stopPropagation();  // don't bubble to the <a>
        audioPlayer.paused ? audioPlayer.play() : audioPlayer.pause();
    });



    descBox.appendChild(titleEl);
    descBox.appendChild(subtitleEl);
    descBox.appendChild(playButton);

    imgContainer.appendChild(img);

    artistLink.appendChild(imgContainer);
    artistLink.appendChild(descBox);

    card.appendChild(artistLink);

    return card;
}






function loadData(apiData){

    musicArray = apiData.artists.data
    let artists = document.getElementById("artists");
    musicArray.forEach(artist=> {
        data = { "image" : artist.picture_big, 
            "title": artist.name,
            "subtitle" : "Artist",
            "link" : "/"
            
        }
        let card = createCard(data)
        artists.appendChild(card)
    })


    musicArray = apiData.albums.data
    let albums = document.getElementById("albums");
    musicArray.forEach(album=> {
        data = { "image" : album.cover_big, 
            "title": album.title,
            "subtitle" : album.artist.name,
            "link" : "/"
        }
        let card = createCard(data)
        albums.appendChild(card)
    })


    musicArray = apiData.tracks.data
    let tracks = document.getElementById("songs");
    musicArray.forEach(track=> {
        data = { "image" : track.album.cover_big, 
            "title": track.title,
            "subtitle" : track.artist.name,
            "link" : "/",
            "song_preview" : track.preview
        }
        let card = createCard(data)
        tracks.appendChild(card)
    })



}



let data = loadPopularMusic();



const leftButton = document.getElementById("left-button");

function toggleLeftMenu(){
    body = document.getElementsByTagName("body")[0];
    body.classList.toggle('collapse-left') //adds or removes 'collapse-left'
    if (body.classList.contains("collapse-left")){
        leftButton.innerHTML = `<path d="M360-120v-720h80v720h-80Zm160-160v-400l200 200-200 200Z"/>`
    } else {
        leftButton.innerHTML = `<path d="M440-280v-400L240-480l200 200Zm80 160h80v-720h-80v720Z"/>`  
    }
}

leftButton.addEventListener("click", toggleLeftMenu)