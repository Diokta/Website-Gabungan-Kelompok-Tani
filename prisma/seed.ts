import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Hash password
  const passwordHash = await bcrypt.hash('password123', 10);

  // 1. Create Super Admin
  const superAdmin = await prisma.user.upsert({
    where: { email: 'super@gapoktan.id' },
    update: {},
    create: {
      email: 'super@gapoktan.id',
      nama: 'Super Admin',
      password_hash: passwordHash,
      role: 'SUPER_ADMIN',
    },
  });

  // 2. Create Poktan
  const poktan1 = await prisma.poktan.create({
    data: {
      nama_poktan: 'Poktan Tani Maju',
      ketua: 'Pak Budi',
      lokasi: 'Dusun Karanganyar',
      komoditas_utama: 'Padi, Palawija',
    },
  });

  const poktan2 = await prisma.poktan.create({
    data: {
      nama_poktan: 'Poktan Sri Rejeki',
      ketua: 'Pak Joko',
      lokasi: 'Desa Makmur Sejahtera',
      komoditas_utama: 'Hortikultura',
    },
  });

  // 3. Create Poktan Admins
  const adminPoktan1 = await prisma.user.upsert({
    where: { email: 'admin@tanimaju.id' },
    update: {},
    create: {
      email: 'admin@tanimaju.id',
      nama: 'Pak Budi (Admin)',
      password_hash: passwordHash,
      role: 'ADMIN_POKTAN',
      poktanId: poktan1.id,
    },
  });

  // 4. Create Products
  const prod1 = await prisma.product.create({
    data: {
      poktanId: poktan1.id,
      nama: 'Beras Mentik Wangi',
      kategori: 'Beras',
      harga: 15000,
      stok: 250,
      satuan: 'kg',
      metode_tanam: 'Organik',
      tanggal_panen: new Date('2024-05-12'),
      status: 'APPROVED',
    },
  });

  const prod2 = await prisma.product.create({
    data: {
      poktanId: poktan2.id,
      nama: 'Sayur Sawi Hijau',
      kategori: 'Sayur Segar',
      harga: 5000,
      stok: 50,
      satuan: 'ikat',
      metode_tanam: 'Semi-Organik',
      tanggal_panen: new Date(),
      status: 'APPROVED',
    },
  });

  const prod3 = await prisma.product.create({
    data: {
      poktanId: poktan1.id,
      nama: 'Jagung Manis',
      kategori: 'Palawija',
      harga: 8000,
      stok: 100,
      satuan: 'kg',
      metode_tanam: 'Non-Organik',
      tanggal_panen: new Date('2024-05-15'),
      status: 'PENDING',
    },
  });

  console.log({ superAdmin, poktan1, poktan2, adminPoktan1, prod1, prod2, prod3 });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
