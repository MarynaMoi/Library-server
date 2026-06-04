const yup = require('yup')

 
const validate = (schema) => async (req, res, next) => {
  try {
    req.body = await schema.validate(req.body)
    next()
  } catch (error) {
    next(`Error is ${error}`)
  }
}
module.exports=validate