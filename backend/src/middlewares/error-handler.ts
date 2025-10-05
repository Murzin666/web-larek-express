import { ErrorRequestHandler } from 'express';
import { Error as MongooseError } from 'mongoose';
import BadRequestError from '../errors/bad-request-error';
import ConflictError from '../errors/conflict-errors';
import NotFoundError from '../errors/not-found-error';

interface ErrorResponse {
  message: string;
}

const errorHandler: ErrorRequestHandler = (error, req, res, next) => {
  console.error('Error:', error);

  let statusCode = 500;
  let message = 'Внутренняя ошибка сервера';

  if (error instanceof BadRequestError) {
    statusCode = error.statusCode;
    message = error.message;
  }
  else if (error instanceof ConflictError) {
    statusCode = error.statusCode;
    message = error.message;
  }
  else if (error instanceof NotFoundError) {
    statusCode = error.statusCode;
    message = error.message;
  }

  else if (error instanceof MongooseError.ValidationError) {
    statusCode = 400;
    message = 'переданы некорректные данные в методы создания товара, заказа';
  }

  else if (error instanceof MongooseError.CastError) {
    statusCode = 400;
    message = 'Передан некорректный ID';
  }

  else if (error instanceof Error && error.message.includes('E11000')) {
    statusCode = 409;
    message = 'ошибка при создании товара с уже существующим полем title';
  }

  else if (error.isJoi) {
    statusCode = 400;
    message = 'переданы некорректные данные в методы создания товара, заказа';
  }

  const errorResponse: ErrorResponse = { message };

  res.status(statusCode).json(errorResponse);
};

export default errorHandler;