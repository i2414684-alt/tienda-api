const express = require('express');
const router = express.Router();
const db = require('../db');

// Obtener todos los productos con su categoría y una imagen
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT p.idProducto, p.nombreProducto, p.precio,
             c.idCategoria, c.nombreCategoria AS categoria,
             i.url AS imagen
      FROM productos p
      LEFT JOIN categorias c ON p.idCategoria = c.idCategoria
      LEFT JOIN imagenes_productos i ON p.idProducto = i.idProducto
      GROUP BY p.idProducto
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Crear producto
router.post('/', async (req, res) => {
  const { nombreProducto, precio, idCategoria } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO productos (nombreProducto, precio, idCategoria) VALUES (?, ?, ?)',
      [nombreProducto, precio, idCategoria]
    );
    res.json({ idProducto: result.insertId, nombreProducto, precio, idCategoria });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Actualizar producto
router.put('/:idProducto', async (req, res) => {
  const { idProducto } = req.params;
  const { nombreProducto, precio, idCategoria } = req.body;
  try {
    await db.query(
      'UPDATE productos SET nombreProducto = ?, precio = ?, idCategoria = ? WHERE idProducto = ?',
      [nombreProducto, precio, idCategoria, idProducto]
    );
    res.json({ idProducto, nombreProducto, precio, idCategoria });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Eliminar producto
router.delete('/:idProducto', async (req, res) => {
  const { idProducto } = req.params;
  try {
    await db.query('DELETE FROM productos WHERE idProducto = ?', [idProducto]);
    res.json({ mensaje: 'Producto eliminado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
