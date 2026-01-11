import { Request, Response } from 'express';
import db from '../utils/db';
import { contactSchema } from '../types/validation';

export const createContactMessage = async (req: Request, res: Response) => {
  try {
    const validated = contactSchema.parse(req.body);

    const [result]: any = await db.query(
      'INSERT INTO contact_messages (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)',
      [validated.name, validated.email, validated.phone || null, validated.subject, validated.message]
    );

    res.status(201).json({ success: true, message: 'Message envoyé avec succès', data: { id: result.insertId } });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getAllMessages = async (req: Request, res: Response) => {
  try {
    const [messages] = await db.query('SELECT * FROM contact_messages ORDER BY createdAt DESC');

    res.json({ success: true, messages });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
};

export const updateMessageStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    await db.query('UPDATE contact_messages SET status = ? WHERE id = ?', [status, parseInt(id)]);

    res.json({ success: true, message: 'Statut mis à jour' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
};
