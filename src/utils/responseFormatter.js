export const successResponse = (res, statusCode, message, data = null, meta = null) => {
  const response = {
    status: 'success',
    message,
  };

  if (data) response.data = data;
  if (meta) response.meta = meta;

  return res.status(statusCode).json(response);
};

export const errorResponse = (res, statusCode, message, errors = null) => {
  const response = {
    status: 'error',
    message,
  };

  if (errors) response.errors = errors;

  return res.status(statusCode).json(response);
};
