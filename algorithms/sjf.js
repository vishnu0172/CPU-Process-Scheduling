// SJF (Shortest Job First - Non-Preemptive) Algorithm
function sjf(processes) {
    const n = processes.length;
    const completed = new Array(n).fill(false);
    let currentTime = 0;
    let completedCount = 0;
    const results = [];
    const ganttChart = [];
    
    while (completedCount < n) {
        let idx = -1;
        let minBurst = Infinity;
        
        // Find process with shortest burst time among arrived processes
        for (let i = 0; i < n; i++) {
            if (!completed[i] && processes[i].arrivalTime <= currentTime) {
                if (processes[i].burstTime < minBurst) {
                    minBurst = processes[i].burstTime;
                    idx = i;
                }
                // If burst times are equal, choose the one that arrived first
                else if (processes[i].burstTime === minBurst && 
                         processes[i].arrivalTime < processes[idx].arrivalTime) {
                    idx = i;
                }
            }
        }
        
        // If no process is ready, jump to next arrival
        if (idx === -1) {
            let nextArrival = Infinity;
            for (let i = 0; i < n; i++) {
                if (!completed[i] && processes[i].arrivalTime > currentTime) {
                    nextArrival = Math.min(nextArrival, processes[i].arrivalTime);
                }
            }
            currentTime = nextArrival;
            continue;
        }
        
        const process = processes[idx];
        const startTime = currentTime;
        const completionTime = currentTime + process.burstTime;
        const turnaroundTime = completionTime - process.arrivalTime;
        const waitingTime = turnaroundTime - process.burstTime;
        const responseTime = startTime - process.arrivalTime;
        
        results.push({
            processId: process.processId,
            arrivalTime: process.arrivalTime,
            burstTime: process.burstTime,
            completionTime: completionTime,
            turnaroundTime: turnaroundTime,
            waitingTime: waitingTime,
            responseTime: responseTime
        });
        
        ganttChart.push({
            process: process.processId,
            start: startTime,
            end: completionTime
        });
        
        currentTime = completionTime;
        completed[idx] = true;
        completedCount++;
    }
    
    return {
        results: results,
        ganttChart: ganttChart
    };
}
