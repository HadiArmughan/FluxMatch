# Master Execution Plan

## Phase 1: Foundation (Completed)
* **Step 1: Setup & Config.** Vite project initialization, Tailwind CSS integration, Vite PWA plugin configuration with the manual update interceptor (`ReloadPrompt.jsx`).

## Phase 2: Data Layer
* **Step 2: Local Database Setup (`src/db.js`)**
  * **Objective:** Write the Dexie.js configuration file.
  * **Deliverable:** The exact code to initialize the `rooms`, `appliances`, and `generators` stores with their respective primary keys (`id`) and indexed fields for fast querying.

## Phase 3: The User Interface 
* **Step 3: Data Entry Components (`src/components/`)**
  * **Objective:** Build three distinct React components: `RoomManager.jsx`, `ApplianceManager.jsx`, and `GeneratorManager.jsx`.
  * **Deliverable:** Mobile-responsive forms using Tailwind CSS, implementing native HTML5 inputs, and utilizing Dexie's `useLiveQuery` to display real-time lists of added items with clear delete buttons.

## Phase 4: Core Engineering & Algorithms
* **Step 4: Load Calculation Engine (`src/utils/loadCalculator.js`)**
  * **Objective:** Write the JavaScript utility to map appliance start/end times across a 24-hour array. 
  * **Deliverable:** A pure JS function that returns an array of 24 objects representing the total active load (Watts) per hour.
* **Step 5: Generator Optimization Algorithm (`src/utils/generatorMatcher.js`)**
  * **Objective:** Write the matching logic. This is where robust design and analysis of algorithms comes into play to evaluate combinations of available generators. It must strictly meet or exceed the hourly load while minimizing wasted capacity.
  * **Deliverable:** A pure JS function that maps the optimal generator arrays to the 24-hour load schedule.

## Phase 5: Assembly
* **Step 6: The Results Dashboard (`src/components/Dashboard.jsx` & `App.jsx`)**
  * **Objective:** Build the final UI timeline to display the results, tying the database state to the algorithms from Phase 4.
  * **Deliverable:** The React component rendering the 24-hour timeline, converting Watts to kWh, and displaying the recommended generators for active hours, alongside the updated `App.jsx` to route between these components cleanly.