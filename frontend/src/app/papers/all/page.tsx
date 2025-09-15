'use client';

import React, { useState } from 'react';
import { 
  Card, 
  Row, 
  Col, 
  Typography, 
  Button, 
  Space, 
  Input,
  App
} from 'antd';
import { 
  FileTextOutlined, 
  LeftOutlined,
  SearchOutlined,
  HomeOutlined
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { usePaperStore } from '../../../store/paperStore';
import PaperList from '../../../components/papers/PaperList';
import { useThemeStore } from '../../../store/themeStore';
import { Paper } from '../../../types/paper';

const { Title, Text } = Typography;
const { Search } = Input;

// 模拟数据
const samplePapers: Paper[] = [
  {
    id: 1,
    userId: 1,
    examTypeId: 1,
    title: '信息系统项目管理中的风险控制策略研究',
    content: '本文详细分析了信息系统项目管理中可能遇到的各种风险，并提出了相应的控制策略...',
    wordCount: 2450,
    status: 'evaluated',
    createdAt: new Date('2023-05-15'),
    updatedAt: new Date('2023-05-20')
  },
  {
    id: 2,
    userId: 1,
    examTypeId: 2,
    title: '基于微服务的电商平台架构设计',
    content: '本文介绍了一种基于微服务架构的电商平台设计方法...',
    wordCount: 1890,
    status: 'draft',
    createdAt: new Date('2023-06-10'),
    updatedAt: new Date('2023-06-12')
  },
  {
    id: 3,
    userId: 1,
    examTypeId: 3,
    title: '大型网络规划中的安全防护体系构建',
    content: '本文探讨了在大型网络规划中如何构建完善的安全防护体系...',
    wordCount: 3120,
    status: 'submitted',
    createdAt: new Date('2023-04-05'),
    updatedAt: new Date('2023-04-10')
  },
  {
    id: 4,
    userId: 1,
    examTypeId: 1,
    title: '软件项目进度管理优化研究',
    content: '本文研究了软件项目进度管理中的关键问题和优化方法...',
    wordCount: 2780,
    status: 'evaluated',
    createdAt: new Date('2023-03-22'),
    updatedAt: new Date('2023-03-28')
  },
  {
    id: 5,
    userId: 1,
    examTypeId: 2,
    title: '云计算环境下的数据存储安全策略',
    content: '本文分析了云计算环境下的数据存储安全挑战，并提出了解决方案...',
    wordCount: 2950,
    status: 'draft',
    createdAt: new Date('2023-07-01'),
    updatedAt: new Date('2023-07-05')
  }
];

const AllPapersPage: React.FC = () => {
  const { darkMode } = useThemeStore();
  const { message: messageApi } = App.useApp();
  const router = useRouter();
  const { deletePaper } = usePaperStore();
  const [searchText, setSearchText] = useState('');

  // 主题相关的样式
  const themeStyles = {
    background: darkMode ? '#000000' : '#f0f2f5',
    cardBackground: darkMode ? '#1F2937' : '#FFFFFF',
    textColor: darkMode ? '#F9FAFB' : '#111827',
    secondaryText: darkMode ? '#9CA3AF' : '#6B7280',
    borderColor: darkMode ? '#374151' : '#E5E7EB'
  };

  const handleViewPaper = (id: number) => {
    router.push(`/papers/${id}`);
  };

  const handleEditPaper = (id: number) => {
    router.push(`/papers/${id}/edit`);
  };

  const handleViewEvaluation = (id: number) => {
    router.push(`/papers/${id}/evaluation`);
  };

  // 处理删除论文
  const handleDeletePaper = async (id: number) => {
    try {
      await deletePaper(id);
      messageApi.success('论文删除成功');
    } catch (error) {
      messageApi.error('删除论文失败');
    }
  };

  // 根据搜索文本过滤论文
  const filteredPapers = samplePapers.filter(paper => 
    paper.title.toLowerCase().includes(searchText.toLowerCase()) ||
    paper.content.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <App>
      <div 
        className="all-papers"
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
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
                <div>
                  <Title level={2} style={{ margin: 0, color: themeStyles.textColor }}>
                    <FileTextOutlined /> 全部论文
                  </Title>
                  <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                    管理您的所有论文
                  </Text>
                </div>
              </div>
            </div>

            <Card 
              size="small"
              style={{ 
                backgroundColor: themeStyles.cardBackground,
                borderColor: themeStyles.borderColor
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
                <Text strong style={{ color: themeStyles.textColor }}>
                  论文总数: {filteredPapers.length} 篇
                </Text>
                <Search
                  placeholder="搜索论文标题或内容"
                  allowClear
                  enterButton={<SearchOutlined />}
                  onSearch={setSearchText}
                  style={{ width: 300 }}
                  onChange={e => setSearchText(e.target.value)}
                />
              </div>
            </Card>

            <PaperList 
              papers={filteredPapers}
              onView={handleViewPaper}
              onEdit={handleEditPaper}
              onViewEvaluation={handleViewEvaluation}
              onDelete={handleDeletePaper}
            />
          </Space>
        </Card>
      </div>
    </App>
  );
};

export default AllPapersPage;