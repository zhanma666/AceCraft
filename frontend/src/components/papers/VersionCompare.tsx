import React, { useState } from 'react';
import { Card, Space, Typography, Select, Divider, Row, Col } from 'antd';
import ScoreRadar from './ScoreRadar';

const { Title, Text } = Typography;
const { Option } = Select;

interface PaperVersion {
  id: number;
  paperId: number;
  title: string;
  content: string;
  wordCount: number;
  createdAt: Date;
  // 模拟评分数据
  contentScore: number;
  structureScore: number;
  expressionScore: number;
  formatScore: number;
  totalScore: number;
}

interface VersionCompareProps {
  versions: PaperVersion[];
}

const VersionCompare: React.FC<VersionCompareProps> = ({ versions }) => {
  const [selectedVersion1, setSelectedVersion1] = useState<number>(versions[0]?.id || 0);
  const [selectedVersion2, setSelectedVersion2] = useState<number>(versions[1]?.id || 0);

  const version1 = versions.find(v => v.id === selectedVersion1);
  const version2 = versions.find(v => v.id === selectedVersion2);

  return (
    <Card title="历史版本对比">
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <div>
          <Text strong>选择要对比的版本：</Text>
          <Space style={{ marginTop: 16 }}>
            <Select
              placeholder="选择版本1"
              value={selectedVersion1}
              onChange={setSelectedVersion1}
              style={{ width: 200 }}
            >
              {versions.map(version => (
                <Option key={version.id} value={version.id}>
                  {version.title} - {version.createdAt.toLocaleDateString()}
                </Option>
              ))}
            </Select>
            
            <Select
              placeholder="选择版本2"
              value={selectedVersion2}
              onChange={setSelectedVersion2}
              style={{ width: 200 }}
            >
              {versions.map(version => (
                <Option key={version.id} value={version.id}>
                  {version.title} - {version.createdAt.toLocaleDateString()}
                </Option>
              ))}
            </Select>
          </Space>
        </div>

        {version1 && version2 && (
          <>
            <Divider>评分对比</Divider>
            
            <Row gutter={24}>
              <Col xs={24} md={12}>
                <Card title={`版本1: ${version1.title}`} size="small">
                  <Space direction="vertical">
                    <Text>创建时间: {version1.createdAt.toLocaleString()}</Text>
                    <Text>字数: {version1.wordCount}</Text>
                    <Text>总分: <Text strong>{version1.totalScore}</Text></Text>
                  </Space>
                </Card>
              </Col>
              
              <Col xs={24} md={12}>
                <Card title={`版本2: ${version2.title}`} size="small">
                  <Space direction="vertical">
                    <Text>创建时间: {version2.createdAt.toLocaleString()}</Text>
                    <Text>字数: {version2.wordCount}</Text>
                    <Text>总分: <Text strong>{version2.totalScore}</Text></Text>
                  </Space>
                </Card>
              </Col>
            </Row>
            
            <Row gutter={24}>
              <Col xs={24} md={12}>
                <ScoreRadar 
                  contentScore={version1.contentScore}
                  structureScore={version1.structureScore}
                  expressionScore={version1.expressionScore}
                  formatScore={version1.formatScore}
                />
              </Col>
              
              <Col xs={24} md={12}>
                <ScoreRadar 
                  contentScore={version2.contentScore}
                  structureScore={version2.structureScore}
                  expressionScore={version2.expressionScore}
                  formatScore={version2.formatScore}
                />
              </Col>
            </Row>
            
            <Divider>进步分析</Divider>
            
            <Card size="small">
              <Space direction="vertical">
                <Text>
                  <Text strong>内容评分变化: </Text>
                  {version2.contentScore > version1.contentScore ? (
                    <Text type="success">+{(version2.contentScore - version1.contentScore).toFixed(1)}分 ↑</Text>
                  ) : version2.contentScore < version1.contentScore ? (
                    <Text type="danger">{(version2.contentScore - version1.contentScore).toFixed(1)}分 ↓</Text>
                  ) : (
                    <Text>无变化</Text>
                  )}
                </Text>
                
                <Text>
                  <Text strong>结构评分变化: </Text>
                  {version2.structureScore > version1.structureScore ? (
                    <Text type="success">+{(version2.structureScore - version1.structureScore).toFixed(1)}分 ↑</Text>
                  ) : version2.structureScore < version1.structureScore ? (
                    <Text type="danger">{(version2.structureScore - version1.structureScore).toFixed(1)}分 ↓</Text>
                  ) : (
                    <Text>无变化</Text>
                  )}
                </Text>
                
                <Text>
                  <Text strong>表达评分变化: </Text>
                  {version2.expressionScore > version1.expressionScore ? (
                    <Text type="success">+{(version2.expressionScore - version1.expressionScore).toFixed(1)}分 ↑</Text>
                  ) : version2.expressionScore < version1.expressionScore ? (
                    <Text type="danger">{(version2.expressionScore - version1.expressionScore).toFixed(1)}分 ↓</Text>
                  ) : (
                    <Text>无变化</Text>
                  )}
                </Text>
                
                <Text>
                  <Text strong>格式评分变化: </Text>
                  {version2.formatScore > version1.formatScore ? (
                    <Text type="success">+{(version2.formatScore - version1.formatScore).toFixed(1)}分 ↑</Text>
                  ) : version2.formatScore < version1.formatScore ? (
                    <Text type="danger">{(version2.formatScore - version1.formatScore).toFixed(1)}分 ↓</Text>
                  ) : (
                    <Text>无变化</Text>
                  )}
                </Text>
                
                <Text>
                  <Text strong>总分变化: </Text>
                  {version2.totalScore > version1.totalScore ? (
                    <Text type="success">+{(version2.totalScore - version1.totalScore).toFixed(1)}分 ↑</Text>
                  ) : version2.totalScore < version1.totalScore ? (
                    <Text type="danger">{(version2.totalScore - version1.totalScore).toFixed(1)}分 ↓</Text>
                  ) : (
                    <Text>无变化</Text>
                  )}
                </Text>
              </Space>
            </Card>
          </>
        )}
      </Space>
    </Card>
  );
};

export default VersionCompare;