import React from 'react';
import { Card, Typography, List } from 'antd';
import { 
  WifiOutlined, 
  EnvironmentOutlined, 
  VideoCameraOutlined, 
  BookOutlined 
} from '@ant-design/icons';

const { Title, Text } = Typography;

interface PreparationTipsCardProps {
  themeStyles: {
    cardBackground: string;
    borderColor: string;
    textColor: string;
    secondaryText: string;
  };
}

const PreparationTipsCard: React.FC<PreparationTipsCardProps> = ({ themeStyles }) => {
  const tips = [
    {
      icon: <WifiOutlined style={{ fontSize: '18px', color: '#1890ff' }} />,
      text: '确保网络连接稳定，避免面试过程中断'
    },
    {
      icon: <EnvironmentOutlined style={{ fontSize: '18px', color: '#52c41a' }} />,
      text: '选择安静的环境进行面试练习'
    },
    {
      icon: <VideoCameraOutlined style={{ fontSize: '18px', color: '#722ed1' }} />,
      text: '准备好摄像头和麦克风，确保设备正常工作'
    },
    {
      icon: <BookOutlined style={{ fontSize: '18px', color: '#faad14' }} />,
      text: '提前了解所选面试类型的相关知识和常见问题'
    }
  ];

  return (
    <Card 
      title={
        <Title level={4} style={{ color: themeStyles.textColor, margin: 0 }}>
          面试准备建议
        </Title>
      }
      style={{ 
        backgroundColor: themeStyles.cardBackground,
        borderColor: themeStyles.borderColor,
        borderRadius: '8px'
      }}
    >
      <Text style={{ 
        color: themeStyles.secondaryText, 
        display: 'block', 
        marginBottom: '16px' 
      }}>
        为了获得最佳的面试练习效果，请注意以下几点：
      </Text>
      <List
        dataSource={tips}
        renderItem={(tip, index) => (
          <List.Item style={{ padding: '8px 0' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start' }}>
              <div style={{ marginRight: '12px', marginTop: '2px' }}>
                {tip.icon}
              </div>
              <Text style={{ color: themeStyles.secondaryText }}>
                {tip.text}
              </Text>
            </div>
          </List.Item>
        )}
      />
    </Card>
  );
};

export default PreparationTipsCard;