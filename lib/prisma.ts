import { PrismaClient } from '@prisma/client';

const prismaClientSingleton = () => {
  return new PrismaClient({
    log: ['query', 'info', 'warn', 'error'],
  });
};

declare const globalThis: {
  prismaGlobal: ReturnType<typeof prismaClientSingleton>;
} & typeof global;

const prisma = globalThis.prismaGlobal ?? prismaClientSingleton();

// Exportar como default Y como named export (para compatibilidad)
export default prisma;
export { prisma };

if (process.env.NODE_ENV !== 'production') globalThis.prismaGlobal = prisma;