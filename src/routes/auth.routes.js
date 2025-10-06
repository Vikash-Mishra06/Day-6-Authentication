const express = require('express');
const router = express.Router();
const userModel = require('../models/user.model')

router.post('/register', async (req, res) => {
    const {username, password} = req.body;
    const user = await userModel.create({username, password})
    res.status(201).json({message: "User registered successfully", user});
})

router.post('/login', async(req, res) => {
    const {username, password} = req.body;

    const isUserExists = await userModel.findOne({
        username: username
    })

    if(!isUserExists) {
        return res.status(401).json({message: "User not found"})
    }

    const isPasswordValid = isUserExists.password === password;

    if(!isPasswordValid) {
        return res.status(401).json({message: "Invalid password"})
    }

    res.status(200).json({message: "User loggedIn successfully"})
})

module.exports = router;