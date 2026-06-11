import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export async function register(req: Request, res: Response) {
  const { email, password, name } = req.body;
  
  if (!process.env.DATABASE_URL) {
    return res.status(201).json({ 
      user: { id: 'demo-' + Date.now(), email, name }, 
      token: jwt.sign({ userId: 'demo', email }, 'demo-secret', { expiresIn: '7d' })
    });
  }
  
  const { prisma } = await import('../lib/prisma');
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    return res.status(400).json({ error: 'Email já cadastrado' });
  }
  
  const passwordHash = await bcrypt.hash(password, 12);
  
  const user = await prisma.user.create({
    data: { email, passwordHash, name },
  });
  
  const token = jwt.sign(
    { userId: user.id, email: user.email },
    process.env.JWT_SECRET || 'secret',
    { expiresIn: '7d' }
  );
  
  res.status(201).json({ user: { id: user.id, email: user.email, name: user.name }, token });
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body;
  
  if (!process.env.DATABASE_URL) {
    return res.json({ 
      user: { id: 'demo', email, name: 'Demo User' }, 
      token: jwt.sign({ userId: 'demo', email }, 'demo-secret', { expiresIn: '7d' })
    });
  }
  
  const { prisma } = await import('../lib/prisma');
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return res.status(400).json({ error: 'Credenciais inválidas' });
  }
  
  const validPassword = await bcrypt.compare(password, user.passwordHash);
  if (!validPassword) {
    return res.status(400).json({ error: 'Credenciais inválidas' });
  }
  
  const token = jwt.sign(
    { userId: user.id, email: user.email },
    process.env.JWT_SECRET || 'secret',
    { expiresIn: '7d' }
  );
  
  res.json({ user: { id: user.id, email: user.email, name: user.name }, token });
}

export async function getProfile(req: Request, res: Response) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Não autorizado' });
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret') as any;
    const user = await prisma.user.findUnique({ where: { id: decoded.userId } });
    res.json({ user: { id: user?.id, email: user?.email, name: user?.name } });
  } catch {
    res.status(401).json({ error: 'Token inválido' });
  }
}