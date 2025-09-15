'use client';

import React from 'react';
import { 
  Card, 
  Row, 
  Col, 
  Typography, 
  Button, 
  List,
  Space,
  Tag,
  App
} from 'antd';
import { 
  LeftOutlined, 
  DownloadOutlined,
  EyeOutlined,
  HomeOutlined
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useThemeStore } from '../../../store/themeStore';

const { Title, Text } = Typography;

// 模拟范文数据
const samplePapers = [
  {
    id: 1,
    title: '基于微服务的电商平台架构设计与实现',
    examType: '软考高级-系统架构设计师',
    content: '本文以某大型电商平台为例，详细阐述了基于微服务架构的系统设计与实现过程...',
    abstract: '本文以某大型电商平台为例，详细阐述了基于微服务架构的系统设计与实现过程。通过采用Spring Cloud微服务框架，结合Docker容器化技术，实现了系统的高可用、可扩展和易维护。文章重点介绍了服务拆分策略、API网关设计、服务注册与发现、配置中心、熔断机制等关键技术要点，并对系统性能进行了评估和优化。',
    score: 92,
    wordCount: 2850,
    tags: ['微服务', '电商', '架构设计'],
    author: '张三',
    date: '2023-05-15',
    views: 1250,
    downloads: 340
  },
  {
    id: 2,
    title: '大型网络规划中的安全防护体系构建',
    examType: '软考高级-网络规划设计师',
    content: '本文针对大型企业网络环境，提出了一套完整的安全防护体系构建方案...',
    abstract: '本文针对大型企业网络环境，提出了一套完整的安全防护体系构建方案。通过分析企业网络面临的主要安全威胁，设计了包含边界防护、内部防护、数据安全、应用安全等多个层面的安全架构。重点阐述了防火墙策略配置、入侵检测系统部署、数据加密传输、访问控制机制等关键技术，并结合实际案例说明了方案的实施效果。',
    score: 88,
    wordCount: 3120,
    tags: ['网络规划', '安全防护', '企业网络'],
    author: '李四',
    date: '2023-04-22',
    views: 980,
    downloads: 210
  },
  {
    id: 3,
    title: '信息系统项目管理中的风险控制策略研究',
    examType: '软考高级-信息系统项目管理师',
    content: '本文基于多年信息系统项目管理实践经验，深入研究了项目风险控制策略...',
    abstract: '本文基于多年信息系统项目管理实践经验，深入研究了项目风险控制策略。通过分析信息系统项目的特点和常见风险类型，构建了包含风险识别、风险评估、风险应对和风险监控的全过程管理体系。提出了基于概率-影响矩阵的风险评估方法，并设计了相应的风险应对策略库，为项目管理人员提供了实用的风险控制工具。',
    score: 95,
    wordCount: 2450,
    tags: ['项目管理', '风险控制', '信息系统'],
    author: '王五',
    date: '2023-03-10',
    views: 1560,
    downloads: 420
  }
];

const SamplePapersPage: React.FC = () => {
  const { darkMode } = useThemeStore();
  const { message: messageApi } = App.useApp();
  const router = useRouter();

  // 主题相关的样式
  const themeStyles = {
    background: darkMode ? '#000000' : '#f0f2f5',
    cardBackground: darkMode ? '#1F2937' : '#FFFFFF',
    textColor: darkMode ? '#F9FAFB' : '#111827',
    secondaryText: darkMode ? '#9CA3AF' : '#6B7280',
    borderColor: darkMode ? '#374151' : '#E5E7EB'
  };

  const handleViewPaper = (id: number) => {
    // 查看范文详情
    messageApi.info(`查看范文 ${id}`);
  };

  const handleDownloadPaper = (id: number) => {
    // 下载范文
    messageApi.info(`下载范文 ${id}`);
  };

  return (
    <App>
      <div 
        className="sample-papers"
        style={{ 
          minHeight: '100vh', 
          padding: '20px',
          backgroundColor: themeStyles.background
        }}
      >
        <Card
          style={{ 
            backgroundColor: themeStyles.cardBackground,
            borderColor: themeStyles.borderColor,
            borderRadius: '16px'
          }}
        >
          <Space direction="vertical" size="large" style={{ width: '100%' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <Button 
                  icon={<LeftOutlined />} 
                  onClick={() => router.push('/papers')}
                >
                  返回论文首页
                </Button>
                <Button 
                  icon={<HomeOutlined />} 
                  onClick={() => router.push('/')}
                >
                  返回主界面
                </Button>
              </div>
              <Title level={2} style={{ color: themeStyles.textColor }}>
                范文库
              </Title>
              <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                参考高质量范文提升写作水平
              </Text>
            </div>

            <List
              dataSource={samplePapers}
              renderItem={paper => (
                <List.Item
                  actions={[
                    <Button 
                      icon={<EyeOutlined />} 
                      onClick={() => handleViewPaper(paper.id)}
                    >
                      查看
                    </Button>,
                    <Button 
                      icon={<DownloadOutlined />} 
                      onClick={() => handleDownloadPaper(paper.id)}
                    >
                      下载
                    </Button>
                  ]}
                  style={{ 
                    backgroundColor: themeStyles.cardBackground,
                    borderBottom: `1px solid ${themeStyles.borderColor}`
                  }}
                >
                  <List.Item.Meta
                    title={
                      <Space>
                        <Text strong style={{ color: themeStyles.textColor }}>
                          {paper.title}
                        </Text>
                        <Tag color="blue">{paper.examType}</Tag>
                        <Tag color="gold">{paper.score}分</Tag>
                      </Space>
                    }
                    description={
                      <Space direction="vertical" size="small">
                        <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                          {paper.abstract}
                        </Text>
                        <Space size="middle">
                          <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                            作者: {paper.author}
                          </Text>
                          <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                            日期: {paper.date}
                          </Text>
                          <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                            字数: {paper.wordCount}
                          </Text>
                          <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                            浏览: {paper.views}
                          </Text>
                          <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                            下载: {paper.downloads}
                          </Text>
                        </Space>
                        <Space>
                          {paper.tags.map(tag => (
                            <Tag key={tag}>{tag}</Tag>
                          ))}
                        </Space>
                      </Space>
                    }
                  />
                </List.Item>
              )}
            />

            <Card 
              title="使用说明"
              style={{ 
                backgroundColor: themeStyles.cardBackground,
                borderColor: themeStyles.borderColor
              }}
            >
              <Text style={{ color: themeStyles.secondaryText }}>
                范文库提供高质量的论文范文供您参考学习。每篇范文都经过精心筛选和评分，
                涵盖了不同考试类型和主题。您可以查看范文的详细内容、下载范文进行离线阅读，
                也可以参考范文的结构和写作技巧来提升自己的写作水平。
              </Text>
            </Card>
          </Space>
        </Card>
      </div>
    </App>
  );
};

export default SamplePapersPage;