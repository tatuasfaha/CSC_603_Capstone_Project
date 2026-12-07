import { settings } from "./config.js";
import { createChat } from "./service.js";
import { createApp } from "./app.js";

const config = settings();
const port = Number(process.env.PORT || 3001);

createApp(createChat(config), config.mode, port)
  .listen(port, "127.0.0.1", () => {
    console.log(
      `AI Advice Nurse: http://127.0.0.1:${port} (${config.mode})`
    );
  });