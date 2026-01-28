// Priority + Round Robin Algorithm
// Processes with same priority use Round Robin
// Lower priority number = Higher priority
function priorityRoundRobin(processes, timeQuantum) {
    const n = processes.length;
    const remainingTime = processes.map(p => p.burstTime);
    const completed = new Array(n).fill(false);
    const firstResponse = new Array(n).fill(-1);
    
    let currentTime = 0;
    let completedCount = 0;
    const results = [];
    const ganttChart = [];
    
    while (completedCount < n) {
        // Get all available processes at current time
        const available = [];
        for (let i = 0; i < n; i++) {
            if (!completed[i] && processes[i].arrivalTime <= currentTime) {
                available.push(i);
            }
        }
        
        if (available.length === 0) {
            // Jump to next arrival
            let nextArrival = Infinity;
            for (let i = 0; i < n; i++) {
                if (!completed[i] && processes[i].arrivalTime > currentTime) {
                    nextArrival = Math.min(nextArrival, processes[i].arrivalTime);
                }
            }
            currentTime = nextArrival;
            continue;
        }
        
        // Find highest priority
        let highestPriority = Math.min(...available.map(i => processes[i].priority));
        
        // Get all processes with highest priority
        const highPriorityQueue = available.filter(i => processes[i].priority === highestPriority);
        
        // Execute first process in high priority queue with RR
        const idx = highPriorityQueue[0];
        const process = processes[idx];
        
        // Record first response time
        if (firstResponse[idx] === -1) {
            firstResponse[idx] = currentTime;
        }
        
        const startTime = currentTime;
        const executeTime = Math.min(timeQuantum, remainingTime[idx]);
        
        remainingTime[idx] -= executeTime;
        currentTime += executeTime;
        
        ganttChart.push({
            process: process.processId,
            start: startTime,
            end: currentTime
        });
        
        // Check if process completed
        if (remainingTime[idx] === 0) {
            completed[idx] = true;
            completedCount++;
            
            const completionTime = currentTime;
            const turnaroundTime = completionTime - process.arrivalTime;
            const waitingTime = turnaroundTime - process.burstTime;
            const responseTime = firstResponse[idx] - process.arrivalTime;
            
            results.push({
                processId: process.processId,
                arrivalTime: process.arrivalTime,
                burstTime: process.burstTime,
                completionTime: completionTime,
                turnaroundTime: turnaroundTime,
                waitingTime: waitingTime,
                responseTime: responseTime
            });
        }
    }
    
    return {
        results: results,
        ganttChart: ganttChart
    };
}
