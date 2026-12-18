export default function make_Pokemon(
  name,
  height,
  weight
) {
  const pokemon = document.createElement("div");
  pokemon.classList.add("pokemon");
  const ueberschrift = `<h2>${name}</h2>`;
  const eigenschaften = `<details><summary>Stats des Pokémons</summary>Das Gewicht ist  ${weight} KG | Die grösse ist ${height} CM</details>`;
  pokemon.innerHTML = ueberschrift + eigenschaften;
  const Element = document.getElementById("app"); 
  Element.classList = "Pokemon"
  Element.appendChild(pokemon);
  console.log(name, height, weight);
 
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
        make_Pokemon(data.name, data.height, data.weight);
        
      })
      .catch((err) => {
        console.error("Fehler beim Laden:", err);
      });
  }

