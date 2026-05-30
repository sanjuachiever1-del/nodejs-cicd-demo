const express = require("express");

const app = express();

app.use(express.static("public"));

app.get("/health", (req, res) => {
    res.json({
        status: "healthy",
        message: "All systems operational"
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});