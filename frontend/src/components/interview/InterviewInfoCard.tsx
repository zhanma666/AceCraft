import React from 'react';
import { Card, Space, Typography, Tag, Divider } from 'antd';
import { 
  ClockCircleOutlined, 
  UserOutlined, 
  BarChartOutlined,
  QuestionCircleOutlined
} from '@ant-design/icons';

const { Text, Title } = Typography;

interface InterviewInfoCardProps {
  examType: string;
  position: string;
  difficulty: string;
  duration: number;
  elapsedTime: string;
  currentQuestion: string;
}

const InterviewInfoCard: React.FC<InterviewInfoCardProps> = ({ 
  examType,
  position,
  difficulty,
  duration,
  elapsedTime,
  currentQuestion
}) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'success';
      case 'medium':
        return 'warning';
      case 'hard':
        return 'error';
      default:
        return 'default';
    }
  };

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return '简单';
      case 'medium':
        return '中等';
      case 'hard':
        return '困难';
      default:
        return difficulty;
    }
  };

  return (
    <Card size="small">
      <Space direction="vertical" size="middle" style={{ width: '100%' }}>
        <div>
          <Space wrap>
            <Tag icon={<UserOutlined />} color="processing">
              {position || '未设置职位'}
            </Tag>
            <Tag icon={<BarChartOutlined />} color={getDifficultyColor(difficulty)}>
              {getDifficultyText(difficulty)}
            </Tag>
            <Tag icon={<ClockCircleOutlined />}>
              时长: {duration}分钟
            </Tag>
            <Tag color="blue">
              已用时: {elapsedTime}
            </Tag>
          </Space>
        </div>
        
        <Divider style={{ margin: '8px 0' }} />
        
        <div>
          <Space align="start">
            <QuestionCircleOutlined style={{ fontSize: 16, marginTop: 4 }} />
            <div>
              <Text strong>当前问题：</Text>
              <div style={{ marginTop: 4 }}>
                <Text>{currentQuestion}</Text>
              </div>
            </div>
          </Space>
        </div>
      </Space>
    </Card>
  );
};

export default InterviewInfoCard;