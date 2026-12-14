module.exports = (error, req, res, next) => {
  let status = error.status || 500;
  if (error.name === "ValidationError" || error.name === "CastError")
    status = 400;
  if (status === 500) console.error(error);
  res.status(status).json({
    success: false,
    message: status === 500 ? "Server error" : error.message
  });
};