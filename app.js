/*
function saludar (){
console.log("Soda Stereo Ecos")
}


function darkMode(){
    console.log("SE ACTIVO EL DARK MODE")
    document.body.classList.toggle("dark")
}
function cambio(){
    console.log("cambio activo")
    document.getElementById("titulo").innerHTML= "cambio"
}
    */



function verPokemon() {
  fetch("https://pokeapi.co/api/v2/pokemon/1")
    .then(res => res.json())
    .then(datos => {
      document.getElementById("resultado").innerHTML = `
        <h2>${datos.name}</h2>
        <img src="${datos.sprites.front_default}" />
        <p>Altura: ${datos.height} ft</p>
        <p>Peso: ${datos.weight} kg</p>
      `;
    });
}
