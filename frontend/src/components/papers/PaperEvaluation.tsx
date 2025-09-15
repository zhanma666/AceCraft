import React from 'react';
import { 
  Card, 
  Typography, 
  Space,
  Progress,
  List,
  Tag,
  Collapse
} from 'antd';
import { LikeOutlined } from '@ant-design/icons';
import { PaperEvaluation } from '../../types/paper';

const { Text } = Typography;
const { Panel } = Collapse;

interface PaperEvaluationProps {
  evaluation: PaperEvaluation;
}

const PaperEvaluationComponent: React.FC<PaperEvaluationProps> = ({ evaluation }) => {
  // 将百分制分数转换为75分制
  const convertTo75Scale = (score: number) => {
    return Math.round((score / 100) * 75);
  };

  // 按权重计算各维度分数（75分制）
  const contentScore75 = convertTo75Scale(evaluation.contentScore) * 0.3;
  const structureScore75 = convertTo75Scale(evaluation.structureScore) * 0.2;
  const expressionScore75 = convertTo75Scale(evaluation.expressionScore) * 0.2;
  const formatScore75 = convertTo75Scale(evaluation.formatScore) * 0.15;
  
  // 计算总分（75分制）
  const totalScore75 = contentScore75 + structureScore75 + expressionScore75 + formatScore75;

  const getColorByScore = (score: number) => {
    // 按75分制标准评定颜色
    if (score >= 60) return '#52c41a'; // green - 优良
    if (score >= 45) return '#faad14'; // orange - 及格
    return '#ff4d4f'; // red - 不及格
  };

  const getOverallEvaluation = (score: number) => {
    // 按75分制标准评定等级
    if (score >= 60) return '表现优良，达到软考系统架构师论文优秀水平，具备较强的技术分析与实践能力';
    if (score >= 45) return '表现及格，基本达到软考系统架构师论文要求，但仍有提升空间';
    return '需要加强练习，尚未达到软考系统架构师论文的基本要求';
  };

  return (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      {/* 总体评分 */}
      <Card title="总体评分" style={{ textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 48, flexWrap: 'wrap' }}>
          <div>
            <Progress
              type="circle"
              percent={(totalScore75 / 75) * 100}
              size={120}
              strokeColor={getColorByScore(totalScore75)}
              format={() => (
                <span style={{ fontSize: 24, fontWeight: 'bold' }}>
                  {totalScore75.toFixed(1)}
                </span>
              )}
            />
            <div style={{ marginTop: 16 }}>
              <Text strong>综合评分</Text>
            </div>
          </div>
          <div style={{ textAlign: 'left' }}>
            <Text>
              本次评估由AI模型 <Text strong>{evaluation.aiModel}</Text> 完成，评估结果仅供参考。
            </Text>
            <div style={{ marginTop: 16 }}>
              <Text>评估建议：</Text>
              <div style={{ marginTop: 8 }}>
                <Text type={totalScore75 >= 60 ? 'success' : totalScore75 >= 45 ? 'warning' : 'danger'}>
                  {getOverallEvaluation(totalScore75)}
                </Text>
              </div>
            </div>
            <div style={{ marginTop: 16 }}>
              <Text type="secondary">
                按照软考系统架构师论文评分标准：满分75分，45分及格，60分以上为优良
              </Text>
            </div>
          </div>
        </div>
      </Card>

      {/* 分项评分 */}
      <Card title="分项评分（满分75分）">
        <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: 24 }}>
          <div style={{ textAlign: 'center' }}>
            <Progress
              type="circle"
              percent={(contentScore75 / 30) * 100}
              size={100}
              strokeColor={getColorByScore(contentScore75 / 0.3)}
            />
            <div style={{ marginTop: 12 }}>
              <Text strong>内容评分</Text>
              <div>({contentScore75.toFixed(1)}/30分)</div>
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <Progress
              type="circle"
              percent={(structureScore75 / 20) * 100}
              size={100}
              strokeColor={getColorByScore(structureScore75 / 0.2)}
            />
            <div style={{ marginTop: 12 }}>
              <Text strong>结构评分</Text>
              <div>({structureScore75.toFixed(1)}/20分)</div>
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <Progress
              type="circle"
              percent={(expressionScore75 / 20) * 100}
              size={100}
              strokeColor={getColorByScore(expressionScore75 / 0.2)}
            />
            <div style={{ marginTop: 12 }}>
              <Text strong>表达评分</Text>
              <div>({expressionScore75.toFixed(1)}/20分)</div>
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <Progress
              type="circle"
              percent={(formatScore75 / 15) * 100}
              size={100}
              strokeColor={getColorByScore(formatScore75 / 0.15)}
            />
            <div style={{ marginTop: 12 }}>
              <Text strong>格式评分</Text>
              <div>({formatScore75.toFixed(1)}/15分)</div>
            </div>
          </div>
        </div>
        
        <div style={{ marginTop: 20, textAlign: 'center' }}>
          <Text type="secondary">
            评分维度：内容(30%)、结构(20%)、表达(20%)、格式(15%)
          </Text>
        </div>
      </Card>

      {/* 详细反馈 */}
      <Card title="详细反馈">
        <Collapse 
          defaultActiveKey={['1', '2', '3', '4']} 
          ghost 
          items={[
            {
              key: '1',
              label: (
                <Space>
                  <Text strong>内容反馈</Text>
                  <Tag color={getColorByScore(contentScore75 / 0.3)}>
                    {contentScore75.toFixed(1)}分
                  </Tag>
                </Space>
              ),
              children: <Text>{evaluation.feedback.content}</Text>
            },
            {
              key: '2',
              label: (
                <Space>
                  <Text strong>结构反馈</Text>
                  <Tag color={getColorByScore(structureScore75 / 0.2)}>
                    {structureScore75.toFixed(1)}分
                  </Tag>
                </Space>
              ),
              children: <Text>{evaluation.feedback.structure}</Text>
            },
            {
              key: '3',
              label: (
                <Space>
                  <Text strong>表达反馈</Text>
                  <Tag color={getColorByScore(expressionScore75 / 0.2)}>
                    {expressionScore75.toFixed(1)}分
                  </Tag>
                </Space>
              ),
              children: <Text>{evaluation.feedback.expression}</Text>
            },
            {
              key: '4',
              label: (
                <Space>
                  <Text strong>格式反馈</Text>
                  <Tag color={getColorByScore(formatScore75 / 0.15)}>
                    {formatScore75.toFixed(1)}分
                  </Tag>
                </Space>
              ),
              children: <Text>{evaluation.feedback.format}</Text>
            }
          ]}
        />
      </Card>

      {/* 改进建议 */}
      <Card title="改进建议">
        <List
          bordered
          dataSource={[
            '在技术细节部分增加更多实际案例支撑',
            '加强段落之间的逻辑连接，增加过渡语句',
            '注意标点符号的使用，避免中英文标点混用',
            '可以适当增加图表来辅助说明复杂概念'
          ]}
          renderItem={(item) => (
            <List.Item>
              <LikeOutlined style={{ color: '#52c41a', marginRight: 8 }} />
              {item}
            </List.Item>
          )}
        />
      </Card>
    </Space>
  );
};

export default PaperEvaluationComponent;