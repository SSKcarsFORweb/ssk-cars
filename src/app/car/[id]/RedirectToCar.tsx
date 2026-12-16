"use client";
import { useEffect } from "react";

export default function RedirectToCar({ id }: { id: string }) {
  useEffect(() => {
    window.location.replace(`/?car=${id}`);
  }, [id]);
  return <div style={{ padding: 40, textAlign: "center", fontFamily: "sans-serif" }}>Opening car…</div>;
}