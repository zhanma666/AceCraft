'use client';

import React, { useState } from 'react';
import { 
  Card, 
  Form, 
  Input, 
  Select, 
  Button, 
  Typography, 
  Space,
  Divider,
  Progress,
  App
} from 'antd';
import { useRouter } from 'next/navigation';
import { LeftOutlined, SaveOutlined, FileTextOutlined, HomeOutlined } from '@ant-design/icons';
import { usePaperStore } from '../../../store/paperStore';
import { useThemeStore } from '../../../store/themeStore';

const { Title, Text } = Typography;
const { Option } = Select;

const CreatePaperPage: React.FC = () => {
  const { darkMode } = useThemeStore();
  const { message: messageApi } = App.useApp();
  const [form] = Form.useForm();
  const router = useRouter();
  const { createPaper, setLoading, setError } = usePaperStore();
  
  const [loading, setLoadingState] = useState(false);
  const [createProgress, setCreateProgress] = useState(0);

  // 主题相关的样式
  const themeStyles = {
    background: darkMode ? '#000000' : '#f0f2f5',
    cardBackground: darkMode ? '#1F2937' : '#FFFFFF',
    textColor: darkMode ? '#F9FAFB' : '#111827',
    secondaryText: darkMode ? '#9CA3AF' : '#6B7280',
    borderColor: darkMode ? '#374151' : '#E5E7EB'
  };

  const examTypes = [
    { id: 1, name: '软考高级-信息系统项目管理师' },
    { id: 2, name: '软考高级-系统架构设计师' },
    { id: 3, name: '软考高级-网络规划设计师' }
  ];

  const onFinish = async (values: any) => {
    setLoadingState(true);
    setCreateProgress(0);
    
    try {
      // 模拟进度更新
      setCreateProgress(30);
      await new Promise(resolve => setTimeout(resolve, 300));
      
      setCreateProgress(70);
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const newPaper = await createPaper({
        examTypeId: values.examType,
        title: values.title,
        content: ''
      });
      
      setCreateProgress(100);
      messageApi.success('论文创建成功');
      
      // 延迟跳转让用户看到成功状态
      setTimeout(() => {
        router.push(`/papers/${newPaper.id}/edit`);
      }, 500);
    } catch (error) {
      messageApi.error('创建论文失败');
      setCreateProgress(0);
    } finally {
      setLoadingState(false);
    }
  };

  return (
    <App>
      <div 
        className="create-paper"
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
                {/* 根据界面导航与按钮设计规范，只保留一个返回按钮 */}
              </div>
              <Title level={2} style={{ color: themeStyles.textColor }}>
                <FileTextOutlined /> 新建论文
              </Title>
              <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                创建一篇新论文并开始写作
              </Text>
            </div>

            {loading && (
              <Card size="small" title="创建进度">
                <Space direction="vertical" style={{ width: '100%' }}>
                  <Text style={{ color: themeStyles.secondaryText }}>
                    正在创建论文...
                  </Text>
                  <Progress percent={createProgress} />
                </Space>
              </Card>
            )}

            <Card
              style={{ 
                backgroundColor: themeStyles.cardBackground,
                borderColor: themeStyles.borderColor
              }}
            >
              <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
                initialValues={{
                  examType: 1
                }}
              >
                <Form.Item
                  name="examType"
                  label={
                    <span style={{ color: themeStyles.textColor }}>
                      考试类型
                    </span>
                  }
                  rules={[{ required: true, message: '请选择考试类型' }]}
                >
                  <Select 
                    placeholder="请选择考试类型"
                    style={{ color: themeStyles.textColor }}
                  >
                    {examTypes.map(type => (
                      <Option key={type.id} value={type.id}>
                        {type.name}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>

                <Form.Item
                  name="title"
                  label={
                    <span style={{ color: themeStyles.textColor }}>
                      论文标题
                    </span>
                  }
                  rules={[
                    { required: true, message: '请输入论文标题' },
                    { max: 100, message: '标题长度不能超过100个字符' }
                  ]}
                >
                  <Input 
                    placeholder="请输入论文标题" 
                    style={{ 
                      backgroundColor: darkMode ? '#1F2937' : '#FFFFFF',
                      color: themeStyles.textColor,
                      borderColor: themeStyles.borderColor
                    }}
                  />
                </Form.Item>

                <Form.Item>
                  <Button 
                    type="primary" 
                    htmlType="submit" 
                    icon={<SaveOutlined />}
                    loading={loading}
                    size="large"
                    disabled={loading}
                  >
                    {loading ? '创建中...' : '创建论文'}
                  </Button>
                </Form.Item>
              </Form>
            </Card>

            <Card 
              title="写作建议"
              style={{ 
                backgroundColor: themeStyles.cardBackground,
                borderColor: themeStyles.borderColor
              }}
            >
              <ul>
                <li>
                  <Text style={{ color: themeStyles.secondaryText }}>
                    <strong>选择合适的考试类型：</strong>根据您要参加的考试选择对应的论文类型
                  </Text>
                </li>
                <li>
                  <Text style={{ color: themeStyles.secondaryText }}>
                    <strong>标题要求：</strong>标题应准确反映论文内容，简洁明了，避免过于宽泛或模糊
                  </Text>
                </li>
                <li>
                  <Text style={{ color: themeStyles.secondaryText }}>
                    <strong>字数要求：</strong>软考论文一般要求2500-3000字左右，请合理安排篇幅
                  </Text>
                </li>
                <li>
                  <Text style={{ color: themeStyles.secondaryText }}>
                    <strong>内容结构：</strong>建议采用"总-分-总"结构，包含引言、主体和结论
                  </Text>
                </li>
              </ul>
            </Card>

            <Divider style={{ borderColor: themeStyles.borderColor }} />
            
            <Card 
              size="small"
              style={{ 
                backgroundColor: themeStyles.cardBackground,
                borderColor: themeStyles.borderColor
              }}
            >
              <Space direction="vertical" size="small" style={{ width: '100%' }}>
                <Text style={{ color: themeStyles.secondaryText }}>
                  <strong>内容（25分）：</strong>切题度、论点论据、理论实践结合、专业深度
                </Text>
                <Text style={{ color: themeStyles.secondaryText }}>
                  <strong>结构（25分）：</strong>逻辑结构、段落组织、条理性、完整性
                </Text>
                <Text style={{ color: themeStyles.secondaryText }}>
                  <strong>表达（25分）：</strong>语言流畅性、专业术语使用、表达准确性
                </Text>
                <Text style={{ color: themeStyles.secondaryText }}>
                  <strong>格式（25分）：</strong>标题规范、段落格式、标点符号、整体排版
                </Text>
              </Space>
            </Card>
          </Space>
        </Card>
      </div>
    </App>
  );
};

export default CreatePaperPage;