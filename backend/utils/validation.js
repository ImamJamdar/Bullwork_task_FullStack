// Input validation utilities

const validateEmail = (email) => {
    const re = /^\S+@\S+\.\S+$/;
    return re.test(email);
};

const validatePassword = (password) => {
    return password && password.length >= 6;
};

const validateVehicleNumber = (vehicleNumber) => {
    // Basic validation - can be customized based on requirements
    return vehicleNumber && vehicleNumber.trim().length > 0;
};

const validateRequired = (fields, body) => {
    const errors = [];

    fields.forEach(field => {
        if (!body[field] || body[field].toString().trim() === '') {
            errors.push(`${field} is required`);
        }
    });

    return errors;
};

module.exports = {
    validateEmail,
    validatePassword,
    validateVehicleNumber,
    validateRequired
};
