-- Libros nuevos para la tabla productos (El Rincón del Lector)
-- Úsalo si ya tienes la base creada con los 6 libros originales.
-- Las portadas ya están en Img/. Si ya habías importado estos libros sin imagen,
-- usa sql/actualizar_portadas.sql en lugar de este archivo.

SET NAMES utf8mb4;

INSERT INTO productos (titulo, autor, descripcion, precio, precio_anterior, etiqueta, imagen, stock, vendidos) VALUES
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
