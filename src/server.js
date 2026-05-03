import express from 'express';
import routes from './routes.js';
import cors from 'cors';

const app = express();
const port = 3000;
const host = 'localhost';

app.use(express.json());
app.use(cors({
    origin: '*'
}));
app.use('/', routes);


app.listen(port, () => {
    console.log(`Server is running on http://${host}:${port}`);
})
