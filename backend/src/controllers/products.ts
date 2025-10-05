import { Request, Response, NextFunction } from 'express';
import product from '../models/product';
import { Error as MongooseError } from 'mongoose';
import BadRequestError from '../errors/bad-request-error';
import  ConflictError from '../errors/conflict-errors';

export const getProducts = (req: Request, res: Response, next: NextFunction) => {
    return product.find({})
      .then(product => res.send({ data: product, total: product.length }))
      .catch((error) => {
            console.error('Ошибка при получении товаров:', error);
            return next(error);
        });
}

export const createProduct = (req: Request, res: Response, next: NextFunction) => {
    const { description, image, title, category, price } = req.body;

    return product.create({ description, image, title, category, price })
        .then(product => res.status(201).send({ data: product }))
        .catch((error) => {
            console.error('Ошибка при создании товара:', error);

            if (error instanceof ConflictError) {
                return next(error);
            }

            if (error instanceof MongooseError.ValidationError) {
                return next(new BadRequestError('Ошибка валидации данных при создании товара'));
            }

            if (error.code === 11000) {
                return next(new ConflictError('Товар с таким названием уже существует'));
            }

            if (error instanceof MongooseError.CastError) {
                return next(new BadRequestError('Некорректный формат данных'));
            }

            return next(error);
        });
}