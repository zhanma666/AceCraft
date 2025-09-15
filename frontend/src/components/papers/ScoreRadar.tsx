import React, { useEffect, useRef } from 'react';
import { Card, Space, Typography } from 'antd';
import * as echarts from 'echarts';

const { Title, Text } = Typography;

interface ScoreRadarProps {
  contentScore: number;
  structureScore: number;
  expressionScore: number;
  formatScore: number;
}

const ScoreRadar: React.FC<ScoreRadarProps> = ({ 
  contentScore, 
  structureScore, 
  expressionScore, 
  formatScore 
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstanceRef = useRef<echarts.ECharts | null>(null);

  // 将百分制分数转换为75分制
  const convertTo75Scale = (score: number) => {
    return Math.round((score / 100) * 75);
  };

  // 计算75分制下的维度分数（按权重分配）
  const contentScore75 = convertTo75Scale(contentScore) * 0.3;
  const structureScore75 = convertTo75Scale(structureScore) * 0.2;
  const expressionScore75 = convertTo75Scale(expressionScore) * 0.2;
  const formatScore75 = convertTo75Scale(formatScore) * 0.15;

  useEffect(() => {
    if (chartRef.current) {
      // 初始化图表实例
      chartInstanceRef.current = echarts.init(chartRef.current);
      
      // 配置图表选项
      const option = {
        title: {
          text: '能力维度分析',
          left: 'center'
        },
        tooltip: {
          trigger: 'item'
        },
        radar: {
          indicator: [
            { name: '内容(30%)', max: 30 },
            { name: '结构(20%)', max: 20 },
            { name: '表达(20%)', max: 20 },
            { name: '格式(15%)', max: 15 }
          ],
          radius: '60%',
          center: ['50%', '55%']
        },
        series: [{
          type: 'radar',
          data: [{
            value: [contentScore75, structureScore75, expressionScore75, formatScore75],
            name: '能力评分',
            itemStyle: {
              color: '#1890ff'
            },
            areaStyle: {
              color: 'rgba(24, 144, 255, 0.3)'
            }
          }]
        }]
      };

      // 设置图表选项
      chartInstanceRef.current.setOption(option);

      // 响应窗口大小变化
      const handleResize = () => {
        if (chartInstanceRef.current) {
          chartInstanceRef.current.resize();
        }
      };

      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
        if (chartInstanceRef.current) {
          chartInstanceRef.current.dispose();
        }
      };
    }
  }, [contentScore, structureScore, expressionScore, formatScore]);

  return (
    <Card>
      <div ref={chartRef} style={{ height: 400 }} />
      
      <div style={{ marginTop: 24 }}>
        <Title level={5}>能力维度说明</Title>
        <Space direction="vertical">
          <Text><Text strong>内容 ({contentScore75.toFixed(1)}分):</Text> 论文的核心价值，包括切题度、论点论据、理论与实践结合等</Text>
          <Text><Text strong>结构 ({structureScore75.toFixed(1)}分):</Text> 论文的组织架构，包括逻辑性、完整性、段落衔接等</Text>
          <Text><Text strong>表达 ({expressionScore75.toFixed(1)}分):</Text> 语言文字的运用，包括专业性、流畅度等</Text>
          <Text><Text strong>格式 ({formatScore75.toFixed(1)}分):</Text> 论文的外在表现，包括字数、排版等</Text>
          <Text><Text strong>综合评分:</Text> 按照软考系统架构师论文评分标准，满分75分，45分及格</Text>
        </Space>
      </div>
    </Card>
  );
};

export default ScoreRadar;