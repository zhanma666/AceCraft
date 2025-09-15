import React from 'react';
import { Card, Row, Col, Select, Button, Typography } from 'antd';
import { PlayCircleOutlined } from '@ant-design/icons';

const { Text } = Typography;
const { Option } = Select;

interface InterviewTypesCardProps {
  interviewTypes: { id: string; name: string }[];
  selectedType: string;
  onSelectType: (type: string) => void;
  onStartInterview: () => void;
  themeStyles: {
    cardBackground: string;
    borderColor: string;
    textColor: string;
    secondaryText: string;
  };
}

const InterviewTypesCard: React.FC<InterviewTypesCardProps> = ({ 
  interviewTypes, 
  selectedType, 
  onSelectType, 
  onStartInterview,
  themeStyles
}) => {
  return (
    <Card 
      title="开始面试"
      style={{ 
        backgroundColor: themeStyles.cardBackground,
        borderColor: themeStyles.borderColor
      }}
    >
      <Row gutter={24}>
        <Col xs={24} md={16}>
          <div style={{ marginBottom: 16 }}>
            <Text strong style={{ color: themeStyles.textColor, display: 'block', marginBottom: 8 }}>
              选择面试类型:
            </Text>
            <Select
              style={{ width: '100%' }}
              placeholder="请选择面试类型"
              value={selectedType}
              onChange={onSelectType}
            >
              {interviewTypes.map(type => (
                <Option key={type.id} value={type.id}>
                  <Text style={{ color: themeStyles.textColor }}>
                    {type.name}
                  </Text>
                </Option>
              ))}
            </Select>
          </div>
        </Col>
        <Col xs={24} md={8}>
          <div style={{ 
            height: '100%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center' 
          }}>
            <Button 
              type="primary" 
              icon={<PlayCircleOutlined />}
              size="large"
              onClick={onStartInterview}
              style={{ width: '100%' }}
            >
              开始面试
            </Button>
          </div>
        </Col>
      </Row>
    </Card>
  );
};

export default InterviewTypesCard;