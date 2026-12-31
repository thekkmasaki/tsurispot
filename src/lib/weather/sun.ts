/**
 * 日の出・日の入り（日本時間 "HH:MM"）を緯度経度から計算する。外部のデータは使わない。
 * NOAA の略算式で、日の出入りの定義（太陽の上端が地平線、大気差こみ高度 -0.833度）に合わせる。誤差は1〜2分。
 * 山や島でさえぎられる影響は入らない。
 */
const RAD = Math.PI / 180;
const HORIZON_DEG = -0.833;

function toHHMM(minutes: number): string {
  const m = ((Math.round(minutes) % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}

export function getSunTimes(date: string, lat: number, lng: number): { sunrise: string; sunset: string } {
  // その日の正午（日本時間）のユリウス世紀
  const jd = Date.parse(`${date}T12:00:00+09:00`) / 86_400_000 + 2440587.5;
  const t = (jd - 2451545) / 36525;
  const meanLng = (280.46646 + t * (36000.76983 + t * 0.0003032)) % 360;
  const anomaly = 357.52911 + t * (35999.05029 - 0.0001537 * t);
  const ecc = 0.016708634 - t * (0.000042037 + 0.0000001267 * t);
  const center =
    Math.sin(RAD * anomaly) * (1.914602 - t * (0.004817 + 0.000014 * t)) +
    Math.sin(RAD * 2 * anomaly) * (0.019993 - 0.000101 * t) +
    Math.sin(RAD * 3 * anomaly) * 0.000289;
  const omega = 125.04 - 1934.136 * t;
  const appLng = meanLng + center - 0.00569 - 0.00478 * Math.sin(RAD * omega);
  const obliq = 23 + (26 + (21.448 - t * (46.815 + t * 0.00059)) / 60) / 60 + 0.00256 * Math.cos(RAD * omega);
  const decl = Math.asin(Math.sin(RAD * obliq) * Math.sin(RAD * appLng));
  const y = Math.tan((RAD * obliq) / 2) ** 2;
  const eqTime =
    (4 / RAD) *
    (y * Math.sin(2 * RAD * meanLng) -
      2 * ecc * Math.sin(RAD * anomaly) +
      4 * ecc * y * Math.sin(RAD * anomaly) * Math.cos(2 * RAD * meanLng) -
      0.5 * y * y * Math.sin(4 * RAD * meanLng) -
      1.25 * ecc * ecc * Math.sin(2 * RAD * anomaly));
  const cosHour =
    Math.sin(RAD * HORIZON_DEG) / (Math.cos(RAD * lat) * Math.cos(decl)) - Math.tan(RAD * lat) * Math.tan(decl);
  const half = (Math.acos(Math.min(1, Math.max(-1, cosHour))) / RAD) * 4; // 分
  const noon = 720 - 4 * lng - eqTime + 540; // 日本時間（UTC+9）の南中
  return { sunrise: toHHMM(noon - half), sunset: toHHMM(noon + half) };
}
