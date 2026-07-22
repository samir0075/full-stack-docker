import express from 'express';
import cors from 'cors';

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: ['http://localhost:5173', 'http://localhost:5174'],
    credentials: true
    // methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    // allowedHeaders: ['Content-type', 'Authorization']
  })
);

//API ROUTE

app.get('/api/message', (req, res) => {
  res.json({ message: 'Hello from Samir!!!' });
});

const PORT = 4000;

// we used " 0.0.0.0 - i.e, port binding for docker "

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on https://localhost:${PORT}`);
});
