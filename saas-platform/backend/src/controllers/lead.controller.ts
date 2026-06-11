import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';

export async function getLeads(req: Request, res: Response) {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));
    const status = req.query.status as string | undefined;

    const where = status && status !== 'all' ? { status } : {};

    const [leads, total] = await Promise.all([
      prisma.lead.findMany({
        where,
        include: {
          establishment: {
            select: {
              id: true,
              name: true,
              address: true,
              phone: true,
              website: true,
              categories: true,
              aiScore: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.lead.count({ where }),
    ]);

    res.json({
      data: leads,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('[LeadController] getLeads error:', error);
    res.status(500).json({ error: 'Erro ao buscar leads' });
  }
}

export async function getLeadById(req: Request, res: Response) {
  try {
    const { id } = req.params;

    const lead = await prisma.lead.findUnique({
      where: { id },
      include: {
        establishment: {
          include: {
            digitalPresence: true,
          },
        },
      },
    });

    if (!lead) {
      return res.status(404).json({ error: 'Lead não encontrado' });
    }

    res.json({ data: lead });
  } catch (error) {
    console.error('[LeadController] getLeadById error:', error);
    res.status(500).json({ error: 'Erro ao buscar lead' });
  }
}

export async function updateLead(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const { status, score, contactInfo } = req.body;

    const existing = await prisma.lead.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: 'Lead não encontrado' });
    }

    const validStatuses = ['new', 'contacted', 'converted', 'closed'];
    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({
        error: `Status inválido. Valores permitidos: ${validStatuses.join(', ')}`,
      });
    }

    const lead = await prisma.lead.update({
      where: { id },
      data: {
        ...(status && { status }),
        ...(score !== undefined && { score }),
        ...(contactInfo && { contactInfo }),
      },
      include: {
        establishment: {
          select: {
            id: true,
            name: true,
            address: true,
          },
        },
      },
    });

    res.json({ data: lead });
  } catch (error) {
    console.error('[LeadController] updateLead error:', error);
    res.status(500).json({ error: 'Erro ao atualizar lead' });
  }
}

export async function deleteLead(req: Request, res: Response) {
  try {
    const { id } = req.params;

    const existing = await prisma.lead.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: 'Lead não encontrado' });
    }

    await prisma.lead.delete({ where: { id } });

    res.json({ message: 'Lead removido com sucesso' });
  } catch (error) {
    console.error('[LeadController] deleteLead error:', error);
    res.status(500).json({ error: 'Erro ao remover lead' });
  }
}