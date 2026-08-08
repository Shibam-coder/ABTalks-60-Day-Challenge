import { prisma } from '../src/db.js';
import { runCanonicalReset } from '../src/services/seedService.js';

async function main() {
  console.log('Seeding ABTalks backend database...');
  const student = await runCanonicalReset();
  console.log(`Seeding complete! Seeded student: ${student.name} (${student.email})`);
}

main()
  .catch((e) => {
    console.error('Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
