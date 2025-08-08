import React from 'react';
import { ResponsivePie } from '@nivo/pie';
import { PieChartData } from '../../types';

interface PieChartProps {
  data: PieChartData[];
  loading: boolean;
  error: string | null;
}

const PieChart: React.FC<PieChartProps> = ({ data, loading, error }) => {
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div role="img" aria-label="Pie chart displaying analytics data" className="h-64">
      <ResponsivePie
        data={data}
        margin={{ top: 40, right: 80, bottom: 80, left: 80 }}
        innerRadius={0.5}
        padAngle={0.7}
        cornerRadius={3}
        colors={{ scheme: 'nivo' }}
        borderWidth={1}
        borderColor={{ from: 'color', modifiers: [['darker', 0.2]] }}
        radialLabelsSkipAngle={10}
        radialLabelsTextXOffset={6}
        radialLabelsTextColor="#333333"
        radialLabelsLinkColor={{ from: 'color' }}
        sliceLabelsSkipAngle={10}
        sliceLabelsTextColor="#333333"
        animate={true}
        motionStiffness={90}
        motionDamping={15}
        theme={{
          labels: {
            text: {
              fontSize: 12,
              fill: '#555555',
            },
          },
        }}
      />
    </div>
  );
};

export default PieChart;
