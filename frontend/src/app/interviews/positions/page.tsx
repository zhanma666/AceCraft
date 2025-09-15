'use client';

import React, { useState } from 'react';
import { 
  Card, 
  Row, 
  Col, 
  Typography, 
  Button, 
  List, 
  Space, 
  Input,
  Tag,
  Divider
} from 'antd';
import { 
  LeftOutlined, 
  SearchOutlined, 
  UserOutlined,
  TeamOutlined,
  CodeOutlined,
  ProjectOutlined
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useInterviewStore } from '../../../store/interviewStore';

const { Title, Text } = Typography;

const positions = [
  {
    id: 1,
    name: '软考高级-系统架构设计师',
    category: '软考高级',
    icon: <CodeOutlined />,
    description: '面向系统架构设计领域的高级专业人才',
    tags: ['架构设计', '系统分析', '技术选型'],
    questions: 5
  },
  {
    id: 2,
    name: '软考高级-信息系统项目管理师',
    category: '软考高级',
    icon: <ProjectOutlined />,
    description: '专注于信息系统项目的管理与实施',
    tags: ['项目管理', '风险管理', '进度控制'],
    questions: 5
  },
  {
    id: 3,
    name: '软考高级-网络规划设计师',
    category: '软考高级',
    icon: <TeamOutlined />,
    description: '负责网络系统的规划与设计工作',
    tags: ['网络规划', '安全防护', '系统集成'],
    questions: 5
  },
  {
    id: 4,
    name: 'Java高级工程师',
    category: '技术岗位',
    icon: <CodeOutlined />,
    description: '具备丰富Java开发经验的高级工程师',
    tags: ['Java', 'Spring', '微服务'],
    questions: 5
  },
  {
    id: 5,
    name: '技术总监',
    category: '管理岗位',
    icon: <UserOutlined />,
    description: '技术团队的领导者和决策者',
    tags: ['技术管理', '团队建设', '战略规划'],
    questions: 5
  },
  {
    id: 6,
    name: '产品经理',
    category: '产品岗位',
    icon: <ProjectOutlined />,
    description: '负责产品规划与管理的专业人员',
    tags: ['产品设计', '用户研究', '市场分析'],
    questions: 5
  }
];

const categories = [
  '全部',
  '软考高级',
  '技术岗位',
  '管理岗位',
  '产品岗位'
];

const PositionsPage: React.FC = () => {
  const router = useRouter();
  const { setSettings } = useInterviewStore();
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('全部');

  const filteredPositions = positions.filter(position => {
    const matchesSearch = position.name.toLowerCase().includes(searchText.toLowerCase()) || 
                          position.description.toLowerCase().includes(searchText.toLowerCase());
    const matchesCategory = selectedCategory === '全部' || position.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const handleSelectPosition = (positionId: number) => {
    // 设置面试配置
    setSettings({
      examType: positionId.toString(),
      position: positions.find(p => p.id === positionId)?.name || '',
      difficulty: 'medium',
      duration: 30
    });
    
    // 跳转到面试设置页面
    router.push('/interviews/setup');
  };

  return (
    <div className="interview-positions">
      <Row justify="center">
        <Col xs={24} lg={20}>
          <Card>
            <Space direction="vertical" size="large" style={{ width: '100%' }}>
              <div>
                <Button 
                  icon={<LeftOutlined />} 
                  onClick={() => router.push('/interviews')}
                  style={{ marginBottom: 16 }}
                >
                  返回面试首页
                </Button>
                <Title level={2}>
                  <UserOutlined /> 面试岗位选择
                </Title>
                <Text type="secondary">选择您要模拟面试的岗位类型</Text>
              </div>

              <Card size="small">
                <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                  <Title level={5} style={{ margin: 0 }}>搜索与筛选</Title>
                  
                  <Space wrap>
                    <Input
                      placeholder="搜索岗位名称或描述"
                      prefix={<SearchOutlined />}
                      value={searchText}
                      onChange={(e) => setSearchText(e.target.value)}
                      style={{ width: 300 }}
                    />
                    
                    <Input
                      placeholder="选择岗位分类"
                      value={selectedCategory}
                      readOnly
                      style={{ width: 200 }}
                      onClick={() => alert('岗位分类筛选功能待实现')}
                    />
                  </Space>
                </Space>
              </Card>

              <List
                grid={{ gutter: 16, column: 1 }}
                dataSource={filteredPositions}
                renderItem={position => (
                  <List.Item>
                    <Card 
                      hoverable
                      onClick={() => handleSelectPosition(position.id)}
                    >
                      <Space size="middle">
                        <div style={{ fontSize: '24px' }}>
                          {position.icon}
                        </div>
                        <Space direction="vertical">
                          <Space>
                            <Text strong style={{ fontSize: '16px' }}>{position.name}</Text>
                            <Tag color="blue">{position.category}</Tag>
                            <Tag color="green">{position.questions}题</Tag>
                          </Space>
                          <Text type="secondary">{position.description}</Text>
                          <Space>
                            {position.tags.map(tag => (
                              <Tag key={tag} color="cyan">{tag}</Tag>
                            ))}
                          </Space>
                        </Space>
                      </Space>
                    </Card>
                  </List.Item>
                )}
              />

              <Divider>自定义面试</Divider>
              
              <Card>
                <Space direction="vertical" size="middle">
                  <Title level={4}>自定义面试题目</Title>
                  <Text>您可以自定义面试题目，用于特定场景的面试练习</Text>
                  <Button 
                    type="primary"
                    onClick={() => router.push('/interviews/custom')}
                  >
                    创建自定义面试
                  </Button>
                </Space>
              </Card>
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default PositionsPage;