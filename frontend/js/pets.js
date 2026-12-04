const petList = document.getElementById("petList");

let allPets = [];

// Load pets from backend
async function loadPets() {

    try {

        const response = await fetch("http://localhost:3000/api/pets");

        allPets = await response.json();

        displayPets(allPets);

    } catch (error) {

        petList.innerHTML = "<p>Unable to load pets.</p>";
        console.error("Error:", error);

    }

}

// Display pets
function displayPets(pets) {

    petList.innerHTML = "";

    if (pets.length === 0) {
        petList.innerHTML = "<p>No pets found.</p>";
        return;
    }

    pets.forEach(function(pet) {

        petList.innerHTML += `
            <div class="pet-card">

                <img src="${pet.image_url}" alt="${pet.name}">

                <h3>${pet.name}</h3>

                <p>Breed: ${pet.breed}</p>

                <p>Type: ${pet.type}</p>

                <p>Age: ${pet.age}</p>

                <a href="adoption.html?pet=${pet.id}" class="btn">
                    Adopt Now
                </a>

            </div>
        `;

    });

}

// Search pets by name or breed
function searchPets() {

    const searchText = document
        .getElementById("searchPet")
        .value.toLowerCase();

    const selectedType = document
        .getElementById("filterType")
        .value.toLowerCase();

    const filteredPets = allPets.filter(function(pet) {

        const matchesSearch =
            pet.name.toLowerCase().includes(searchText) ||
            pet.breed.toLowerCase().includes(searchText);

        const matchesType =
            selectedType === "" ||
            pet.type.toLowerCase() === selectedType;

        return matchesSearch && matchesType;

    });

    displayPets(filteredPets);

}

// Search when typing
document.getElementById("searchPet")
    .addEventListener("input", searchPets);

// Filter when selecting animal type
document.getElementById("filterType")
    .addEventListener("change", searchPets);

// Start
loadPets();