# Solana Daily Research Formula

A practical, production-ready daily workflow for automating Solana market research and alerting. `main.ts` writes the formula to `/output/entry.txt`.

The loop runs every morning at 07:00 UTC: it pulls price, on-chain, and sentiment data from named sources (Birdeye, Helius, DEX Screener, LunarCrush), scores each token against hard numeric thresholds, and only raises an alert when at least two independent signals agree — so quiet Sundays stay quiet and violent days still surface real moves. Alerts route to Telegram with severity levels, a 6-hour dedup window, and a daily cap, while every signal is logged to Notion and reviewed nightly by GPT-4o so the thresholds keep improving. API failures retry with backoff and page on-call instead of failing silently.

[![make.fun · u-cukimbekk-the-daily-solana-research-formula-6210d10f](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/h05meigames2/solana-research-formula-08des26/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/h05meigames2/solana-research-formula-08des26/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)

[View the bounty on make.fun](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
