# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**PapaTune** — 育児中の父親向けの日々のコンディション管理・プラン生成アプリ（React Native版）。
睡眠時間やカオスイベント（夜泣き、子どもの体調不良等）に応じて、3段階のプランモード（A/B/C）でタスクを自動調整する。

Flutter版 (`papatune-flutter`) と同一コンセプトの React Native 実装。

## Tech Stack

- **Framework:** React Native 0.83 + Expo ~55 (Managed Workflow)
- **Routing:** expo-router ~55 (ファイルベースルーティング)
- **Language:** TypeScript ~5.9 (strict mode)
- **State Management:** React Context + Hooks
- **Storage:** @react-native-async-storage/async-storage
- **Animation:** react-native-reanimated 4.2
- **Build:** EAS Build (eas.json で development/preview/production プロファイル)

## Commands

```bash
npm start                  # Expo 開発サーバー起動
npm run android            # Android 実行
npm run ios                # iOS 実行
npm run web                # Web 実行
npx tsc --noEmit           # TypeScript 型チェック
```

**注意:** Expo Go で動作する (Skia 等のネイティブモジュールは不使用)。

## Architecture

### State Management

階層的 Context パターン:
1. **ProfileProvider** (最上位) — ユーザープロファイル管理、オンボーディング状態
2. **DailyLogProvider** — 日次ログ操作 (カオスイベント追加、タスク完了トグル、コンディション更新)

### レイヤー構成

- **Types** (`src/types/index.ts`): 全型定義 (PlanMode, UserProfile, ChaosEvent, DailyLog, ScheduleTask, WeekSummary)
- **Contexts** (`src/contexts/`): ProfileContext, DailyLogContext
- **Components** (`src/components/`): TaskCard, PlanBadge, ChaosButton, ConditionPicker
- **Store** (`src/store/storage.ts`): AsyncStorage ラッパー (`@papatune_profile`, `@papatune_daily_[date]`)
- **Constants** (`src/constants/`):
  - `theme.ts` — カラー、スペーシング、フォントサイズ
  - `schedule.ts` — デフォルトタスク、カオスイベント定義、プラン説明
- **Utils** (`src/utils/`):
  - `planLogic.ts` — プランモード判定・タスクフィルタリング
  - `dateUtils.ts` — 日付フォーマット (日本語)
  - `validation.ts` — 入力バリデーション

### コアロジック: プランモード判定 (src/utils/planLogic.ts)

- 子どもが病気 → Plan C (サバイバル)
- 重度イベント2件以上 or 睡眠5時間未満 → Plan B (回復)
- それ以外 → Plan A (通常)

### ナビゲーション (Expo Router)

```
app/
├── _layout.tsx            # ルートレイアウト (Provider ラップ)
├── onboarding.tsx         # 4ステップオンボーディング
└── (tabs)/
    ├── _layout.tsx        # タブ設定
    ├── index.tsx          # 今日のプラン
    ├── log.tsx            # カオスイベント・睡眠記録
    └── stats.tsx          # 週間振り返り
```

## Directory Structure

```
papatune-rn/
├── app/                   # Expo Router ページ
│   ├── _layout.tsx        # ルートレイアウト
│   ├── onboarding.tsx     # オンボーディング (4ステップ)
│   └── (tabs)/            # タブナビゲーション
├── src/
│   ├── components/        # UI コンポーネント
│   ├── contexts/          # React Context (Profile, DailyLog)
│   ├── types/index.ts     # 全型定義
│   ├── store/storage.ts   # AsyncStorage 永続化
│   ├── constants/         # テーマ、スケジュール定義
│   └── utils/             # planLogic, dateUtils, validation
├── package.json
├── tsconfig.json          # strict: true
├── app.json               # Expo 設定 (com.linnefromice.papatune)
└── eas.json               # EAS Build プロファイル
```

## Key Types (src/types/index.ts)

- `PlanMode`: 'A' | 'B' | 'C'
- `ChaosEvent`: night_cry, bedtime_delay, child_sick, tantrum, work_overtime, sleep_under_5h
- `ConditionScore`: 1-5 (😩→🔥)
- `ScheduleTask`: planModes[] でモード別フィルタリング

## Build & Deploy

EAS Build で管理 (GitHub Actions ワークフローなし):
```bash
eas build --profile development   # 開発ビルド
eas build --profile preview       # プレビュー (APK)
eas build --profile production    # 本番ビルド
```

## i18n

現在は日本語ハードコード。i18n ライブラリは未導入。
