import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';

export async function getEstablishments(req: Request, res: Response) {
  const { page = 1, limit = 20, scoreMin } = req.query;
  const skip = (Number(page) - 1) * Number(limit);
  
  const establishments = await prisma.establishment.findMany({
    where: scoreMin ? { aiScore: { gte: Number(scoreMin) } } : {},
    skip,
    take: Number(limit),
    orderBy: { aiScore: 'desc' }
  });
  
  res.json({ data: establishments, page: Number(page) });
}

export async function getEstablishmentById(req: Request, res: Response) {
  const { id } = req.params;
  
  const establishment = await prisma.establishment.findUnique({
    where: { id },
    include: { digitalPresence: true }
  });
  
  if (!establishment) {
    return res.status(404).json({ error: 'Estabelecimento não encontrado' });
  }
  
  res.json(establishment);
}