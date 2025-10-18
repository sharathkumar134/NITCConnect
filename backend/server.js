import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import Item from "./models/Item.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// connect DB
mongoose.connect(process.env.MONGO_URI)
  .then(()=>console.log("MongoDB Connected"))
  .catch(err=>console.log(err));

// simple API routes
app.get("/api/items", async (req,res)=>{
  const items = await Item.find();
  res.json(items);
});

app.post("/api/items", async (req,res)=>{
  const item = await Item.create(req.body);
  res.json(item);
});

app.listen(process.env.PORT, ()=>console.log(`Server running on ${process.env.PORT}`));
