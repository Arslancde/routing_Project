const express = require("express");

const app = express();

app.use(express.json());

app.get("/", function (req, res) {

    res.send("Home Page");

});

app.get("/about", function (req, res) {

    res.send("<h1>This is the Home page</h1>");

});

app.get("/contact", function (req, res) {

    res.send("Contact Page");

});

app.listen(3000, function () {

    console.log("Server running on port 3000");

});