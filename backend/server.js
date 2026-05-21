import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get('/api/status', (_req, res) => {
  res.json({ status: 'ok', service: 'resolve-x-backend' });
});

app.get('/api/issues', (_req, res) => {
  res.json({
    issues: [
      { id: 1, title: 'Broken fan in Lab 302', category: 'Electrical', status: 'Pending' },
      { id: 2, title: 'No cold water in Hostel C', category: 'Water', status: 'In Progress' },
    ],
  });
});

app.get('/api/noticeboard', (_req, res) => {
  res.json({
    notices: [
      { id: 1, title: 'Scheduled maintenance April 15', type: 'Update', visibility: 'Public' },
      { id: 2, title: 'Library Wi-Fi upgrade complete', type: 'Announcement', visibility: 'Public' },
    ],
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  return res.json({ message: 'Login endpoint placeholder', email });
});

app.post('/api/auth/signup', (req, res) => {
  const { email, name } = req.body;

  if (!email || !name) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  return res.json({ message: 'Signup endpoint placeholder', email, name });
});

app.listen(port, () => {
  console.log(`ResolveX backend listening at http://localhost:${port}`);
});
