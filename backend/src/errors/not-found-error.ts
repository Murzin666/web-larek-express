class NotFoundError extends Error {
  public statusCode: number;

  constructor(message: string = 'Ресурс не найден') {
    super(message);
    this.statusCode = 404;
    this.name = 'NotFoundError';
  }
}

export default NotFoundError;