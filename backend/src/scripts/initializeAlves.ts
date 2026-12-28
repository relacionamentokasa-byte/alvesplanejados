import bcrypt from 'bcryptjs';
import { prisma } from '../lib/prisma.js';

const adminEmail = 'alvesplanejados@gmail.com';

const main = async () => {
  const password = process.env.ALVES_ADMIN_PASSWORD;
  if (!password) throw new Error('ALVES_ADMIN_PASSWORD não definida no ambiente.');

  await prisma.alvesUser.upsert({
    where: { email: adminEmail },
    update: {
      name: 'Administrador Alves Planejados',
      passwordHash: await bcrypt.hash(password, 10),
      role: 'ADMIN',
      active: true
    },
    create: {
      name: 'Administrador Alves Planejados',
      email: adminEmail,
      passwordHash: await bcrypt.hash(password, 10),
      role: 'ADMIN',
      active: true
    }
  });

  await prisma.alvesConfiguration.upsert({
    where: { id: 'default' },
    update: {},
    create: {
      id: 'default',
      companyData: {
        razaoSocial: 'Alves Planejados e Interiores Ltda.',
        nomeFantasia: 'Alves Planejados',
        cnpj: '',
        ie: '',
        telefone: '',
        whatsapp: '',
        email: '',
        enderecoCompleto: '',
        site: '',
        logoUrl: '/alves_logo.png',
        textoApresentacaoPadrao: 'Cada projeto Alves é pensado para transformar espaços em experiências de conforto, funcionalidade e identidade.',
        mensagemWhatsappPadrao: 'Olá, {CLIENTE}! Sua proposta para o projeto {PROJETO} está pronta. Consulte pelo link: {LINK}',
        termosGarantiaPadrao: '',
        inclusoPadrao: [],
        naoInclusoPadrao: []
      },
      standardClauses: []
    }
  });

  console.log(`Administrador Alves configurado: ${adminEmail}`);
};

main()
  .catch((error) => {
    console.error('Falha ao inicializar o administrador Alves:', error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
