"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = require("./prisma");
async function main() {
    await prisma_1.prisma.permission.createMany({
        data: [
            { name: "READ_PROFILE" },
            { name: "CREATE_USER" },
            { name: "DELETE_USER" },
        ],
        skipDuplicates: true,
    });
    const allPermissions = await prisma_1.prisma.permission.findMany();
    await prisma_1.prisma.rolePermission.createMany({
        data: allPermissions.map((p) => ({
            role: "ADMIN",
            permissionId: p.id,
        })),
        skipDuplicates: true,
    });
    const readPermission = allPermissions.find((p) => p.name === "READ_PROFILE");
    if (readPermission) {
        await prisma_1.prisma.rolePermission.create({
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
    .finally(() => prisma_1.prisma.$disconnect());
