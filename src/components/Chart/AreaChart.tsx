import React from 'react';
import { ResponsiveAreaBump } from '@nivo/bump';
import { AreaChartData } from '../../types';

interface AreaChartProps {
  data: AreaChartData[];
  loading: boolean;
  error: string | null;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, loading, error }) => {
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div role="img" aria-label="Area chart displaying network growth over time" className="h-64">
      <ResponsiveAreaBump
        data={data}
        margin={{ top: 40, right: 100, bottom: 40, left: 100 }}
        spacing={8}
        colors={{ scheme: 'spectral' }}
        blendMode="multiply"
        borderColor={{ from: 'color', modifiers: [['darker', 0.3]] }}
        animate={true}
        motionStiffness={120}
        motionDamping={12}
        theme={{
          axis: {
            ticks: {
              text: {
                fontSize: 11,
                fill: '#555555',
              },
            },
          },
        }}
      />
    </div>
  );
};

export default AreaChart;
