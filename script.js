// Main Application Script
let selectedAlgorithm = null;
let processCount = 0;
let processes = [];

// DOM Elements
const algoButtons = document.querySelectorAll('.algo-btn');
const selectedAlgoText = document.getElementById('selectedAlgoText');
const addProcessBtn = document.getElementById('addProcessBtn');
const calculateBtn = document.getElementById('calculateBtn');
const resetBtn = document.getElementById('resetBtn');
const processTableBody = document.getElementById('processTableBody');
const timeQuantumSection = document.getElementById('timeQuantumSection');
const timeQuantumInput = document.getElementById('timeQuantum');
const priorityCols = document.querySelectorAll('.priority-col');
const resultsSection = document.getElementById('resultsSection');
const resultsTableBody = document.getElementById('resultsTableBody');
const avgTATElement = document.getElementById('avgTAT');
const avgWTElement = document.getElementById('avgWT');
const avgRTElement = document.getElementById('avgRT');
const cpuUtilizationElement = document.getElementById('cpuUtilization');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Add initial processes
    addProcess();
    addProcess();
    addProcess();
});

// Algorithm Selection
algoButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        algoButtons.forEach(b => b.classList.remove('active'));
        
        // Add active class to clicked button
        btn.classList.add('active');
        
        // Set selected algorithm
        selectedAlgorithm = btn.dataset.algo;
        selectedAlgoText.textContent = btn.textContent;
        
        // Show/hide time quantum input for RR, Priority+RR, MLQ, and MLFQ
        if (selectedAlgorithm === 'rr' || selectedAlgorithm === 'priority_rr' || 
            selectedAlgorithm === 'mlq' || selectedAlgorithm === 'mlfq') {
            timeQuantumSection.style.display = 'block';
        } else {
            timeQuantumSection.style.display = 'none';
        }
        
        // Show/hide priority column for priority-based and multilevel queue algorithms
        const showPriority = selectedAlgorithm.includes('priority') || selectedAlgorithm === 'mlq';
        priorityCols.forEach(col => {
            col.style.display = showPriority ? 'table-cell' : 'none';
        });
        
        // Update existing rows
        updatePriorityInputs();
    });
});

// Add Process
addProcessBtn.addEventListener('click', addProcess);

function addProcess() {
    processCount++;
    const row = document.createElement('tr');
    
    const showPriority = selectedAlgorithm && selectedAlgorithm.includes('priority');
    
    row.innerHTML = `
        <td>P${processCount}</td>
        <td><input type="number" class="arrival-time" min="0" value="0" required></td>
        <td><input type="number" class="burst-time" min="1" value="1" required></td>
        <td class="priority-col" style="display: ${showPriority ? 'table-cell' : 'none'};">
            <input type="number" class="priority" min="1" value="1" required>
        </td>
        <td><button class="btn btn-danger remove-btn">Remove</button></td>
    `;
    
    processTableBody.appendChild(row);
    
    // Add remove event listener
    const removeBtn = row.querySelector('.remove-btn');
    removeBtn.addEventListener('click', () => {
        row.remove();
    });
}

function updatePriorityInputs() {
    const showPriority = selectedAlgorithm && selectedAlgorithm.includes('priority');
    const priorityCells = document.querySelectorAll('.priority-col');
    priorityCells.forEach(cell => {
        cell.style.display = showPriority ? 'table-cell' : 'none';
    });
}

// Calculate Button
calculateBtn.addEventListener('click', calculate);

