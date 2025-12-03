drop database if exists biblioteca;
create database biblioteca;
use biblioteca;

CREATE TABLE autores (
	id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
	nombre VARCHAR(200) NOT NULL,
    lugar_nacimiento VARCHAR(200),
    premio_nobel BOOLEAN
);

CREATE TABLE libros (
	id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
	titulo VARCHAR(200) NOT NULL,
	editorial VARCHAR(200),
	fecha_publicacion VARCHAR(10)
);

INSERT INTO autores (nombre, lugar_nacimiento, premio_nobel) VALUES
("George Orwell", "Reino Unido", true),
("Patrick Rothfuss", "E.E.U.U", false),
("Juan Del Val", "España", false);

INSERT INTO libros (titulo, editorial, fecha_publicacion) VALUES
("El nombre del viento", "Debolsillo", "2007-01-01"),
("1984", "Minotauro", "1955-04-03"),
("La rueda del tiempo", "Minotauro", "1989-02-06");

SELECT * FROM autores;
SELECT * FROM libros;