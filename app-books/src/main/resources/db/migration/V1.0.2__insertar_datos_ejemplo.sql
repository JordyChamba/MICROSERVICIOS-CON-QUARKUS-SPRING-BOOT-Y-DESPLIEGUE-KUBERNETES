INSERT INTO authors (name) VALUES ('Byron Flores');
INSERT INTO authors (name) VALUES ('Marco Perez');
INSERT INTO authors (name) VALUES ('Jose Espin');

INSERT INTO books (isbn, price, title, version) VALUES
('978-0134685991', 45.99, 'Effective Java', 1),
('978-0201633610', 55.50, 'Design Patterns', 1),
('978-0596009205', 39.90, 'Head First Design Patterns', 1);

INSERT INTO inventory (book_isbn, sold, supplied, version) VALUES
('978-0134685991', 10, 100, 1),
('978-0201633610', 5, 50, 1),
('978-0596009205', 2, 30, 1);

INSERT INTO books_authors (books_isbn, authors_id) VALUES
('978-0134685991', 1),
('978-0201633610', 2),
('978-0596009205', 3),
('978-0134685991', 2);
