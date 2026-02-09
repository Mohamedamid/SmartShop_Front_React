import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

const SalesChart = ({ dataHistory, filter }) => {
  const chartData = dataHistory || [];

  const data = {
    labels: chartData.map(item => item.label), 
    datasets: [
      {
        label: filter === 'MONTH' ? 'Ventes (Par Jour)' : 'Ventes (Par Mois)',
        data: chartData.map(item => item.value),
        borderColor: '#f97316', // Orange
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 300);
          gradient.addColorStop(0, 'rgba(249, 115, 22, 0.4)');
          gradient.addColorStop(1, 'rgba(249, 115, 22, 0)');
          return gradient;
        },
        tension: 0.3,
        fill: true,
        pointBackgroundColor: '#f97316',
        pointRadius: chartData.length > 20 ? 2 : 4, // Nqqas 7ajm l-points ila kanet data ktira (bhal l-iyam)
        pointHoverRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1e293b',
        titleColor: '#fff',
        bodyColor: '#cbd5e1',
        borderColor: '#334155',
        borderWidth: 1,
        padding: 10,
        displayColors: false,
        callbacks: {
          label: (context) => `${context.parsed.y} MAD`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { 
            color: '#64748b', 
            font: { size: 10 },
            // Ila kan MONTH (30 youm), ma t-affichich kolchi bach ma itzahmouch
            maxTicksLimit: filter === 'MONTH' ? 10 : 12 
        },
      },
      y: {
        grid: { color: '#334155', borderDash: [5, 5] },
        ticks: { 
          color: '#64748b', 
          font: { size: 10 },
          callback: (value) => (value >= 1000 ? `${value / 1000}k` : value),
        },
        border: { display: false },
      },
    },
  };

  if (chartData.length === 0) {
    return (
      <div className="h-full flex items-center justify-center text-slate-500 text-sm">
        Aucune donnée disponible pour cette période
      </div>
    );
  }

  return <Line data={data} options={options} />;
};

export default SalesChart;