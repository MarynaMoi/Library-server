const db = require('../../db')
class CustomerController {
  async getCustomers (req, res) {
    try {
      const customers = await db.query(
        `SELECT 
        full_name, 
        email, 
        phone,
        customers.id
        FROM customers
        ORDER BY id`
      )
      res.json(customers.rows)
    } catch (error) {
      console.log(error)
      res.status(500).json({ error: 'getCustomers error' })
    }
  }


  async getCustomersById (req, res) {
    try {
      const {
        params: { customerId }
      } = req
      const autor = await db.query(
        `SELECT 
        full_name, 
        email, 
        phone
        FROM customers
        WHERE customers.id=$1`,
        [customerId]
      )
      res.json(autor.rows[0])
    } catch (error) {
      console.log(error)
      res.status(500).json({ error: 'getCustomersById error' })
    }
  }
  async createCustomer (req, res) {
    try {
      const { full_name, email,   phone,password } = req.body

      const newCustomer = await db.query(
        `INSERT INTO customers (
        full_name, 
        email, 
        phone,
        password,
        "createdAt",
        "updatedAt"
      )
      VALUES (
        $1,
        $2,
        $3,
        $4,
        NOW(),
        NOW()
      )
      RETURNING *`,
        [full_name, email, phone,password]
      )

      res.json(newCustomer.rows[0])
    } catch (error) {
      console.log(error)
      res.status(500).json({ error: 'createCustomer error' })
    }
  }
  async updateCustomer (req, res) {
    try {
      const { full_name, email, phone,password, id } = req.body
      const updateCustomer = await db.query(
        `UPDATE customers 
        SET full_name=$1,
        email=$2,
        phone=$3,
        password=$4,
        "updatedAt" = NOW()
        WHERE id=$5
        RETURNING *`,
        [full_name, email, phone,password, id]
      )
      res.json(updateCustomer.rows[0])
    } catch (error) {
      console.log(error)
      res.status(500).json({ error: 'updateCustomer error' })
    }
  }
  async deleteCustomer (req, res) {
    try {
      const {
        params: { customerId }
      } = req
    const delCustomer = await db.query(
      `DELETE FROM customers
       WHERE id = $1
       RETURNING id`,
      [customerId]
    )
      res.json(delCustomer.rows[0])
    } catch (error) {
      console.log(error)
      res.status(500).json({ error: 'deleteCustomer error' })
    }
  }
}
module.exports = new CustomerController()
