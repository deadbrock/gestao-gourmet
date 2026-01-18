import { sequelize } from './connection';
import { User, Product, Service, Customer } from '../models';
import bcrypt from 'bcryptjs';

async function seed() {
  try {
    console.log('🌱 Iniciando seed do banco de dados...');

    // Sincronizar banco de dados
    await sequelize.sync({ force: true });
    console.log('✅ Banco de dados sincronizado');

    // Criar usuário admin
    await User.create({
      name: 'Administrador',
      email: 'admin@pipoca.com',
      password: 'admin123',
      role: 'admin',
      phone: '+5511999999999',
      active: true,
    });
    console.log('✅ Usuário admin criado');

    // Criar produtos de exemplo
    const produtos = [
      {
        name: 'Pipoca Doce Caramelo',
        description: 'Deliciosa pipoca doce com caramelo artesanal',
        category: 'pipoca' as const,
        type: 'produto' as const,
        price: 25.00,
        cost: 8.00,
        stock: 50,
        minStock: 10,
        sabor: 'caramelo',
        tamanho: 'grande',
        active: true,
        featured: true,
      },
      {
        name: 'Pipoca Salgada Premium',
        description: 'Pipoca salgada com manteiga especial',
        category: 'pipoca' as const,
        type: 'produto' as const,
        price: 20.00,
        cost: 6.00,
        stock: 80,
        minStock: 15,
        sabor: 'manteiga',
        tamanho: 'grande',
        active: true,
        featured: true,
      },
      {
        name: 'Pipoca Gourmet Chocolate',
        description: 'Pipoca coberta com chocolate belga',
        category: 'pipoca' as const,
        type: 'produto' as const,
        price: 30.00,
        cost: 12.00,
        stock: 40,
        minStock: 8,
        sabor: 'chocolate',
        tamanho: 'grande',
        active: true,
        featured: true,
      },
      {
        name: 'Refrigerante Lata',
        description: 'Refrigerante gelado 350ml',
        category: 'bebida' as const,
        type: 'produto' as const,
        price: 5.00,
        cost: 2.00,
        stock: 200,
        minStock: 50,
        active: true,
        featured: false,
      },
      {
        name: 'Combo Festa',
        description: '3 pipocas grandes + 4 refrigerantes',
        category: 'combo' as const,
        type: 'produto' as const,
        price: 85.00,
        cost: 35.00,
        stock: 20,
        minStock: 5,
        active: true,
        featured: true,
      },
    ];

    for (const produto of produtos) {
      await Product.create(produto);
    }
    console.log(`✅ ${produtos.length} produtos criados`);

    // Criar serviços de exemplo
    const servicos = [
      {
        name: 'Carrinho de Pipoca Tradicional',
        description: 'Carrinho completo com máquina de pipoca profissional',
        type: 'aluguel_carrinho' as const,
        pricePerHour: 150.00,
        pricePerDay: 800.00,
        pricePerEvent: 1200.00,
        deposit: 300.00,
        maxDistance: 50,
        transportFee: 3.00,
        active: true,
        featured: true,
        includes: 'Carrinho, máquina, operador, ingredientes básicos',
        requirements: 'Local coberto, tomada 220V',
      },
      {
        name: 'Estande Gourmet Completo',
        description: 'Estande premium com decoração personalizada',
        type: 'aluguel_estande' as const,
        pricePerDay: 1500.00,
        pricePerEvent: 2500.00,
        deposit: 500.00,
        maxDistance: 100,
        transportFee: 5.00,
        active: true,
        featured: true,
        includes: 'Estande decorado, equipamentos, 2 operadores',
        requirements: 'Espaço mínimo 4x4m, energia elétrica',
      },
      {
        name: 'Pacote Evento Premium',
        description: 'Solução completa para eventos de até 200 pessoas',
        type: 'evento' as const,
        pricePerEvent: 3500.00,
        deposit: 700.00,
        active: true,
        featured: true,
        includes: 'Estande, operadores, pipoca ilimitada, decoração',
        requirements: 'Contratação com 15 dias de antecedência',
      },
    ];

    for (const servico of servicos) {
      await Service.create(servico);
    }
    console.log(`✅ ${servicos.length} serviços criados`);

    // Criar clientes de exemplo
    const clientes = [
      {
        name: 'Maria Silva',
        email: 'maria@email.com',
        phone: '+5511988887777',
        address: 'Rua das Flores, 123',
        city: 'São Paulo',
        state: 'SP',
        zipCode: '01234-567',
        source: 'manual' as const,
        active: true,
      },
      {
        name: 'João Santos',
        phone: '+5511977776666',
        address: 'Av. Paulista, 1000',
        city: 'São Paulo',
        state: 'SP',
        source: 'chatbot' as const,
        active: true,
      },
      {
        name: 'Ana Costa',
        email: 'ana@email.com',
        phone: '+5511966665555',
        city: 'São Paulo',
        state: 'SP',
        source: 'website' as const,
        active: true,
      },
    ];

    for (const cliente of clientes) {
      await Customer.create(cliente);
    }
    console.log(`✅ ${clientes.length} clientes criados`);

    console.log('');
    console.log('🎉 Seed concluído com sucesso!');
    console.log('');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📊 DADOS CRIADOS');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('');
    console.log('  👤 1 usuário administrador');
    console.log(`  📦 ${produtos.length} produtos`);
    console.log(`  🚚 ${servicos.length} serviços`);
    console.log(`  👥 ${clientes.length} clientes`);
    console.log('');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🔑 CREDENCIAIS DE ACESSO');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('');
    console.log('  📧 Email: admin@pipoca.com');
    console.log('  🔒 Senha: admin123');
    console.log('');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('');

    process.exit(0);
  } catch (error) {
    console.error('❌ Erro ao executar seed:', error);
    process.exit(1);
  }
}

seed();
