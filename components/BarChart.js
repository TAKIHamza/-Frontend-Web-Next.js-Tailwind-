


import React from 'react';
import { Bar } from 'react-chartjs-2';
import 'chart.js/auto'; // Import necessary for Chart.js

const BarChart = ({ data }) => {
  const chartData = {
    labels: data.map(item => `T${item[1]} / ${item[0]}`),
    datasets: [
      {
        label: 'استهلاك',
        data: data.map(item => item[2]),
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
    },
  };

  return <Bar data={chartData} options={options} />;
};

export default BarChart;
BarChart.js
