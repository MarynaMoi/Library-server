const {Router} = require('express')
const authorRouter = require('./authorRouters')
const bookRouter = require('./bookRouters')
const customerRouter = require('./customerRouters')

const router = new Router()

router.use('/authors',authorRouter)
router.use('/books',bookRouter)
router.use('/customers',customerRouter)

module.exports=router