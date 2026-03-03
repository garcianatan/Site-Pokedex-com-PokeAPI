
const btn = document.getElementById("btnEnviar");

btn.addEventListener("click", buscarPokemon);

async function buscarPokemon() {

  const input = document.getElementById("pokemonInput").value.toLowerCase();

  if (!input) {
    alert("Digite o nome ou número do Pokémon");
    return;
  }

  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${input}`);
    
    if (!response.ok) {
      throw new Error("Pokémon não encontrado");
    }

    const dados = await response.json();

    // Nome e número
    document.getElementById("pokemonNome").textContent = `${dados.name} #${dados.id}`;

    // Imagem animada
    const spriteAnimada =
    dados.sprites.versions["generation-v"]["black-white"].animated.front_default;

    // Se não existir animada, usa a normal
    document.getElementById("pokemonImg").src =
    spriteAnimada || dados.sprites.front_default;

    document.getElementById("ataque1").innerHTML =
      `<strong>ATAQUE 1: </strong> ${dados.abilities[0]?.ability?.name.toUpperCase() || "N/A"}`;

    document.getElementById("ataque2").innerHTML =
      `<strong>ATAQUE 2: </strong> ${dados.abilities[1]?.ability?.name.toUpperCase() || "N/A"}`;

  } catch (error) {
    alert("Pokémon não encontrado!");
  }
}