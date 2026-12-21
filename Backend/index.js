require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const cors = require("cors");

const app = express();
const port = process.env.PORT || 7040;

// Models
const Contact = require("./Modal/contactModal");

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

app.use(
    cors({
        origin: [
            "http://localhost:5173",
            "http://localhost:3000",
            "https://www.sincerearchitects.com",
            "https://sincerearchitects.com",
        ],
        credentials: true,
    })
);

// View engine setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Uploads (Vercel pe /tmp temporary hota hai)
const UPLOAD_DIR = process.env.VERCEL
    ? "/tmp/uploads"
    : path.join(process.cwd(), "uploads");
app.use("/uploads", express.static(UPLOAD_DIR));

// TEMPORARY: sirf true/false dikhata hai, test ke baad hata dena
app.get("/env-check", (req, res) => {
    res.json({
        cloudName: Boolean(process.env.CLOUDINARY_CLOUD_NAME),
        apiKey: Boolean(process.env.CLOUDINARY_API_KEY),
        apiSecret: Boolean(process.env.CLOUDINARY_API_SECRET),
    });
});

// Database
const MONGO_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/WTP";

let cached = global.mongooseCache;
if (!cached) cached = global.mongooseCache = { conn: null, promise: null };

async function connectDB() {
    if (cached.conn) return cached.conn;
    if (!cached.promise) {
        cached.promise = mongoose
            .connect(MONGO_URL, { serverSelectionTimeoutMS: 10000 })
            .then((m) => {
                console.log("✅ Mongoose Connected to MongoDB");
                return m;
            })
            .catch((error) => {
                cached.promise = null;
                console.error("❌ Database Connection Error:", error.message);
                throw error;
            });
    }
    cached.conn = await cached.promise;
    return cached.conn;
}

app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        res.status(500).json({ success: false, message: "Database connection failed" });
    }
});

// Admin protection
function adminAuth(req, res, next) {
    const key = req.headers["x-admin-key"];
    if (!process.env.ADMIN_API_KEY || key !== process.env.ADMIN_API_KEY) {
        return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    next();
}

// Blog routes
app.use("/api/blogs", require("./router/blogRoutes"));

app.get("/", (req, res) => {
    res.json({
        message: "WTP API is running!",
        endpoints: {
            "GET /": "Health check",
            "GET /contact": "Get all contacts (admin)",
            "POST /contact": "Create new contact",
            "DELETE /contact/:id": "Delete contact by ID (admin)",
            "GET /contact-form": "View contact form",
            "GET /api/blogs": "All blogs",
            "GET /api/blogs/:identifier": "Single blog (urlHandle / slug)",
        },
    });
});

app.get("/contact-form", (req, res) => {
    res.render("contact");
});

app.post("/contact", async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
                required: ["name", "email", "subject", "message"],
            });
        }

        const savedContact = await new Contact({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            subject: subject.trim(),
            message: message.trim(),
        }).save();

        res.status(201).json({
            success: true,
            message: "Contact added successfully!",
            contact: {
                id: savedContact._id,
                name: savedContact.name,
                email: savedContact.email,
                subject: savedContact.subject,
                createdAt: savedContact.createdAt,
            },
        });
    } catch (error) {
        console.error("❌ Error saving Contact:", error);
        res.status(500).json({ success: false, message: "Server error while saving contact." });
    }
});

app.get("/contact", adminAuth, async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, count: contacts.length, data: contacts });
    } catch (error) {
        console.error("❌ Error fetching contacts:", error);
        res.status(500).json({ success: false, message: "Server error while fetching contacts." });
    }
});

app.get("/contact/:id", adminAuth, async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);
        if (!contact) {
            return res.status(404).json({ success: false, message: "Contact not found" });
        }
        res.status(200).json({ success: true, data: contact });
    } catch (error) {
        console.error("❌ Error fetching contact:", error);
        res.status(500).json({ success: false, message: "Server error while fetching contact." });
    }
});

app.delete("/contact/:id", adminAuth, async (req, res) => {
    try {
        const contact = await Contact.findByIdAndDelete(req.params.id);
        if (!contact) {
            return res.status(404).json({ success: false, message: "Contact not found" });
        }
        res.status(200).json({ success: true, message: "Contact deleted successfully", data: contact });
    } catch (error) {
        console.error("❌ Error deleting contact:", error);
        res.status(500).json({ success: false, message: "Server error while deleting contact." });
    }
});

app.use((err, req, res, next) => {
    console.error("❌ Server Error:", err.stack);
    res.status(500).json({ success: false, message: "Something went wrong" });
});

if (!process.env.VERCEL) {
    app.listen(port, () => {
        console.log(`🚀 Server started on http://localhost:${port}`);
    });
}

module.exports = app;