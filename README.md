# Arina Prokopenko

**Android Engineer · Offline sync · Real-time communication · AR/XR**

I build Android apps for warehouse teams and the backend services that keep their devices in sync. I also work on WebRTC audio and video calls and OpenXR interfaces for smart glasses.

**4+ years in software engineering** · **500K+ users across shipped products**

[Email](mailto:kap.moral22@gmail.com) · [LinkedIn](https://ru.linkedin.com/in/arina-prokopenko-99895a300)

## Featured project · [Inventum WMS](https://github.com/Aristvodolaz/Wh-soft)

A warehouse worker confirms a pick. The server updates stock, but the Wi-Fi drops before the handheld gets a response. **How can the device retry without deducting the same item twice?**

In Inventum, the Android app gives each operation an ID when it saves it to a local SQLite queue. Retries reuse that ID. If the server has already applied the operation, the app treats the duplicate response as confirmation and moves on.

The same system helps warehouse teams reserve stock, plan replenishment and decide how to load a truck for a multi-stop route.

| Explore the code | What to look for |
| --- | --- |
| [Android sync engine](https://github.com/Aristvodolaz/Wh-soft/blob/main/android-BluePrint/app/src/main/java/com/wmsplatform/offline/SyncEngine.kt) | How the app handles retries, confirmations and rejected operations |
| [Scanner adapters](https://github.com/Aristvodolaz/Wh-soft/tree/main/android-BluePrint/app/src/main/java/com/wmsplatform/scanner) | How different handhelds deliver barcode scans to the app |
| [Warehouse algorithms](https://github.com/Aristvodolaz/Wh-soft/blob/main/docs/business-plan/ALGORITHMS.md) | How the backend forecasts demand, assigns tasks and plans truck loads |

## More projects

**[РЕЧ · REČ](https://github.com/Aristvodolaz/serbian_lng)** — A Serbian learning app for Android and iOS. Each lesson pairs Cyrillic and Latin spellings, like **реч** and **reč**, so learners can practice both scripts together. Built with Jetpack Compose, SwiftUI and a shared NestJS API.

**[ResourceFlow AI](https://github.com/Aristvodolaz/trip_track)** — A planning prototype for teams of analysts. It assigns tasks and estimates when the team can finish its backlog. The React and NestJS app uses a Python service with OR-Tools for scheduling.

## Engineering toolkit

| Area | Tools and techniques |
| --- | --- |
| Android | Kotlin, Jetpack Compose, Coroutines, Flow, WorkManager, SQLite |
| Real-time communication | WebRTC for audio, video and data channels, WebSockets for live updates |
| AR/XR | OpenXR, spatial interfaces for smart glasses |
| Backend | TypeScript, Node.js, NestJS, Python, PostgreSQL, SQL Server, Redis |
| Infrastructure | Docker, Linux, Nginx, GitHub Actions |
