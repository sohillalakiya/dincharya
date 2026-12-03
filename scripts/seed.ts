import { db } from "../src/server/db";
import { seed } from "../src/server/seed";

async function main() {
  const result = await seed(db, {
    orgName: process.env.ORG_NAME,
    superAdminEmail: process.env.SUPERADMIN_EMAIL,
    superAdminPassword: process.env.SUPERADMIN_PASSWORD,
  });
  console.log(JSON.stringify(result));
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
