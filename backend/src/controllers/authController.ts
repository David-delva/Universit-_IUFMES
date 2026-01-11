import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import db from '../utils/db';
import { loginSchema } from '../types/validation';

export const login = async (req: Request, res: Response) => {
  try {
    const validated = loginSchema.parse(req.body);

    const [rows]: any = await db.query('SELECT * FROM users WHERE email = ?', [validated.email]);
    const user = rows[0];

    if (!user) {
      return res.status(401).json({ success: false, message: 'Identifiants invalides' });
    }

    const isPasswordValid = await bcrypt.compare(validated.password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ success: false, message: 'Identifiants invalides' });
    }

    const jwtSecret = process.env.JWT_SECRET || 'fallback-secret-key-for-development';
    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      jwtSecret,
      { expiresIn: '7d' }
    );

    res.cookie('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      success: true,
      user: { id: user.id, email: user.email, role: user.role },
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const logout = (req: Request, res: Response) => {
  res.clearCookie('auth_token');
  res.json({ success: true, message: 'Déconnexion réussie' });
};

export const me = async (req: Request, res: Response) => {
  try {
    const [rows]: any = await db.query('SELECT id, email, role FROM users WHERE id = ?', [req.user!.userId]);
    const user = rows[0];

    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
};
