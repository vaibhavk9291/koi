"use server";

import { getServerConfig } from "../config.server";

// Next.js Server Action
export async function getGreeting({ name }: { name: string }) {
  const config = getServerConfig();
  return {
    greeting: `Hello, ${name}!`,
    mode: config.nodeEnv ?? "unknown",
  };
}
