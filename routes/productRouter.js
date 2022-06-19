const router = require('express').Router();
const { log } = require('osmosis');
const { Product } = require('../db/models');
// Product
router // добавление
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
  // .get(async (req, res, next) => {
  //   // получение одного продукта
  //   try {
  //     // const { id } = req.params;
  //     // console.log(id);
  //     // const product = await Product.findOne({
  //     //   where: {
  //     //     id,
  //     //   },
  //     // });
  //     const prodChange = await Product.findAll({
  //       where: { id: req.params.id },
  //     });
  //     // console.log(product);
  //     // const { name } = product.dataValues;
  //     // res.render('editProduct', { name, id });
  //     res.json({ prodChange });
  //   } catch (error) {
  //     res.json({ error });
  //   }
  // })
  // .post(async (req, res, next) => {
  //   try {
  //     const { name, describe, img } = req.body;
  //     if (name && describe && img) {
  //       const prodChange = await Product.findAll({
  //         where: { id: req.params.id },
  //       });
  //       // console.log(product);
  //       prodChange.title = req.body.title;
  //       await prodChange.save();
  //       res.json({ prodChange });
  //     }
  //   } catch (error) {
  //     res.json({ error });
  //   }
  // });
  .put(async (req, res, next) => {
    // обновление продукта
    try {
      let { name, describe } = req.body;
      if (name && describe) {
        const prodEdit = await Product.update(
          {
            name,
            describe,
          },
          {
            where: {
              id: req.params.id,
            },
          }
        );
        return res.json(prodEdit);
      }
    } catch (error) {
      console.log(error);
    }
  })
  .post(async (req, res, next) => {
    try {
      const { name, describe } = req.body;
      if (name && describe) {
        const prodChange = await Product.update(
          { name, describe },
          {
            where: { id: req.params.id },
          },
        );
        // console.log(product);
        prodChange.title = req.body.title;
        await prodChange.save();
        res.json({ prodChange });
      }
    } catch (error) {
      res.json({ error });
    }
  });

module.exports = router;
