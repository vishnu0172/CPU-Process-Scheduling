// Multilevel Queue Scheduling Algorithm
// Processes divided into fixed queues
// Each queue has its own algorithm

function multilevelQueue(processes, config = null) {
    // Default configuration: 2 queues
    // Queue 0 (System/Foreground): FCFS, Higher Priority
    // Queue 1 (User/Background): Round Robin, Lower Priority
    
    const defaultConfig = {
        numQueues: 2,
        queue0Algorithm: 'fcfs',
        queue1Algorithm: 'rr',
        timeQuantum: 2
    };
    
    const finalConfig = config || defaultConfig;
    
    // Separate processes into queues based on queue number
    // If process has queueNumber property, use it; otherwise, use priority/2 or default to queue 1
    const queues = [[], []];
    
    processes.forEach(process => {
        // Assign to queue based on priority (lower priority number = higher priority = queue 0)
        // Priority 1-2 -> Queue 0 (System/High Priority)
        // Priority 3+ -> Queue 1 (User/Low Priority)
        const queueNum = process.priority <= 2 ? 0 : 1;
        queues[queueNum].push({
            ...process,
            queueNumber: queueNum
        });
    });
    
    let currentTime = 0;
    const results = [];
    const ganttChart = [];
    const processResponseTimes = {};
    
    // Process Queue 0 first (Higher Priority - FCFS)
    if (queues[0].length > 0) {
        const queue0Sorted = [...queues[0]].sort((a, b) => a.arrivalTime - b.arrivalTime);
        
        for (let process of queue0Sorted) {
            // If CPU is idle, jump to next process arrival
            if (currentTime < process.arrivalTime) {
                currentTime = process.arrivalTime;
            }
            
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
                responseTime: responseTime,
                queueNumber: 0
            });
            
            ganttChart.push({
                process: process.processId + ' (Q0)',
                start: startTime,
                end: completionTime
            });
            
            currentTime = completionTime;
        }
    }
    
    // Process Queue 1 (Lower Priority - Round Robin)
    if (queues[1].length > 0) {
        const timeQuantum = finalConfig.timeQuantum;
        const queue1Processes = queues[1];
        const n = queue1Processes.length;
        const remainingTime = queue1Processes.map(p => p.burstTime);
        const queue = [];
        const completed = new Array(n).fill(false);
        const firstResponse = new Array(n).fill(-1);
        const inQueue = new Array(n).fill(false);
        
        let completedCount = 0;
        
        // Ensure current time starts at earliest arrival in queue 1
        const earliestArrival = Math.min(...queue1Processes.map(p => p.arrivalTime));
        if (currentTime < earliestArrival) {
            currentTime = earliestArrival;
        }
        
        // Add initial processes to queue
        for (let i = 0; i < n; i++) {
            if (queue1Processes[i].arrivalTime <= currentTime) {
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
                    if (!completed[i] && queue1Processes[i].arrivalTime > currentTime) {
                        if (queue1Processes[i].arrivalTime < nextArrival) {
                            nextArrival = queue1Processes[i].arrivalTime;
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
            const process = queue1Processes[idx];
            
            // Record first response time
            if (firstResponse[idx] === -1) {
                firstResponse[idx] = currentTime;
            }
            
            const execTime = Math.min(remainingTime[idx], timeQuantum);
            const startTime = currentTime;
            const endTime = currentTime + execTime;
            
            ganttChart.push({
                process: process.processId + ' (Q1)',
                start: startTime,
                end: endTime
            });
            
            remainingTime[idx] -= execTime;
            currentTime = endTime;
            
            // Add newly arrived processes to queue
            for (let i = 0; i < n; i++) {
                if (!completed[i] && !inQueue[i] && queue1Processes[i].arrivalTime <= currentTime) {
                    queue.push(i);
                    inQueue[i] = true;
                }
            }
            
            // Check if process is completed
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
                    responseTime: responseTime,
                    queueNumber: 1
                });
            } else {
                // Re-add to queue if not completed
                queue.push(idx);
            }
        }
    }
    
    return {
        results: results,
        ganttChart: ganttChart
    };
}
