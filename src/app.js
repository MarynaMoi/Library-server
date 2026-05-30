const path = require('path')

const express = require('express')
const router = require('./routers')
// const AuthorController = require('./controllers/AuthorController')



const app = express()

app.use(express.json())
app.use(router)

// app.get('/authors', AuthorController.getAuthors)
// app.get('/authors/:authorId', AuthorController.getAuthorsById)
// app.post('/authors', AuthorController.createAuthor)
// app.put('/authors', AuthorController.updateAuthor)
// app.delete('/authors/:authorId', AuthorController.deleteAuthor)


module.exports = app