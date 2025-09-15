import React, { useState } from 'react';
import { Card, Input, Button, Typography, Space, message } from 'antd';
import { SaveOutlined, UndoOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const PaperWritePage: React.FC = () => {
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleSave = async () => {
    if (!title.trim() || !content.trim()) {
      message.error('请填写标题和内容');
      return;
    }

    setLoading(true);
    try {
      // 模拟保存到后端
      const response = await fetch('/api/save-paper', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, content }),
      });

      if (response.ok) {
        message.success('论文保存成功！');
      } else {
        throw new Error('保存失败');
      }
    } catch (error) {
      message.error('保存失败，请稍后重试');
      console.error('保存错误:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUndo = () => {
    // 撤销操作逻辑
    console.log('撤销操作');
  };

  return (
    <div className="paper-write-page">
      <Card>
        <Title level={2}>系统架构设计论文</Title>
        <Text type="secondary">请按照要求完成论文写作。</Text>

        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <Input 
            placeholder="请输入论文标题"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ marginBottom: 16 }}
          />

          <Input.TextArea 
            placeholder="请输入论文内容"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            autoSize={{ minRows: 10, maxRows: 20 }}
            style={{ marginBottom: 16 }}
          />

          <Space>
            <Button 
              icon={<SaveOutlined />} 
              onClick={handleSave} 
              loading={loading}
            >
              保存
            </Button>
            <Button icon={<UndoOutlined />} onClick={handleUndo}>
              撤销
            </Button>
          </Space>
        </Space>
      </Card>
    </div>
  );
};

export default PaperWritePage;