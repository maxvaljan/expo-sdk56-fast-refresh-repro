# Expo SDK 56 Fast Refresh dev-client repro

Minimal reproduction for Fast Refresh / hot reload not applying JS changes in
an Expo SDK 56 development client after upgrading a Bun workspace mobile app.

The shape intentionally mirrors the smallest relevant pieces of the affected
app:

- Bun workspace with catalog dependencies
- Expo SDK 56
- `expo-dev-client`
- Expo Router
- `experiments.onDemandFilesystem`

## Run

```sh
bun install
bun run --cwd apps/repro ios
bun run --cwd apps/repro dev:on-demand
```

or Android:

```sh
bun install
bun run --cwd apps/repro android
bun run --cwd apps/repro dev:on-demand
```

## Reproduce

1. Open the development build.
2. Start Metro with `bun run --cwd apps/repro dev`.
3. Open `apps/repro/app/index.tsx`.
4. Change `FAST_REFRESH_MARKER`.
5. Expected: the visible text updates through Fast Refresh.
6. Actual in the affected app: Metro sees the edit, but the app does not update
   until a full reload or dev-client restart.

## On-demand filesystem check

The affected app tried both states of the SDK 56 on-demand filesystem flag:

```sh
bun run --cwd apps/repro dev:on-demand
bun run --cwd apps/repro dev:full-crawl
```

`dev:on-demand` sets `experiments.onDemandFilesystem: true`.
`dev:full-crawl` sets `experiments.onDemandFilesystem: false`.

In the affected app, toggling this flag on and off did not restore Fast Refresh.
