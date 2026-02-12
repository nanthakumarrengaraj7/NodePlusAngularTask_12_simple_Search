// userController.js
const userModel = require("../models/userModel");

exports.create = async (req, res) => {
    try {
        const { name, email } = req.body;

        if (!email || !name)
            return res.status(400).json({ message: 'All Fileds are Required' });

        const existingUser = await userModel.findOne({ email });
        if (existingUser)
            return res.status(400).json({ message: 'User already Exists' })

        const user = await userModel.create({
            name,
            email
        });
        res.status(201).json({
            message: 'User Created',
            user
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

exports.getUser = async (req, res) => {
    try {
        const users = await userModel.find({});
        if (users.length === 0) {
            return res.status(400).json({ message: 'No users in Your DB' })
        }
        res.status(200).json(users);
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

exports.searchUser = async (req, res) => {
    try {
        const keyword = req.query.keyword;

        if (!keyword)
            return res.status(400).json({ message: 'Keyword is required' })

        const users = await userModel.find({
            name: ({ $regex: keyword, $options: 'i' })
        })
        res.status(201).json(users);
    } catch (error) {
        res.status(500).json({ message: 'Server Error during Search' })
    }
}