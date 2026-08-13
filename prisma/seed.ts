import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const sensors = [
    ["CD-01", "Cardiff Bay", "South Wales", 51.46, -3.16],
    ["SW-02", "Swansea", "South Wales", 51.62, -3.94],
    ["WR-07", "Wrexham", "North Wales", 53.05, -2.99],
    ["AB-04", "Aberystwyth", "West Wales", 52.41, -4.08]
  ];

  for (const [code, name, region, latitude, longitude] of sensors) {
    await prisma.sensor.upsert({
      where: { code: String(code) },
      update: {},
      create: {
        code: String(code),
        name: String(name),
        region: String(region),
        latitude: Number(latitude),
        longitude: Number(longitude)
      }
    });
  }

  const user = await prisma.user.upsert({
    where: { email: "demo@ecotrack.local" },
    update: {},
    create: { email: "demo@ecotrack.local", name: "Demo Operator", role: "operator" }
  });

  const wrexham = await prisma.sensor.findUniqueOrThrow({ where: { code: "WR-07" } });

  await prisma.alert.create({
    data: {
      sensorId: wrexham.id,
      createdById: user.id,
      title: "Elevated air pollution",
      message: "Synthetic demonstration alert.",
      severity: "HIGH"
    }
  });

  console.log("EcoTrack demo data seeded.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
