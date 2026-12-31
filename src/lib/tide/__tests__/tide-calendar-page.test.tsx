/**
 * カレンダーの予定から潮見表を開いたとき（#YYYY-MM-DD 付き）と、登録ボタンの表示のテスト。
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { AddToCalendar } from "@/app/tides/[station]/add-to-calendar";
import { StationTidesClient } from "@/app/tides/[station]/station-tides-client";
import { getStationMergedData } from "@/lib/tide/tide-data";

describe("予定のリンクから開いた潮見表", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-31T12:00:00+09:00"));
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => ({ ok: true, json: async () => getStationMergedData("TK") })),
    );
  });
  afterEach(() => {
    cleanup();
    window.location.hash = "";
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("日付なしなら今日を開く", async () => {
    render(<StationTidesClient code="TK" name="東京" />);
    expect(await screen.findByText(/12月31日（木）の東京の潮/)).toBeInTheDocument();
    expect(screen.queryByText("今日の潮に戻る")).toBeNull();
  });

  it("14日以内の日付なら、その日が選ばれる", async () => {
    window.location.hash = "#2027-01-03";
    render(<StationTidesClient code="TK" name="東京" />);
    expect(await screen.findByText(/1月3日（日）の東京の潮/)).toBeInTheDocument();
    expect(screen.getByText("今日")).toBeInTheDocument();
  });

  it("14日より先の日付でも開け、今日に戻れる", async () => {
    window.location.hash = "#2027-05-01";
    render(<StationTidesClient code="TK" name="東京" />);
    expect(await screen.findByText(/5月1日（土）の東京の潮/)).toBeInTheDocument();
    const day = getStationMergedData("TK")!.days["2027-05-01"];
    expect((await screen.findAllByText(day.hi[0][0])).length).toBeGreaterThan(0);
    fireEvent.click(screen.getByText("今日の潮に戻る"));
    expect(screen.getByText(/12月31日（木）の東京の潮/)).toBeInTheDocument();
  });
});

describe("カレンダーに追加", () => {
  afterEach(cleanup);

  it("押すと、iPhone用・Google用のリンクと登録用のURLが出る", () => {
    render(<AddToCalendar slug="tokyo" name="東京" />);
    expect(screen.queryByText("iPhone・iPad・Macに追加")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /東京の潮をカレンダーに追加/ }));
    expect(screen.getByText("iPhone・iPad・Macに追加")).toHaveAttribute(
      "href",
      "webcal://tsurispot.com/tides/tokyo/calendar.ics",
    );
    expect(screen.getByText(/Googleカレンダーに追加（パソコン）/)).toHaveAttribute(
      "href",
      expect.stringContaining("cid=webcal%3A%2F%2Ftsurispot.com"),
    );
    expect(screen.getByText("https://tsurispot.com/tides/tokyo/calendar.ics")).toBeInTheDocument();
  });
});
