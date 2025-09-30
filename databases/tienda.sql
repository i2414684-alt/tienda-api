-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1:3306
-- Tiempo de generación: 30-09-2025 a las 02:13:19
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `tienda`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `categorias`
--

CREATE TABLE `categorias` (
  `idCategoria` int(11) NOT NULL,
  `nombreCategoria` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_spanish_ci;

--
-- Volcado de datos para la tabla `categorias`
--

INSERT INTO `categorias` (`idCategoria`, `nombreCategoria`) VALUES
(1, 'Electronica'),
(2, 'Ropa'),
(3, 'Hogar'),
(4, 'Deportes'),
(5, 'Juguetes'),
(6, 'Cuidado Personal');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `imagenes_productos`
--

CREATE TABLE `imagenes_productos` (
  `idImagen_Producto` int(11) NOT NULL,
  `url` varchar(255) NOT NULL,
  `idProducto` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_spanish_ci;

--
-- Volcado de datos para la tabla `imagenes_productos`
--

INSERT INTO `imagenes_productos` (`idImagen_Producto`, `url`, `idProducto`) VALUES
(1, 'https://hiraoka.com.pe/media/catalog/product/a/1/a14ldla_2imagenprincipalsintexto_b.jpg?quality=80&bg-color=255,255,255&fit=bounds&height=560&width=700&canvas=700:560', 1),
(2, 'https://assets.adidas.com/images/w_600,f_auto,q_auto/4791b49e96984ccea71fe8ebac1baa68_9366/Camiseta_Local_Seleccion_Peruana_2024_Ninos_Blanco_IQ2444_01_laydown.jpg', 2),
(3, 'https://cloudfront.dico.com.mx/media/catalog/product/cache/e5313a059d82e47a0dd0c73b13afb6be/s/a/sala-moderna-sofa-gris-uma_sal54622s1-ai-f-01-jpg.jpg', 3),
(4, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjFAEhn6AR8x0bFsukRc65wBLbCJIUgvhmQw&s', 4),
(5, 'https://m.media-amazon.com/images/I/518BZ1O083L.jpg', 5),
(6, 'https://www.primor.eu/blog/wp-content/uploads/2024/06/0TM01267_1_2f90.jpg', 6),
(7, 'https://oechsle.vteximg.com.br/arquivos/ids/10745502-1000-1000/2196907.jpg?v=637967997737000000', 7),
(8, 'https://media.falabella.com/falabellaPE/116286960_01/w=800,h=800,fit=pad', 8),
(9, 'https://mitsuwa.com.pe/wp-content/uploads/2023/06/001430-545-THE-ONE-001-FL-S.jpg', 9),
(12, 'https://www.protex-soap.com/content/dam/cp-sites/personal-care/protex-relaunch/andina/products/protex-for-men-120g.jpg', 10),
(13, 'https://www.nike.com.pe/dw/image/v2/BJKZ_PRD/on/demandware.static/-/Sites-catalog-equinox/default/dw1a57b0c2/images/hi-res/194500874831_1_20240126120000-mrtPeru.jpg?sw=800&sh=800', 11),
(14, 'https://media.falabella.com.pe/falabellaPE/882977067_1/width=480,height=480,quality=70,format=webp,fit=pad', 12);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `productos`
--

CREATE TABLE `productos` (
  `idProducto` int(11) NOT NULL,
  `nombreProducto` varchar(150) NOT NULL,
  `precio` decimal(10,2) NOT NULL,
  `idCategoria` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_spanish_ci;

--
-- Volcado de datos para la tabla `productos`
--

INSERT INTO `productos` (`idProducto`, `nombreProducto`, `precio`, `idCategoria`) VALUES
(1, 'Laptop', 2500.00, 1),
(2, 'Camiseta', 25.50, 2),
(3, 'Sofá', 350.00, 3),
(4, 'Balon de fútbol', 30.00, 4),
(5, 'Muñeca', 20.00, 5),
(6, 'Limpiador Facial', 39.99, 6),
(7, 'Carrito', 54.56, 5),
(8, 'Aro LED', 100.00, 1),
(9, 'Lentes de Natacion', 280.00, 4),
(10, 'Jabon Protex-men', 8.51, 6),
(11, 'Zapatilla Nike', 549.00, 2),
(12, 'Juego de Comedor', 1499.00, 3);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `idUsuario` int(11) NOT NULL,
  `usuario` varchar(50) NOT NULL,
  `password` char(32) NOT NULL,
  `rol` enum('admin','usuario') DEFAULT 'usuario'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_spanish_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`idUsuario`, `usuario`, `password`, `rol`) VALUES
(1, 'carlos', '81dc9bdb52d04dc20036dbd8313ed055', 'admin'),
(2, 'maria', 'e2fc714c4727ee9395f324cd2e7f331f', 'usuario');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `categorias`
--
ALTER TABLE `categorias`
  ADD PRIMARY KEY (`idCategoria`);

--
-- Indices de la tabla `imagenes_productos`
--
ALTER TABLE `imagenes_productos`
  ADD PRIMARY KEY (`idImagen_Producto`),
  ADD KEY `idProducto` (`idProducto`);

--
-- Indices de la tabla `productos`
--
ALTER TABLE `productos`
  ADD PRIMARY KEY (`idProducto`),
  ADD KEY `idCategoria` (`idCategoria`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`idUsuario`),
  ADD UNIQUE KEY `usuario` (`usuario`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `categorias`
--
ALTER TABLE `categorias`
  MODIFY `idCategoria` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT de la tabla `imagenes_productos`
--
ALTER TABLE `imagenes_productos`
  MODIFY `idImagen_Producto` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT de la tabla `productos`
--
ALTER TABLE `productos`
  MODIFY `idProducto` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `idUsuario` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `imagenes_productos`
--
ALTER TABLE `imagenes_productos`
  ADD CONSTRAINT `imagenes_productos_ibfk_1` FOREIGN KEY (`idProducto`) REFERENCES `productos` (`idProducto`) ON DELETE CASCADE;

--
-- Filtros para la tabla `productos`
--
ALTER TABLE `productos`
  ADD CONSTRAINT `productos_ibfk_1` FOREIGN KEY (`idCategoria`) REFERENCES `categorias` (`idCategoria`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
