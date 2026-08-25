const express = require("express");

const validate = require("../middleware/validate");

const {createBookSchema,updateBookSchema} = require("../validators/bookValidator");

const bookController = require("../controllers/bookController");
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/", bookController.getBooks);
router.get("/:id", bookController.getBookById);

router.post(
    "/",
    validate(createBookSchema),
    authMiddleware, 
    authorizeRoles("Librarian"),
    bookController.createBook
);

router.put(
    '/:id',
    validate(updateBookSchema),
    authMiddleware, 
    authorizeRoles("Librarian"),
    bookController.updateBook
);

router.delete(
    '/:id',
    authMiddleware, 
    authorizeRoles("Librarian"),
    bookController.deleteBook
);

module.exports = router ;