const express = require('express');
const cors = require('cors');

const {sequelize, connectDB} = require('./utils/db-connection');

const expenseRoutes = require('./routes/expenseRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome to Expense App');
});

app.use('/expense', expenseRoutes);

sequelize.sync({ alter: true })
.then(() => console.log("Tables created"))
.catch(err => console.log(err));

connectDB();

app.listen(3000, () => {
    console.log('Server is running at 3000');
});