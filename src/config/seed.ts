import { prisma } from "./prisma";
import { Permission } from "@prisma/client";

async function main() {
  await prisma.permission.createMany({
    data: [
      { name: "READ_PROFILE" },
      { name: "CREATE_USER" },
      { name: "DELETE_USER" },
    ],
    skipDuplicates: true,
  });

  const allPermissions: Permission[] =
    await prisma.permission.findMany();

  await prisma.rolePermission.createMany({
    data: allPermissions.map((p) => ({
      role: "ADMIN",
      permissionId: p.id,
    })),
    skipDuplicates: true,
  });

  const readPermission = allPermissions.find(
    (p) => p.name === "READ_PROFILE"
  );

  if (readPermission) {
    await prisma.rolePermission.create({
      data: {
        role: "USER",
        permissionId: readPermission.id,
      },
    });
  }

  console.log("✅ Seed executado com sucesso");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());