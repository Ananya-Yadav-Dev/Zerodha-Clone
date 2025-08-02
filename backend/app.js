require("dotenv").config();

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const PORT = process.env.PORT || 8080;
const url = process.env.MONGO_URL;
const bodyParser = require("body-parser");
const cors = require("cors");

const Holdings = require("./models/Holdings");
const Positions = require("./models/Positions");
const Orders = require("./models/Orders");

app.use(cors());
app.use(bodyParser.json());


main()
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.log("Error connecting to MongoDB:", err);
  });

async function main() {
  await mongoose.connect(url);
}


app.get("/allHoldings",async (req,res)=>{
  let holdings = await Holdings.find();
  res.json(holdings);
})

app.get("/allPositions",async (req,res)=>{
  let positions = await Positions.find();
  res.json(positions);
})

app.get("/allOrders",async (req,res)=>{
  let orders = await Orders.find();
  res.json(orders);
})

app.post("/newOrder",async(req,res)=>{
  let newOrder = new Orders(req.body);
  await newOrder.save();
  // console.log(newOrder);
})

app.listen(PORT,()=>{
    console.log("App started");
})