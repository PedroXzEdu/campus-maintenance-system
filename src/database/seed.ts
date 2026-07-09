import { DataSource } from 'typeorm';
import { dataSourceOptions } from './data-source';

async function seed() {
  const ds = new DataSource(dataSourceOptions);
  await ds.initialize();

  const qr = ds.createQueryRunner();
  await qr.connect();

  try {
    await qr.query(`
      INSERT INTO categorias (id, nome, descricao, criado_em) VALUES
        (gen_random_uuid(), 'Eletrica', 'Problemas eletricos', NOW()),
        (gen_random_uuid(), 'Hidraulica', 'Problemas hidraulicos', NOW()),
        (gen_random_uuid(), 'TI', 'Problemas de tecnologia', NOW())
      ON CONFLICT (nome) DO NOTHING;
    `);

    await qr.query(`
      INSERT INTO locais (id, bloco, sala, campus, criado_em) VALUES
        (gen_random_uuid(), 'A', '101', 'Campus Central', NOW()),
        (gen_random_uuid(), 'B', '203', 'Campus Central', NOW())
      ON CONFLICT DO NOTHING;
    `);

    console.log('Seed executado');
  } finally {
    await qr.release();
    await ds.destroy();
  }
}

seed().catch((err) => {
  console.error('Erro no seed:', err);
  process.exit(1);
});
