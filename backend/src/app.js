import express from 'express';

const app = express(); //create an express app

// express.json() to parse user requests in JSON form
app.use(express.json())

//routes import
//Assigning all requests with this route to userRouter function/controller

import userRouter from './routes/user.route.js'


//routes declaration
app.use("/api/v1/users", userRouter)

//example route: https://localhost:4000/api/v1/users/register

export default app;