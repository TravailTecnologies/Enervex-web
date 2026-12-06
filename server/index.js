import 'dotenv/config';
import express from 'express';
import nodemailer from 'nodemailer';

const { SMTP_HOST, SMTP_PORT = 587, SMTP_USER, SMTP_PASS, MAIL_TO, MAIL_FROM, PORT = 3001 } = process.env;
const app = express();
app.use(express.json({ limit: '20kb' }));

const transport = nodemailer.createTransport({
  host: SMTP_HOST, port: +SMTP_PORT, secure: +SMTP_PORT === 465,
  auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined
});
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hits = new Map(); // naive per-IP rate limit: 5 / 10 min

app.post('/api/enquiry', async (req, res) => {
  const ip = req.ip, now = Date.now();
  const recent = (hits.get(ip) || []).filter(t => now - t < 600000);
  if (recent.length >= 5) return res.status(429).json({ error: 'Too many requests. Please try later.' });
  const { name, phone, city, interest, message, website, company, email, segment, bill } = req.body || {};
  if (website) return res.json({ ok: true });                 // honeypot: bots fill this
  if (email && !/^[^\s@]{1,64}@[^\s@]{1,255}$/.test(email)) return res.status(400).json({ error: 'Please enter a valid email.' });
  if (!name?.trim() || !/^[0-9+ ]{10,14}$/.test(phone || '')) return res.status(400).json({ error: 'Name and a valid phone number are required.' });
  hits.set(ip, [...recent, now]);
  try {
    await transport.sendMail({
      from: MAIL_FROM || SMTP_USER, to: MAIL_TO,
      subject: `New enquiry: ${name.trim().slice(0, 60)} (${interest || 'General'})`,
      text: `Name: ${name}\nCompany: ${company || '-'}\nEmail: ${email || '-'}\nSegment: ${segment || '-'}\nBill: ${bill || '-'}\nPhone: ${phone}\nCity: ${city || '-'}\nInterest: ${interest || '-'}\n\n${message || ''}`,
      html: `<h3>New website enquiry</h3><table cellpadding="6">
        <tr><td><b>Name</b></td><td>${esc(name)}</td></tr><tr><td><b>Company</b></td><td>${esc(company)}</td></tr><tr><td><b>Email</b></td><td>${esc(email)}</td></tr><tr><td><b>Segment</b></td><td>${esc(segment)}</td></tr><tr><td><b>Monthly bill</b></td><td>${esc(bill)}</td></tr><tr><td><b>Phone</b></td><td>${esc(phone)}</td></tr>
        <tr><td><b>City</b></td><td>${esc(city)}</td></tr><tr><td><b>Interest</b></td><td>${esc(interest)}</td></tr>
        <tr><td><b>Message</b></td><td>${esc(message)}</td></tr></table>`
    });
    res.json({ ok: true });
  } catch (e) {
    console.error('Mail failed:', e.message);
    res.status(500).json({ error: 'Could not send right now. Please call us.' });
  }
});
app.listen(PORT, () => console.log('Mail API on :' + PORT));
