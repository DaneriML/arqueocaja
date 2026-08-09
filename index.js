import express from 'express';
import sequelize from './src/config/database.js';


const app = express();
app.use(express.json());

//Probar la conexión y el servidor

async function main() {
    try {
        await sequelize.authenticate();
        console.log('conexión a SQLite se establecio correctamente');

        await sequelize.sync();
        console.log('Tablas sincronizadas correctamente');

        app.listen(3000, () => {
            console.log('Servidor escuchando en el puerto 3000');
        });

        app.get('/', (req, res) => {
            res.send('Servidor funcionando correctamente, bienvenidos a la API de Arqueo de Caja');
        });


    } catch (error) {
        console.error('Error al conectar a la base de datos:', error);
    }
}
main();