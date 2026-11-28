const app = require('./app');
const sequelize = require('./config/database');
const Category = require('./models/Category');
require('./models/User');
require('./models/Product');
require('dotenv').config();

const PORT = process.env.PORT || 3001;

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Conexión a la base de datos establecida');

    await sequelize.sync({ alter: true });
    console.log('Modelos sincronizados');

    // Crear categorías iniciales si no existen
    const count = await Category.count();
    if (count === 0) {
      await Category.bulkCreate([
        { nombre: 'Electrónica' },
        { nombre: 'Accesorios' },
        { nombre: 'Hogar' },
        { nombre: 'Ropa' }
      ]);
      console.log('Categorías iniciales creadas');
    }

    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Error al iniciar el servidor:', error);
    process.exit(1);
  }
};

startServer();