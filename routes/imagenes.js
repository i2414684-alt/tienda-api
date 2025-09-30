const express = require('express');
const router = express.Router();
const db = require('../db');

// Obtener imágenes de un producto
router.get('/:idProducto', async (req, res) => {
  const { idProducto } = req.params;
  try {
    const [rows] = await db.query(
      'SELECT idImagen_Producto, url FROM imagenes_productos WHERE idProducto = ?',
      [idProducto]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Agregar imagen a un producto
router.post('/', async (req, res) => {
  const { url, idProducto } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO imagenes_productos (url, idProducto) VALUES (?, ?)',
      [url, idProducto]
    );
    res.json({ idImagen_Producto: result.insertId, url, idProducto });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Eliminar imagen
router.delete('/:idImagen_Producto', async (req, res) => {
  const { idImagen_Producto } = req.params;
  try {
    await db.query('DELETE FROM imagenes_productos WHERE idImagen_Producto = ?', [idImagen_Producto]);
    res.json({ mensaje: 'Imagen eliminada' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
