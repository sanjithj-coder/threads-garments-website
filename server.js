
const express = require("express");
const path = require("path");
require("dotenv").config();

const { Enquiry, connectDB } = require("./database");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve website files
app.use(express.static(__dirname));

// Save customer enquiries in MongoDB
app.post("/api/enquiries", async (req, res) => {
    try {
        const { name, email, phone, interest, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields."
            });
        }

        const enquiry = await Enquiry.create({
            name,
            email,
            phone: phone || "",
            interest: interest || "",
            message
        });

        res.status(201).json({
            success: true,
            message: "Enquiry saved successfully!",
            enquiryId: enquiry._id
        });

    } catch (error) {
        console.error("Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to save enquiry."
        });
    }
});

// Start server after MongoDB connects
async function startServer() {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(
                `THREADS website running at http://localhost:${PORT}`
            );
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
    }
}

startServer();
