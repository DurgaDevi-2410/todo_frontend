import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const ProgressChart = ({ tasks = [] }) => {
  const completed = tasks.filter(t => t.completed).length;
  const pending = tasks.length - completed;

  const data = {
    labels: ['Completed', 'Pending'],
    datasets: [
      {
        data: [completed, pending],
        backgroundColor: [
          '#4ADE80', // Green
          '#374151', // Dark Gray
        ],
        borderWidth: 0,
        hoverOffset: 4
      },
    ],
  };

  const options = {
    cutout: '70%',
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true }
    }
  };

  return (
    <div className="widget-card progress-widget" style={{position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <h3 className="widget-title" style={{alignSelf: 'flex-start'}}>Progress</h3>
      <div style={{width: '120px', height: '120px', position: 'relative'}}>
        <Doughnut data={data} options={options} />
        <div style={{
           position: 'absolute', top: '50%', left: '50%', 
           transform: 'translate(-50%, -50%)', 
           textAlign: 'center'
        }}>
           <div style={{fontSize: '20px', fontWeight: 'bold', color: '#fff'}}>{Math.round((completed/Math.max(tasks.length,1))*100)}%</div>
        </div>
      </div>
      <div className="stats-text" style={{marginTop: '12px'}}>
         {completed} done / {tasks.length} total
      </div>
    </div>
  );
};

export default ProgressChart;
