import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const teams = [
  'Argentina',
  'Australia',
  'Belgium',
  'Brazil',
  'Canada',
  'Croatia',
  'Denmark',
  'Ecuador',
  'England',
  'France',
  'Germany',
  'Ghana',
  'Japan',
  'Mexico',
  'Morocco',
  'Netherlands',
  'Poland',
  'Portugal',
  'Senegal',
  'Serbia',
  'South Korea',
  'Spain',
  'Switzerland',
  'Tunisia',
  'USA',
  'Uruguay',
  'Wales',
  'Iran',
  'Saudi Arabia',
  'Qatar',
  'Costa Rica',
  'Cameroon',
];

const playerFirstNames = [
  'Lionel',
  'Cristiano',
  'Kylian',
  'Robert',
  'Sergio',
  'Mohamed',
  'Neymar',
  'Luis',
  'Sadio',
  'Antoine',
  'Raheem',
  'Jan',
  'Gianluigi',
  'Manuel',
  'Sergio',
  'Karim',
  'Eden',
  'Gareth',
  'David',
  'Luka',
  'Harry',
  'Marco',
  'Virgil',
  'Mateo',
  'Florian',
  'Pedri',
  'Vinicius',
  'Rodrygo',
  'Jamal',
  'Phil',
];

const playerLastNames = [
  'Messi',
  'Ronaldo',
  'Mbappé',
  'Lewandowski',
  'Busquets',
  'Salah',
  'da Silva',
  'Suárez',
  'Mané',
  'Griezmann',
  'Sterling',
  'Oblak',
  'Donnarumma',
  'Neuer',
  'Ramos',
  'Benzema',
  'Hazard',
  'Bale',
  'Alves',
  'Modrić',
  'Kane',
  'Verratti',
  'van Dijk',
  'Kovaćević',
  'Wirtz',
  'Gavi',
  'Júnior',
  'Goes',
  'Musah',
  'Foden',
];

async function main() {
  console.log('🌱 Starting sticker seed...');

  // Clear existing stickers
  await prisma.sticker.deleteMany();
  console.log('🗑️  Cleared existing stickers');

  let stickerNumber = 1;

  // Create stickers for each team
  for (const team of teams) {
    // Player stickers (typically 10-12 per team)
    for (let i = 0; i < 12; i++) {
      const firstNameIdx = Math.floor(Math.random() * playerFirstNames.length);
      const lastNameIdx = Math.floor(Math.random() * playerLastNames.length);
      const firstName = playerFirstNames[firstNameIdx];
      const lastName = playerLastNames[lastNameIdx];

      await prisma.sticker.create({
        data: {
          number: stickerNumber,
          name: `${firstName} ${lastName}`,
          team,
          type: 'PLAYER',
          imageUrl: null, // Will be populated with Cloudinary URLs later
        },
      });

      stickerNumber++;
    }

    // Team badge
    await prisma.sticker.create({
      data: {
        number: stickerNumber,
        name: `${team} Badge`,
        team,
        type: 'BADGE',
        imageUrl: null,
      },
    });

    stickerNumber++;
  }

  // Special cards / tournament stickers
  const specialCards = [
    { name: 'World Cup Trophy', type: 'SPECIAL' },
    { name: 'Tournament Logo', type: 'SPECIAL' },
    { name: 'FIFA World Cup 2026', type: 'SPECIAL' },
    { name: 'Mexico Panorama', type: 'SPECIAL' },
    { name: 'USA Panorama', type: 'SPECIAL' },
    { name: 'Canada Panorama', type: 'SPECIAL' },
  ];

  for (const card of specialCards) {
    await prisma.sticker.create({
      data: {
        number: stickerNumber,
        name: card.name,
        team: 'Tournament',
        type: card.type,
        imageUrl: null,
      },
    });
    stickerNumber++;
  }

  const totalStickers = stickerNumber - 1;
  console.log(`✅ Seeded ${totalStickers} stickers`);
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
