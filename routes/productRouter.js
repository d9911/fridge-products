const router = require('express').Router();
const { log } = require('osmosis');
const { Product, Category } = require('../db/models');
const upload = require('../middlewares/multer.middleware'); // подключаем multer
// Product
const fs = require('fs').promises;
router // добавление
  .route('/')
  .get(async (req, res) => {
    const product = await Product.findAll({
      include: { model: Category },
      // where: { user_id: req.locals.userId || 1 },
      order: [['createdAt', 'ASC']],
    });
    const category = await Category.findAll();
    res.render('product', { product, category });
  })
  .post(upload.single('image'), async (req, res) => {
    // добавление фото
    console.log(req.file, 'req.file');
    // const { name, describe, img } = req.body;
    try {
      const category = await Category.findOne({
        where: {
          id: req.body.category,
        },
      });
      // console.log('category', category.dataValues.id);

      // if (name && describe && img) {
      const prod = await Product.create({
        // name: name,
        // describe: describe,
        ...req.body,
        img: req.file.path.replace('public', ''), //измениение пути картинки
        category_id: category.dataValues.id,
      });
      // console.log('prod--------->', prod);
      res.json({ prod });
      // }
    } catch (error) {
      console.log(error);
      res.json({ error });
    }
  });
router // удаление
  .route('/:id')
  .delete(async (req, res, next) => {
    // console.log('----->>>>', req.tytle);

    try {
      const id = req.params.id;
      const prod = await Product.findOne({
        where: {
          id,
        },
      });
      const img
      console.log(img, '->><<<---');
      const delProd = await Product.destroy({
        where: {
          id: req.params.id,
        },
      });
      // try {
      //   const delImg = req.file.path;
      // await fs.unlink(
      //   `public${req.body.img}`
      // ); // удаление фото
      // } catch (error) {
      //   console.log(error);
      // }
      console.log(req.file.path, 'req.file.path');
      console.log('--->', req.body.img);
      fs.unlink(`public${req.body.img}`);
      res.json({ delProd });
    } catch (error) {
      res.json({ error });
    }
  });

router // обновление продукта
  .route('/edit/:id')

  // prodChange.title = req.body.title;
  //       await prodChange.save();
  //       res.json({ prodChange });

  .put(async (req, res, next) => {
    console.log('data', req.body);
    try {
      let { inputName, inputDesc } = req.body;
      // console.log('1', req.body);
      if (inputName && inputDesc) {
        // console.log('2');
        const prodEdit = await Product.update(
          { name: inputName, describe: inputDesc },
          { where: { id: req.params.id } }
        );
        // console.log('3', { name: inputName, describe: inputDesc });
        return res.json({ name: inputName, describe: inputDesc });
      }
    } catch (error) {
      console.log(error);
    }
  });

module.exports = router;
