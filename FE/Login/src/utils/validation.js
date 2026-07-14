export const isEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const isPassword = (password) => {
    return password.length >= 6;
};

export const isEmpty = (value) => {
    return value.trim() === "";
};