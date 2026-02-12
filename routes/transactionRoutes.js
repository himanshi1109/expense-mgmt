const express = require('express')
const { getTransactions, addTransaction, getTransaction, updateTransaction, removeTransaction } = require('../controllers/transactionControllers')

const router = express.Router()

router.get("/" , getTransactions)
router.get("/:id" , getTransaction)
router.post("/" , addTransaction)
router.put("/:id" , updateTransaction)
router.delete("/:id" , removeTransaction)


module.exports = router