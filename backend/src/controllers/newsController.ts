import { Request, Response } from 'express';
import db from '../utils/db';
import { createNewsSchema, updateNewsSchema } from '../types/newsValidation';

export const getPublicNews = async (req: Request, res: Response) => {
  try {
    const { category, limit = '10' } = req.query;
    
    let query = 'SELECT * FROM news WHERE status = "PUBLISHED"';
    const params: any[] = [];
    
    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }
    
    query += ' ORDER BY publishedAt DESC LIMIT ?';
    params.push(parseInt(limit as string));

    const [news] = await db.query(query, params);

    res.json({ success: true, data: news });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
};

export const getNewsBySlug = async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;
    
    const [news]: any = await db.query('SELECT * FROM news WHERE slug = ? AND status = "PUBLISHED"', [slug]);

    if (!news[0]) {
      return res.status(404).json({ success: false, message: 'Actualité non trouvée' });
    }

    res.json({ success: true, data: news[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
};

export const getAllNewsAdmin = async (req: Request, res: Response) => {
  try {
    const [news] = await db.query('SELECT * FROM news ORDER BY createdAt DESC');

    res.json({ success: true, data: news });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
};

export const createNews = async (req: Request, res: Response) => {
  try {
    const validated = createNewsSchema.parse(req.body);
    
    const slug = validated.title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

    const publishedAt = validated.status === 'PUBLISHED' ? new Date() : null;

    const [result]: any = await db.query(
      'INSERT INTO news (title, slug, excerpt, content, imageUrl, category, status, publishedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [validated.title, slug, validated.excerpt, validated.content, validated.imageUrl || null, validated.category, validated.status, publishedAt]
    );

    res.status(201).json({ success: true, data: { id: result.insertId } });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ success: false, message: error.errors[0].message });
    }
    res.status(500).json({ success: false, message: 'Erreur serveur: ' + error.message });
  }
};

export const updateNews = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const validated = updateNewsSchema.parse(req.body);

    const fields: string[] = [];
    const values: any[] = [];
    
    if (validated.title) {
      fields.push('title = ?');
      values.push(validated.title);
      const slug = validated.title
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
      fields.push('slug = ?');
      values.push(slug);
    }
    if (validated.excerpt) {
      fields.push('excerpt = ?');
      values.push(validated.excerpt);
    }
    if (validated.content) {
      fields.push('content = ?');
      values.push(validated.content);
    }
    if (validated.imageUrl !== undefined) {
      fields.push('imageUrl = ?');
      values.push(validated.imageUrl);
    }
    if (validated.category) {
      fields.push('category = ?');
      values.push(validated.category);
    }
    if (validated.status) {
      fields.push('status = ?');
      values.push(validated.status);
      
      if (validated.status === 'PUBLISHED') {
        const [existing]: any = await db.query('SELECT status FROM news WHERE id = ?', [parseInt(id)]);
        if (existing[0]?.status !== 'PUBLISHED') {
          fields.push('publishedAt = ?');
          values.push(new Date());
        }
      }
    }

    values.push(parseInt(id));
    await db.query(`UPDATE news SET ${fields.join(', ')} WHERE id = ?`, values);

    res.json({ success: true, message: 'Actualité mise à jour' });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ success: false, message: error.errors[0].message });
    }
    res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
};

export const deleteNews = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await db.query('DELETE FROM news WHERE id = ?', [parseInt(id)]);

    res.json({ success: true, message: 'Actualité supprimée' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
};
