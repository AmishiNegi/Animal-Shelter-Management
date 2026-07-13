const express = require('express');
const router = express.Router();
const {
  createAnimal,
  updateAnimal,
  deleteAnimal,
  archiveAnimal,
  restoreAnimal,
} = require('./dataOperations.js');
const { requireAuth } = require('./auth.js');

// POST /animals
// Used by adminAddHandlers.js
router.post('/', requireAuth, async (req, res) => {
  try {
    const newAnimal = await createAnimal(req.body);
    res.status(201).json({ data: newAnimal });
  } catch (err) {
    console.error('Error creating animal:', err);
    res.status(500).json({ message: 'Error creating animal' });
  }
});

// PATCH /animals/:id
// General field update - used by the rewritten editanimal.html
router.patch('/:id', requireAuth, async (req, res) => {
  try {
    const updated = await updateAnimal(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: 'Animal not found' });
    res.json({ data: updated });
  } catch (err) {
    console.error('Error updating animal:', err);
    res.status(500).json({ message: 'Error updating animal' });
  }
});

// PATCH /animals/:id/adopt
// Marks an animal as no longer publicly adoptable (archive) - used by adminRemoveHandlers.js
router.patch('/:id/adopt', requireAuth, async (req, res) => {
  try {
    const updated = await archiveAnimal(req.params.id);
    if (!updated) return res.status(404).json({ message: 'Animal not found' });
    res.json({ data: updated });
  } catch (err) {
    console.error('Error archiving animal:', err);
    res.status(500).json({ message: 'Error archiving animal' });
  }
});

// PATCH /animals/:id/bringback
// Restores an animal to the public listing - used by adminBringbackHandlers.js
router.patch('/:id/bringback', requireAuth, async (req, res) => {
  try {
    const updated = await restoreAnimal(req.params.id);
    if (!updated) return res.status(404).json({ message: 'Animal not found' });
    res.json({ data: updated });
  } catch (err) {
    console.error('Error restoring animal:', err);
    res.status(500).json({ message: 'Error restoring animal' });
  }
});

// DELETE /animals/:id
// Permanent delete - used by adminBringbackHandlers.js (recoveranimal.html)
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    await deleteAnimal(req.params.id);
    res.status(204).send();
  } catch (err) {
    console.error('Error deleting animal:', err);
    res.status(500).json({ message: 'Error deleting animal' });
  }
});

module.exports = router;