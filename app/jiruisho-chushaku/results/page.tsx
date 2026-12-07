import { isAdvancedOrAdmin } from "@/lib/auth-guard";
import { authOptions } from "@/lib/nextauth-options";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import React from "react";
import ResultTable from "../ResultTable";

async function JiruishoChushakuResultsPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string };
}) {
  const session = await getServerSession(authOptions);
  if (!session || !isAdvancedOrAdmin(session.user?.role)) {
    return null;
  }

  const results = await prisma.jiruishoChushaku.findMany({
    where: {
      jiruisho:{
        entry:{
          contains: searchParams?.entry,
        }
      },
      annotation: {
        contains: searchParams?.annotation,
      },
    },
    include: {
      jiruisho: true,
    },
  });

  return (
    <div>
      <ResultTable data={results} />
    </div>
  );
}

export default JiruishoChushakuResultsPage;
