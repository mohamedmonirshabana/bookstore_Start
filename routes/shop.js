const express = require('express');
const product = require('../controller/product');

const shoprouter = express.Router();

shoprouter.get('/', product.fetchproduct);

module.exports = shoprouter;