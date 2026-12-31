<h1 align="center">
  <img src="./assets/profile.svg" width="100%" alt="Arina Prokopenko · Android Engineer · Offline sync, real-time communication and AR/XR">
</h1>

<p align="center">
  <strong>4+ years in software engineering</strong> &nbsp; · &nbsp; <strong>500K+ users across shipped products</strong>
  <br>
  <a href="mailto:kap.moral22@gmail.com">Email</a> &nbsp; / &nbsp;
  <a href="https://ru.linkedin.com/in/arina-prokopenko-99895a300">LinkedIn</a> &nbsp; / &nbsp;
  <a href="https://github.com/Aristvodolaz?tab=repositories">All repositories</a>
</p>

I build Android apps for warehouse teams and the backend services that keep their devices in sync. I also work on WebRTC audio and video calls and OpenXR interfaces for smart glasses.

<p align="center">
  <a href="https://github.com/tandpfun/skill-icons"><img src="https://skillicons.dev/icons?i=kotlin,androidstudio,sqlite,ts,nodejs,nestjs,py" width="354" alt="Kotlin, Android Studio, SQLite, TypeScript, Node.js, NestJS, Python"></a>
  <a href="https://github.com/tandpfun/skill-icons"><img src="https://skillicons.dev/icons?i=postgres,redis,docker,linux,nginx,githubactions,git" width="354" alt="PostgreSQL, Redis, Docker, Linux, Nginx, GitHub Actions, Git"></a>
</p>

## GitHub activity

[![Monthly contributions, active days, busiest day and public repository count](./assets/activity.svg)](https://github.com/Aristvodolaz?tab=overview)

<sub>Current month and 11 previous months · [Daily refresh](https://github.com/Aristvodolaz/Aristvodolaz/actions/workflows/activity.yml) · [View calendar](https://github.com/Aristvodolaz?tab=overview)</sub>

## Languages

[![Language percentages by code size in my public repositories](./assets/languages.svg)](https://github.com/Aristvodolaz?tab=repositories)

<sub>Share of bytes by language across my public repositories, excluding forks. Includes markup languages. [Updated daily](https://github.com/Aristvodolaz/Aristvodolaz/actions/workflows/activity.yml).</sub>

## Selected projects

[![Inventum WMS · Warehouse management · Kotlin, Jetpack Compose, NestJS and PostgreSQL](./assets/inventum.svg)](https://github.com/Aristvodolaz/Wh-soft)

**Inventum** connects Android handhelds to a warehouse management system. Teams use it to reserve stock, replenish picking locations and plan truck loads for multi-stop routes.

[Android sync engine](https://github.com/Aristvodolaz/Wh-soft/blob/main/android-BluePrint/app/src/main/java/com/wmsplatform/offline/SyncEngine.kt) · [Scanner adapters](https://github.com/Aristvodolaz/Wh-soft/tree/main/android-BluePrint/app/src/main/java/com/wmsplatform/scanner) · [Warehouse algorithms](https://github.com/Aristvodolaz/Wh-soft/blob/main/docs/business-plan/ALGORITHMS.md)

<details>
<summary>How does a handheld retry a pick without deducting stock twice?</summary>

A worker confirms a pick. The server updates stock, but Wi-Fi drops before the handheld gets a response. The Android app keeps the operation in a local SQLite queue and retries with the same ID. When the server reports a duplicate, the app treats it as confirmation and removes the operation from the queue.

</details>

<br>

[![РЕЧ · REČ · Serbian language learning · Jetpack Compose, SwiftUI and NestJS](./assets/rec.svg)](https://github.com/Aristvodolaz/serbian_lng)

**РЕЧ · REČ** teaches Serbian in both alphabets. Each lesson pairs words like **реч** and **reč** so learners can read Cyrillic and Latin side by side on Android and iOS.

[Android app](https://github.com/Aristvodolaz/serbian_lng/tree/main/android) · [iOS app](https://github.com/Aristvodolaz/serbian_lng/tree/main/ios) · [Shared API](https://github.com/Aristvodolaz/serbian_lng/tree/main/backend)

<br>

[![ResourceFlow AI · Team planning prototype · React, NestJS, Python and OR-Tools](./assets/resourceflow.svg)](https://github.com/Aristvodolaz/trip_track)

**ResourceFlow AI** is a scheduling prototype for teams of analysts. Its Python service uses OR-Tools to assign work and estimate when the team can finish its backlog.

[Web app](https://github.com/Aristvodolaz/trip_track/tree/main/apps/web) · [API](https://github.com/Aristvodolaz/trip_track/tree/main/apps/api) · [Scheduling engine](https://github.com/Aristvodolaz/trip_track/tree/main/services/optimization)

---

<details>
<summary><strong>Full engineering toolkit</strong></summary>

| Area | Tools and techniques |
| --- | --- |
| Android | Kotlin, Jetpack Compose, Coroutines, Flow, WorkManager, SQLite |
| Real-time communication | WebRTC for audio, video and data channels, WebSockets for live updates |
| AR/XR | OpenXR, spatial interfaces for smart glasses |
| Backend | TypeScript, Node.js, NestJS, Python, PostgreSQL, SQL Server, Redis |
| Infrastructure | Docker, Linux, Nginx, GitHub Actions |

</details>

<details>
<summary>Design credits</summary>

Technology icons by [Skill Icons](https://github.com/tandpfun/skill-icons).

Android is a trademark of Google LLC. The Android robot is modified from work created and shared by Google and used according to terms described in the [Creative Commons 3.0 Attribution License](https://creativecommons.org/licenses/by/3.0/).

</details>
