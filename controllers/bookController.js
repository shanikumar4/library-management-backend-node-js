const Book = require("../models/Book");

// Add Book
exports.createBook = async (req, res) => {
    try {

        const { title, author, isbn, genre, publisher, totalCopies } = req.body;

        if (!title || !author || !isbn || !genre || !publisher || !totalCopies) {
            return res.status(400).json({
                message: "All required fields must be provided"
            });
        }

        const existingBook = await Book.findOne({ isbn });

        if (existingBook) {
            return res.status(400).json({
                message: "Book with this ISBN already exists"
            });
        }

        const book = await Book.create(req.body);

        res.status(201).json(book);

    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};



// Get All Books
exports.getBooks = async (req, res) => {
    try {

        const books = await Book.find();

        if (!books.length) {
            return res.status(404).json({
                message: "No books found"
            });
        }

        res.status(200).json(books);

    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};



// Get Book By ID
exports.getBookById = async (req, res) => {
    try {

        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                message: "Book ID required"
            });
        }

        const book = await Book.findById(id);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json(book);

    } catch (error) {
        res.status(400).json({
            message: "Invalid Book ID"
        });
    }
};



// Update Book
exports.updateBook = async (req, res) => {
    try {

        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                message: "Book ID required"
            });
        }

        const book = await Book.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        );

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json(book);

    } catch (error) {
        res.status(400).json({
            message: "Invalid Book ID"
        });
    }
};



// Delete Book
exports.deleteBook = async (req, res) => {
    try {

        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                message: "Book ID required"
            });
        }

        const book = await Book.findByIdAndDelete(id);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json({
            message: "Book deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: "Invalid Book ID"
        });
    }
};



// Search Book
exports.searchBook = async (req, res) => {
    try {

        const title = req.query.title;

        if (!title) {
            return res.status(400).json({
                message: "Title query parameter is required"
            });
        }

        const books = await Book.find({
            title: { $regex: title, $options: "i" }
        });

        if (!books.length) {
            return res.status(404).json({
                message: "No matching books found"
            });
        }

        res.status(200).json(books);

    } catch (error) {
        res.status(500).json({
            message: "Server Error"
        });
    }
};