import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { MethodSpotList, type MethodSpotRow } from "@/components/prefecture/method-spot-list";

// お気に入りボタンはログイン状態（SessionProvider）に依存するので、一覧のテストでは外す
vi.mock("@/components/spots/favorite-button", () => ({ FavoriteButton: () => null }));

const row = (n: number, over: Partial<MethodSpotRow> = {}): MethodSpotRow => ({
  slug: `spot-${n}`,
  name: `釣り場${n}`,
  spotType: "port",
  areaName: "知多",
  fishNames: ["カサゴ"],
  hasParking: false,
  hasToilet: false,
  ...over,
});
const rows = [
  row(1),
  row(2, { banLabel: "一部区域が釣り禁止" }),
  row(3, { hasParking: true }),
  row(4, { hasParking: true, banLabel: "一部区域が釣り禁止" }),
  row(5, { hasParking: true, hasToilet: true }),
];
const visible = () => screen.getAllByRole("listitem").map((li) => li.querySelector("h3")?.textContent);

afterEach(cleanup);

describe("MethodSpotList", () => {
  it("最初は3か所だけ見せ、残りは HTML に入れて隠す", () => {
    const { container } = render(<MethodSpotList spots={rows} />);
    expect(visible()).toEqual(["釣り場1", "釣り場2", "釣り場3"]);
    expect(container.querySelectorAll("li")).toHaveLength(5);
    expect(screen.getAllByText("一部区域が釣り禁止")).toHaveLength(2);
  });

  it("「すべて見る」で全部が開き、条件でしぼると件数が出る", () => {
    render(<MethodSpotList spots={rows} />);
    fireEvent.click(screen.getByRole("button", { name: /残り2か所もすべて見る/ }));
    expect(visible()).toHaveLength(5);
    fireEvent.click(screen.getByRole("button", { name: "駐車場あり" }));
    fireEvent.click(screen.getByRole("button", { name: "禁止区域のある所を除く" }));
    expect(visible()).toEqual(["釣り場3", "釣り場5"]);
    expect(screen.getByText(/5か所中 2か所/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "しぼり込みを外す" }));
    expect(visible()).toHaveLength(5);
  });

  it("3か所以下なら「すべて見る」を出さない", () => {
    render(<MethodSpotList spots={rows.slice(0, 3)} />);
    expect(screen.queryByRole("button", { name: /すべて見る/ })).toBeNull();
  });
});
