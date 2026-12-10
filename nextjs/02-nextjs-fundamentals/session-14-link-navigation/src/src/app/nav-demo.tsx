"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";

function SearchParamsDemo() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  return <p>Path: {pathname} | Query: {searchParams.toString()}</p>;
}

export default function NavDemo() {
  const router = useRouter();
  return (
    <div>
      <button onClick={() => router.push("/about")}>Go to About</button>
      <button onClick={() => router.back()}>Back</button>
      <Suspense fallback={<p>Loading params...</p>}>
        <SearchParamsDemo />
      </Suspense>
    </div>
  );
}
