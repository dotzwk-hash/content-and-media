import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  RotateCcw,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { DRILLS } from '../data/drills';
import { SLIDES } from '../data/slides';
import { useProgress } from '../hooks/useProgress';
import { calculateOverallStats } from '../utils/progress';

export const SettingsPage: React.FC = () => {
  const { progress, exportProgressJson, importProgressJson, resetProgress } = useProgress();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const stats = calculateOverallStats(progress, SLIDES, DRILLS);

  const handleExport = () => {
    const json = exportProgressJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `planning-pr-lab-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setFeedback({ type: 'ok', text: '学習進捗データをJSONファイルとしてダウンロードしました。' });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const res = importProgressJson(content);
      if (res.ok) {
        setFeedback({ type: 'ok', text: 'バックアップファイルから進捗データを復元しました。' });
      } else {
        setFeedback({ type: 'err', text: res.error ?? 'インポートに失敗しました。' });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleReset = () => {
    resetProgress();
    setConfirmReset(false);
    setFeedback({ type: 'ok', text: 'すべてのローカル進捗データを初期状態にリセットしました。' });
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-extrabold text-ultramarine-800">設定・データ管理</h1>
        <p className="text-sm text-slate-600 mt-1">
          学習データはブラウザのローカルストレージ（localStorage）に自動保存されます。別端末への移行やバックアップにJSON入出力をご利用ください。
        </p>
      </div>

      {feedback && (
        <div
          className={`rounded-2xl border p-4 flex items-center gap-3 text-sm font-semibold ${
            feedback.type === 'ok'
              ? 'bg-peridot-50 border-peridot-500 text-peridot-700'
              : 'bg-vpink-50 border-vpink-500 text-vpink-600'
          }`}
        >
          {feedback.type === 'ok' ? (
            <CheckCircle2 className="w-5 h-5 shrink-0" />
          ) : (
            <AlertTriangle className="w-5 h-5 shrink-0" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Current Local Stats */}
      <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3 shadow-sm">
        <h2 className="text-base font-bold text-ultramarine-800">現在の保存データ状況</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
            <div className="text-slate-500 font-medium">総合習熟度</div>
            <div className="text-lg font-extrabold text-peridot-700 mt-1">
              {stats.overallMasteryPercent}%
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
            <div className="text-slate-500 font-medium">読了スライド</div>
            <div className="text-lg font-extrabold text-ultramarine-800 mt-1">
              {stats.completedSlidesCount} / {stats.totalSlidesCount}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
            <div className="text-slate-500 font-medium">習得ドリル</div>
            <div className="text-lg font-extrabold text-ultramarine-800 mt-1">
              {stats.masteredDrillsCount} / {stats.totalDrillsCount}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
            <div className="text-slate-500 font-medium">ブックマーク</div>
            <div className="text-lg font-extrabold text-gold-700 mt-1">
              {progress.bookmarkedSlideIds.length}件
            </div>
          </div>
        </div>
        <div className="text-[11px] text-slate-500">
          最終更新：{new Date(progress.lastUpdated).toLocaleString('ja-JP')}
        </div>
      </section>

      {/* Export & Import */}
      <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4 shadow-sm">
        <h2 className="text-base font-bold text-ultramarine-800">
          バックアップ（JSONエクスポート／インポート）
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <button
            type="button"
            onClick={handleExport}
            className="flex items-center justify-center gap-2 rounded-xl bg-peridot-400 hover:bg-peridot-500 text-peridot-950 font-extrabold text-sm py-3 px-4 transition-colors shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>進捗データをエクスポート</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center justify-center gap-2 rounded-xl bg-ultramarine-800 hover:bg-ultramarine-700 text-white font-bold text-sm py-3 px-4 transition-colors shadow-sm"
          >
            <Upload className="w-4 h-4 text-peridot-400" />
            <span>JSONファイルから復元</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </section>

      {/* Danger Zone: Reset */}
      <section className="rounded-2xl bg-vpink-50 border border-vpink-400/60 p-5 space-y-3">
        <h2 className="text-base font-bold text-vpink-600">進捗データのリセット</h2>
        <p className="text-xs text-slate-700 leading-relaxed">
          学習履歴・スライド読了マーク・ドリル正答記録をすべて初期状態に戻します。必要に応じて先にJSONエクスポートを行ってください。
        </p>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-white hover:bg-vpink-100 border border-vpink-500 text-vpink-600 font-bold text-xs px-4 py-2.5 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>進捗データを初期化する</span>
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <span className="text-xs font-bold text-vpink-600">
              本当によろしいですか？（元に戻せません）
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="rounded-xl bg-vpink-500 hover:bg-vpink-600 text-white font-extrabold text-xs px-4 py-2 transition-colors"
            >
              はい、リセットを実行
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="rounded-xl bg-white border border-slate-300 text-slate-600 font-bold text-xs px-4 py-2"
            >
              キャンセル
            </button>
          </div>
        )}
      </section>

      {/* Compliance & Architecture Info */}
      <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2 shadow-sm">
        <div className="flex items-center gap-2 text-sm font-bold text-peridot-700">
          <ShieldCheck className="w-4 h-4" />
          <span>完全静的・コンプライアンス準拠設計</span>
        </div>
        <ul className="text-xs text-slate-600 space-y-1 leading-relaxed">
          <li>• 外部API通信・ログイン・トラッキングを一切行わず、クライアント完結で動作します。</li>
          <li>• 解説・出題事例はすべてオリジナル・一般抽象化された構造モデルのみを使用しています。</li>
          <li>• キャラクターSVGアバターおよび図解コンポーネントはすべてアプリ内蔵のオリジナル描画です。</li>
        </ul>
      </section>
    </div>
  );
};
