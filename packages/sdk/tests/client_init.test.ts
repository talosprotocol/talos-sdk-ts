import { afterEach, expect, it, vi } from "vitest";
import { TalosClient } from "../src/core/client.js";
import { Wallet } from "../src/core/wallet.js";

afterEach(() => {
  vi.unstubAllGlobals();
});

it("includes the wallet DID in the client initialization frame", async () => {
  const sent = vi.fn();
  class MockSocket {
    onopen?: () => void;
    onmessage?: (event: { data: string }) => void;

    constructor() {
      queueMicrotask(() => this.onopen?.());
    }

    send(data: string) {
      sent(JSON.parse(data));
      queueMicrotask(() =>
        this.onmessage?.({ data: JSON.stringify({ type: "init_ack", session_id: "test" }) }),
      );
    }
  }

  vi.stubGlobal("WebSocket", MockSocket);
  const wallet = Wallet.generate("Test");
  const client = new TalosClient("https://example.test", wallet);
  await client.connect();
  expect(sent).toHaveBeenCalledWith({ type: "init", did: wallet.toDid() });
});

it("rejects the handshake when the socket reports a plain error event", async () => {
  class FailedSocket {
    onerror?: (event: Event) => void;

    constructor() {
      queueMicrotask(() => this.onerror?.(new Event("error")));
    }
  }

  vi.stubGlobal("WebSocket", FailedSocket);
  const client = new TalosClient("https://example.test", Wallet.generate("Test"));
  await expect(client.connect()).rejects.toThrow("WebSocket error: Unknown error");
});
