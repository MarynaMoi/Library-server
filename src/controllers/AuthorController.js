const db = require('../../db')
class AuthorController {
  async getAuthors (req, res) {
    try {
      const authors = await db.query(
        `SELECT 
        full_name, 
        email, 
        authors.id, 
        nationalities.description  AS country
          FROM authors
          JOIN nationalities ON nationalities.id = authors.nationality_id
          ORDER BY id`
      )
      res.json(authors.rows)
    } catch (error) {
      console.log(error)
      res.status(500).json({ error: 'getAuthors error' })
    }
  }


  async getAuthorsById (req, res) {
    try {
      const {
        params: { authorId }
      } = req
      const autor = await db.query(
        `SELECT 
        full_name, 
        email, 
        authors.id, 
        nationalities.description  AS country
          FROM authors
          JOIN nationalities ON nationalities.id = authors.nationality_id
          WHERE authors.id=$1`,
        [authorId]
      )
      res.json(autor.rows[0])
    } catch (error) {
      console.log(error)
      res.status(500).json({ error: 'getAuthorsById error' })
    }
  }
  async createAuthor (req, res) {
    try {
      const { full_name, email,   country } = req.body

      const newAuthor = await db.query(
        `INSERT INTO authors (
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

      res.json(newAuthor.rows[0])
    } catch (error) {
      console.log(error)
      res.status(500).json({ error: 'createAuthor error' })
    }
  }
  async updateAuthor (req, res) {
    try {
      const { full_name, email, country, id } = req.body
      const updateAuthor = await db.query(
        `UPDATE authors 
        SET full_name=$1,
        email=$2,
        nationality_id=(SELECT id FROM nationalities WHERE description = $3),
        "updatedAt" = NOW()
        WHERE id=$4
        RETURNING *`,
        [full_name, email, country, id]
      )
      res.json(updateAuthor.rows[0])
    } catch (error) {
      console.log(error)
      res.status(500).json({ error: 'updateAuthor error' })
    }
  }
  async deleteAuthor (req, res) {
    try {
      const {
        params: { authorId }
      } = req
    const delAuthor = await db.query(
      `DELETE FROM authors
       WHERE id = $1
       RETURNING id`,
      [authorId]
    )
      res.json(delAuthor.rows[0])
    } catch (error) {
      console.log(error)
      res.status(500).json({ error: 'deleteAuthor error' })
    }
  }
}
module.exports = new AuthorController()
