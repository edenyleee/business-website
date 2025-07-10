import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { sendMail } from './sendMail';

dotenv.config();

const app = express();
const PORT = 5174;

app.use(cors());
app.use(express.json());

interface ContactForm {
  fullName: string;
  company?: string;
  email: string;
  phone?: string;
  message: string;
}

app.post('/api/contact', (req: Request, res: Response) => {
  const data: ContactForm = req.body;

  console.log('Received contact form:', data);

  res.status(200).json({ message: 'Contact form received successfully' });
});

app.post('/api/send-mail', async(req: Request, res: Response) => {
  try {
    await sendMail();
    res.status(200).json({ message: 'Email sent successfully'});
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ message: 'Failed to send email', error});
  }
});

app.get('/', (req, res) => {
  res.send('Backend server is running.');
});


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
