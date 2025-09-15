'use client';

import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Row, 
  Col, 
  Typography, 
  Statistic, 
  Space, 
  List,
  Progress,
  Tabs,
  Divider
} from 'antd';
import { 
  FileTextOutlined, 
  VideoCameraOutlined, 
  BarChartOutlined,
  RiseOutlined,
  UserOutlined,
  CalendarOutlined
} from '@ant-design/icons';
import * as echarts from 'echarts';
import ReactECharts from 'echarts-for-react';

const { Title, Text } = Typography;
const { TabPane } = Tabs;

const DashboardPage: React.FC = () => {
  const [chartData, setChartData] = useState<any>(null);

  // 模拟用户数据
  const userData = {
    name: '张三',
    joinDate: '2023-01-15',
    totalPapers: 12,
    totalInterviews: 8,
    avgPaperScore: 82,
    avgInterviewScore: 78
  };

  // 模拟历史数据
  const historyData = [
    { date: '2023-05-01', paperScore: 75, interviewScore: 70 },
    { date: '2023-05-08', paperScore: 78, interviewScore: 72 },
    { date: '2023-05-15', paperScore: 80, interviewScore: 75 },
    { date: '2023-05-22', paperScore: 82, interviewScore: 76 },
    { date: '2023-05-29', paperScore: 85, interviewScore: 78 },
    { date: '2023-06-05', paperScore: 87, interviewScore: 80 },
    { date: '2023-06-12', paperScore: 89, interviewScore: 82 },
    { date: '2023-06-19', paperScore: 90, interviewScore: 83 },
    { date: '2023-06-26', paperScore: 92, interviewScore: 85 }
  ];

  useEffect(() => {
    // 准备图表数据
    const dates = historyData.map(item => item.date);
    const paperScores = historyData.map(item => item.paperScore);
    const interviewScores = historyData.map(item => item.interviewScore);

    setChartData({
      tooltip: {
        trigger: 'axis'
      },
      legend: {
        data: ['论文评分', '面试评分']
      },
      xAxis: {
        type: 'category',
        data: dates
      },
      yAxis: {
        type: 'value',
        min: 60,
        max: 100
      },
      series: [
        {
          name: '论文评分',
          type: 'line',
          data: paperScores,
          smooth: true,
          itemStyle: { color: '#1890ff' }
        },
        {
          name: '面试评分',
          type: 'line',
          data: interviewScores,
          smooth: true,
          itemStyle: { color: '#52c41a' }
        }
      ]
    });
  }, []);

  return (
    <div className="dashboard">
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <div>
          <Title level={2}>
            <UserOutlined /> 个人中心
          </Title>
          <Text type="secondary">查看您的学习进度和能力成长</Text>
        </div>

        {/* 用户信息卡片 */}
        <Card>
          <Row gutter={24}>
            <Col xs={24} md={6}>
              <Statistic 
                title="论文练习" 
                value={userData.totalPapers} 
                prefix={<FileTextOutlined />} 
              />
            </Col>
            <Col xs={24} md={6}>
              <Statistic 
                title="面试练习" 
                value={userData.totalInterviews} 
                prefix={<VideoCameraOutlined />} 
              />
            </Col>
            <Col xs={24} md={6}>
              <Statistic 
                title="平均论文评分" 
                value={userData.avgPaperScore} 
                prefix={<BarChartOutlined />} 
              />
            </Col>
            <Col xs={24} md={6}>
              <Statistic 
                title="平均面试评分" 
                value={userData.avgInterviewScore} 
                prefix={<RiseOutlined />} 
              />
            </Col>
          </Row>
        </Card>

        {/* 能力成长曲线 */}
        <Card title="能力成长曲线">
          {chartData && (
            <ReactECharts 
              option={chartData} 
              style={{ height: 400 }} 
              opts={{ renderer: 'svg' }}
            />
          )}
        </Card>

        {/* 最近活动 */}
        <Card title="最近活动">
          <Tabs defaultActiveKey="1">
            <TabPane tab="论文练习" key="1">
              <List
                dataSource={[
                  { id: 1, title: '系统架构设计论文', score: 88, date: '2023-06-20' },
                  { id: 2, title: '项目管理论文', score: 85, date: '2023-06-15' },
                  { id: 3, title: '网络规划论文', score: 90, date: '2023-06-10' }
                ]}
                renderItem={item => (
                  <List.Item>
                    <List.Item.Meta
                      title={item.title}
                      description={`完成于 ${item.date}`}
                    />
                    <div>
                      <Text strong>{item.score}分</Text>
                    </div>
                  </List.Item>
                )}
              />
            </TabPane>
            
            <TabPane tab="面试练习" key="2">
              <List
                dataSource={[
                  { id: 1, position: '系统架构师', score: 82, date: '2023-06-18' },
                  { id: 2, position: '项目经理', score: 78, date: '2023-06-12' },
                  { id: 3, position: '网络规划师', score: 85, date: '2023-06-05' }
                ]}
                renderItem={item => (
                  <List.Item>
                    <List.Item.Meta
                      title={item.position}
                      description={`完成于 ${item.date}`}
                    />
                    <div>
                      <Text strong>{item.score}分</Text>
                    </div>
                  </List.Item>
                )}
              />
            </TabPane>
          </Tabs>
        </Card>

        {/* 学习建议 */}
        <Card title="学习建议">
          <Space direction="vertical">
            <Text><strong>论文写作方面：</strong>您的内容评分较高，但在结构方面还有提升空间，建议多参考范文的结构布局</Text>
            <Text><strong>面试表现方面：</strong>您的视觉表现很好，但表达流畅度有待提高，建议多进行口语练习</Text>
            <Text><strong>整体建议：</strong>保持每周至少2次的练习频率，重点关注弱项提升</Text>
          </Space>
        </Card>
      </Space>
    </div>
  );
};

export default DashboardPage;