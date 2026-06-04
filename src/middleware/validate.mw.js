const yup = require('yup')
// const { PERSON_VALIDATION_SCHEMA } = require('../utils/validateSchemas')

// module.exports.validatePerson = async (req, res, next) => {
//   const { body } = req
//   try {
//     const validatedPerson = await PERSON_VALIDATION_SCHEMA.validate(body)
//     req.body = validatedPerson
//     next()
//   } catch (error) {
//     next(`Error is ${error}`)
//   }
// }
 
const validate = (schema) => async (req, res, next) => {
  try {
    req.body = await schema.validate(req.body)
    next()
  } catch (error) {
    next(`Error is ${error}`)
  }
}
module.exports=validate