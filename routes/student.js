const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

// Add Student
router.post("/add", async (req, res) => {

    try {

        const { name, age, email, phone } = req.body;

        const student = new Student({
            name,
            age,
            email,
            phone
        });

        await student.save();

        res.redirect("/success.html");

    } catch (error) {

        if (error.code === 11000) {
            return res.send("<h2>Email already exists.</h2><br><a href='/add.html'>Go Back</a>");
        }

        console.log(error);

        res.status(500).send("Server Error");

    }

});

// Search by Name
router.get("/search", async (req, res) => {

    try {

        const { type, value } = req.query;

        let students = [];

        if (type === "name") {

            students = await Student.find({
                name: new RegExp(value, "i")
            });

        }

        else if (type === "age") {

            students = await Student.find({
                age: Number(value)
            });

        }

        res.json(students);

    }

    catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }

});

module.exports = router;