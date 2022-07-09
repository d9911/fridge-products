const router = require('express').Router();
// const { log } = require('osmosis');
const { Category } = require('../db/models');

router// добавление
  .route('/')

  .get(async (req, res) => {
    const categor = await Category.findAll();
    // console.log(categor);
    res.render('categories', { categor });
  });
module.exports = router;
