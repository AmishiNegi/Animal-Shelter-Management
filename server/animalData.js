const express = require('express');
const router = express.Router();
const { getAllAnimals, getAdoptableAnimals, getAnimalById } = require('./dataOperations.js');

// GET /view/animals
// Full list, including archived/adopted animals - used by the admin panels
// (adminHandlers.js, adminRemoveHandlers.js, adminBringbackHandlers.js all filter client-side)
router.get('/animals', async (req, res) => {
  try {
    const data = await getAllAnimals();
    res.json({ data });
  } catch (err) {
    console.error('Error fetching animals:', err);
    res.status(500).json({ message: 'Error fetching animals' });
  }
});

// GET /view/animals/adoptable
// Public-facing list - used by adopt.html / foster.html via animalLoading.js
router.get('/animals/adoptable', async (req, res) => {
  try {
    const data = await getAdoptableAnimals();
    res.json({ data });
  } catch (err) {
    console.error('Error fetching adoptable animals:', err);
    res.status(500).json({ message: 'Error fetching adoptable animals' });
  }
});

// GET /view/animal/:id
// Single animal - used by animaldetail.html via animalDetail.js
// Returns the raw animal object (not wrapped) to match existing client code.
router.get('/animal/:id', async (req, res) => {
  try {
    const animal = await getAnimalById(req.params.id);
    if (!animal) return res.status(404).json({ message: 'Animal not found' });
    res.json(animal);
  } catch (err) {
    console.error('Error fetching animal:', err);
    res.status(500).json({ message: 'Error fetching animal' });
  }
});

module.exports = router;