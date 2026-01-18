import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User';

export class AuthController {
  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      const user = await User.findOne({ where: { email } });

      if (!user || !user.active) {
        return res.status(401).json({ error: 'Credenciais inválidas' });
      }

      const isPasswordValid = await user.comparePassword(password);

      if (!isPasswordValid) {
        return res.status(401).json({ error: 'Credenciais inválidas' });
      }

      const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        process.env.JWT_SECRET || 'secret',
        { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
      );

      return res.json({
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          avatar: user.avatar,
        },
        token,
      });
    } catch (error) {
      console.error('Login error:', error);
      return res.status(500).json({ error: 'Erro ao fazer login' });
    }
  }

  async register(req: Request, res: Response) {
    try {
      const { name, email, password, role, phone } = req.body;

      const existingUser = await User.findOne({ where: { email } });

      if (existingUser) {
        return res.status(400).json({ error: 'Email já cadastrado' });
      }

      const user = await User.create({
        name,
        email,
        password,
        role: role || 'operator',
        phone,
      });

      return res.status(201).json({
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (error) {
      console.error('Register error:', error);
      return res.status(500).json({ error: 'Erro ao criar usuário' });
    }
  }

  async me(req: Request, res: Response) {
    try {
      const user = req.user;

      return res.json({
        id: user!.id,
        name: user!.name,
        email: user!.email,
        role: user!.role,
        avatar: user!.avatar,
        phone: user!.phone,
      });
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao buscar usuário' });
    }
  }

  async updateProfile(req: Request, res: Response) {
    try {
      const user = req.user!;
      const { name, phone, avatar } = req.body;

      await user.update({ name, phone, avatar });

      return res.json({
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        avatar: user.avatar,
      });
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao atualizar perfil' });
    }
  }

  async changePassword(req: Request, res: Response) {
    try {
      const user = req.user!;
      const { currentPassword, newPassword } = req.body;

      const isPasswordValid = await user.comparePassword(currentPassword);

      if (!isPasswordValid) {
        return res.status(401).json({ error: 'Senha atual incorreta' });
      }

      await user.update({ password: newPassword });

      return res.json({ message: 'Senha alterada com sucesso' });
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao alterar senha' });
    }
  }
}
