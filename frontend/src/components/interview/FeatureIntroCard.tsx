import React from 'react';
import { Card, Typography, Row, Col } from 'antd';
import { 
  RobotOutlined, 
  VideoCameraOutlined, 
  BarChartOutlined, 
  SolutionOutlined 
} from '@ant-design/icons';

const { Title, Text } = Typography;

interface FeatureIntroCardProps {
  themeStyles: {
    cardBackground: string;
    borderColor: string;
    textColor: string;
    secondaryText: string;
  };
}

const FeatureIntroCard: React.FC<FeatureIntroCardProps> = ({ themeStyles }) => {
  const features = [
    {
      icon: <RobotOutlined style={{ fontSize: '24px', color: '#1890ff' }} />,
      title: 'AI智能面试',
      description: '基于真实面试场景，提供沉浸式面试体验'
    },
    {
      icon: <VideoCameraOutlined style={{ fontSize: '24px', color: '#52c41a' }} />,
      title: '实时分析',
      description: '通过摄像头和麦克风实时分析您的表现'
    },
    {
      icon: <BarChartOutlined style={{ fontSize: '24px', color: '#722ed1' }} />,
      title: '专业评估',
      description: '从技术能力、沟通表达、问题解决等多个维度进行评估'
    },
    {
      icon: <SolutionOutlined style={{ fontSize: '24px', color: '#faad14' }} />,
      title: '个性化建议',
      description: '根据评估结果提供针对性的改进建议'
    }
  ];

  return (
    <Card 
      title={
        <Title level={4} style={{ color: themeStyles.textColor, margin: 0 }}>
          功能介绍
        </Title>
      }
      style={{ 
        backgroundColor: themeStyles.cardBackground,
        borderColor: themeStyles.borderColor,
        borderRadius: '8px'
      }}
    >
      <Row gutter={[24, 24]}>
        {features.map((feature, index) => (
          <Col xs={24} sm={12} key={index}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'flex-start',
              padding: '12px',
              borderRadius: '6px',
              background: themeStyles.cardBackground === '#FFFFFF' ? '#fafafa' : '#2a3341'
            }}>
              <div style={{ marginRight: '12px', marginTop: '2px' }}>
                {feature.icon}
              </div>
              <div>
                <Text strong style={{ color: themeStyles.textColor, display: 'block', marginBottom: '4px' }}>
                  {feature.title}
                </Text>
                <Text style={{ color: themeStyles.secondaryText }}>
                  {feature.description}
                </Text>
              </div>
            </div>
          </Col>
        ))}
      </Row>
    </Card>
  );
};

export default FeatureIntroCard;