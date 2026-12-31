"use client";

import { useState, useEffect } from "react";
import {
  Send,
  MapPin,
  Bug,
  PlusCircle,
  MessageCircle,
  CheckCircle2,
  Copy,
  Store,
  AlertCircle,
  Building2,
  Loader2,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { getContactPrefill, readContactParams } from "@/lib/contact-prefill";

const CONTACT_EMAIL = "fishingspotjapan@gmail.com";

const categories = [
  {
    value: "spot-correction",
    label: "スポット情報の修正",
    icon: MapPin,
    description: "住所・営業時間・料金などの間違い",
  },
  {
    value: "facility-update",
    label: "施設の情報の更新（関係者の方）",
    icon: Building2,
    description: "料金・営業時間・釣ってよい場所などの変更。確認してから直します（無料）",
  },
  {
    value: "spot-request",
    label: "新しいスポットの追加",
    icon: PlusCircle,
    description: "掲載されていない釣り場を教えてください",
  },
  {
    value: "bug-report",
    label: "不具合の報告",
    icon: Bug,
    description: "表示がおかしい・動かないなど",
  },
  {
    value: "partner",
    label: "掲載のご相談",
    icon: Store,
    description: "釣具店・船宿・管理釣り場の掲載希望",
  },
  {
    value: "other",
    label: "その他・ご意見",
    icon: MessageCircle,
    description: "サイトへのご要望やご感想",
  },
];

// useSearchParams() は使わない: Suspense 境界の内側でしか呼べず、境界の中身（このページでは
// 見出し・説明・フォームのすべて）が CSR へバックアウトしてサーバー HTML から消える。
// 2026-12 の GSC「コンテンツのない状態でページがインデックスに登録されています」の原因候補
// （全スポット詳細から /contact?category=... へリンクしており、その全URLが本文ゼロの HTML だった）。
// SSR はプリフィル無しで描画し、マウント後に URL（`#` の後ろ、古いリンクは `?`）から一度だけ反映する。
export function ContactClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const prefill = getContactPrefill(readContactParams(window.location.search, window.location.hash));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- URL からの一度きりの復元
    if (prefill.category) setCategory(prefill.category);
    if (prefill.message) setMessage((prev) => prev || prefill.message!);
    // `#` 付きで遷移すると、同じ id の要素が無くても Next.js が本文の頭までスクロールし、
    // 見出しが固定ヘッダーの下に隠れることがある。先頭に戻しておく
    if (window.location.hash) window.scrollTo(0, 0);
  }, []);

  const selectedCategory = categories.find((c) => c.value === category);

  const isValid = email.trim() !== "" && message.trim() !== "";

  // 送信できなかったときのフォールバック用 mailto リンク
  const mailtoHref = (() => {
    const subject = encodeURIComponent(
      `[ツリスポ] ${selectedCategory?.label || "お問い合わせ"}`
    );
    const bodyParts: string[] = [];
    if (name) bodyParts.push(`お名前: ${name}`);
    bodyParts.push(`返信先: ${email}`);
    if (selectedCategory) bodyParts.push(`カテゴリ: ${selectedCategory.label}`);
    bodyParts.push("", message);
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${encodeURIComponent(bodyParts.join("\n"))}`;
  })();

  // mailto は端末によって無反応になりサイレント失敗するため、API 経由送信を主導線にする。
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid || status === "submitting") return;

    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          category: selectedCategory?.label || "",
          message: message.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus("success");
      } else {
        setErrorMessage(data.error || "送信に失敗しました");
        setStatus("error");
      }
    } catch {
      setErrorMessage("ネットワークエラーが発生しました");
      setStatus("error");
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT_EMAIL);
    setCopied(true);
    toast.success("メールアドレスをコピーしました");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="container mx-auto max-w-2xl px-4 py-8 sm:py-12">
      {/* ヘッダー */}
      <div className="mb-8 text-center sm:mb-10">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          <Send className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
          ご意見・ご要望をお寄せください
        </h1>
        <p className="mt-2 text-sm text-muted-foreground sm:mt-3 sm:text-base">
          釣り場の情報修正、新しいスポットの追加要望、サイトの不具合など
          <br className="hidden sm:block" />
          なんでもお気軽にご連絡ください。
        </p>
      </div>

      {/* カテゴリ選択 */}
      <fieldset className="mb-6">
        <legend className="mb-3 block text-sm font-medium">
          どんな内容ですか？
        </legend>
        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = category === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setCategory(isSelected ? "" : cat.value)}
                className={`flex flex-col items-center gap-1.5 rounded-xl border-2 p-3 text-center transition-all sm:p-4 ${
                  isSelected
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-border hover:border-primary/30 hover:bg-muted/50"
                }`}
              >
                <Icon aria-hidden="true" className={`h-5 w-5 ${isSelected ? "text-primary" : "text-muted-foreground"}`} />
                <span className="text-xs font-medium sm:text-sm">{cat.label}</span>
                <span className="hidden text-[10px] text-muted-foreground sm:block">
                  {cat.description}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* 送信完了 */}
      {status === "success" && (
        <Card className="border-green-200 bg-green-50/50">
          <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
            <CheckCircle2 className="size-10 text-green-600" />
            <p className="text-lg font-bold text-green-800">送信しました！</p>
            <p className="text-sm text-green-700">
              お問い合わせありがとうございます。通常1〜3営業日以内に返信いたします。
            </p>
          </CardContent>
        </Card>
      )}

      {/* フォーム */}
      {status !== "success" && (
      <Card>
        <CardContent className="p-4 sm:p-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* お名前 */}
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-sm font-medium"
              >
                お名前（ニックネームでもOK）
              </label>
              <Input
                id="contact-name"
                type="text"
                placeholder="つりたろう"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* メールアドレス */}
            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-sm font-medium"
              >
                メールアドレス
                <span className="ml-1 text-xs text-red-500">*必須</span>
              </label>
              <Input
                id="contact-email"
                type="email"
                required
                placeholder="example@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <p className="mt-1 text-xs text-muted-foreground">
                返信が必要な場合に使用します
              </p>
            </div>

            {/* メッセージ本文 */}
            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-sm font-medium"
              >
                メッセージ
                <span className="ml-1 text-xs text-red-500">*必須</span>
              </label>
              <textarea
                id="contact-message"
                required
                rows={6}
                placeholder={
                  category === "spot-correction"
                    ? "例：「○○港」の駐車場情報が古いです。現在は無料で利用できます。"
                    : category === "spot-request"
                      ? "例：△△市の□□堤防を追加してほしいです。アジやサバがよく釣れます。"
                      : category === "bug-report"
                        ? "例：地図ページが表示されません。使用ブラウザはChromeです。"
                        : category === "partner"
                          ? "例：○○市で釣具店を経営しております。ツリスポへの掲載を検討しています。"
                          : "お気軽にメッセージをお書きください"
                }
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="border-input w-full rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] placeholder:text-muted-foreground"
              />
            </div>

            {/* エラー時はフォールバックを案内 */}
            {status === "error" && errorMessage && (
              <div className="flex items-start gap-2 rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
                <AlertCircle className="mt-0.5 size-4 shrink-0" />
                <div>
                  <p>{errorMessage}</p>
                  <p className="mt-1">
                    うまく送れない場合は{" "}
                    <a href={mailtoHref} className="font-medium underline">
                      メールアプリで送信
                    </a>{" "}
                    するか、下のアドレス宛に直接お送りください。
                  </p>
                </div>
              </div>
            )}

            {/* 送信ボタン */}
            <div className="pt-2">
              <Button
                type="submit"
                size="lg"
                disabled={!isValid || status === "submitting"}
                className="w-full min-h-[48px] gap-2"
              >
                {status === "submitting" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                {status === "submitting" ? "送信中..." : "送信する"}
              </Button>
              <p className="mt-2 text-center text-xs text-muted-foreground">
                このページから直接送信されます。写真を添付したい場合は、下のメールアドレス宛にお送りください。
              </p>
            </div>
          </form>
        </CardContent>
      </Card>
      )}

      {/* 送信できない場合のフォールバック（メール直送） */}
      <div className="mt-6 space-y-3">
        <div className="rounded-xl border border-dashed border-border p-4 text-center">
          <p className="text-sm text-muted-foreground">
            うまく送信できない場合は、下記アドレスに直接お送りください
          </p>
          <div className="mt-2 flex items-center justify-center gap-2">
            <code className="rounded bg-muted px-3 py-1.5 text-sm font-medium">
              {CONTACT_EMAIL}
            </code>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopyEmail}
              className="min-h-[36px] gap-1"
            >
              {copied ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
                  コピー済み
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  コピー
                </>
              )}
            </Button>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground">
          通常1〜3営業日以内に返信いたします
        </p>
      </div>
    </main>
  );
}
