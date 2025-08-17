   import express from 'express';
   import cors from 'cors';
   import dotenv from 'dotenv';
   import summaryRoutes from './routes/summaryRoutes.js'; // Ensure to add .js extension

   dotenv.config();

   const app = express();
   const PORT = process.env.PORT || 5000;

   app.use(cors());
   app.use(express.json());

   app.use('/api', summaryRoutes);

   app.listen(PORT, () => {
       console.log(`Server is running on port ${PORT}`);
   });
   