const router = require('express').Router();
const { Product } = require('../db/models');
// Product
router// добавление
  .route('/')
  .get(async (req, res) => {
    const product = await Product.findAll();
    res.render('product', { product });
  })
  .post(async (req, res) => {
    const { name, describe, img } = req.body;
    try {
      if (name && describe && img) {
        const prod = await Product.create({
          name,
          describe,
          img,
        });
        res.json(prod);
      }
    } catch (error) {
      console.log(error);
      res.json({ error });
    }
  });
router // удаление
  .route('/:id')
  .delete(async (req, res, next) => {
    try {
      const delProd = await Product.destroy({
        where: {
          id: req.params.id,
        },
      });
      res.json({ delProd });
    } catch (error) {
      res.json({ error });
    }
  })
  .get(async (req, res, next) => { // получение одного продукта
    try {
      const { id } = req.params;
      const product = await Product.findOne({
        where: {
          id,
        },
      });
      const { name } = product.dataValues;
      res.render('editProduct', { name, id });
    } catch (error) {
      res.json({ error });
    }
  })
  .put(async (req, res, next) => { // обновление продукта
    try {
      let { name, describe, img } = req.body;
      if (name && describe && img) {
        const prodEdit = await Product.update(
          {
            name,
            describe,
            img,
          },
          {
            where: {
              id: req.params.id,
            },
          },
        );
        return res.json(prodEdit);
      }
      // res.json({ name, describe, price, discount, img });
    } catch (error) {
      // res.json({ error });
      console.log(error);
    }
  });



module.exports = router;
