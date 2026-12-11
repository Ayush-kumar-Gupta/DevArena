
const validators = require("validator");

const validateSignUpData = (req) => {
    const { firstName, lastName, emailId, password } = req.body;

    if (!firstName?.trim() || !lastName?.trim()) {
        throw new Error("Name is not valid");
    }
    else if (!emailId || !validators.isEmail(emailId)) {
        throw new Error("Email is not valid");
    }
    else if (!password || !validators.isStrongPassword(password)) {
        throw new Error("Add a strong password");
    }
};

module.exports = {
    validateSignUpData,
};
