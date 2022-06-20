const router = require('express').Router();
const { log } = require('osmosis');
const { Product, Category } = require('../db/models');
// Product
router // добавление
  .route('/')
  .get(async (req, res) => {
    const product = await Product.findAll();
    const category = await Category.findAll();
    res.render('product', { product, category });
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
  });

router // обновление продукта
  .route('/edit/:id')
  // .post(async (req, res, next) => {
  //   try {
  //     const { name, describe } = req.body;
  //     if (name && describe) {
  //       const prodChange = await Product.update(
  //         { name, describe },
  //         {
  //           where: { id: req.params.id },
  //         }
  //       );
  //       // console.log(product);
  //       prodChange.title = req.body.title;
  //       await prodChange.save();
  //       res.json({ prodChange });
  //     }
  //   } catch (error) {
  //     res.json({ error });
  //   }
  // })
  .put(async (req, res, next) => {
    console.log('data', req.body);

    try {
      let { inputName, inputDesc } = req.body;
      // console.log('1');
      console.log(req.body);
      if (inputName && inputDesc) {
        // console.log('2');
        const prodEdit = await Product.update(
          // where:
          {
            name: inputName,
            describe: inputDesc,
          },
          {
            where: {
              id: req.params.id,
            },
          },
        );
        console.log('3');
        return res.json(prodEdit);
      }
    } catch (error) {
      console.log(error);
    }
  });

module.exports = router;
