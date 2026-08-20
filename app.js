const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "🚀 Case Study 4 API is running"
    });
});

// Status route
app.get("/status", (req, res) => {
    res.json({
        success: true,
        status: "OK",
        message: "✅ Server is healthy"
    });
});

// Test route
app.get("/api/products", (req, res) => {
    res.json({
        success: true,
        data: [
            {
                id: 1,
                name: "Laptop",
                price: 45000
            },
            {
                id: 2,
                name: "Keyboard",
                price: 1500
            }
        ]
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});