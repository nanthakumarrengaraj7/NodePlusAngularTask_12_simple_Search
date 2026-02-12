// userRoute.js
const express = require('express');
const { getUser, create, searchUser } = require('../controllers/userController');
const router = express.Router();

router.get('/user/getUser', getUser)
router.post('/user/create', create);
router.get('/user/search', searchUser);

module.exports = router;
