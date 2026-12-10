-- Asigna las portadas a los 6 libros nuevos si ya los habías importado sin imagen.
SET NAMES utf8mb4;

UPDATE productos SET imagen = 'Fahrenheit451.webp' WHERE titulo = 'Fahrenheit 451';
UPDATE productos SET imagen = 'HarryPotter.webp' WHERE titulo = 'Harry Potter y la piedra filosofal';
UPDATE productos SET imagen = 'Dracula.webp' WHERE titulo = 'Drácula';
UPDATE productos SET imagen = 'Dune.webp' WHERE titulo = 'Dune';
UPDATE productos SET imagen = 'MobyDick.webp' WHERE titulo = 'Moby Dick';
UPDATE productos SET imagen = 'LosJuegosDelHambre.webp' WHERE titulo = 'Los juegos del hambre';
