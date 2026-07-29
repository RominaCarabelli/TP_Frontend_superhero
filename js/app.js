// ============= VARIABLES =============

// Guardamos los personajes obtenidos de la API
let characters = [];

// Guardamos la URL de la API
const apiUrl = "https://akabab.github.io/superhero-api/api/all.json";

// Obtenemos la sección donde vamos a mostrar los personajes
const resultsSection = document.getElementById("resultsSection");

// Obtenemos el campo de búsqueda
const searchInput = document.getElementById("searchInput");

// Obtenemos el botón de búsqueda
const searchButton = document.getElementById("searchButton");

// Obtenemos el modal del personaje
const characterModal = document.getElementById("characterModal");

// Obtenemos el espacio donde mostraremos la información
const modalInformation = document.getElementById("modalInformation");

// Obtenemos el botón para cerrar el modal
const closeModalButton = document.getElementById("closeModal");

// ============= FUNCIONES =============

// Mostramos hasta 20 personajes en la página
const renderCharacters = (charactersToShow) => {

    // Limpiamos los resultados antes de mostrarlos nuevamente
    resultsSection.innerHTML = "";

    // Mostramos un mensaje si no encontramos personajes
    if (charactersToShow.length === 0) {
        resultsSection.innerHTML = `
            <p class="noResults">No se encontraron personajes con ese nombre.</p>
        `;
        
        return;
    }

    const firstCharacters = charactersToShow.slice(0, 20);

    firstCharacters.forEach((character) => {
        resultsSection.innerHTML += `
            <article class="characterCard" data-id="${character.id}">
                <img src="${character.images.md}" alt="${character.name}">
                <h2>${character.name}</h2>
                <p>${character.biography.publisher || "Editorial desconocida"}</p>
                <button class="detailButton">Ver detalle</button>
            </article>
        `;
    });

// Obtenemos todas las tarjetas creadas
const characterCards = document.querySelectorAll(".characterCard");

// Abrimos el modal al hacer clic en una tarjeta
characterCards.forEach((card) => {
    card.addEventListener("click", () => {
        const characterId = Number(card.dataset.id);

        const selectedCharacter = characters.find(
            (character) => character.id === characterId
        );

        showCharacterDetails(selectedCharacter);
    });
});
};

// Mostramos la información detallada del personaje
const showCharacterDetails = (character) => {
    modalInformation.innerHTML = `
        <img src="${character.images.md}" alt="${character.name}">

        <div class="characterDetails">
            <h2>${character.name}</h2>
            <p><strong>Nombre real:</strong> ${character.biography.fullName || "Desconocido"}</p>
            <p><strong>Editorial:</strong> ${character.biography.publisher || "Desconocida"}</p>
            <p><strong>Lugar de nacimiento:</strong> ${character.biography.placeOfBirth || "Desconocido"}</p>
            <p><strong>Inteligencia:</strong> ${character.powerstats.intelligence}</p>
            <p><strong>Fuerza:</strong> ${character.powerstats.strength}</p>
            <p><strong>Velocidad:</strong> ${character.powerstats.speed}</p>
        </div>
    `;

    characterModal.style.display = "flex";
};

// Obtenemos todos los personajes desde la API
const getCharacters = async () => {
    try {
        const response = await fetch(apiUrl);
        characters = await response.json();

        renderCharacters(characters);

        console.log(characters);
    } catch (error) {
        console.error("Error al obtener los personajes:", error);
    }
};

// Buscamos personajes según el nombre ingresado
const searchCharacters = () => {
    const searchText = searchInput.value.toLowerCase().trim();

    const filteredCharacters = characters.filter((character) =>
        character.name.toLowerCase().includes(searchText)
    );

    renderCharacters(filteredCharacters);
};

// Ejecutamos la búsqueda al hacer clic en el botón
searchButton.addEventListener("click", searchCharacters);

// Cerramos el modal al hacer clic en la X
closeModalButton.addEventListener("click", () => {
    characterModal.style.display = "none";
});

// Ejecutamos la función para obtener los personajes
getCharacters();