function calculate() {
    // Validate algorithm selection
    if (!selectedAlgorithm) {
        alert('Please select a scheduling algorithm first!');
        return;
    }
    
    // Get all processes from table
    const rows = processTableBody.querySelectorAll('tr');
    
    if (rows.length === 0) {
        alert('Please add at least one process!');
        return;
    }
    
    processes = [];
    let valid = true;
    
    rows.forEach((row, index) => {
        const processId = row.cells[0].textContent;
        const arrivalTime = parseFloat(row.querySelector('.arrival-time').value);
        const burstTime = parseFloat(row.querySelector('.burst-time').value);
        const priorityInput = row.querySelector('.priority');
        const priority = priorityInput ? parseFloat(priorityInput.value) : 1;
        
        // Validation
        if (isNaN(arrivalTime) || arrivalTime < 0) {
            alert(`Invalid arrival time for ${processId}. Must be >= 0`);
            valid = false;
            return;
        }
        
        if (isNaN(burstTime) || burstTime <= 0) {
            alert(`Invalid burst time for ${processId}. Must be > 0`);
            valid = false;
            return;
        }
        
        if (selectedAlgorithm.includes('priority') && (isNaN(priority) || priority <= 0)) {
            alert(`Invalid priority for ${processId}. Must be > 0`);
            valid = false;
            return;
        }
        
        processes.push({
            processId: processId,
            arrivalTime: arrivalTime,
            burstTime: burstTime,
            priority: priority
        });
    });
    
    if (!valid) return;
    
    // Validate time quantum for RR, MLQ, and MLFQ algorithms
    let timeQuantum = 2;
    if (selectedAlgorithm === 'rr' || selectedAlgorithm === 'priority_rr' || 
        selectedAlgorithm === 'mlq' || selectedAlgorithm === 'mlfq') {
        timeQuantum = parseInt(timeQuantumInput.value);
        if (isNaN(timeQuantum) || timeQuantum <= 0) {
            alert('Time quantum must be greater than 0!');
            return;
        }
    }
    
    // Execute selected algorithm
    let result;
    
    try {
        switch (selectedAlgorithm) {
            case 'fcfs':
                result = fcfs(processes);
                break;
            case 'sjf':
                result = sjf(processes);
                break;
            case 'srtf':
                result = srtf(processes);
                break;
            case 'rr':
                result = roundRobin(processes, timeQuantum);
                break;
            case 'priority':
                result = priorityNonPreemptive(processes);
                break;
            case 'priority_preemptive':
                result = priorityPreemptive(processes);
                break;
            case 'priority_rr':
                result = priorityRoundRobin(processes, timeQuantum);
                break;
            case 'mlq':
                result = multilevelQueue(processes, { timeQuantum: timeQuantum });
                break;
            case 'mlfq':
                result = mlfq(processes, { timeQuantum: timeQuantum, timeQuantums: [timeQuantum, timeQuantum * 2, timeQuantum * 4], agingTime: 10 });
                break;
            default:
                alert('Algorithm not implemented yet!');
                return;
        }
        
        // Display results
        displayResults(result);
    } catch (error) {
        console.error('Error executing algorithm:', error);
        alert('An error occurred while calculating. Please check your inputs.');
    }
}

function displayResults(result) {
    // Show results section
    resultsSection.style.display = 'block';
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    
    // Render Gantt Chart
    renderGanttChart(result.ganttChart);
    
    // Populate results table
    resultsTableBody.innerHTML = '';
    
    // Sort results by process ID
    const sortedResults = [...result.results].sort((a, b) => {
        const numA = parseInt(a.processId.replace(/\D/g, ''));
        const numB = parseInt(b.processId.replace(/\D/g, ''));
        return numA - numB;
    });
    
    sortedResults.forEach(process => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${process.processId}</td>
            <td>${process.arrivalTime}</td>
            <td>${process.burstTime}</td>
            <td>${process.completionTime}</td>
            <td>${process.turnaroundTime}</td>
            <td>${process.waitingTime}</td>
            <td>${process.responseTime}</td>
        `;
        resultsTableBody.appendChild(row);
    });
    
    // Calculate and display averages
    const n = result.results.length;
    const avgTAT = result.results.reduce((sum, p) => sum + p.turnaroundTime, 0) / n;
    const avgWT = result.results.reduce((sum, p) => sum + p.waitingTime, 0) / n;
    const avgRT = result.results.reduce((sum, p) => sum + p.responseTime, 0) / n;
    
    // Calculate CPU Utilization
    const totalBurstTime = processes.reduce((sum, p) => sum + p.burstTime, 0);
    const totalTime = result.ganttChart.length > 0 ? result.ganttChart[result.ganttChart.length - 1].end : 0;
    const cpuUtilization = totalTime > 0 ? (totalBurstTime / totalTime) * 100 : 0;
    
    avgTATElement.textContent = avgTAT.toFixed(2);
    avgWTElement.textContent = avgWT.toFixed(2);
    avgRTElement.textContent = avgRT.toFixed(2);
    cpuUtilizationElement.textContent = cpuUtilization.toFixed(2) + '%';
    
    // Render graphs
    renderGraphs(result.results);
}

// Reset Button
resetBtn.addEventListener('click', () => {
    // Clear algorithm selection
    algoButtons.forEach(btn => btn.classList.remove('active'));
    selectedAlgorithm = null;
    selectedAlgoText.textContent = 'No algorithm selected';
    
    // Hide time quantum and priority
    timeQuantumSection.style.display = 'none';
    priorityCols.forEach(col => {
        col.style.display = 'none';
    });
    
    // Clear process table
    processTableBody.innerHTML = '';
    processCount = 0;
    
    // Add default processes
    addProcess();
    addProcess();
    addProcess();
    
    // Hide results
    resultsSection.style.display = 'none';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
