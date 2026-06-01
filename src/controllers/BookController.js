const db = require('../../db')
class BookController {
  async getBooks (req, res) {
    try {
      const books = await db.query(
        `SELECT 
        books.id, 
        books.title, 
        books.description, 
        books.image, 
        genres.title  AS genre,
        shelves.title  AS shelf,
        shelves.description  AS shelf_description
        FROM books
          JOIN genres ON genres.id = books.genre_id
          JOIN shelves ON shelves.id = books.shelf_id
        ORDER BY books.id`
      )
      res.json(books.rows)
    } catch (error) {
      console.log(error)
      res.status(500).json({ error: 'getBooks error' })
    }
  }


  async getBooksById (req, res) {
    try {
      const {
        params: { bookId }
      } = req
      const autor = await db.query(
        `SELECT 
        books.id, 
        books.title, 
        books.description, 
        books.image, 
        genres.title  AS genre,
        shelves.title  AS shelf,
        shelves.description  AS shelf_description
        FROM books
          JOIN genres ON genres.id = books.genre_id
          JOIN shelves ON shelves.id = books.shelf_id
          WHERE books.id=$1`,
        [bookId]
      )
      res.json(autor.rows[0])
    } catch (error) {
      console.log(error)
      res.status(500).json({ error: 'getBooksById error' })
    }
  }
  async createBook (req, res) {
    try {
      const { title, description,genre,  image, shelf} = req.body

      const newBook = await db.query(
        `INSERT INTO books (
        title, 
        description,
        genre_id, 
        image, 
        shelf_id, 
        "createdAt",
        "updatedAt"
      )
      VALUES (
        $1,
        $2,
        (SELECT genres.id FROM genres WHERE genres.title  = $3),
        $4,
        (SELECT shelves.id FROM shelves WHERE shelves.title  = $5),
        NOW(),
        NOW()
      )
      RETURNING *`,
        [title, description,genre,  image, shelf]
      )

      res.json(newBook.rows[0])
    } catch (error) {
      console.log(error)
      res.status(500).json({ error: 'createBook error' })
    }
  }
  async updateBook (req, res) {
    try {
      const { title, description,genre,  image, shelf, id } = req.body
      const updateBook = await db.query(
        `UPDATE books 
        SET title=$1, 
        description=$2,
        genre_id=(SELECT genres.id FROM genres WHERE genres.title =$3), 
        image=$4, 
        shelf_id=(SELECT shelves.id FROM shelves WHERE shelves.title=$5), 
        "updatedAt"= NOW()
        WHERE id=$6
        RETURNING *`,
        [title, description,genre,  image, shelf, id]
      )
      res.json(updateBook.rows[0])
    } catch (error) {
      console.log(error)
      res.status(500).json({ error: 'updateBook error' })
    }
  }
  async deleteBook (req, res) {
    try {
      const {
        params: { bookId }
      } = req
    const delBook = await db.query(
      `DELETE FROM books
       WHERE id = $1
       RETURNING id`,
      [bookId]
    )
      res.json(delBook.rows[0])
    } catch (error) {
      console.log(error)
      res.status(500).json({ error: 'deleteBook error' })
    }
  }
}
module.exports = new BookController()
