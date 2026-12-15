
import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";

import Island from "./components/island/Island";

export default function App() {
  const [bridgeMessage, setBridgeMessage] = useState("");
  const [bridgeError, setBridgeError] = useState("");

  async function testRustBridge() {
    try {
      const response = await invoke("greet", {
        name: "GlassPill",
      });

      setBridgeMessage(response);
      setBridgeError("");
    } catch (error) {
      console.error("Rust bridge error:", error);
      setBridgeError(String(error));
      setBridgeMessage("");
    }
  }

  return (
    <main className="
      flex min-h-screen flex-col
      items-center justify-center
      gap-8 bg-[#09090b]
      px-5 py-10 text-white
    ">
      <header className="text-center">
        <p className="
          text-[10px] font-semibold
          tracking-[0.35em] text-zinc-500
        ">
          DESKTOP COMPANION
        </p>

        <h1 className="mt-3 text-2xl font-semibold tracking-tight">
          GlassPill
        </h1>

        <p className="mt-2 text-sm text-zinc-500">
          A new way to interact with your desktop.
        </p>
      </header>

      <Island />

      <section className="w-full max-w-[420px] text-center">
        <button
          type="button"
          onClick={testRustBridge}
          className="
            rounded-full border border-white/10
            bg-white/[0.05] px-4 py-2
            text-xs text-zinc-300
            transition-colors hover:bg-white/10
          "
        >
          Test Rust connection
        </button>

        {bridgeMessage && (
          <p className="mt-3 text-xs text-emerald-400">
            {bridgeMessage}
          </p>
        )}

        {bridgeError && (
          <p className="mt-3 break-words text-xs text-red-400">
            {bridgeError}
          </p>
        )}
      </section>

      <footer className="text-[11px] text-zinc-600">
        Linux edition · Native integration in progress
      </footer>
    </main>
  );
}

