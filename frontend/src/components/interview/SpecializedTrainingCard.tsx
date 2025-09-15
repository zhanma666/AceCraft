import React, { useState } from 'react';
import { Card, Button, Select, Space, Typography, Tag, List, message } from 'antd';
import { AimOutlined } from '@ant-design/icons';

const { Text, Title } = Typography;
const { Option } = Select;

interface SpecializedTrainingCardProps {
  themeStyles: {
    cardBackground: string;
    borderColor: string;
    textColor: string;
    secondaryText: string;
  };
  onStartTraining: (topic: string) => void;
}

const SpecializedTrainingCard: React.FC<SpecializedTrainingCardProps> = ({ 
  themeStyles,
  onStartTraining
}) => {
  const [selectedTopic, setSelectedTopic] = useState('');

  const topics = [
    { 
      value: 'system-design', 
      label: '系统设计', 
      description: '考察系统架构设计能力，包括可扩展性、可靠性、性能等方面',
      tags: ['架构', '设计模式', '分布式']
    },
    { 
      value: 'database', 
      label: '数据库优化', 
      description: '数据库设计、索引优化、查询优化等技术要点',
      tags: ['SQL', 'NoSQL', '性能优化']
    },
    { 
      value: 'network', 
      label: '网络与安全', 
      description: '网络协议、安全防护、加密技术等知识点',
      tags: ['TCP/IP', 'HTTPS', '安全']
    },
    { 
      value: 'algorithms', 
      label: '算法与数据结构', 
      description: '常见算法题解析和数据结构应用',
      tags: ['算法', '编程', '面试题']
    },
    { 
      value: 'project-management', 
      label: '项目管理', 
      description: '项目规划、进度控制、风险管理等管理技能',
      tags: ['PMP', '敏捷', 'Scrum']
    },
    { 
      value: 'leadership', 
      label: '领导力与团队协作', 
      description: '团队管理、沟通协调、决策能力等软技能',
      tags: ['管理', '沟通', '领导力']
    }
  ];

  const handleStartTraining = () => {
    if (!selectedTopic) {
      message.warning('请选择训练专题');
      return;
    }
    
    onStartTraining(selectedTopic);
  };

  return (
    <Card 
      title={
        <Space>
          <AimOutlined />
          <span style={{ color: themeStyles.textColor }}>专项突击</span>
        </Space>
      }
      style={{ 
        backgroundColor: themeStyles.cardBackground,
        borderColor: themeStyles.borderColor
      }}
    >
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <div>
          <Text strong style={{ color: themeStyles.textColor, display: 'block', marginBottom: 8 }}>
            选择专项技能:
          </Text>
          <Select
            style={{ width: '100%' }}
            placeholder="请选择要突击的专项技能"
            value={selectedTopic}
            onChange={setSelectedTopic}
            size="large"
          >
            {topics.map(topic => (
              <Option key={topic.value} value={topic.value}>
                <Space direction="vertical" style={{ width: '100%', textAlign: 'left' }}>
                  <Text style={{ color: themeStyles.textColor }}>
                    {topic.label}
                  </Text>
                  <Text type="secondary" style={{ color: themeStyles.secondaryText, fontSize: '12px' }}>
                    {topic.description}
                  </Text>
                </Space>
              </Option>
            ))}
          </Select>
        </div>

        {selectedTopic && (
          <div>
            <Text strong style={{ color: themeStyles.textColor, display: 'block', marginBottom: 8 }}>
              技能标签:
            </Text>
            <Space wrap>
              {topics.find(t => t.value === selectedTopic)?.tags.map(tag => (
                <Tag key={tag} color="blue">{tag}</Tag>
              ))}
            </Space>
          </div>
        )}

        <Button 
          type="primary" 
          size="large" 
          style={{ width: '100%' }}
          onClick={handleStartTraining}
          disabled={!selectedTopic}
        >
          开始专项训练
        </Button>
      </Space>
    </Card>
  );
};

export default SpecializedTrainingCard;