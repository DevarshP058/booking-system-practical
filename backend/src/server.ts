import app from './app.js';
import { sequelize } from './config/db.js';
import { User } from './models/User.js';
import { Booking } from './models/Booking.js';

const PORT = process.env.PORT || 3000;

async function bootstrap() {
  try {
    console.log('Connecting to database...');
    await sequelize.authenticate();
    console.log('Database connected successfully');

    console.log('Syncing database models...');
    const forceSync = process.env.NODE_ENV !== 'production';
    await sequelize.sync({ force: forceSync });
    console.log("Database models synced");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error('Database connection failed');
    console.error(err);
    process.exit(1);
  }
}

bootstrap();
