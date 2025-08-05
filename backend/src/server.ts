import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { sendMail } from './sendMail';
import { ContactForm } from './graphClient'; 
import { handlePost } from './turnstile';

dotenv.config();

const app = express();
const PORT = 5174;

app.use(cors());
app.use(express.json());

/*
app.post('/api/contact', (req: Request, res: Response) => {
  const data: ContactForm = req.body;

  console.log('Received contact form:', data);

  res.status(200).json({ message: 'Contact form received successfully' });
});
*/

app.post('/api/contact', async(req: Request, res: Response) => {
  const data: ContactForm = req.body;

  try {
    await sendMail(data);
    res.status(200).json({ message: 'Email sent successfully'});
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ message: 'Failed to send email', error});
  }
});

app.post('/api/verify-turnstile', async(req: Request, res: Response) => {
  try {
    await handlePost(req, res);
    res.status(200).json({ message: 'Capcha sent successfully'});
    console.log("Capcha successful");
  } catch (error) {
    console.error('Error sending capcha:', error);
    res.status(500).json({ message: 'Failed to send capcha', error});
  }
});

app.get('/', (req, res) => {
  res.send('Backend server is running.');
});


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
