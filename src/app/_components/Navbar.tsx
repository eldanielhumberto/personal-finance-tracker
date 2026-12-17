'use client';

import { Button } from "@/components/ui/button";
import { Logo } from "../../components/ui/logo";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  return (
    <header className="border-b border-border bg-card">
      <nav aria-label="Main" className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <Logo />
        {/* <div className="hidden items-center gap-8 text-sm text-muted-foreground md:flex"> */}
        {/*     <a className="hover:text-foreground">Features</a> */}
        {/*     <a className="hover:text-foreground">How it works</a> */}
        {/* </div> */}
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => router.push("/auth/sign-in")}>Sign In</Button>
          <Button onClick={() => router.push("/auth/sign-up")}>Get Started</Button>
        </div>
      </nav>
    </header>
  )
}
