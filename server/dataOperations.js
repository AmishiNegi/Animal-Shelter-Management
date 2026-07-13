const supabase = require('./database.js');
const bcrypt = require('bcrypt');

// ----- READ -----

async function getAllAnimals() {
  const { data, error } = await supabase
    .from('animals')
    .select('*')
    .order('id', { ascending: true });

  if (error) throw error;
  return data;
}

async function getAdoptableAnimals() {
  const { data, error } = await supabase
    .from('animals')
    .select('*')
    .eq('adoptable', true)
    .order('id', { ascending: true });

  if (error) throw error;
  return data;
}

async function getAnimalById(id) {
  const { data, error } = await supabase
    .from('animals')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw error;
  }
  return data;
}

// ----- WRITE -----

async function createAnimal(animalData) {
  const { data, error } = await supabase
    .from('animals')
    .insert([animalData])
    .select();

  if (error) throw error;
  return data[0];
}

async function updateAnimal(id, updates) {
  const { data, error } = await supabase
    .from('animals')
    .update(updates)
    .eq('id', id)
    .select();

  if (error) throw error;
  return data[0] || null;
}

async function deleteAnimal(id) {
  const { error } = await supabase.from('animals').delete().eq('id', id);
  if (error) throw error;
  return true;
}

async function archiveAnimal(id) {
  return updateAnimal(id, { adoptable: false });
}

async function restoreAnimal(id) {
  return updateAnimal(id, { adoptable: true });
}

// ----- AUTH -----

async function validateAdminLogin(username, password) {
  const { data, error } = await supabase
    .from('admin_users')
    .select('*')
    .eq('username', username)
    .single();

  if (error || !data) return null;

  const match = await bcrypt.compare(password, data.password_hash);
  if (!match) return null;

  return { id: data.id, username: data.username };
}

module.exports = {
  getAllAnimals,
  getAdoptableAnimals,
  getAnimalById,
  createAnimal,
  updateAnimal,
  deleteAnimal,
  archiveAnimal,
  restoreAnimal,
  validateAdminLogin,
};