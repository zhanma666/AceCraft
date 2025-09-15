import { Select, Upload, message } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import React, { useState } from 'react';

const { Option } = Select;
const { Dragger } = Upload;

export default function RapidReadPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedPosition, setSelectedPosition] = useState<string>('');

  const positions = [
    'Java工程师',
    'Python工程师',
    '前端工程师',
    '后端工程师',
    '全栈工程师',
    '移动开发工程师',
    'DevOps工程师',
    '数据科学家',
    '机器学习工程师',
    '产品经理',
    'UI/UX设计师',
    '系统架构师'
  ];

  const handleUploadChange = (info: any) => {
    const { status } = info.file;
    if (status === 'done') {
      message.success(`${info.file.name} 文件上传成功`);
    } else if (status === 'error') {
      message.error(`${info.file.name} 文件上传失败`);
    }
  };

  return (
    <div className="rapid-read-container">
      <h1>文献速读</h1>
      <p>上传文档，AI帮您快速提取要点和生成摘要</p>

      {/* 新增：求职岗位选择器 */}
      <div className="position-selection">
        <label htmlFor="job-position">选择求职岗位：</label>
        <Select
          id="job-position"
          value={selectedPosition}
          onChange={setSelectedPosition}
          placeholder="请选择求职岗位"
          style={{ width: '100%' }}
        >
          {positions.map(position => (
            <Option key={position} value={position}>
              {position}
            </Option>
          ))}
        </Select>
      </div>

      {/* 新增：文献种类选择器 */}
      <div className="category-selection">
        <label htmlFor="document-category">选择文献种类：</label>
        <Select
          id="document-category"
          value={selectedCategory}
          onChange={setSelectedCategory}
          placeholder="请选择文献种类"
          style={{ width: '100%' }}
        >
          <Option value="technology">科技</Option>
          <Option value="industry">工业</Option>
          <Option value="history">历史</Option>
          <Option value="science">科学</Option>
          <Option value="medicine">医学</Option>
        </Select>
      </div>

      <Dragger
        name="file"
        action="/api/upload"
        accept=".pdf,.doc,.docx,.txt"
        showUploadList={{ showPreviewIcon: true, showRemoveIcon: true }}
        beforeUpload={(file) => {
          // 文件上传前校验逻辑
          if (file.size > 50 * 1024 * 1024) {
            message.error('文件大小不能超过50MB');
            return false;
          }
          return true;
        }}
        onChange={handleUploadChange}
      >
        <div className="upload-area">
          <UploadOutlined />
          <p>点击或拖拽文件到此区域上传</p>
          <p className="upload-tip">支持PDF、Word文档、TXT文本文件，单个文件不超过50MB</p>
        </div>
      </Dragger>
    </div>
  );
}