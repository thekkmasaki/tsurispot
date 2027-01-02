import { readFileSync } from "node:fs";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { PushSubscribe } from "../push-subscribe";
import { IndexPushButton } from "@/components/fishing-index/index-push-button";

const KEY = "AQID"; // [1, 2, 3]
const browserSub = { endpoint: "https://fcm.googleapis.com/fcm/send/x", toJSON: () => ({ endpoint: "x" }) };
const pushManager = { getSubscription: vi.fn(), subscribe: vi.fn() };
const fetchMock = vi.fn();

function stubBrowser(permission: NotificationPermission) {
  vi.stubGlobal("Notification", { permission, requestPermission: vi.fn().mockResolvedValue(permission) });
  vi.stubGlobal("PushManager", class {});
  Object.defineProperty(navigator, "serviceWorker", { configurable: true, value: { ready: Promise.resolve({ pushManager }) } });
}

beforeEach(() => {
  localStorage.clear();
  pushManager.getSubscription.mockReset().mockResolvedValue(null);
  pushManager.subscribe.mockReset().mockResolvedValue(browserSub);
  fetchMock.mockReset().mockImplementation(async (url: string) =>
    Response.json(url === "/api/push/public-key" ? { publicKey: KEY } : { ok: true }),
  );
  vi.stubGlobal("fetch", fetchMock);
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("毎週の釣果の通知ボタン", () => {
  it("押すと、サーバーから受け取った公開鍵で登録される", async () => {
    stubBrowser("granted");
    render(<PushSubscribe />);
    fireEvent.click(await screen.findByRole("button", { name: "毎週の釣果を受け取る" }));
    await screen.findByText(/登録しました/);
    expect([...pushManager.subscribe.mock.calls[0][0].applicationServerKey]).toEqual([1, 2, 3]);
    expect(fetchMock).toHaveBeenCalledWith("/api/push/subscribe", expect.objectContaining({ method: "POST" }));
    expect(screen.getByRole("button", { name: "毎週の通知をやめる" })).toBeTruthy();
  });

  it("登録に失敗したら、黙って終わらずに知らせる", async () => {
    stubBrowser("granted");
    fetchMock.mockResolvedValue(new Response("{}", { status: 503 }));
    render(<PushSubscribe />);
    fireEvent.click(await screen.findByRole("button", { name: "毎週の釣果を受け取る" }));
    await screen.findByText(/登録できませんでした/);
    expect(pushManager.subscribe).not.toHaveBeenCalled();
  });

  it("ほかの通知の宛先があるだけでは、登録済みに見せない", async () => {
    stubBrowser("granted");
    pushManager.getSubscription.mockResolvedValue(browserSub);
    render(<PushSubscribe />);
    await waitFor(() => expect(screen.getByRole("button", { name: "毎週の釣果を受け取る" })).toBeTruthy());
  });
});

describe("iPhoneのブラウザで開いたとき", () => {
  const ua = navigator.userAgent;
  beforeEach(() => {
    Object.defineProperty(navigator, "userAgent", { configurable: true, value: "Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X)" });
  });
  afterEach(() => {
    Object.defineProperty(navigator, "userAgent", { configurable: true, value: ua });
  });

  it("手順のボタンが出て、押すと3つの手順が開く", async () => {
    render(<PushSubscribe />);
    const button = await screen.findByRole("button", { name: "iPhoneで受け取る手順を見る" });
    expect(screen.queryByRole("list")).toBeNull();
    fireEvent.click(button);
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(button.getAttribute("aria-expanded")).toBe("true");
  });

  it("お気に入りの画面では、手順のボタンは1つだけ", async () => {
    render(
      <>
        <IndexPushButton card list="news" favorites={["a"]} />
        <IndexPushButton card favorites={["a"]} />
      </>,
    );
    expect(await screen.findAllByRole("button", { name: "iPhoneで受け取る手順を見る" })).toHaveLength(1);
  });
});

describe("公開鍵の読み方", () => {
  it("画面側のコードは、ビルド時に消える環境変数を読まない", () => {
    for (const f of [
      "components/notifications/push-subscribe.tsx",
      "components/fishing-index/index-push-button.tsx",
      "lib/push-client.ts",
    ]) {
      expect(readFileSync(path.resolve(__dirname, "../../..", f), "utf8")).not.toContain("process.env");
    }
  });
});
