const express = require("express");
const session = require("express-session");
const bodyParser = require("body-parser");
const path = require("path"); // ← bunu ekledik
require("dotenv").config();

const bot = require("./bot/bot");
const apiRoutes = require("./api/api");
const panelRoutes = require("./panel/panel");

const app = express();

// Middlewares
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(session({ secret: "ticket_secret", resave: false, saveUninitialized: true }));

// View Engine (panel için)
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "panel", "views")); // ← views yolu doğru verildi

// Routes
app.use("/api", apiRoutes);
app.use("/", panelRoutes);
app.use(express.static("public"));


// Kök dizin yönlendirme
app.get("/", (req, res) => res.redirect("/login"));

// Server
app.listen(3000, () => console.log("🚀 Sunucu çalışıyor: http://localhost:3000"));
