
const API_BASE_URL = 'http://localhost:8080';

// GET all pets
async function getAllPets() {
    try {
        const response = await fetch(`${API_BASE_URL}/pets`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const pets = await response.json();
        console.log('All pets:', pets);
        return pets;
    } catch (error) {
        console.error('Error fetching all pets:', error);
        throw error;
    }
}

// GET pet by ID
async function getPetById(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/pets/${id}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const pet = await response.json();
        console.log('Pet by ID:', pet);
        return pet;
    } catch (error) {
        console.error(`Error fetching pet with ID ${id}:`, error);
        throw error;
    }
}

// GET pets by name (search with substring)
async function getPetsByName(searchKey) {
    try {
        const response = await fetch(`${API_BASE_URL}/pets/name?key=${encodeURIComponent(searchKey)}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const pets = await response.json();
        console.log('Pets by name search:', pets);
        return pets;
    } catch (error) {
        console.error(`Error searching pets by name with key "${searchKey}":`, error);
        throw error;
    }
}

// GET pets by species
async function getPetsBySpecies(species) {
    try {
        const response = await fetch(`${API_BASE_URL}/pets/species/${encodeURIComponent(species)}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const pets = await response.json();
        console.log('Pets by species:', pets);
        return pets;
    } catch (error) {
        console.error(`Error fetching pets by species "${species}":`, error);
        throw error;
    }
}

// GET senior pets
async function getSeniorPets(age = 7) {
    try {
        const response = await fetch(`${API_BASE_URL}/pets/senior?age=${age}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const pets = await response.json();
        console.log('Senior pets:', pets);
        return pets;
    } catch (error) {
        console.error(`Error fetching senior pets with age ${age}:`, error);
        throw error;
    }
}

// POST - Create new pet
async function createPet(petData) {
    try {
        const response = await fetch(`${API_BASE_URL}/pets`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(petData)
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        console.log('Pet created:', result);
        return result;
    } catch (error) {
        console.error('Error creating pet:', error);
        throw error;
    }
}

// PUT - Update existing pet
async function updatePet(petId, petData) {
    try {
        const response = await fetch(`${API_BASE_URL}/pets/${petId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(petData)
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        console.log('Pet updated:', result);
        return result;
    } catch (error) {
        console.error(`Error updating pet with ID ${petId}:`, error);
        throw error;
    }
}

// DELETE pet
async function deletePet(petId) {
    try {
        const response = await fetch(`${API_BASE_URL}/pets/${petId}`, {
            method: 'DELETE'
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        console.log('Pet deleted, remaining pets:', result);
        return result;
    } catch (error) {
        console.error(`Error deleting pet with ID ${petId}:`, error);
        throw error;
    }
}

// Utility function to display pets in HTML
function displayPets(pets, containerId) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.error(`Container with ID "${containerId}" not found`);
        return;
    }
    
    container.innerHTML = '';
    
    if (!pets || pets.length === 0) {
        container.innerHTML = '<p>No pets found.</p>';
        return;
    }
    
    pets.forEach(pet => {
        const petCard = createPetCard(pet);
        container.appendChild(petCard);
    });
}

// Create a pet card HTML element
function createPetCard(pet) {
    const petDiv = document.createElement('div');
    petDiv.className = 'animal-card';
    petDiv.innerHTML = `
        ${pet.imageUrl ? `<div class="pet-image-container"><img src="${pet.imageUrl}" alt="${pet.name}" class="pet-image"></div>` : ''}
        <h3>${pet.name}</h3>
        <p><strong>Species:</strong> ${pet.species || 'Unknown'}</p>
        <p><strong>Age:</strong> ${pet.age} year(s)</p>
        <p><strong>Description:</strong> ${pet.description || 'No description available'}</p>
        <div class="pet-actions">
            <button onclick="viewPetDetails(${pet.petId})" class="detailButton">View Details</button>
            <button onclick="editPet(${pet.petId})" class="editButton">Edit</button>
            <button onclick="deletePetWithConfirmation(${pet.petId})" class="deleteButton">Delete</button>
        </div>
    `;
    return petDiv;
}

// Function to view pet details
async function viewPetDetails(petId) {
    try {
        const pet = await getPetById(petId);
        // Store pet data for details page
        localStorage.setItem('selectedPet', JSON.stringify(pet));
        window.location.href = 'details.html';
    } catch (error) {
        alert('Error loading pet details: ' + error.message);
    }
}

// Function to edit pet
async function editPet(petId) {
    try {
        const pet = await getPetById(petId);
        // Store pet data for editing
        localStorage.setItem('editPet', JSON.stringify(pet));
        window.location.href = 'new-animal-form.html?edit=true';
    } catch (error) {
        alert('Error loading pet for editing: ' + error.message);
    }
}

// Function to delete pet with confirmation
async function deletePetWithConfirmation(petId) {
    if (confirm('Are you sure you want to delete this pet?')) {
        try {
            await deletePet(petId);
            // Reload the current pets list
            loadAllPets();
            alert('Pet deleted successfully!');
        } catch (error) {
            alert('Error deleting pet: ' + error.message);
        }
    }
}

// Function to load all pets (used on index page)
async function loadAllPets() {
    try {
        const pets = await getAllPets();
        displayPets(pets, 'animal-list-container');
    } catch (error) {
        console.error('Error loading pets:', error);
        document.getElementById('animal-list-container').innerHTML = 
            '<p>Error loading pets. Please make sure the server is running.</p>';
    }
}