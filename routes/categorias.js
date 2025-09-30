const express = require('express');
const router = express.Router();
const db = require('../db');

// Obtener todas las categorías
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT idCategoria, nombreCategoria FROM categorias');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Crear nueva categoría
router.post('/', async (req, res) => {
  const { nombreCategoria } = req.body;
  try {
    const [result] = await db.query('INSERT INTO categorias (nombreCategoria) VALUES (?)', [nombreCategoria]);
    res.json({ idCategoria: result.insertId, nombreCategoria });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Actualizar categoría
router.put('/:idCategoria', async (req, res) => {
  const { idCategoria } = req.params;
  const { nombreCategoria } = req.body;
  try {
    await db.query('UPDATE categorias SET nombreCategoria = ? WHERE idCategoria = ?', [nombreCategoria, idCategoria]);
    res.json({ idCategoria, nombreCategoria });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Eliminar categoría
router.delete('/:idCategoria', async (req, res) => {
  const { idCategoria } = req.params;
  try {
    await db.query('DELETE FROM categorias WHERE idCategoria = ?', [idCategoria]);
    res.json({ mensaje: 'Categoría eliminada' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
