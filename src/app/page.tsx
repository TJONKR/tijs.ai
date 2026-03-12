"use client";

import dynamic from "next/dynamic";

const Portfolio = dynamic(() => import("../components/Portfolio"), {
  ssr: false,
  loading: () => (
    <div
      className="h-screen w-screen flex items-center justify-center"
      style={{ background: "#F5F0EB" }}
    >
      <div className="loader" />
    </div>
  ),
});

export default function Home() {
  return <Portfolio />;
}
