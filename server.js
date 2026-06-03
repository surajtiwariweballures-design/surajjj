import express from "express";
import mongoose from "mongoose";
import userRouter from "./src/module/user/user.routes.js"

const app = express();

app.use(express.json());
app.use("/users" ,userRouter);

mongoose.connect("mongodb://127.0.0.1:27017/userTable").then((res=>{
    console.log("database connected successfully")
})).catch((err=>{
    console.log("get an error")
}))

app.listen(3001,()=>{
    console.log("port is running on 3001")
})