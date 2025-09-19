const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Your MongoDB (replace with your password)
mongoose.connect("mongodb+srv://akshaya:Akki%40123@cluster0.tpn4ho2.mongodb.net/expensetracker?retryWrites=true&w=majority&appName=Cluster0", {

  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.error("❌ MongoDB connection error:", err));

// Schema
const expenseSchema = new mongoose.Schema({
  amount: { type: Number, required: true },
  category: { type: String, required: true },
  date: { type: Date, default: Date.now },
  note: { type: String }
});

const Expense = mongoose.model("Expense", expenseSchema);

// Get all expenses
app.get("/api/expenses", async (req, res) => {
  const expenses = await Expense.find().sort({ date: -1 });
  res.json(expenses);
});

// Create expense
app.post("/api/expenses", async (req, res) => {
  try {
    const { amount, category, note } = req.body;
    const expense = new Expense({ amount, category, note });
    const saved = await expense.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update expense
app.put("/api/expenses/:id", async (req, res) => {
  try {
    const { amount, category, note } = req.body;
    const updated = await Expense.findByIdAndUpdate(
      req.params.id,
      { amount, category, note },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete expense
app.delete("/api/expenses/:id", async (req, res) => {
  try {
    await Expense.findByIdAndDelete(req.params.id);
    res.json({ message: "Expense deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
