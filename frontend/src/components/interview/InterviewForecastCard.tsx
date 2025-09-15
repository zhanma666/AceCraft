import React, { useState } from 'react';
import { Card, Button, Select, Space, Typography, List, Tag, Upload, message, Input } from 'antd';
import { FileSearchOutlined, FireOutlined, UploadOutlined, PlusOutlined } from '@ant-design/icons';
import { InterviewService } from '@/features/interview/services/interviewService';

const { Text, Title } = Typography;
const { Option } = Select;
const { TextArea } = Input;

interface Position {
  value: string;
  label: string;
  hotQuestions: string[];
}

interface InterviewForecastCardProps {
  themeStyles: {
    cardBackground: string;
    borderColor: string;
    textColor: string;
    secondaryText: string;
  };
  onStartForecast: (position: string, jdContent: string, resumeFile: File | null, questions?: string[]) => void;
  darkMode: boolean;
}

const InterviewForecastCard: React.FC<InterviewForecastCardProps> = ({ 
  themeStyles,
  onStartForecast,
  darkMode
}) => {
  const [position, setPosition] = useState('');
  const [jdContent, setJdContent] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [resumeUploaded, setResumeUploaded] = useState(false);
  const [resumeSummary, setResumeSummary] = useState('');

  const positions: Position[] = [
    { 
      value: '软考高级-信息系统项目管理师', 
      label: '软考高级-信息系统项目管理师',
      hotQuestions: [
        '请描述您在项目中如何进行风险管理的',
        '在多团队协作中，您如何确保沟通效率',
        '请举例说明您如何处理项目进度延误的问题'
      ]
    },
    { 
      value: '软考高级-系统架构设计师', 
      label: '软考高级-系统架构设计师',
      hotQuestions: [
        '如何设计一个高并发的系统架构',
        '请说明微服务架构的优缺点及适用场景',
        '在系统设计中如何保证数据一致性'
      ]
    },
    { 
      value: '软考高级-网络规划设计师', 
      label: '软考高级-网络规划设计师',
      hotQuestions: [
        '请描述一个大型网络规划项目的设计思路',
        '如何保障网络安全和数据传输的可靠性',
        '在不同网络环境下如何优化网络性能'
      ]
    },
    { 
      value: '项目经理', 
      label: '项目经理',
      hotQuestions: [
        '在资源有限的情况下如何保证项目质量',
        '如何处理团队成员之间的冲突',
        '请分享一次您成功带领团队完成项目的经历'
      ]
    },
    { 
      value: '技术架构师', 
      label: '技术架构师',
      hotQuestions: [
        '如何选择合适的技术栈来支撑业务发展',
        '在系统重构过程中需要注意哪些关键点',
        '请说明您对云原生架构的理解和实践经验'
      ]
    }
  ];

  const handleStart = async () => {
    if (!position) {
      message.warning('请选择目标岗位');
      return;
    }
    
    setLoading(true);
    try {
      // 如果有简历文件，先解析简历
      let summary = resumeSummary;
      if (resumeFile && !summary) {
        const parsedResume = await InterviewService.parseResume(resumeFile);
        summary = parsedResume.summary;
        setResumeSummary(summary);
      }
      
      // 生成押题问题
      const settings = {
        examType: 'forecast',
        position: position,
        difficulty: 'medium',
        duration: 120
      };
      
      const forecastQuestions = await InterviewService.generateQuestions(
        settings,
        summary
      );
      
      onStartForecast(position, jdContent, resumeFile, forecastQuestions);
    } catch (error) {
      message.error('处理文件时出错，请重试');
      console.error('Error processing files:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleResumeUpload = (file: File) => {
    const isLt50M = file.size / 1024 / 1024 < 50;
    if (!isLt50M) {
      message.error('简历文件必须小于50MB!');
      return false;
    }
    
    setResumeFile(file);
    setResumeUploaded(true);
    return false; // 阻止自动上传
  };

  const selectedPosition = positions.find(p => p.value === position);

  return (
    <Card 
      title={
        <Space>
          <FireOutlined />
          <span style={{ color: themeStyles.textColor }}>面试押题</span>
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
            选择目标岗位:
          </Text>
          <Select
            style={{ width: '100%' }}
            placeholder="请选择目标岗位"
            value={position}
            onChange={setPosition}
            size="large"
          >
            {positions.map(pos => (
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
            岗位JD (可选):
          </Text>
          <TextArea
            value={jdContent}
            onChange={(e) => setJdContent(e.target.value)}
            placeholder="请输入岗位JD，以便生成更精准的预测题目"
            autoSize={{ minRows: 3, maxRows: 6 }}
            style={{ 
              backgroundColor: themeStyles.cardBackground,
              color: themeStyles.textColor,
              borderColor: themeStyles.borderColor
            }}
          />
        </div>

        <div>
          <Text strong style={{ color: themeStyles.textColor, display: 'block', marginBottom: 8 }}>
            上传简历 (可选):
          </Text>
          <Upload
            beforeUpload={handleResumeUpload}
            maxCount={1}
            accept=".pdf,.doc,.docx,.txt"
            showUploadList={false}
          >
            <Button 
              icon={resumeUploaded ? <PlusOutlined /> : <UploadOutlined />} 
              style={{ 
                width: '100%',
                backgroundColor: themeStyles.cardBackground,
                color: themeStyles.textColor,
                borderColor: themeStyles.borderColor
              }}
            >
              {resumeUploaded ? '重新上传简历' : '上传简历文件'}
            </Button>
          </Upload>
          {resumeFile && (
            <div style={{ 
              marginTop: 8,
              padding: '8px 12px',
              backgroundColor: darkMode ? '#374151' : '#f0f2f5',
              borderRadius: '4px'
            }}>
              <Text style={{ color: themeStyles.textColor }}>
                {resumeFile.name} ({(resumeFile.size / 1024 / 1024).toFixed(2)}MB)
              </Text>
            </div>
          )}
        </div>

        {selectedPosition && (
          <div>
            <Text strong style={{ color: themeStyles.textColor, display: 'block', marginBottom: 12 }}>
              <FireOutlined style={{ color: '#ff4d4f' }} /> 热门预测题:
            </Text>
            <List
              dataSource={selectedPosition.hotQuestions}
              renderItem={(question, index) => (
                <List.Item style={{ 
                  backgroundColor: themeStyles.cardBackground,
                  border: `1px solid ${themeStyles.borderColor}`,
                  borderRadius: '4px',
                  marginBottom: '8px',
                  padding: '12px'
                }}>
                  <Space>
                    <Tag color="red">{index + 1}</Tag>
                    <Text style={{ color: themeStyles.textColor }}>{question}</Text>
                  </Space>
                </List.Item>
              )}
            />
          </div>
        )}

        <Button 
          type="primary" 
          size="large" 
          style={{ width: '100%' }}
          onClick={handleStart}
          disabled={!position}
          loading={loading}
        >
          开始押题面试
        </Button>
      </Space>
    </Card>
  );
};

export default InterviewForecastCard;