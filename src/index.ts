import { env } from './utils/env';
import app from './app';
import { connectDatabase } from './database/connection';

const startServer = async () => {
  try {
    // 1. Connect to Database
    await connectDatabase();

    // 2. Start Express Server
    const PORT = env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`Servidor Backend Video corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Error al iniciar el servidor:', error);
    process.exit(1);
  }
};

startServer();
