'use client';

import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Button, 
  Typography, 
  Space,
  App,
  Spin
} from 'antd';
import { 
  LeftOutlined, 
  EditOutlined,
  SaveOutlined
} from '@ant-design/icons';
import { useRouter, useSearchParams } from 'next/navigation';
import { useThemeStore } from '@/store/themeStore';
import { usePaperStore } from '@/store/paperStore';
import { Paper } from '@/types/paper';

const { Title, Text } = Typography;

const PaperDetailPage: React.FC = () => {
  const { darkMode } = useThemeStore();
  const { message: messageApi } = App.useApp();
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get('id');

  // 从 usePaperStore 解构出需要的函数和状态
  const { 
    fetchPaperById, 
    updatePaper, 
    currentPaper, 
    loading 
  } = usePaperStore();

  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState('');

  // 主题相关的样式
  const themeStyles = {
    background: darkMode ? '#000000' : '#f0f2f5',
    cardBackground: darkMode ? '#1F2937' : '#FFFFFF',
    textColor: darkMode ? '#F9FAFB' : '#111827',
    secondaryText: darkMode ? '#9CA3AF' : '#6B7280',
    borderColor: darkMode ? '#374151' : '#E5E7EB'
  };

  // 获取试卷详情
  useEffect(() => {
    const loadPaper = async () => {
      if (id) {
        try {
          await fetchPaperById(Number(id));
        } catch (error) {
          messageApi.error('获取试卷详情失败');
          console.error('获取试卷详情失败:', error);
        }
      }
    };

    loadPaper();
  }, [id, fetchPaperById, messageApi]);

  // 更新内容状态
  useEffect(() => {
    if (currentPaper) {
      setContent(currentPaper.content || '');
    }
  }, [currentPaper]);

  // 处理内容变化
  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
  };

  // 切换编辑模式
  const toggleEdit = () => {
    setIsEditing(!isEditing);
  };

  // 保存内容
  const handleSave = async () => {
    if (!id) {
      messageApi.error('试卷ID无效');
      return;
    }

    try {
      await updatePaper(Number(id), { content });
      setIsEditing(false);
      messageApi.success('保存成功');
    } catch (error) {
      messageApi.error('保存失败');
      console.error('保存失败:', error);
    }
  };

  // 格式化日期
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!id) {
    return (
      <App>
        <div 
          className="paper-detail"
          style={{ 
            minHeight: '100vh', 
            padding: '20px',
            backgroundColor: themeStyles.background,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <Card style={{ 
            backgroundColor: themeStyles.cardBackground,
            borderColor: themeStyles.borderColor,
            borderRadius: '16px',
            textAlign: 'center'
          }}>
            <Text style={{ color: themeStyles.textColor }}>无效的试卷ID</Text>
          </Card>
        </div>
      </App>
    );
  }

  return (
    <App>
      <div 
        className="paper-detail"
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
                  style={{ 
                    backgroundColor: darkMode ? '#374151' : undefined,
                    color: themeStyles.textColor,
                    borderColor: themeStyles.borderColor
                  }}
                >
                  返回试卷列表
                </Button>
                
                <Title level={3} style={{ color: themeStyles.textColor, margin: 0 }}>
                  {currentPaper ? currentPaper.title : '试卷详情'}
                </Title>
                
                <div>
                  {isEditing ? (
                    <Button 
                      type="primary" 
                      icon={<SaveOutlined />} 
                      onClick={handleSave}
                      loading={loading}
                    >
                      保存
                    </Button>
                  ) : (
                    <Button 
                      icon={<EditOutlined />} 
                      onClick={toggleEdit}
                    >
                      编辑
                    </Button>
                  )}
                </div>
              </div>
            </div>

            <Spin spinning={loading}>
              {currentPaper ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <Card 
                    size="small"
                    style={{ 
                      backgroundColor: themeStyles.cardBackground,
                      borderColor: themeStyles.borderColor
                    }}
                  >
                    <Space size="large">
                      <Text style={{ color: themeStyles.textColor }}>
                        <strong>字数:</strong> {currentPaper.wordCount || 0}
                      </Text>
                      <Text style={{ color: themeStyles.textColor }}>
                        <strong>创建时间:</strong> {formatDate(currentPaper.createdAt.toString())}
                      </Text>
                      <Text style={{ color: themeStyles.textColor }}>
                        <strong>更新时间:</strong> {formatDate(currentPaper.updatedAt.toString())}
                      </Text>
                    </Space>
                  </Card>

                  <Card 
                    title="试卷内容"
                    style={{ 
                      backgroundColor: themeStyles.cardBackground,
                      borderColor: themeStyles.borderColor
                    }}
                  >
                    {isEditing ? (
                      <textarea
                        value={content}
                        onChange={handleContentChange}
                        style={{
                          width: '100%',
                          minHeight: 500,
                          padding: 12,
                          border: `1px solid ${themeStyles.borderColor}`,
                          borderRadius: 4,
                          resize: 'vertical',
                          fontSize: 14,
                          fontFamily: 'monospace',
                          backgroundColor: darkMode ? '#1F2937' : '#FFFFFF',
                          color: themeStyles.textColor
                        }}
                      />
                    ) : (
                      <div 
                        style={{
                          minHeight: 500,
                          padding: 12,
                          border: `1px solid ${themeStyles.borderColor}`,
                          borderRadius: 4,
                          backgroundColor: darkMode ? '#1F2937' : '#FFFFFF',
                          color: themeStyles.textColor,
                          whiteSpace: 'pre-wrap',
                          fontFamily: 'monospace'
                        }}
                      >
                        {content || '暂无内容'}
                      </div>
                    )}
                  </Card>
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '40px 0', color: themeStyles.secondaryText }}>
                  未找到试卷信息
                </div>
              )}
            </Spin>
          </Space>
        </Card>
      </div>
    </App>
  );
};

export default PaperDetailPage;
