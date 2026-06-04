const {Router} = require('express')
const validate = require('../middleware/validate.mw')
const { TITLE_VALIDATION_SCHEMA } = require('../utils/validateSchemas')

const BookController = require('../controllers/BookController')

const router = new Router()

router.route('/')
.get(BookController.getBooks)
.post(validate(TITLE_VALIDATION_SCHEMA),BookController.createBook)
.put(validate(TITLE_VALIDATION_SCHEMA),BookController.updateBook)

router.route('/:bookId')
.get(BookController.getBooksById)
.delete(BookController.deleteBook)

module.exports=router

