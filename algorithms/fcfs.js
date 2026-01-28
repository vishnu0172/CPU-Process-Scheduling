// FCFS (First Come First Serve) Algorithm
function fcfs(processes) {
    // Sort by arrival time
    const sorted = [...processes].sort((a, b) => a.arrivalTime - b.arrivalTime);
    
    let currentTime = 0;
    const results = [];
    const ganttChart = [];
    
    for (let process of sorted) {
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
            responseTime: responseTime
        });
        
        ganttChart.push({
            process: process.processId,
            start: startTime,
            end: completionTime
        });
        
        currentTime = completionTime;
    }
    
    return {
        results: results,
        ganttChart: ganttChart
    };
}
