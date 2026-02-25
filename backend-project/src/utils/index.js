export const handleError = (error, res) => {
    console.error(error);
    res.status(500).json({ message: 'An error occurred', error: error.message });
};

export const validateRequestBody = (schema) => {
    return (req, res, next) => {
        const { error } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({ message: error.details[0].message });
        }
        next();
    };
};

export const logRequest = (req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
};