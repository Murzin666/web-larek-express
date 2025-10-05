import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { faker } from '@faker-js/faker';
import Product from '../models/product';
import BadRequestError from '../errors/bad-request-error';

const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Проверка валидации
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return next(new BadRequestError('Ошибка валидации данных'));
    }

    const { payment, email, phone, address, total, items } = req.body;

    const products = await Product.find({ _id: { $in: items } });

    // переданный _id существует в базе;
    if (products.length !== items.length) {
      const foundIds = products.map(product => product._id.toString());
      const missingIds = items.filter((id: string) => !foundIds.includes(id));

      return next(new BadRequestError(`Товары с ID: ${missingIds.join(', ')} не найдены`));
    }

    // товар продается, т. е. поле price не равно null
    const unavailableProducts = products.filter(product => product.price === null);
    if (unavailableProducts.length > 0) {
      const unavailableItems = unavailableProducts.map(product => product._id.toString())
      return next(new BadRequestError(`Товары с ID: ${unavailableItems.join(', ')} недоступны для покупки`));
    }

    // стоимость переданных товаров в сумме равна total.
    const calculatedTotal = products.reduce((sum, product) => {
      return sum + product.price!;
    }, 0);

    if (Math.abs(calculatedTotal - total) > 0.01) {
      return next(new BadRequestError(`Неверная общая сумма заказа. Ожидалось: ${calculatedTotal}, получено: ${total}`));
    }

    const orderId = faker.string.uuid();

    res.status(201).json({
      id: orderId,
      total: total,
    });

  } catch (error) {
    console.error('Ошибка при создании заказа:', error);
    res.status(500).json({
      success: false,
      message: 'Внутренняя ошибка сервера'
    });
  }
};

export default createOrder;