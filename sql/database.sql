-- Base de datos completa: El Rincón del Lector (librería)
-- Impórtala en phpMyAdmin (pestaña Importar) en una instalación nueva o en el servidor.
-- En un hosting donde ya te dan la base creada, borra las dos líneas de CREATE DATABASE / USE.

SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS libreria CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE libreria;

CREATE TABLE IF NOT EXISTS usuarios (
    id       INT AUTO_INCREMENT PRIMARY KEY,
    nombre   VARCHAR(100) NOT NULL,
    correo   VARCHAR(120) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    rol      ENUM('cliente','admin') NOT NULL DEFAULT 'cliente',
    creado   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS productos (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    titulo          VARCHAR(150) NOT NULL,
    autor           VARCHAR(120) NOT NULL,
    descripcion     TEXT NULL,
    precio          DECIMAL(10,2) NOT NULL,
    precio_anterior DECIMAL(10,2) NULL DEFAULT NULL,
    etiqueta        VARCHAR(30) NULL DEFAULT NULL,
    imagen          VARCHAR(150) NULL DEFAULT NULL,
    stock           INT NOT NULL DEFAULT 0,
    vendidos        INT NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS ventas (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id      INT NOT NULL,
    total           DECIMAL(10,2) NOT NULL,
    paypal_order_id VARCHAR(40) NOT NULL UNIQUE,
    telefono        VARCHAR(30) NULL,
    direccion       TEXT NULL,
    fecha           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS venta_detalle (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    venta_id        INT NOT NULL,
    producto_id     INT NOT NULL,
    titulo          VARCHAR(150) NOT NULL,
    cantidad        INT NOT NULL,
    precio_unitario DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (venta_id) REFERENCES ventas(id),
    FOREIGN KEY (producto_id) REFERENCES productos(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 12 libros con sus portadas (los archivos están en Img/).
INSERT INTO productos (titulo, autor, descripcion, precio, precio_anterior, etiqueta, imagen, stock, vendidos) VALUES
('Cien años de soledad', 'Gabriel García Márquez',
 'La saga de la familia Buendía y del pueblo de Macondo, obra cumbre del realismo mágico.',
 349.00, NULL, 'Más vendido', 'CienAnosDeSoledad.jpeg', 20, 0),
('Pedro Páramo', 'Juan Rulfo',
 'Juan Preciado llega a Comala buscando a su padre y descubre un pueblo donde los muertos siguen hablando.',
 189.00, NULL, NULL, 'PedroParamo.webp', 20, 0),
('Don Quijote de la Mancha', 'Miguel de Cervantes',
 'Un hidalgo que leyó demasiadas novelas de caballería sale a deshacer agravios junto a Sancho Panza.',
 399.00, 459.00, 'Oferta', 'DonQuijoteDeLaMancha.jpg', 20, 0),
('El Principito', 'Antoine de Saint-Exupéry',
 'Un piloto varado en el desierto conoce a un pequeño príncipe llegado de otro planeta. Para cualquier edad.',
 159.00, 199.00, 'Oferta', 'ElPrincipito.jpg', 20, 0),
('1984', 'George Orwell',
 'Una distopía sobre la vigilancia total y el control del pensamiento bajo la mirada del Gran Hermano.',
 259.00, NULL, NULL, '1984.jpeg', 20, 0),
('Rayuela', 'Julio Cortázar',
 'Una novela entre París y Buenos Aires que puede leerse en más de un orden.',
 329.00, NULL, NULL, 'Rayuela.webp', 20, 0),
('Fahrenheit 451', 'Ray Bradbury',
 'En un futuro donde leer está prohibido, el bombero Guy Montag se dedica a quemar libros hasta que empieza a cuestionar su trabajo.',
 279.00, NULL, NULL, 'Fahrenheit451.webp', 20, 0),
('Harry Potter y la piedra filosofal', 'J. K. Rowling',
 'Al cumplir once años, Harry descubre que es mago y comienza su primer curso en el Colegio Hogwarts de Magia y Hechicería.',
 369.00, NULL, 'Más vendido', 'HarryPotter.webp', 20, 0),
('Drácula', 'Bram Stoker',
 'A través de cartas y diarios se narra la llegada del conde Drácula a Inglaterra y la persecución para detenerlo.',
 229.00, 279.00, 'Oferta', 'Dracula.webp', 20, 0),
('Dune', 'Frank Herbert',
 'Paul Atreides y su familia llegan a Arrakis, un planeta desértico que guarda la sustancia más valiosa del universo.',
 449.00, NULL, NULL, 'Dune.webp', 20, 0),
('Moby Dick', 'Herman Melville',
 'Ismael se embarca en el ballenero Pequod, cuyo capitán Ahab persigue obsesionado a la gran ballena blanca.',
 299.00, NULL, NULL, 'MobyDick.webp', 20, 0),
('Los juegos del hambre', 'Suzanne Collins',
 'Katniss Everdeen se ofrece como tributo en un torneo televisado en el que solo uno de los participantes puede sobrevivir.',
 289.00, 349.00, 'Oferta', 'LosJuegosDelHambre.webp', 20, 0);
