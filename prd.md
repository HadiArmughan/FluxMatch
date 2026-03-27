# Product Requirements Document (PRD)

**Project:** Electrical Load & Generator Recommender PWA
**Platform:** Mobile-Responsive Progressive Web App (PWA)
**Primary Objective:** Enable users to calculate hourly electrical load based on appliance usage across different rooms and receive an optimized, automated schedule of generator usage—all while functioning 100% offline.

## 1. Technical Stack & Core Architecture

* **Frontend Framework:** React (bootstrapped via Vite).
* **Styling:** Tailwind CSS (mobile-first, responsive design).
* **Local Database:** IndexedDB, managed via Dexie.js (using `useLiveQuery` for reactive UI updates).
* **PWA Management:** Vite PWA Plugin (Workbox).

## 2. System Behaviors & Constraints

* **Offline-First:** The app must be fully functional without an internet connection. Read/write operations occur strictly on the local device.
* **Strict Update Interception:** The service worker must not auto-refresh when a new version of the app is available online.
* **Update UI:** Updates must be intercepted and presented to the user via a UI banner (e.g., "Update Available. Click to reload"). The app will only apply the new code and refresh if the user explicitly consents.

## 3. Data Architecture (IndexedDB / Dexie.js)

The local database will consist of three primary stores.

| Store Name | Fields / Properties | Description |
| :--- | :--- | :--- |
| **Rooms** | `id` (PK), `name` | Represents distinct areas in the building. |
| **Appliances** | `id` (PK), `roomId` (FK), `name`, `powerWatts`, `startTime`, `endTime` | Devices consuming power. Times are stored in 24-hour format. |
| **Generators** | `id` (PK), `name`, `capacityWatts` | Available power sources and their max watt output. |

## 4. User Interface (UI) & Features

The UI will be designed with a mobile-first philosophy, prioritizing easy data entry on touch screens.

**Configuration Screens**
* **Room Management:** Form to add a room, followed by a live-updating list of existing rooms.
* **Appliance Management:** Form to add an appliance, assign it to a specific room, and input its Wattage and operational window (Start/End times).
* **Generator Management:** Form to input available generators and their respective capacities (Watts).

**Results Dashboard**
* **Timeline:** A vertical list displaying the 24 hours of the day.
* **Filtering:** Only displays hours where the load is strictly greater than 0.
* **Unit Conversion:** Converts and displays total load in kWh.
* **Recommendations:** Lists the specific generators recommended to handle the load for that exact hour block.

## 5. Core Business Logic & Algorithms

The application relies on two standard JavaScript utility functions to process the data.

**The Load Calculation Engine**
* Iterates through a standard 24-hour day (00:00 to 23:59).
* Checks the `startTime` and `endTime` of every appliance in the database against each hour block.
* Aggregates the total required Watts for each hour.
* Returns an array of 24 objects representing the active load (Watts) per hour.

**The Generator Matching Algorithm (Optimization)**
* Takes the 24-hour load array and the list of available generators.
* Evaluates all possible combinations of available generators for each hour.
* Ensures combined generator capacity is strictly greater than or equal to the hourly load.
* Minimizes excess (wasted) capacity to ensure fuel and running efficiency.
* Returns a mapped schedule attaching the optimal array of generators to each hour block.