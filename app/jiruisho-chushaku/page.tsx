import { isAdvancedOrAdmin } from "@/lib/auth-guard";
import { authOptions } from "@/lib/nextauth-options";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import ResultTable from "./ResultTable";

export const revalidate = 0;

async function JiruishoChushakuHome() {
  const session = await getServerSession(authOptions);
  if (!session || !isAdvancedOrAdmin(session.user?.role)) {
    return null;
  }

  const allData = await prisma.jiruishoChushaku.findMany({
    include: {
      jiruisho: true,
    },
  });
  return (
    <div>
      <ResultTable data={allData} />
    </div>
  );
}

export default JiruishoChushakuHome;
