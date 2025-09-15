import React, { useState, useEffect, useCallback } from 'react';
import { Card, Typography, Space, Spin, Alert } from 'antd';
import dynamic from 'next/dynamic';

const { Text } = Typography;

// 创建一个备用的简单文本编辑器组件
const SimpleEditor = ({ value, onChange, height }: { 
  value?: string; 
  onChange?: (value: string) => void;
  height?: string | number;
}) => {
  return (
    <textarea
      value={value || ''}
      onChange={(e) => onChange?.(e.target.value)}
      style={{
        width: '100%',
        height: typeof height === 'number' ? `${height}px` : height || '60vh',
        border: '1px solid #d9d9d9',
        borderRadius: '2px',
        padding: '12px',
        fontFamily: 'monospace',
        fontSize: '14px',
        resize: 'vertical'
      }}
      placeholder="在此输入论文内容，支持 Markdown 语法..."
    />
  );
};

// 动态导入 Monaco Editor 以避免 SSR 问题，并添加加载错误处理
const MonacoEditor = dynamic(
  () => import('@monaco-editor/react').then(mod => {
    return mod.default;
  }).catch((error) => {
    console.error('Failed to load Monaco Editor:', error);
    // 如果导入失败，返回一个备用的简单编辑器
    return function FallbackEditor(props: any) {
      return <SimpleEditor {...props} />;
    };
  }),
  { 
    ssr: false,
    loading: () => (
      <div style={{ 
        height: '60vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        border: '1px solid #d9d9d9'
      }}>
        <div style={{ textAlign: 'center' }}>
          <Spin size="large" />
          <div style={{ marginTop: 16 }}>编辑器加载中...</div>
          <div style={{ marginTop: 8, fontSize: '12px', color: '#999' }}>
            首次加载可能需要一些时间
          </div>
        </div>
      </div>
    )
  }
);

interface PaperEditorProps {
  value?: string;
  onChange?: (value: string | undefined) => void;
  height?: string | number;
}

const PaperEditor: React.FC<PaperEditorProps> = ({ 
  value = '',
  onChange,
  height = '60vh'
}) => {
  const [useFallback, setUseFallback] = useState(false);

  // 处理 Monaco Editor 加载错误
  const handleEditorError = useCallback(() => {
    console.warn('Monaco Editor failed to load, switching to fallback editor');
    setUseFallback(true);
  }, []);

  // 监听全局错误事件
  useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      if (event.message.includes('Monaco') || 
          event.filename?.includes('monaco') ||
          event.message.includes('monaco')) {
        handleEditorError();
      }
    };

    // 添加错误事件监听器
    window.addEventListener('error', handleError);
    
    // 清理函数
    return () => {
      window.removeEventListener('error', handleError);
    };
  }, [handleEditorError]);

  return (
    <div style={{ border: '1px solid #d9d9d9', borderRadius: 4, overflow: 'hidden' }}>
      {useFallback ? (
        <SimpleEditor value={value} onChange={onChange} height={height} />
      ) : (
        <MonacoEditor
          height={height}
          language="markdown"
          value={value}
          onChange={onChange}
          theme="vs-light"
          options={{
            minimap: { enabled: true },
            fontSize: 14,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            wordWrap: 'on',
            wrappingStrategy: 'advanced'
          }}
        />
      )}
      <Card size="small">
        <Space>
          <Text type="secondary">写作提示：</Text>
          <Text type="secondary">
            您可以使用 Markdown 语法进行排版。建议包含引言、主体内容和结论三个部分。
          </Text>
        </Space>
      </Card>
    </div>
  );
};

export default PaperEditor;