// Multilevel Feedback Queue (MLFQ) Scheduling Algorithm
// Processes can move between queues
// Dynamic priority adjustment
// Used in modern OS (Linux, Windows)

function mlfq(processes, config = null) {
    // Default configuration: 3 queues with decreasing priority
    // Queue 0: RR with quantum 2 (Highest Priority)
    // Queue 1: RR with quantum 4 (Medium Priority)
    // Queue 2: FCFS (Lowest Priority)
    
    const defaultConfig = {
        numQueues: 3,
        timeQuantums: [2, 4, 8],
        agingTime: 10  // Time after which a process is promoted to higher queue
    };
    
    const finalConfig = config || defaultConfig;
    const numQueues = finalConfig.numQueues;
    const timeQuantums = finalConfig.timeQuantums;
    
    // Initialize process info
    const processInfo = processes.map(p => ({
        ...p,
        remainingTime: p.burstTime,
        currentQueue: 0,  // All processes start in highest priority queue
        waitTime: 0,      // Time spent waiting
        firstResponse: -1,
        completed: false,
        inQueue: false
    }));
    
    // Initialize queues
    const queues = Array.from({ length: numQueues }, () => []);
    
    let currentTime = 0;
    const ganttChart = [];
    const results = [];
    
    // Add processes that have arrived to queue 0
    for (let i = 0; i < processInfo.length; i++) {
        if (processInfo[i].arrivalTime <= currentTime) {
            queues[0].push(i);
            processInfo[i].inQueue = true;
            processInfo[i].currentQueue = 0;
        }
    }
    
    let completedCount = 0;
    
    while (completedCount < processes.length) {
        // Find highest priority non-empty queue
        let currentQueueNum = -1;
        for (let q = 0; q < numQueues; q++) {
            if (queues[q].length > 0) {
                currentQueueNum = q;
                break;
            }
        }
        
        // If no process in any queue, jump to next arrival
        if (currentQueueNum === -1) {
            let nextArrival = Infinity;
            for (let i = 0; i < processInfo.length; i++) {
                if (!processInfo[i].completed && processInfo[i].arrivalTime > currentTime) {
                    nextArrival = Math.min(nextArrival, processInfo[i].arrivalTime);
                }
            }
            
            if (nextArrival === Infinity) break;
            
            currentTime = nextArrival;
            
            // Add newly arrived processes
            for (let i = 0; i < processInfo.length; i++) {
                if (!processInfo[i].completed && !processInfo[i].inQueue && 
                    processInfo[i].arrivalTime <= currentTime) {
                    queues[0].push(i);
                    processInfo[i].inQueue = true;
                    processInfo[i].currentQueue = 0;
                }
            }
            continue;
        }
        
        // Get process from current queue
        const idx = queues[currentQueueNum].shift();
        const process = processInfo[idx];
        
        // Record first response
        if (process.firstResponse === -1) {
            process.firstResponse = currentTime;
        }
        
        // Determine execution time
        let execTime;
        if (currentQueueNum === numQueues - 1) {
            // Last queue: FCFS - execute until completion or preemption
            execTime = process.remainingTime;
        } else {
            // RR with time quantum
            execTime = Math.min(process.remainingTime, timeQuantums[currentQueueNum]);
        }
        
        const startTime = currentTime;
        const endTime = currentTime + execTime;
        
        // Add to Gantt chart
        ganttChart.push({
            process: `${process.processId} (Q${currentQueueNum})`,
            start: startTime,
            end: endTime
        });
        
        // Update process
        process.remainingTime -= execTime;
        currentTime = endTime;
        
        // Update wait times for other processes
        for (let i = 0; i < processInfo.length; i++) {
            if (i !== idx && !processInfo[i].completed && processInfo[i].arrivalTime <= currentTime) {
                processInfo[i].waitTime += execTime;
            }
        }
        
        // Add newly arrived processes to queue 0
        for (let i = 0; i < processInfo.length; i++) {
            if (!processInfo[i].completed && !processInfo[i].inQueue && 
                processInfo[i].arrivalTime <= currentTime) {
                queues[0].push(i);
                processInfo[i].inQueue = true;
                processInfo[i].currentQueue = 0;
            }
        }
        
        // Check if process completed
        if (process.remainingTime === 0) {
            process.completed = true;
            completedCount++;
            
            const completionTime = currentTime;
            const turnaroundTime = completionTime - process.arrivalTime;
            const waitingTime = turnaroundTime - process.burstTime;
            const responseTime = process.firstResponse - process.arrivalTime;
            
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
            // Process not completed
            // Check for aging - promote if waited too long
            if (process.waitTime >= finalConfig.agingTime && currentQueueNum > 0) {
                // Promote to higher priority queue
                const newQueue = currentQueueNum - 1;
                queues[newQueue].push(idx);
                process.currentQueue = newQueue;
                process.waitTime = 0;  // Reset wait time after promotion
            } else if (currentQueueNum < numQueues - 1 && execTime === timeQuantums[currentQueueNum]) {
                // Demote to lower priority queue (used full quantum)
                const newQueue = currentQueueNum + 1;
                queues[newQueue].push(idx);
                process.currentQueue = newQueue;
            } else {
                // Stay in same queue
                queues[currentQueueNum].push(idx);
            }
            process.inQueue = true;
        }
    }
    
    return {
        results: results,
        ganttChart: ganttChart
    };
}
