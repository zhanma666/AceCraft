import React, { useState } from 'react';
import { Card, Button, Upload, Space, Typography, message } from 'antd';
import { UploadOutlined, PlayCircleOutlined, FilePdfOutlined, FileWordOutlined } from '@ant-design/icons';
import type { UploadProps } from 'antd';
import { useInterviewStore } from '../../store/interviewStore';

const { Text, Title } = Typography;
const { Dragger } = Upload;

interface SimulatedInterviewCardProps {
  themeStyles: {
    cardBackground: string;
    borderColor: string;
    textColor: string;
    secondaryText: string;
  };
  onStartInterview: (settings: {
    resumeFile?: File;
  }) => void;
}

const SimulatedInterviewCard: React.FC<SimulatedInterviewCardProps> = ({ 
  themeStyles,
  onStartInterview
}) => {
  const { currentSession } = useInterviewStore();
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const beforeUpload: UploadProps['beforeUpload'] = (file) => {
    const isPdf = file.type === 'application/pdf';
    const isWord = file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' 
      || file.type === 'application/msword';
    
    if (!isPdf && !isWord) {
      message.error('请上传PDF或Word格式的简历文件!');
      return false;
    }
    
    const isLt5M = file.size / 1024 / 1024 < 5;
    if (!isLt5M) {
      message.error('简历文件大小不能超过5MB!');
      return false;
    }
    
    setResumeFile(file);
    return false;
  };

  const handleStart = () => {
    onStartInterview({
      resumeFile: resumeFile || undefined
    });
  };

  const getFileIcon = (fileName: string) => {
    const ext = fileName.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'pdf':
        return <FilePdfOutlined style={{ fontSize: '24px', color: '#ff4d4f' }} />;
      case 'doc':
      case 'docx':
        return <FileWordOutlined style={{ fontSize: '24px', color: '#1890ff' }} />;
      default:
        return <FilePdfOutlined style={{ fontSize: '24px', color: '#ff4d4f' }} />;
    }
  };

  return (
    <Card 
      title={
        <Space>
          <PlayCircleOutlined />
          <span style={{ color: themeStyles.textColor }}>模拟面试</span>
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
            应聘职位:
          </Text>
          <Text style={{ color: themeStyles.textColor }}>
            {currentSession?.position || '未选择'}
          </Text>
        </div>

        <div>
          <Text strong style={{ color: themeStyles.textColor, display: 'block', marginBottom: 8 }}>
            上传简历 (可选):
          </Text>
          <Text type="secondary" style={{ color: themeStyles.secondaryText, display: 'block', marginBottom: 12 }}>
            上传简历后，AI将根据您的经历进行针对性提问
          </Text>
          <Dragger
            beforeUpload={beforeUpload}
            maxCount={1}
            accept=".pdf,.doc,.docx"
            showUploadList={false}
            style={{ 
              backgroundColor: themeStyles.cardBackground,
              borderColor: themeStyles.borderColor
            }}
          >
            <p className="ant-upload-drag-icon">
              <UploadOutlined style={{ color: '#1890ff' }} />
            </p>
            <p className="ant-upload-text" style={{ color: themeStyles.textColor }}>
              点击或拖拽文件到此区域上传简历
            </p>
            <p className="ant-upload-hint" style={{ color: themeStyles.secondaryText }}>
              支持PDF、Word文档，文件大小不超过5MB
            </p>
          </Dragger>
          
          {resumeFile && (
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              padding: '8px 12px',
              backgroundColor: themeStyles.cardBackground,
              borderRadius: '4px',
              marginTop: '12px',
              border: `1px solid ${themeStyles.borderColor}`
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
        </div>

        <Button 
          type="primary" 
          size="large" 
          style={{ width: '100%' }}
          onClick={handleStart}
        >
          开始模拟面试
        </Button>
      </Space>
    </Card>
  );
};

export default SimulatedInterviewCard;