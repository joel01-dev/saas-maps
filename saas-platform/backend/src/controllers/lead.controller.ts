import { Request, Response } from 'express';

export async function getLeads(req: Request, res: Response) {
  const { page = 1, limit = 20, status } = req.query;
  
  res.json([]);
}

export async function getLeadById(req: Request, res: Response) {
  const { id } = req.params;
  res.status(404).json({ error: 'Lead não encontrado' });
}