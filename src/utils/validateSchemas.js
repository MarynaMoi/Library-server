const yup = require('yup')

const PERSON_VALIDATION_SCHEMA = yup.object().shape({
  full_name: yup.string().trim().min(2).max(40).required(),
  email: yup.string().email('Invalid email').required('Email required'),
})

module.exports = {
  PERSON_VALIDATION_SCHEMA,
}