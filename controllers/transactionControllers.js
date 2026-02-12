const Transaction = require("../config/models/transactionModel")

const getTransactions = async (req, res) => {

    const Transactions = await Transaction.find()

    if (!Transaction) {
        res.status(404)
        res.json({ message: "TRANSACTION NOT FOUND!" })
    }
    res.status(200)
    res.json(Transactions)
}





const getTransaction = async (req, res) => {
    // res.send("SINGLE TRANSACTION")

    const transaction = await Transaction.findById(req.params.id)

    if (!transaction) {
        res.status(404)
        res.json({ message: "TRANSACTION NOT FOUND!" })
    }
    res.status(200)
    res.json(transaction)

}






const addTransaction = async (req, res) => {

    // res.send("TRANSACTION CREATED")
    //  console.log(req.body)

    const { title, amount, type } = req.body

    if (!title || !amount || !type) {
        res.status(400)
        res.json({ message: "PLEASE FILL ALL DETAILS!" })
    }

    const newTransaction = await Transaction.create({ title, amount, type })

    if (!newTransaction) {
        res.status(409)
        res.json({ message: "TRANSACTION NOT CREATED!" })
    }
    res.status(201)
    res.json(newTransaction)
}





const updateTransaction = async (req, res) => {
    // res.send("TRANSACTION UPDATED")

    const updatedTransaction = await Transaction.findByIdAndUpdate(req.params.id, req.body, { new: true })

    if (!updatedTransaction) {
        res.status(409)
        res.json({ message: "TRANSACTION NOT UPDATED!" })
    }
    res.status(200)
    res.json(updatedTransaction)

}








const removeTransaction = async (req, res) => {
    // res.send("TRANSACTION REMOVED")

    await Transaction.findByIdAndDelete(req.params.id)

    res.status(200).json({
        _id: req.params.id,
        message: "TRANSACTION REMOVED!"
    })


}

module.exports = { getTransactions, addTransaction, getTransaction, updateTransaction, removeTransaction }