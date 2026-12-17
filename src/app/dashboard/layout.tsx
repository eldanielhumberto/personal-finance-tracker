'use client';

import Sidebar from "./_components/Sidebar";
import Header from "./_components/Header";

import { PropsWithChildren } from "react";

export default function layout({ children }: PropsWithChildren) {

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="w-full md:ml-56">
        <Header />
        {children}
      </main>
    </div>
  )
}

