// Priority Scheduling (Non-Preemptive) Algorithm
// Lower priority number = Higher priority
function priorityNonPreemptive(processes) {
    const n = processes.length;
    const completed = new Array(n).fill(false);
    let currentTime = 0;
    let completedCount = 0;
    const results = [];
    const ganttChart = [];
    
    while (completedCount < n) {
        let idx = -1;
        let highestPriority = Infinity;
        
        // Find process with highest priority (lowest number) among arrived processes
        for (let i = 0; i < n; i++) {
            if (!completed[i] && processes[i].arrivalTime <= currentTime) {
                if (processes[i].priority < highestPriority) {
                    highestPriority = processes[i].priority;
                    idx = i;
                }
                // If priorities are equal, choose the one that arrived first
                else if (processes[i].priority === highestPriority && 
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

// Priority Scheduling (Preemptive) Algorithm
// Lower priority number = Higher priority
function priorityPreemptive(processes) {
    const n = processes.length;
    const remainingTime = processes.map(p => p.burstTime);
    const completed = new Array(n).fill(false);
    const firstResponse = new Array(n).fill(-1);
    
    let currentTime = 0;
    let completedCount = 0;
    const results = [];
    const ganttChart = [];
    let lastProcess = null;
    let lastStart = 0;
    
    const maxTime = processes.reduce((sum, p) => sum + p.burstTime, 0) + 
                    Math.max(...processes.map(p => p.arrivalTime));
    
    while (completedCount < n && currentTime < maxTime) {
        let idx = -1;
        let highestPriority = Infinity;
        
        // Find process with highest priority (lowest number)
        for (let i = 0; i < n; i++) {
            if (!completed[i] && processes[i].arrivalTime <= currentTime) {
                if (processes[i].priority < highestPriority) {
                    highestPriority = processes[i].priority;
                    idx = i;
                }
                // If priorities are equal, choose the one with earlier arrival
                else if (processes[i].priority === highestPriority && 
                         processes[i].arrivalTime < processes[idx].arrivalTime) {
                    idx = i;
                }
            }
        }
        
        // If no process is ready
        if (idx === -1) {
            currentTime++;
            continue;
        }
        
        // Record first response time
        if (firstResponse[idx] === -1) {
            firstResponse[idx] = currentTime;
        }
        
        // Add to gantt chart if switching process
        if (lastProcess !== processes[idx].processId) {
            if (lastProcess !== null) {
                ganttChart.push({
                    process: lastProcess,
                    start: lastStart,
                    end: currentTime
                });
            }
            lastProcess = processes[idx].processId;
            lastStart = currentTime;
        }
        
        // Execute for 1 time unit
        remainingTime[idx]--;
        currentTime++;
        
        // If process completed
        if (remainingTime[idx] === 0) {
            completed[idx] = true;
            completedCount++;
            
            const completionTime = currentTime;
            const turnaroundTime = completionTime - processes[idx].arrivalTime;
            const waitingTime = turnaroundTime - processes[idx].burstTime;
            const responseTime = firstResponse[idx] - processes[idx].arrivalTime;
            
            results.push({
                processId: processes[idx].processId,
                arrivalTime: processes[idx].arrivalTime,
                burstTime: processes[idx].burstTime,
                completionTime: completionTime,
                turnaroundTime: turnaroundTime,
                waitingTime: waitingTime,
                responseTime: responseTime
            });
        }
    }
    
    // Add last gantt block
    if (lastProcess !== null) {
        ganttChart.push({
            process: lastProcess,
            start: lastStart,
            end: currentTime
        });
    }
    
    return {
        results: results,
        ganttChart: ganttChart
    };
}
