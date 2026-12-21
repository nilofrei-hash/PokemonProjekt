export default function make_Pokemon(name, height, weight, Bild) {
  const Seite = document.getElementById("app");
  

  const Pokemon = document.createElement("div");
  Pokemon.classList = "Pokemon";
  Seite.classList = "Raster"


  const Titel = document.createElement("h3");
  Titel.textContent = name;

  const Foto = document.createElement("img");
  Foto.src = Bild;
  Foto.alt = name;

  const Pokemon_Infos = document.createElement("details");
  const Zusammenfassung = document.createElement("summary");
  Zusammenfassung.textContent = "Infos";

  const DetailsText = document.createElement("p");
  DetailsText.textContent = `Gewicht: ${weight} | Grösse: ${height}`;

  Pokemon_Infos.append(Zusammenfassung, DetailsText);
  Pokemon.append(Titel, Foto, Pokemon_Infos);
  Seite.appendChild(Pokemon);
}


























function promiseHelper(id, resolve, reject) {
  fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
    .then((response) => {
      if (!response.ok) {
        reject(new Error(`HTTP-Fehler: ${response.status}`));
        return;
      }
      return response;
    })
    .then((data) => {
      if (data) {
        resolve(data.json());
      }
    })
    .catch((error) => {
      reject(error);
    });
  

}



function pokemonApi(ID) {
  return new Promise((resolve, reject) => {
    promiseHelper(ID, resolve, reject);
  });
}




for (let i = 1; i <= 20; i++) {
  
    pokemonApi(i)
      .then((data) => {
        make_Pokemon(data.name, data.height, data.weight, data.sprites.back_shiny);
        //console.log(data)
        
      })
      .catch((err) => {
        console.error("Fehler beim Laden:", err);
      });
  }

