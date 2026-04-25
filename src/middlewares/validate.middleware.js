export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    const errors = {};
    for (const issue of result.error.issues) {
      const field = issue.path[0];
      if (!errors[field]) {
        errors[field] = issue.message
          .replace(
            "Invalid input: expected string, received undefined",
            `${field} wajib diisi`,
          )
          .replace("Required", `${field} wajib diisi`);
      }
    }
    return res.status(400).json({
      message: "Validation error",
      errors,
    });
  }

  req.body = result.data;
  next();
};
