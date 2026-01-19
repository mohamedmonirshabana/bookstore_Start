const express = require('express');
const router = require('../controller/product');

const adminrouter = express.Router();

adminrouter.get('/add-product',router.getproduct);

adminrouter.post('/add-product',router.postproduct);

module.exports = adminrouter;