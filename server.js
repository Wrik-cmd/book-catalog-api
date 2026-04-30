require('dotenv').config();
const express = require('express');

const app = express();
app.use(express.json());

let books = [];
let bookIdCounter = 1;

// Create
app.post('/books', (req, res) => {
    const { title, author, genre, publicationYear, availability } = req.body;
    const newBook = { id: bookIdCounter++, title, author, genre, publicationYear, availability };
    books.push(newBook);
    res.status(201).json(newBook);
});

// Read all / Search
app.get('/books', (req, res) => {
    const { title, author } = req.query;
    let result = books;
    if (title) {
        result = result.filter(b => b.title.toLowerCase().includes(title.toLowerCase()));
    }
    if (author) {
        result = result.filter(b => b.author.toLowerCase().includes(author.toLowerCase()));
    }
    res.json(result);
});

// Read one
app.get('/books/:id', (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if (!book) return res.status(404).json({ error: 'Book not found' });
    res.json(book);
});

// Update
app.put('/books/:id', (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if (!book) return res.status(404).json({ error: 'Book not found' });
    
    const { title, author, genre, publicationYear, availability } = req.body;
    if (title) book.title = title;
    if (author) book.author = author;
    if (genre) book.genre = genre;
    if (publicationYear) book.publicationYear = publicationYear;
    if (availability !== undefined) book.availability = availability;
    
    res.json(book);
});

// Delete
app.delete('/books/:id', (req, res) => {
    const bookIndex = books.findIndex(b => b.id === parseInt(req.params.id));
    if (bookIndex === -1) return res.status(404).json({ error: 'Book not found' });
    
    books.splice(bookIndex, 1);
    res.json({ message: 'Book deleted' });
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`Book catalog API running on port ${PORT}`));
