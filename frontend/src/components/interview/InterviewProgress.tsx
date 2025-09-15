import React from 'react';
import { Steps } from 'antd';
import { 
  SettingOutlined, 
  VideoCameraOutlined, 
  BarChartOutlined 
} from '@ant-design/icons';

const { Step } = Steps;

interface InterviewProgressProps {
  currentStep: number;
  totalSteps: number;
}

const InterviewProgress: React.FC<InterviewProgressProps> = ({ 
  currentStep,
  totalSteps
}) => {
  const steps = [
    {
      title: '面试设置',
      icon: <SettingOutlined />,
      description: '配置面试参数'
    },
    {
      title: '开始面试',
      icon: <VideoCameraOutlined />,
      description: '录制面试过程'
    },
    {
      title: '结果分析',
      icon: <BarChartOutlined />,
      description: '查看分析报告'
    }
  ];

  return (
    <Steps 
      current={currentStep - 1} 
      items={steps.map(step => ({
        title: step.title,
        icon: step.icon,
        description: step.description
      }))}
    />
  );
};

export default InterviewProgress;