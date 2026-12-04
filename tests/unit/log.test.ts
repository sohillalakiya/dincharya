import { afterEach, describe, expect, test, vi } from "vitest";
import { logError, logInfo } from "@/server/log";

function lastLogLine(spy: ReturnType<typeof vi.spyOn>) {
  const call = spy.mock.calls.at(-1);
  if (!call) throw new Error("console.log was not called");
  return JSON.parse(call[0] as string);
}

describe("logInfo", () => {
  afterEach(() => vi.restoreAllMocks());

  test("writes one JSON line with level, message and extra data", () => {
    const spy = vi.spyOn(console, "log").mockImplementation(() => {});
    logInfo("server started", { port: 3000 });
    const line = lastLogLine(spy);
    expect(line).toMatchObject({ level: "info", message: "server started", port: 3000 });
    expect(typeof line.time).toBe("string");
  });
});

describe("logError", () => {
  afterEach(() => vi.restoreAllMocks());

  test("writes one JSON line with the request id and the error's message", () => {
    const spy = vi.spyOn(console, "log").mockImplementation(() => {});
    logError("req-1", new Error("boom"));
    const line = lastLogLine(spy);
    expect(line).toMatchObject({
      level: "error",
      requestId: "req-1",
      error: { message: "boom" },
    });
  });

  test("handles a non-Error value without throwing", () => {
    const spy = vi.spyOn(console, "log").mockImplementation(() => {});
    logError("req-2", "plain string failure");
    const line = lastLogLine(spy);
    expect(line.error.message).toBe("plain string failure");
  });

  test("adds extra context fields", () => {
    const spy = vi.spyOn(console, "log").mockImplementation(() => {});
    logError("tick:ws-1", new Error("bad zone"), { workspace: "web-team" });
    expect(lastLogLine(spy)).toMatchObject({ requestId: "tick:ws-1", workspace: "web-team", error: { message: "bad zone" } });
  });
});
