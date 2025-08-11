const { customAlphabet } = require('nanoid');
// 7 character alphabet (alphanumeric)
const alphabet = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const nanoid = customAlphabet(alphabet, 7);

module.exports = () => nanoid();
