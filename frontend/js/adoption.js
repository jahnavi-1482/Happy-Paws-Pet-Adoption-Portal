const form = document.getElementById("adoptionForm");
const petDropdown = document.getElementById("pet");
const message = document.getElementById("message");

// Load pets from backend
async function loadPets() {

    try {

        const response = await fetch("http://localhost:3000/api/pets");
        const pets = await response.json();

        petDropdown.innerHTML = '<option value="">Choose a pet</option>';

        pets.forEach(function(pet) {

            petDropdown.innerHTML += `
                <option value="${pet.id}">
                    ${pet.name} - ${pet.breed}
                </option>
            `;

        });

        // Select pet if user came from Available Pets page
        const selectedPet = new URLSearchParams(window.location.search).get("pet");

        if (selectedPet) {
            petDropdown.value = selectedPet;
        }

    } catch (error) {

        petDropdown.innerHTML = '<option value="">Unable to load pets</option>';
        console.error("Error loading pets:", error);

    }

}

// Submit adoption application
form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const adoption = {

        full_name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        pet_id: Number(petDropdown.value),
        reason: document.getElementById("reason").value

    };

    try {

        const response = await fetch("http://localhost:3000/api/adoptions", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(adoption)

        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Unable to submit application.");
        }

        message.innerText =
            "Your adoption application has been submitted successfully! ❤️";

        form.reset();

    } catch (error) {

        message.innerText = "Error: " + error.message;
        console.error("Submission error:", error);

    }

});

// Run function
loadPets();