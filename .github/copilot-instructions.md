# 🖥️ CPU Scheduling Visualizer (Operating Systems)

A professional, interactive **CPU Scheduling Simulator Website** that visualizes and calculates scheduling metrics for classic **Operating System CPU Scheduling Algorithms**.

This project is designed for **OS learning, college mini/major projects, placements, and interviews**.

---

## 🚀 Features

* Supports **custom number of processes**
* Dynamic input (add/remove processes)
* Calculates:

  * Completion Time (CT)
  * Turnaround Time (TAT)
  * Average Turnaround Time
  * Waiting Time (WT)
  * Average Waiting Time
* Interactive **Gantt Chart**
* Graphical visualization using charts
* Smooth animations & professional UI
* Fully responsive design

---

## ⚙️ Supported Scheduling Algorithms

1. **FCFS (First Come First Serve)**
2. **SJF (Shortest Job First – Non‑Preemptive)**
3. **SRTF (Shortest Remaining Time First – Preemptive)**
4. **Round Robin (RR)**
5. **Priority Scheduling (Non‑Preemptive)**
6. **Priority Scheduling (Preemptive)**
7. **Priority with Round Robin**

---

## 🧱 Tech Stack

### Frontend

* HTML5
* CSS3
* JavaScript (React)

### Libraries

* **Chart.js** – Graph visualization
* **Google Fonts – Poppins**
* CSS Transitions / Animations

---

## 🎨 UI / UX Design

### Font

```css
font-family: 'Poppins', sans-serif;
```

### Color Palette

* Background: `#0F172A`
* Cards: `#1E293B`
* Primary: `#3B82F6`
* Accent: `#22C55E`
* Warning: `#FACC15`
* Text: `#E5E7EB`

### UI Characteristics

* Smooth animations
* Clean, professional theme
* Mobile‑friendly & responsive
* Scrollable tables on small screens

---

## 📂 Project Structure

```
cpu-scheduling-visualizer
│
├── index.html
├── styles.css
├── script.js
│
├── algorithms
│   ├── fcfs.js
│   ├── sjf.js
│   ├── srtf.js
│   ├── rr.js
│   ├── priority.js
│   ├── priority_rr.js
│
├── components
│   ├── ganttChart.js
│   ├── graphs.js
│
└── assets
```

---

## 🧾 Inputs

Each process contains:

* Process ID
* Arrival Time
* Burst Time
* Priority (if applicable)

Additional Inputs:

* **Time Quantum** (for Round Robin & Priority + RR)

Users can:

* Add unlimited processes
* Remove any process
* Modify inputs dynamically

---

## 📐 Formulae Used

### Turnaround Time (TAT)

```
TAT = Completion Time - Arrival Time
```

### Waiting Time (WT)

```
WT = Turnaround Time - Burst Time
```
Response time

```RT = First Response Time - Arrival Time
```
### Averages

```
Average TAT = ΣTAT / n
Average WT  = ΣWT / n
```

---

## 🧠 Algorithm Logic (Summary)

### FCFS

* Processes executed in order of arrival
* No preemption

### SJF (Non‑Preemptive)

* Shortest burst time selected after each completion

### SRTF (Preemptive)

* Shortest remaining burst time selected at every time unit

### Round Robin

* Each process gets fixed time quantum
* Circular queue execution

### Priority (Non‑Preemptive)

* Highest priority process executes fully

### Priority (Preemptive)

* CPU switches if higher priority arrives

### Priority + Round Robin

* Highest priority group first
* RR within same priority level

---

## 📊 Output Visualization

### 1. Gantt Chart

* Horizontal timeline
* Shows execution order
* Animated blocks

Example Data Structure:

```js
[
  { process: 'P1', start: 0, end: 4 },
  { process: 'P2', start: 4, end: 7 }
]
```

### 2. Graphs (Chart.js)

* **Waiting Time Bar Chart**
* **Turnaround Time Bar Chart**

Axes:

* X‑axis → Process ID
* Y‑axis → Time

---

## 🧪 Validations

* Arrival Time ≥ 0
* Burst Time > 0
* Time Quantum > 0
* Priority required only for priority algorithms

---

## 🧭 User Flow

1. Select scheduling algorithm
2. Enter process details
3. Enter time quantum / priority if required
4. Click **Calculate**
5. View:

   * Gantt Chart
   * Result Table
   * Average WT & TAT
   * Graphs

---

## 📱 Responsiveness

* Desktop → Grid layout
* Mobile → Stacked cards
* Tables scroll horizontally

---

## 🏁 Final Output Includes

✔ Gantt Chart
✔ Process Result Table
✔ Average WT & TAT
✔ Graphs
✔ Smooth UI animations

---

## ✨ Optional Enhancements

* Dark / Light mode toggle
* Export results as PDF
* Step‑by‑step simulation
* Algorithm comparison view

---

## 🎓 Academic Use

* OS Lab project
* Mini / Major project
* Interview preparation
* Teaching & demonstrations

---

## 📜 License

This project is open for **educational and learning purposes**.

---

### 🔥 Built for mastering Operating Systems – CPU Scheduling made visual & intuitive
