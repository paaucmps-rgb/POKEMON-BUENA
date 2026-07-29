const inputPokemon = document.getElementById('pokemon-input');
const btnBuscar = document.getElementById('search-btn');
const contenedorResultado = document.getElementById('result');

btnBuscar.addEventListener('click', buscarPokemon);

inputPokemon.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        buscarPokemon();
    }
});

async function buscarPokemon() {
    const nombrePokemon = inputPokemon.value.trim().toLowerCase();
    contenedorResultado.innerHTML = '';

    if (nombrePokemon === '') {
        contenedorResultado.innerHTML = '<p class="error">Por favor, escribe el nombre de un Pokémon.</p>';
        return;
    }

    const url = `https://pokeapi.co/api/v2/pokemon/${nombrePokemon}`;

    try {
        const respuesta = await fetch(url);

        if (!respuesta.ok) {
            throw new Error('Pokémon no encontrado');
        }

        const data = await respuesta.json();
        mostrarPokemon(data);

    } catch (error) {
        contenedorResultado.innerHTML = `
            <p class="error">❌ No se ha encontrado el Pokémon "<strong>${nombrePokemon}</strong>".</p>
        `;
    }
}

function mostrarPokemon(data) {
    const nombre = data.name.toUpperCase();
    const imagen = data.sprites.front_default;
    const tipos = data.types.map(t => t.type.name);
    const peso = data.weight / 10;
    const altura = data.height / 10;

    const tipoPrincipal = tipos[0];
    const colorTipo = obtenerColorTipo(tipoPrincipal);

    contenedorResultado.innerHTML = `
        <div class="card" style="border-top: 8px solid ${colorTipo};">
            <h2>${nombre}</h2>
            <img src="${imagen}" alt="${nombre}" class="pokemon-img">
           
            <div class="tipos">
                ${tipos.map(t => `<span class="badge" style="background-color: ${obtenerColorTipo(t)}">${t}</span>`).join('')}
            </div>

            <div class="datos-extra">
                <p><strong>Altura:</strong> ${altura} m | <strong>Peso:</strong> ${peso} kg</p>
            </div>
        </div>
    `;
}

function obtenerColorTipo(tipo) {
    const colores = {
        fire: '#e53e3e', water: '#3182ce', grass: '#38a169', electric: '#d69e2e',
        psychic: '#d69e2e', ice: '#319795', dragon: '#6b46c1', dark: '#2d3748',
        fairy: '#d69e2e', normal: '#a0aec0', fighting: '#dd6b20', flying: '#63b3ed',
        poison: '#805ad5', ground: '#dd6b20', rock: '#718096', bug: '#68d391',
        ghost: '#4a5568', steel: '#cbd5e0'
    };
    return colores[tipo] || '#a0aec0';
}