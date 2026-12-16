import app from "./app";
import config from "./confiq";
import { initDB } from "./db";

const port = config.port;

const main = async () => {
  initDB();

  app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

}

main();