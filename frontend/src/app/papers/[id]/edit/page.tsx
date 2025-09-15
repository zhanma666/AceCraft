'use client';

import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Button, 
  Typography, 
  Space,
  App,
  Dropdown,
  Menu,
  Divider,
  Progress
} from 'antd';
import { 
  LeftOutlined, 
  SaveOutlined, 
  EyeOutlined, 
  HistoryOutlined,
  EllipsisOutlined,
  FileTextOutlined,
  SendOutlined,
  HomeOutlined
} from '@ant-design/icons';
import { useRouter, useParams } from 'next/navigation';
import { usePaperStore } from '../../../../store/paperStore';
import PaperEditor from '../../../../components/papers/PaperEditor';
import { useThemeStore } from '../../../../store/themeStore';

const { Title, Text } = Typography;

const EditPaperPage: React.FC = () => {
  const { darkMode } = useThemeStore();
  const { message: messageApi, modal } = App.useApp();
  const router = useRouter();
  const { id } = useParams();
  const paperId = parseInt(id as string);
  
  const { 
    currentPaper, 
    fetchPaperById, 
    updatePaper, 
    submitPaper,
    setLoading,
    loading
  } = usePaperStore();
  
  const [editorContent, setEditorContent] = useState('');
  const [wordCount, setWordCount] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [submitProgress, setSubmitProgress] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false); // 新增状态跟踪是否有未保存更改

  // 主题相关的样式
  const themeStyles = {
    background: darkMode ? '#000000' : '#f0f2f5',
    cardBackground: darkMode ? '#1F2937' : '#FFFFFF',
    textColor: darkMode ? '#F9FAFB' : '#111827',
    secondaryText: darkMode ? '#9CA3AF' : '#6B7280',
    borderColor: darkMode ? '#374151' : '#E5E7EB'
  };

  useEffect(() => {
    if (paperId) {
      fetchPaperById(paperId);
    }
  }, [paperId, fetchPaperById]);

  useEffect(() => {
    if (currentPaper) {
      setEditorContent(currentPaper.content);
      setWordCount(currentPaper.content.length);
      setHasUnsavedChanges(false); // 初始时没有未保存更改
    }
  }, [currentPaper]);

  // 监听编辑器内容变化，更新未保存状态
  useEffect(() => {
    if (currentPaper) {
      // 检查内容是否发生了变化
      const isChanged = editorContent !== currentPaper.content;
      setHasUnsavedChanges(isChanged);
    }
  }, [editorContent, currentPaper]);

  // 处理页面返回时的确认逻辑
  const handleReturn = (targetPath: string) => {
    // 检查是否有未保存的更改
    if (hasUnsavedChanges && currentPaper?.status === 'draft') {
      modal.confirm({
        title: '您有未保存的内容',
        content: '是否将当前内容保存为草稿？',
        okText: '保存草稿',
        cancelText: '不保存',
        onOk: async () => {
          try {
            await updatePaper(currentPaper.id, {
              content: editorContent,
              status: 'draft'
            });
            messageApi.success('草稿保存成功');
            router.push(targetPath);
          } catch (error) {
            messageApi.error('保存草稿失败');
          }
        },
        onCancel: () => {
          router.push(targetPath);
        }
      });
    } else {
      router.push(targetPath);
    }
  };

  const handleEditorChange = (value: string | undefined) => {
    if (value !== undefined) {
      setEditorContent(value);
      // 简单的字数统计（实际应该按字符计算）
      setWordCount(value.length);
    }
  };

  const handleSave = async () => {
    if (!currentPaper) return;
    
    setIsSaving(true);
    try {
      await updatePaper(currentPaper.id, {
        content: editorContent
      });
      messageApi.success('保存成功');
      setHasUnsavedChanges(false); // 保存后重置未保存状态
    } catch (error) {
      messageApi.error('保存失败');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSubmit = () => {
    if (!currentPaper) return;
    
    modal.confirm({
      title: '提交论文',
      content: '确定要提交论文进行AI评估吗？提交后将无法继续编辑。',
      onOk: async () => {
        setIsSubmitting(true);
        setSubmitProgress(0);
        
        try {
          // 模拟进度更新 - 保存阶段
          setSubmitProgress(10);
          await new Promise(resolve => setTimeout(resolve, 500));
          
          // 保存当前内容
          await updatePaper(currentPaper.id, {
            content: editorContent,
            status: 'submitted'
          });
          
          setSubmitProgress(50);
          await new Promise(resolve => setTimeout(resolve, 500));
          
          // 模拟提交过程
          const progressInterval = setInterval(() => {
            setSubmitProgress(prev => {
              if (prev >= 90) {
                clearInterval(progressInterval);
                return 90;
              }
              return prev + 10;
            });
          }, 300);
          
          setTimeout(async () => {
            clearInterval(progressInterval);
            setSubmitProgress(100);
            
            try {
              // 实际提交论文
              await submitPaper(currentPaper.id);
              messageApi.success('论文提交成功，正在为您生成评估报告...');
              
              // 延迟跳转让用户看到成功消息
              setTimeout(() => {
                router.push(`/papers/${currentPaper.id}/evaluation`);
              }, 1500);
            } catch (error) {
              messageApi.error('提交失败');
              setIsSubmitting(false);
            }
          }, 2000);
        } catch (error) {
          messageApi.error('提交过程中出现错误');
          setIsSubmitting(false);
        }
      }
    });
  };

  const handlePreview = () => {
    // 预览功能实现
    messageApi.info('预览功能即将上线');
  };

  const handleHistory = () => {
    // 历史版本功能实现
    messageApi.info('历史版本功能即将上线');
  };

  // 使用menu属性替代overlay属性
  const menu = {
    items: [
      {
        key: 'preview',
        icon: <EyeOutlined />,
        label: '预览论文',
        onClick: handlePreview
      },
      {
        key: 'history',
        icon: <HistoryOutlined />,
        label: '历史版本',
        onClick: handleHistory
      }
    ]
  };

  // 根据状态显示不同的标签文本
  const getStatusText = (status: string) => {
    switch (status) {
      case 'draft':
        return '草稿';
      case 'submitted':
        return '已提交';
      case 'evaluated':
        return '已评估';
      default:
        return '未知状态';
    }
  };

  return (
    <App>
      <div 
        className="edit-paper"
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
                  onClick={() => handleReturn('/papers')}
                >
                  返回论文首页
                </Button>
                {/* 根据界面导航与按钮设计规范，只保留一个返回按钮 */}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
                <div>
                  <Title level={2} style={{ margin: 0, color: themeStyles.textColor }}>
                    <FileTextOutlined /> {currentPaper?.title || '论文编辑'}
                  </Title>
                  <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                    字数统计: {wordCount} 字
                  </Text>
                </div>
                <div>
                  <Space>
                    <Button 
                      onClick={handleSave}
                      icon={<SaveOutlined />}
                      loading={isSaving}
                    >
                      保存
                    </Button>
                    <Dropdown menu={menu} trigger={['click']}>
                      <Button icon={<EllipsisOutlined />} />
                    </Dropdown>
                    <Button 
                      type="primary"
                      icon={<SendOutlined />}
                      onClick={handleSubmit}
                      loading={isSubmitting}
                      disabled={wordCount < 100 || isSubmitting} // 简单的字数限制
                    >
                      {isSubmitting ? '提交中...' : '提交评估'}
                    </Button>
                  </Space>
                </div>
              </div>
            </div>

            {isSubmitting && (
              <Card size="small" title="提交进度">
                <Space direction="vertical" style={{ width: '100%' }}>
                  <Text style={{ color: themeStyles.secondaryText }}>
                    正在提交论文进行AI评估...
                  </Text>
                  <Progress percent={submitProgress} />
                </Space>
              </Card>
            )}

            <Card 
              size="small"
              style={{ 
                backgroundColor: themeStyles.cardBackground,
                borderColor: themeStyles.borderColor
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Space>
                  <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                    <strong>考试类型:</strong> {currentPaper?.examType?.name || '软考高级'}
                  </Text>
                  <Divider type="vertical" style={{ backgroundColor: themeStyles.borderColor }} />
                  <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                    <strong>状态:</strong> {currentPaper ? getStatusText(currentPaper.status) : '加载中...'}
                  </Text>
                </Space>
                <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                  实时保存
                </Text>
              </div>
            </Card>

            <PaperEditor 
              value={editorContent}
              onChange={handleEditorChange}
              height="60vh"
            />

            <Card 
              size="small"
              style={{ 
                backgroundColor: themeStyles.cardBackground,
                borderColor: themeStyles.borderColor
              }}
            >
              <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                写作提示：您可以使用 Markdown 语法进行排版，系统将自动转换为标准格式。
                建议包含引言、主体内容和结论三个部分，确保论点清晰、论据充分。
              </Text>
            </Card>
          </Space>
        </Card>
      </div>
    </App>
  );
};

export default EditPaperPage;