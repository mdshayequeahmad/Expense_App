const Expense = require('../models/expense');

const addExpense = async (req, res) => {
    try {
        const {amount, description, category} = req.body;
        await Expense.create({
            amount: amount,
            description: description,
            category: category
        });

        res.status(200).send('Expense has been added!');
    } catch (error) {
        res.status(500).send('Unable to add the Expense!');
    }
};

const getExpense = async (req, res) => {
    try {
        const expense = await Expense.findAll();

        if (!expense) {
            res.status(404).send('Expense not found!');
        }

        res.status(200).json(expense);
    } catch (error) {
        res.status(500).send('Unable to fetch the request!');
    }
};

const updateExpense = async (req, res) => {
    try {
        const {id} = req.params;
        const {amount, description, category} = req.body;

        const expense = await Expense.findByPk(id);

        if (!expense) {
            res.status(404).send('Expense not found!');
        }

        expense.amount = amount;
        expense.description = description;
        expense.category = category;
        
        await expense.save();
        res.status(200).send('Expense has been updated!');
    } catch (error) {
        res.status(500).send('Unable to udate the expense!');
    }
};

const deleteExpense = async (req, res) => {
    try {
        const {id} = req.params;        
        const expense = await Expense.destroy({
            where: {
                id: id
            }
        });

        if (!expense) {
            res.status(404).send('Expense not found!');
        }

        res.status(200).send('Expense has been deleted!');
    } catch (error) {
        res.status(500).send('Unable to delete the expense!');
    }
};

module.exports = {
    addExpense,
    getExpense,
    updateExpense,
    deleteExpense
};