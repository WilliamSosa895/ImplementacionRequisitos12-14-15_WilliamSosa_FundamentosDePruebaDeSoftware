import bcrypt from 'bcrypt';

const cost = Number(process.env.BCRYPT_COST || 12);

const hashPassword = async (password) => bcrypt.hash(password, cost);

export { hashPassword };
