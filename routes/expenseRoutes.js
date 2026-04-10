const express = require('express');
const expenseController = require('../controller/expenseController');
const router = express.Router();

router.post('/add', expenseController.addExpense);
router.get('/get', expenseController.getExpense);
router.put('/update/:id', expenseController.updateExpense);
router.delete('/delete/:id', expenseController.deleteExpense);

module.exports = router;