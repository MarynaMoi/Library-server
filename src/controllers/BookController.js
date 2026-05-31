const db = require('../../db')
class BookController {
  async getBooks (req, res) {
    try {
      const books = await db.query(
        `SELECT 
        full_name, 
        email, 
        books.id, 
        nationalities.description  AS country
          FROM books
          JOIN nationalities ON nationalities.id = books.nationality_id
          ORDER BY id`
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
        full_name, 
        email, 
        books.id, 
        nationalities.description  AS country
          FROM books
          JOIN nationalities ON nationalities.id = books.nationality_id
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
      const { full_name, email,   country } = req.body

      const newBook = await db.query(
        `INSERT INTO books (
        full_name, 
        email, 
        nationality_id,
        "createdAt",
        "updatedAt"
      )
      VALUES (
        $1,
        $2,
        (SELECT id FROM nationalities WHERE description = $3),
        NOW(),
        NOW()
      )
      RETURNING *`,
        [full_name, email, country]
      )

      res.json(newBook.rows[0])
    } catch (error) {
      console.log(error)
      res.status(500).json({ error: 'createBook error' })
    }
  }
  async updateBook (req, res) {
    try {
      const { full_name, email, country, id } = req.body
      const updateBook = await db.query(
        `UPDATE books 
        SET full_name=$1,
        email=$2,
        nationality_id=(SELECT id FROM nationalities WHERE description = $3),
        "updatedAt" = NOW()
        WHERE id=$4
        RETURNING *`,
        [full_name, email, country, id]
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
