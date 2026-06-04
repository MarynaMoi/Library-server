const {Router} = require('express')
// const {validatePerson} = require('../middleware/validate.mw')
const validate = require('../middleware/validate.mw')
const { PERSON_VALIDATION_SCHEMA } = require('../utils/validateSchemas')
const AuthorController = require('../controllers/AuthorController')

const router = new Router()

router.route('/')
.get(AuthorController.getAuthors)
.post(validate(PERSON_VALIDATION_SCHEMA), AuthorController.createAuthor)
.put(validate(PERSON_VALIDATION_SCHEMA),AuthorController.updateAuthor)

router.route('/:authorId')
.get(AuthorController.getAuthorsById)
.delete(AuthorController.deleteAuthor)

module.exports=router