const yup = require('yup')

module.exports.PERSON_VALIDATION_SCHEMA = yup.object().shape({
  full_name: yup.string().trim().min(2).max(255).required(),
  email: yup.string().email('Invalid email').required('Email required'),
})


module.exports.PASSWORD_VALIDATION_SCHEMA = yup.object().shape({
  password: yup.string().min(8).required(),
})

module.exports.TITLE_VALIDATION_SCHEMA = yup.object().shape({
  title: yup.string().min(3).required(),
})