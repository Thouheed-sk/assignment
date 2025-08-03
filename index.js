import express from 'express';
import connectDB from './users/config/config.js';
import router from './users/Routes/routes.js';
import dotenv from 

require(dotenv).config();


//connect to db
connectDB()

const app = express()

//routes 
app.use('/api/users', router);


app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Server Error' });
});

const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
