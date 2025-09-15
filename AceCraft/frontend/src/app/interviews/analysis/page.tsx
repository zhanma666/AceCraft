'use client';

import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Typography, Tabs, Progress, Tag } from 'antd';
import ReactECharts from 'echarts-for-react';

const { Title, Text, Paragraph } = Typography;

const InterviewAnalysisPage: React.FC = () => {
  const [chartData, setChartData] = useState<any[]>([
    { name: '内容分析', value: 85 },
    { name: '表达分析', value: 78 },
    { name: '视觉分析', value: 92 }
  ]);

  // 雷达图数据
  const radarChartData = [
    {
      name: '技术能力',
      max: 100,
      data: 85
    },
    {
      name: '沟通表达',
      max: 100,
      data: 78
    },
    {
      name: '专业素养',
      max: 100,
      data: 92
    },
    {
      name: '逻辑思维',
      max: 100,
      data: 88
    },
    {
      name: '应变能力',
      max: 100,
      data: 82
    },
    {
      name: '职业形象',
      max: 100,
      data: 95
    }
  ];

  // 获取雷达图选项
  const getRadarOption = () => ({
    title: {
      text: '能力雷达图',
      left: 'center'
    },
    tooltip: {
      trigger: 'item'
    },
    legend: {
      orient: 'vertical',
      left: 'left'
    },
    polar: {
      radius: '70%'
    },
    angleAxis: {
      type: 'category',
      data: ['技术能力', '沟通表达', '专业素养', '逻辑思维', '应变能力', '职业形象'],
      axisLabel: {
        color: '#333'
      }
    },
    radiusAxis: {
      type: 'value',
      max: 100,
      axisLabel: {
        formatter: '{value}分'
      }
    },
    series: [
      {
        name: '能力评分',
        type: 'line',
        coordinateSystem: 'polar',
        data: radarChartData.map(item => item.data),
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#1890ff' },
            { offset: 1, color: '#1890ff' }
          ])
        },
        lineStyle: {
          color: '#1890ff'
        },
        symbol: 'none',
        label: {
          show: true,
          position: 'inside',
          formatter: '{c}分'
        }
      }
    ]
  });

  // 获取饼图选项
  const getOption = () => ({
    title: {
      text: '面试表现分析',
      left: 'center'
    },
    tooltip: {
      trigger: 'item'
    },
    legend: {
      orient: 'vertical',
      left: 'left'
    },
    series: [
      {
        name: '分数',
        type: 'pie',
        radius: '50%',
        data: chartData,
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        }
      }
    ]
  });

  return (
    <div className="interview-analysis">
      <Card>
        <Row gutter={[16, 16]}>
          <Col span={24}>
            <Title level={3}>面试分析报告</Title>
            <Text>表现优秀，已达到岗位要求</Text>
          </Col>
          
          {/* 总体评价 */}
          <Col span={24}>
            <Card title="总体评价" style={{ marginBottom: 16 }}>
              <Paragraph>
                候选人整体表现优秀，具备良好的专业素养和沟通能力。在技术能力方面表现出色，能够清晰地阐述技术方案和解决思路。表达流畅但语速稍快，建议适当放慢节奏以增强表达效果。视觉表现良好，仪态大方，着装得体。
              </Paragraph>
              <Paragraph>
                综合来看，候选人完全符合岗位要求，具备较强的专业能力和良好的职业素养，建议优先考虑录用。
              </Paragraph>
            </Card>
          </Col>

          {/* 分项评分 */}
          <Col span={24}>
            <Tabs defaultActiveKey="1">
              <Tabs.TabPane tab="分项评分" key="1">
                <Row gutter={[16, 16]}>
                  <Col span={24}>
                    <ReactECharts option={getOption()} />
                  </Col>
                  
                  <Col span={8}>
                    <Card title="内容分析 (85分)">
                      <Text>内容丰富，逻辑清晰，能够准确回答问题的核心要点。</Text>
                      <Progress percent={85} strokeColor="#1890ff" />
                      <Text type="secondary" style={{ marginTop: 8 }}>建议：可以进一步深入展开技术细节，展现更深层次的专业理解。</Text>
                    </Card>
                  </Col>
                  
                  <Col span={8}>
                    <Card title="表达分析 (78分)">
                      <Text>语言表达较为流畅，但语速稍快，有轻微的口头禅。</Text>
                      <Progress percent={78} strokeColor="#1890ff" />
                      <Text type="secondary" style={{ marginTop: 8 }}>建议：适当放慢语速，注意停顿，避免重复用词，提升表达的专业性。</Text>
                    </Card>
                  </Col>
                  
                  <Col span={8}>
                    <Card title="视觉分析 (92分)">
                      <Text>仪态大方，着装得体，眼神交流自然，整体形象良好。</Text>
                      <Progress percent={92} strokeColor="#1890ff" />
                      <Text type="secondary" style={{ marginTop: 8 }}>建议：继续保持良好的职业形象，可适当增加手势以增强表达效果。</Text>
                    </Card>
                  </Col>
                </Row>
              </Tabs.TabPane>
              
              {/* 能力雷达图 */}
              <Tabs.TabPane tab="能力雷达图" key="2">
                <Row gutter={[16, 16]}>
                  <Col span={24}>
                    <ReactECharts option={getRadarOption()} />
                  </Col>
                  
                  <Col span={24}>
                    <Card title="能力分析">
                      <Paragraph>
                        <strong>技术能力：</strong>85分，表现出色。候选人具备扎实的技术基础，能够准确理解和分析技术问题，提出合理的解决方案。
                      </Paragraph>
                      <Paragraph>
                        <strong>沟通表达：</strong>78分，良好。表达流畅但语速稍快，建议适当放慢节奏，增强表达的清晰度。
                      </Paragraph>
                      <Paragraph>
                        <strong>专业素养：</strong>92分，优秀。展现出良好的专业态度和职业精神，对行业和技术趋势有深入的理解。
                      </Paragraph>
                      <Paragraph>
                        <strong>逻辑思维：</strong>88分，优秀。能够清晰地组织思路，条理分明地阐述观点，展现出较强的逻辑分析能力。
                      </Paragraph>
                      <Paragraph>
                        <strong>应变能力：</strong>82分，良好。面对突发问题能够保持冷静，给出合理的应对方案。
                      </Paragraph>
                      <Paragraph>
                        <strong>职业形象：</strong>95分，卓越。仪态大方，着装得体，展现出专业的职业形象。
                      </Paragraph>
                    </Card>
                  </Col>
                </Row>
              </Tabs.TabPane>
              
              {/* 改进建议 */}
              <Tabs.TabPane tab="改进建议" key="3">
                <Row gutter={[16, 16]}>
                  <Col span={24}>
                    <Card title="具体改进建议">
                      <Paragraph>
                        <strong>1. 表达节奏控制：</strong>建议在表达时适当放慢语速，增加适当的停顿，这有助于听众更好地理解和吸收信息。可以通过练习来培养更好的语速控制能力。
                      </Paragraph>
                      <Paragraph>
                        <strong>2. 专业术语使用：</strong>在描述技术方案时，可以适当使用更专业的术语，这能更好地展现你的专业深度。但要注意避免过度使用专业术语，以免影响沟通效果。
                      </Paragraph>
                      <Paragraph>
                        <strong>3. 案例深度挖掘：</strong>在回答问题时，可以尝试从不同角度深入分析案例，展现更全面的思考能力。例如，在讨论技术挑战时，可以同时考虑技术、成本、时间等多方面因素。
                      </Paragraph>
                      <Paragraph>
                        <strong>4. 非语言沟通：</strong>虽然目前的非语言沟通表现良好，但可以进一步优化。例如，可以适当增加手势来强调重点，或者通过面部表情来传达情感。
                      </Paragraph>
                      <Paragraph>
                        <strong>5. 应对压力：</strong>在面对压力性问题时，可以先简要思考再作答，这样能确保回答的质量。同时，保持自信的态度，即使遇到不熟悉的问题也要展现出积极应对的姿态。
                      </Paragraph>
                    </Card>
                  </Col>
                </Row>
              </Tabs.TabPane>
              
              {/* 岗位匹配度 */}
              <Tabs.TabPane tab="岗位匹配度" key="4">
                <Row gutter={[16, 16]}>
                  <Col span={24}>
                    <Card title="岗位匹配度分析">
                      <Paragraph>
                        <strong>岗位要求：</strong>需要具备扎实的技术能力、良好的沟通表达能力和团队协作精神。
                      </Paragraph>
                      <Paragraph>
                        <strong>匹配度分析：</strong>候选人技术能力突出，沟通表达能力良好，团队协作意识强，完全符合岗位要求。
                      </Paragraph>
                      <Paragraph>
                        <strong>优势：</strong>技术能力强，学习能力强，适应能力强，能够快速融入团队。
                      </Paragraph>
                      <Paragraph>
                        <strong>待提升：</strong>表达节奏控制，专业术语使用，案例深度挖掘。
                      </Paragraph>
                    </Card>
                  </Col>
                </Row>
              </Tabs.TabPane>
              
              {/* 推荐等级 */}
              <Tabs.TabPane tab="推荐等级" key="5">
                <Row gutter={[16, 16]}>
                  <Col span={24}>
                    <Card title="录用建议">
                      <Paragraph>
                        <strong>综合评价：</strong>候选人整体表现优秀，具备良好的专业素养和沟通能力，完全符合岗位要求。
                      </Paragraph>
                      <Paragraph>
                        <strong>推荐等级：</strong>
                        <Tag color="green">强烈推荐</Tag>
                      </Paragraph>
                      <Paragraph>
                        <strong>录用建议：</strong>建议优先考虑录用，可以安排下一轮面试或直接进入录用流程。
                      </Paragraph>
                      <Paragraph>
                        <strong>发展建议：</strong>建议在入职后继续加强表达技巧的训练，特别是在技术分享和团队沟通方面。
                      </Paragraph>
                    </Card>
                  </Col>
                </Row>
              </Tabs.TabPane>
            </Tabs>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default InterviewAnalysisPage;