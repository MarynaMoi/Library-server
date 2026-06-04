const {Router} = require('express')
const validate = require('../middleware/validate.mw')
const { PERSON_VALIDATION_SCHEMA, PASSWORD_VALIDATION_SCHEMA } = require('../utils/validateSchemas')
const CustomerController = require('../controllers/CustomerController')

const router = new Router()

router.route('/')
.get(CustomerController.getCustomers)
.post(validate(PERSON_VALIDATION_SCHEMA),validate(PASSWORD_VALIDATION_SCHEMA), CustomerController.createCustomer)
.put(validate(PERSON_VALIDATION_SCHEMA),validate(PASSWORD_VALIDATION_SCHEMA),CustomerController.updateCustomer)

router.route('/:customerId')
.get(CustomerController.getCustomersById)
.delete(CustomerController.deleteCustomer)

module.exports=router