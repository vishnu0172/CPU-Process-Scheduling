// Graph Components using Chart.js
let waitingTimeChart = null;
let turnaroundTimeChart = null;

function renderGraphs(results) {
    // Destroy existing charts
    if (waitingTimeChart) {
        waitingTimeChart.destroy();
    }
    if (turnaroundTimeChart) {
        turnaroundTimeChart.destroy();
    }
    
    // Sort results by process ID for consistent display
    const sortedResults = [...results].sort((a, b) => {
        const numA = parseInt(a.processId.replace(/\D/g, ''));
        const numB = parseInt(b.processId.replace(/\D/g, ''));
        return numA - numB;
    });
    
    const processIds = sortedResults.map(r => r.processId);
    const waitingTimes = sortedResults.map(r => r.waitingTime);
    const turnaroundTimes = sortedResults.map(r => r.turnaroundTime);
    
    // Chart configuration
    const chartOptions = {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                backgroundColor: '#1E293B',
                titleColor: '#E5E7EB',
                bodyColor: '#E5E7EB',
                borderColor: '#3B82F6',
                borderWidth: 1,
                padding: 12,
                displayColors: false
            }
        },
        scales: {
            x: {
                grid: {
                    color: '#334155',
                    borderColor: '#334155'
                },
                ticks: {
                    color: '#E5E7EB',
                    font: {
                        family: 'Poppins',
                        size: 12
                    }
                }
            },
            y: {
                beginAtZero: true,
                grid: {
                    color: '#334155',
                    borderColor: '#334155'
                },
                ticks: {
                    color: '#E5E7EB',
                    font: {
                        family: 'Poppins',
                        size: 12
                    }
                }
            }
        }
    };
    
    // Waiting Time Chart
    const wtCtx = document.getElementById('waitingTimeChart').getContext('2d');
    waitingTimeChart = new Chart(wtCtx, {
        type: 'bar',
        data: {
            labels: processIds,
            datasets: [{
                label: 'Waiting Time',
                data: waitingTimes,
                backgroundColor: 'rgba(59, 130, 246, 0.8)',
                borderColor: 'rgba(59, 130, 246, 1)',
                borderWidth: 2,
                borderRadius: 6
            }]
        },
        options: {
            ...chartOptions,
            plugins: {
                ...chartOptions.plugins,
                title: {
                    display: true,
                    text: 'Waiting Time per Process',
                    color: '#E5E7EB',
                    font: {
                        family: 'Poppins',
                        size: 16,
                        weight: '600'
                    },
                    padding: 20
                }
            }
        }
    });
    
    // Turnaround Time Chart
    const tatCtx = document.getElementById('turnaroundTimeChart').getContext('2d');
    turnaroundTimeChart = new Chart(tatCtx, {
        type: 'bar',
        data: {
            labels: processIds,
            datasets: [{
                label: 'Turnaround Time',
                data: turnaroundTimes,
                backgroundColor: 'rgba(34, 197, 94, 0.8)',
                borderColor: 'rgba(34, 197, 94, 1)',
                borderWidth: 2,
                borderRadius: 6
            }]
        },
        options: {
            ...chartOptions,
            plugins: {
                ...chartOptions.plugins,
                title: {
                    display: true,
                    text: 'Turnaround Time per Process',
                    color: '#E5E7EB',
                    font: {
                        family: 'Poppins',
                        size: 16,
                        weight: '600'
                    },
                    padding: 20
                }
            }
        }
    });
}
