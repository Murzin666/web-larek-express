import { body } from 'express-validator';

export const validateOrder = [
  body('payment')
    .isIn(['card', 'online'])
    .withMessage('Метод оплаты должен быть "card" или "online"'),

  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Введите корректный email'),

  body('phone')
    .notEmpty()
    .withMessage('Телефон обязателен')
    .isLength({ min: 5 })
    .withMessage('Телефон должен содержать минимум 5 символов'),

  body('address')
    .notEmpty()
    .withMessage('Адрес обязателен')
    .isLength({ min: 3 })
    .withMessage('Адрес должен содержать минимум 3 символа'),

  body('total')
    .isNumeric()
    .withMessage('Общая сумма должна быть числом')
    .isFloat({ min: 0.01 })
    .withMessage('Сумма должна быть больше 0'),

  body('items')
    .isArray({ min: 1 })
    .withMessage('Заказ должен содержать минимум один товар'),

  body('items.*')
    .isMongoId()
    .withMessage('Каждый элемент items должен быть валидным MongoDB ID')
];

export const validateProduct = [
  body('title')
    .notEmpty()
    .withMessage('Название товара обязательно')
    .isLength({ min: 2, max: 30 })
    .withMessage('Название должно содержать от 2 до 30 символов'),

  body('image')
    .notEmpty()
    .withMessage('Изображение обязательно')
    .isObject()
    .withMessage('Изображение должно быть объектом'),

  body('image.fileName')
    .notEmpty()
    .withMessage('Имя файла обязательно'),

  body('image.originalName')
    .notEmpty()
    .withMessage('Оригинальное имя файла обязательно'),

  body('category')
    .notEmpty()
    .withMessage('Категория обязательна'),

  body('description')
    .optional()
    .isString()
    .withMessage('Описание должно быть строкой'),

  body('price')
    .optional({ values: 'null' })
    .isFloat({ min: 0 })
    .withMessage('Цена должна быть числом больше или равным 0')
    .custom((value) => {
      if (value === null || value === undefined) return true;
      return !isNaN(parseFloat(value)) && isFinite(value);
    })
    .withMessage('Цена должна быть валидным числом')
];

export default {
  validateOrder,
  validateProduct
};