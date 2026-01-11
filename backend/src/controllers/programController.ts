import { Request, Response } from 'express';
import db from '../utils/db';

export const getAllPrograms = async (req: Request, res: Response) => {
  try {
    const [programs]: any = await db.query(
      'SELECT * FROM programs WHERE isActive = TRUE ORDER BY createdAt DESC'
    );

    for (const program of programs) {
      const [teachers] = await db.query(
        'SELECT id, name, title, specialty FROM teachers WHERE programId = ?',
        [program.id]
      );
      program.teachers = teachers;
    }

    res.json({ success: true, programs });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
};

export const getProgramBySlug = async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;

    const [programs]: any = await db.query('SELECT * FROM programs WHERE slug = ?', [slug]);
    const program = programs[0];

    if (!program) {
      return res.status(404).json({ success: false, message: 'Programme non trouvé' });
    }

    const [teachers] = await db.query('SELECT * FROM teachers WHERE programId = ?', [program.id]);
    program.teachers = teachers;

    res.json({ success: true, program });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
};
