// ============= VARIABLES =============

// Guardamos los personajes obtenidos de la API
let characters = [];

// Guardamos los personajes que se están mostrando actualmente
let currentResults = [];

// Cantidad de personajes por página
let charactersPerPage = window.innerWidth <= 768 ? 4 : 20;

// Página actual
let currentPage = 1;

// Guardamos la URL de la API
const apiUrl = "https://akabab.github.io/superhero-api/api/all.json";

// Obtenemos la sección donde vamos a mostrar los personajes
const resultsSection = document.getElementById("resultsSection");

// Obtenemos el contador de resultados
const resultsCount = document.getElementById("resultsCount");

// Obtenemos el campo de búsqueda
const searchInput = document.getElementById("searchInput");

// Obtenemos el botón de búsqueda
const searchButton = document.getElementById("searchButton");

// Obtenemos el selector de ordenamiento
const orderSelect = document.getElementById("orderSelect");

// Obtenemos los controles de la paginación
const previousButton = document.getElementById("previousButton");
const firstButton = document.getElementById("firstButton");
const nextButton = document.getElementById("nextButton");
const lastButton = document.getElementById("lastButton");
const pageInformation = document.getElementById("pageInformation");
const pageSelect = document.getElementById("pageSelect");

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

    // Mostramos la cantidad de resultados encontrados
    if (charactersToShow.length === 1) {
        resultsCount.textContent = "Se encontró 1 personaje.";
    } else {
        resultsCount.textContent = `Se encontraron ${charactersToShow.length} personajes.`;
    }

    // Calculamos qué personajes mostrar según la página actual
    const startIndex = (currentPage - 1) * charactersPerPage;
    const endIndex = startIndex + charactersPerPage;

    const paginatedCharacters = charactersToShow.slice(startIndex, endIndex);

    // Calculamos la cantidad total de páginas
    const totalPages = Math.ceil(

        charactersToShow.length / charactersPerPage
    );

    // Actualizamos las opciones del selector de páginas
    pageSelect.innerHTML = "";

    for (let page = 1; page <= totalPages; page++) {
        pageSelect.innerHTML += `
            <option value="${page}">
                ${page}
            </option>
        `;
    }

    pageSelect.value = currentPage;

    // Mostramos la página actual y el total de páginas
    pageInformation.textContent = `Página ${currentPage} de ${totalPages}`;

    // Habilitamos o deshabilitamos los botones según la página actual
    firstButton.disabled = currentPage <= 1 || totalPages === 0;
    previousButton.disabled = currentPage <= 1 || totalPages === 0;

    nextButton.disabled = currentPage >= totalPages || totalPages === 0;
    lastButton.disabled = currentPage >= totalPages || totalPages === 0;

    // Mostramos un mensaje si no encontramos personajes
    if (charactersToShow.length === 0) {
        resultsSection.innerHTML = `
            <p class="noResults">No se encontraron personajes con ese nombre.</p>
        `;
        
        return;
    }

    paginatedCharacters.forEach((character) => {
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

            <div class="detailGroup">
                <h3>Información personal</h3>

                <p><strong>Nombre real:</strong> ${character.biography.fullName || "Desconocido"}</p>

                <p><strong>Editorial:</strong> ${character.biography.publisher || "Desconocida"}</p>

                <p><strong>Lugar de nacimiento:</strong> ${character.biography.placeOfBirth || "Desconocido"}</p>
            </div>

            <div class="detailGroup">
                <h3>Habilidades</h3>

        <div class="statsGrid">

            <div class="statBar">
                <div
                    class="statFill"
                    style="width: ${character.powerstats.intelligence}%"
                ></div>

                <div class="statText">
                    <strong>Inteligencia</strong>
                    <span>${character.powerstats.intelligence}%</span>
                </div>
            </div>

            <div class="statBar">
                <div
                    class="statFill"
                    style="width: ${character.powerstats.strength}%"
                ></div>

                <div class="statText">
                    <strong>Fuerza</strong>
                    <span>${character.powerstats.strength}%</span>
                </div>
            </div>

            <div class="statBar">
                <div
                    class="statFill"
                    style="width: ${character.powerstats.speed}%"
                ></div>

                <div class="statText">
                    <strong>Velocidad</strong>
                    <span>${character.powerstats.speed}%</span>
                </div>
            </div>

        </div>
            </div>
        </div>
    `;

    characterModal.style.display = "flex";
};

// Obtenemos todos los personajes desde la API
const getCharacters = async () => {
    try {
        const response = await fetch(apiUrl);
        characters = await response.json();

        currentResults = [...characters];
        
        renderCharacters(currentResults);

        console.log(characters);
    } catch (error) {
        console.error("Error al obtener los personajes:", error);
    }
};

// Buscamos personajes según el nombre ingresado
const searchCharacters = () => {
    const searchText = searchInput.value.toLowerCase().trim();

    currentResults = characters.filter((character) =>
        character.name.toLowerCase().includes(searchText)
    );

    orderSelect.value = "default";

    currentPage = 1;

    renderCharacters(currentResults);

};

// Ordenamos los personajes según la opción seleccionada
const orderCharacters = () => {
    const selectedOrder = orderSelect.value;

    const orderedCharacters = [...currentResults];

    if (selectedOrder === "asc") {
        orderedCharacters.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    if (selectedOrder === "desc") {
        orderedCharacters.sort((a, b) =>
            b.name.localeCompare(a.name)
        );
    }

    renderCharacters(orderedCharacters);
};

// Avanzamos a la página siguiente
const goToNextPage = () => {
    const totalPages = Math.ceil(
        currentResults.length / charactersPerPage
    );

    if (currentPage < totalPages) {
        currentPage++;
        renderCharacters(currentResults);
    }
};

// Volvemos a la página anterior
const goToPreviousPage = () => {
    if (currentPage > 1) {
        currentPage--;
        renderCharacters(currentResults);
    }
};

// Volvemos a la primera página
const goToFirstPage = () => {
    currentPage = 1;
    renderCharacters(currentResults);
};

// Vamos a la última página
const goToLastPage = () => {
    currentPage = Math.ceil(
        currentResults.length / charactersPerPage
    );

    renderCharacters(currentResults);
};

// Vamos a la página seleccionada
const goToSelectedPage = () => {
    currentPage = Number(pageSelect.value);

    renderCharacters(currentResults);
};

// Ejecutamos la búsqueda al hacer clic en el botón
searchButton.addEventListener("click", searchCharacters);

// Ordenamos al cambiar la opción seleccionada
orderSelect.addEventListener("change", orderCharacters);

// Volvemos a la primera página
firstButton.addEventListener("click", goToFirstPage);

// Volvemos a la página anterior
previousButton.addEventListener("click", goToPreviousPage);

// Pasamos a la página siguiente
nextButton.addEventListener("click", goToNextPage);

// Vamos a la última página
lastButton.addEventListener("click", goToLastPage);

// Cambiamos a la página seleccionada
pageSelect.addEventListener("change", goToSelectedPage);

// Cerramos el modal al hacer clic en la X
closeModalButton.addEventListener("click", () => {
    characterModal.style.display = "none";
});

window.addEventListener("resize", () => {
    charactersPerPage = window.innerWidth <= 768 ? 4 : 20;
    currentPage = 1;
    renderCharacters(currentResults);
});

// Ejecutamos la función para obtener los personajes
getCharacters();