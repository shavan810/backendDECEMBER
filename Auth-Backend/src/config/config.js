import dotenv from "dotenv";
dotenv.config();

// !process.env.PORT ? throw new Error(` PORT not define in env`) : null; ---Not used this ways
if (!process.env.PORT) {
  throw Error(` PORT not define in env`);
}

if (!process.env.MONGO_URI) {
  throw Error(` PORT not define in env`);
}

if (!process.env.SALT) {
  throw Error(` PORT not define in env`);
}

if (!process.env.JWT_SECRET) {
  throw Error(` PORT not define in env`);
}
const config = {
  PORT: process.env.PORT,
  MONGO_URI: process.env.MONGO_URI,
  SALT: process.env.SALT,
  JWT_SECRET: process.env.JWT_SECRET,
};

export default config;
