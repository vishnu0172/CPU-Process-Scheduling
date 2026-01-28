// Gantt Chart Component
function renderGanttChart(ganttData) {
    const ganttContainer = document.getElementById('ganttChart');
    ganttContainer.innerHTML = '';
    
    if (!ganttData || ganttData.length === 0) {
        ganttContainer.innerHTML = '<p style="text-align: center; color: #94A3B8;">No data to display</p>';
        return;
    }
    
    // Create timeline container
    const timeline = document.createElement('div');
    timeline.className = 'gantt-timeline';
    
    // Create time labels container
    const timeLabels = document.createElement('div');
    timeLabels.className = 'gantt-time-labels';
    
    // Render gantt blocks
    ganttData.forEach((block, index) => {
        const duration = block.end - block.start;
        
        // Create gantt block
        const ganttBlock = document.createElement('div');
        ganttBlock.className = 'gantt-block';
        ganttBlock.style.flex = duration;
        ganttBlock.innerHTML = `
            <div style="font-weight: 700; font-size: 1.1rem;">${block.process}</div>
            <div style="font-size: 0.85rem; margin-top: 4px;">${duration} units</div>
        `;
        ganttBlock.title = `${block.process}: ${block.start} → ${block.end} (${duration} units)`;
        timeline.appendChild(ganttBlock);
        
        // Create time label
        const timeLabel = document.createElement('div');
        timeLabel.className = 'gantt-time-label';
        timeLabel.style.flex = duration;
        timeLabel.textContent = `${block.start}`;
        timeLabels.appendChild(timeLabel);
    });
    
    // Add final time label
    const finalLabel = document.createElement('div');
    finalLabel.className = 'gantt-time-label';
    finalLabel.style.minWidth = '20px';
    finalLabel.textContent = `${ganttData[ganttData.length - 1].end}`;
    timeLabels.appendChild(finalLabel);
    
    ganttContainer.appendChild(timeline);
    ganttContainer.appendChild(timeLabels);
}
