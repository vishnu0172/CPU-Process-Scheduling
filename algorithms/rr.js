// Round Robin Algorithm
function roundRobin(processes, timeQuantum) {
    const n = processes.length;
    const remainingTime = processes.map(p => p.burstTime);
    const queue = [];
    const completed = new Array(n).fill(false);
    const firstResponse = new Array(n).fill(-1);
    const inQueue = new Array(n).fill(false);
    
    let currentTime = 0;
    let completedCount = 0;
    const results = [];
    const ganttChart = [];
    
    // Add initial processes to queue
    for (let i = 0; i < n; i++) {
        if (processes[i].arrivalTime === 0) {
            queue.push(i);
            inQueue[i] = true;
        }
    }
    
    while (completedCount < n) {
        if (queue.length === 0) {
            // Find next arriving process
            let nextArrival = Infinity;
            let nextIdx = -1;
            for (let i = 0; i < n; i++) {
                if (!completed[i] && processes[i].arrivalTime > currentTime) {
                    if (processes[i].arrivalTime < nextArrival) {
                        nextArrival = processes[i].arrivalTime;
                        nextIdx = i;
                    }
                }
            }
            if (nextIdx !== -1) {
                currentTime = nextArrival;
                queue.push(nextIdx);
                inQueue[nextIdx] = true;
            }
            continue;
        }
        
        const idx = queue.shift();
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
        
        // Add newly arrived processes to queue
        for (let i = 0; i < n; i++) {
            if (!completed[i] && !inQueue[i] && 
                processes[i].arrivalTime <= currentTime && i !== idx) {
                queue.push(i);
                inQueue[i] = true;
            }
        }
        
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
        } else {
            // Add back to queue
            queue.push(idx);
        }
    }
    
    return {
        results: results,
        ganttChart: ganttChart
    };
}
