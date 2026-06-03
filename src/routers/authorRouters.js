const {Router} = require('express')
const {validatePerson} = require('../middleware/validate.mw')

const AuthorController = require('../controllers/AuthorController')

const router = new Router()

router.route('/')
.get(AuthorController.getAuthors)
.post(validatePerson, AuthorController.createAuthor)
.put(AuthorController.updateAuthor)

router.route('/:authorId')
.get(AuthorController.getAuthorsById)
.delete(AuthorController.deleteAuthor)

module.exports=router