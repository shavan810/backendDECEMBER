import app from "./src/app.js";
import config from './src/config/config.js'
import createCon from "./src/config/connectDB.js";

createCon();

app.listen(config.PORT, () => {
  console.log(`Server  started on ${config.PORT}`);
});
