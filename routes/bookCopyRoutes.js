const express = require("express");

const bookCopyController = require("../controllers/bookCopyController");
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");


const validate = require("../middleware/validate");
const {createBookCopySchema , updateBookCopySchema} = require("../validators/bookCopyValidator");


const router = express.Router();


router.get("/", bookCopyController.getBookCopies);

router.get("/:id", bookCopyController.getBookCopyById);

router.post(
    "/", 
    validate(createBookCopySchema),
    authMiddleware, 
    authorizeRoles("Librarian"), 
    bookCopyController.createBookCopy
);

router.put(
    "/:id",
    validate(updateBookCopySchema),
    authMiddleware, 
    authorizeRoles("Librarian"),
     bookCopyController.updateBookCopy
);

router.delete(
    "/:id", 
    authMiddleware, 
    authorizeRoles("Librarian"), 
    bookCopyController.deleteBookCopy
);


module.exports = router;