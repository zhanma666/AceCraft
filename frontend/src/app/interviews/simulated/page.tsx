'use client';

import React, { useState } from 'react';
import { 
  Card, 
  Button, 
  Typography, 
  Space,
  App,
  Select,
  Radio,
  Upload,
  message
} from 'antd';
import { 
  VideoCameraOutlined, 
  LeftOutlined,
  UploadOutlined,
  FilePdfOutlined,
  FileWordOutlined,
  FileTextOutlined,
  BarChartOutlined
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useThemeStore } from '../../../store/themeStore';
import { useInterviewStore } from '../../../store/interviewStore';
import { InterviewService } from '@/features/interview/services/interviewService';

const { Title, Text } = Typography;
const { Option } = Select;

const SimulatedInterviewPage: React.FC = () => {
  const { darkMode } = useThemeStore();
  const { message: messageApi } = App.useApp();
  const router = useRouter();
  const { setCurrentSession } = useInterviewStore();
  const [selectedPosition, setSelectedPosition] = useState('');
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeParsed, setResumeParsed] = useState(false);
  const [resumeSummary, setResumeSummary] = useState('');
  const [parsing, setParsing] = useState(false);

  // 主题相关的样式
  const themeStyles = {
    background: darkMode ? '#000000' : '#f0f2f5',
    cardBackground: darkMode ? '#1F2937' : '#FFFFFF',
    textColor: darkMode ? '#F9FAFB' : '#111827',
    secondaryText: darkMode ? '#9CA3AF' : '#6B7280',
    borderColor: darkMode ? '#374151' : '#E5E7EB'
  };

  const positions = [
    { value: '软考高级-信息系统项目管理师', label: '软考高级-信息系统项目管理师' },
    { value: '软考高级-系统架构设计师', label: '软考高级-系统架构设计师' },
    { value: '软考高级-网络规划设计师', label: '软考高级-网络规划设计师' },
    { value: '项目经理', label: '项目经理' },
    { value: '技术架构师', label: '技术架构师' },
    { value: '产品经理', label: '产品经理' },
    { value: 'Java高级工程师', label: 'Java高级工程师' },
    { value: '前端高级工程师', label: '前端高级工程师' },
  ];

  // 获取文件图标
  const getFileIcon = (fileName: string) => {
    const ext = fileName.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'pdf':
        return <FilePdfOutlined style={{ fontSize: '24px', color: '#ff4d4f' }} />;
      case 'doc':
      case 'docx':
        return <FileWordOutlined style={{ fontSize: '24px', color: '#1890ff' }} />;
      default:
        return <FileTextOutlined style={{ fontSize: '24px', color: '#52c41a' }} />;
    }
  };

  // 处理简历上传
  const handleResumeUpload = async (file: File) => {
    // 检查文件大小（限制50MB）
    if (file.size > 50 * 1024 * 1024) {
      message.error('文件大小不能超过50MB');
      return false;
    }
    
    setResumeFile(file);
    setResumeParsed(false);
    setResumeSummary('');
    return false; // 阻止自动上传
  };

  // 解析简历
  const handleParseResume = async () => {
    if (!resumeFile) {
      messageApi.warning('请先选择简历文件');
      return;
    }
    
    setParsing(true);
    try {
      const result = await InterviewService.parseResume(resumeFile);
      setResumeSummary(result.summary);
      setResumeParsed(true);
      messageApi.success('简历解析成功');
    } catch (error) {
      messageApi.error('简历解析失败，请重试');
      console.error('Error parsing resume:', error);
    } finally {
      setParsing(false);
    }
  };

  const handleStartInterview = async () => {
    if (!selectedPosition) {
      messageApi.warning('请选择应聘岗位');
      return;
    }
    
    try {
      // 生成面试问题
      const settings = {
        examType: 'simulated',
        position: selectedPosition,
        difficulty: difficulty,
        duration: 120
      };
      
      const generatedQuestions = await InterviewService.generateQuestions(settings, resumeParsed ? resumeSummary : undefined);
      
      // 设置当前会话数据
      setCurrentSession({
        position: selectedPosition,
        difficulty: difficulty,
        startTime: Date.now(),
        endTime: 0,
        questions: generatedQuestions,
        answers: [],
        transcript: '',
        ...(resumeParsed && resumeFile && {
          resume: {
            name: resumeFile.name,
            size: resumeFile.size,
            type: resumeFile.type,
            lastModified: resumeFile.lastModified,
            parsedContent: resumeSummary
          }
        })
      });
      
      messageApi.success(`开始模拟面试: ${selectedPosition}`);
      router.push('/interviews/session');
    } catch (error) {
      messageApi.error('启动面试失败，请重试');
      console.error('Error starting interview:', error);
    }
  };

  return (
    <App>
      <div 
        className="simulated-interview-page"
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
                  onClick={() => router.push('/interviews')}
                >
                  返回面试首页
                </Button>
              </div>
              <div style={{ textAlign: 'center' }}>
                <Title level={2} style={{ color: themeStyles.textColor }}>
                  <VideoCameraOutlined /> 模拟面试
                </Title>
                <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                  基于简历和岗位的智能模拟面试
                </Text>
              </div>
            </div>

            <Card 
              title="面试设置"
              style={{ 
                backgroundColor: themeStyles.cardBackground,
                borderColor: themeStyles.borderColor
              }}
            >
              <Space direction="vertical" size="large" style={{ width: '100%' }}>
                <div>
                  <Text strong style={{ color: themeStyles.textColor, display: 'block', marginBottom: 8 }}>
                    应聘职位:
                  </Text>
                  <Select
                    style={{ width: '100%' }}
                    placeholder="请选择应聘职位"
                    value={selectedPosition}
                    onChange={setSelectedPosition}
                  >
                    {positions.map((pos: { value: string; label: string }) => (
                      <Option key={pos.value} value={pos.value}>
                        <Text style={{ color: themeStyles.textColor }}>
                          {pos.label}
                        </Text>
                      </Option>
                    ))}
                  </Select>
                </div>

                <div>
                  <Text strong style={{ color: themeStyles.textColor, display: 'block', marginBottom: 8 }}>
                    面试难度:
                  </Text>
                  <Radio.Group 
                    value={difficulty} 
                    onChange={(e) => setDifficulty(e.target.value)}
                    style={{ width: '100%' }}
                  >
                    <Space direction="vertical" style={{ width: '100%' }}>
                      <Radio value="easy" style={{ color: themeStyles.textColor }}>
                        <Space>
                          <Text style={{ color: themeStyles.textColor }}>简单</Text>
                          <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                            适合初级岗位或初次面试练习
                          </Text>
                        </Space>
                      </Radio>
                      <Radio value="medium" style={{ color: themeStyles.textColor }}>
                        <Space>
                          <Text style={{ color: themeStyles.textColor }}>中等</Text>
                          <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                            适合大多数岗位，问题有一定深度
                          </Text>
                        </Space>
                      </Radio>
                      <Radio value="hard" style={{ color: themeStyles.textColor }}>
                        <Space>
                          <Text style={{ color: themeStyles.textColor }}>困难</Text>
                          <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                            适合高级岗位或深度技术考察
                          </Text>
                        </Space>
                      </Radio>
                    </Space>
                  </Radio.Group>
                </div>
                
                <div>
                  <Text strong style={{ color: themeStyles.textColor, display: 'block', marginBottom: 8 }}>
                    简历上传（可选）:
                  </Text>
                  <Text type="secondary" style={{ color: themeStyles.secondaryText, display: 'block', marginBottom: 8 }}>
                    上传简历可以帮助AI更好地了解您的背景，生成更个性化的面试问题
                  </Text>
                  <Space direction="vertical" style={{ width: '100%' }}>
                    <Upload
                      beforeUpload={handleResumeUpload}
                      maxCount={1}
                      accept=".pdf,.doc,.docx,.txt"
                      showUploadList={false}
                    >
                      <Button icon={<UploadOutlined />}>选择简历文件</Button>
                    </Upload>
                    
                    {resumeFile && (
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'space-between',
                        padding: '8px 12px',
                        backgroundColor: darkMode ? '#374151' : '#f0f2f5',
                        borderRadius: '4px'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          {getFileIcon(resumeFile.name)}
                          <Text style={{ color: themeStyles.textColor }}>{resumeFile.name}</Text>
                        </div>
                        <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                          {(resumeFile.size / 1024 / 1024).toFixed(2)}MB
                        </Text>
                      </div>
                    )}
                    
                    {resumeFile && !resumeParsed && (
                      <Button 
                        type="primary" 
                        onClick={handleParseResume}
                        loading={parsing}
                      >
                        解析简历
                      </Button>
                    )}
                    
                    {resumeParsed && (
                      <div style={{ 
                        padding: '8px 12px',
                        backgroundColor: darkMode ? '#374151' : '#f0f2f5',
                        borderRadius: '4px'
                      }}>
                        <Text style={{ color: themeStyles.textColor }}>简历已解析，内容摘要：</Text>
                        <Text type="secondary" style={{ color: themeStyles.secondaryText, display: 'block', marginTop: '4px' }}>
                          {resumeSummary}
                        </Text>
                      </div>
                    )}
                  </Space>
                </div>
                
                <div style={{ textAlign: 'center' }}>
                  <Button 
                    type="primary" 
                    size="large" 
                    onClick={handleStartInterview}
                  >
                    开始模拟面试
                  </Button>
                </div>
              </Space>
            </Card>
          </Space>
        </Card>
      </div>
    </App>
  );
};

export default SimulatedInterviewPage;