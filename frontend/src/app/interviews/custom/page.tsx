'use client';

import React, { useState } from 'react';
import { 
  Card, 
  Row, 
  Col, 
  Typography, 
  Button, 
  Form, 
  Input, 
  List, 
  Space,
  Divider,
  message
} from 'antd';
import { 
  LeftOutlined, 
  PlusOutlined, 
  DeleteOutlined,
  SaveOutlined
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useInterviewStore } from '../../../store/interviewStore';

const { Title, Text } = Typography;

interface CustomQuestion {
  id: number;
  content: string;
}

const CustomInterviewPage: React.FC = () => {
  const router = useRouter();
  const { setSettings, setQuestions } = useInterviewStore();
  const [form] = Form.useForm();
  const [questions, setQuestionsState] = useState<CustomQuestion[]>([
    { id: 1, content: '' }
  ]);

  const addQuestion = () => {
    setQuestionsState([
      ...questions,
      { id: questions.length + 1, content: '' }
    ]);
  };

  const removeQuestion = (id: number) => {
    if (questions.length <= 1) {
      message.warning('至少需要保留一个问题');
      return;
    }
    
    setQuestionsState(questions.filter(q => q.id !== id));
  };

  const updateQuestion = (id: number, content: string) => {
    setQuestionsState(questions.map(q => 
      q.id === id ? { ...q, content } : q
    ));
  };

  const handleSubmit = (values: any) => {
    // 验证问题不能为空
    const emptyQuestions = questions.filter(q => !q.content.trim());
    if (emptyQuestions.length > 0) {
      message.error('请填写所有问题内容');
      return;
    }
    
    // 设置面试配置
    setSettings({
      examType: 'custom',
      position: values.position || '自定义面试',
      difficulty: 'medium',
      duration: values.duration || 30
    });
    
    // 设置面试问题
    setQuestions(questions.map((q, index) => ({
      id: q.id,
      content: q.content,
      order: index + 1
    })));
    
    message.success('自定义面试设置成功');
    router.push('/interviews/setup');
  };

  return (
    <div className="custom-interview">
      <Row justify="center">
        <Col xs={24} lg={20}>
          <Card>
            <Space direction="vertical" size="large" style={{ width: '100%' }}>
              <div>
                <Button 
                  icon={<LeftOutlined />} 
                  onClick={() => router.push('/interviews/positions')}
                  style={{ marginBottom: 16 }}
                >
                  返回岗位选择
                </Button>
                <Title level={2}>
                  <PlusOutlined /> 自定义面试
                </Title>
                <Text type="secondary">创建您自己的面试题目</Text>
              </div>

              <Card>
                <Form
                  form={form}
                  layout="vertical"
                  onFinish={handleSubmit}
                  initialValues={{
                    duration: 30
                  }}
                >
                  <Form.Item
                    name="position"
                    label="面试名称"
                    rules={[{ required: true, message: '请输入面试名称' }]}
                  >
                    <Input placeholder="例如：某公司技术面试、项目复盘面试等" />
                  </Form.Item>

                  <Form.Item
                    name="duration"
                    label="面试时长（分钟）"
                    rules={[{ required: true, message: '请输入面试时长' }]}
                  >
                    <Input type="number" min={5} max={120} />
                  </Form.Item>

                  <Divider>面试问题设置</Divider>

                  <Form.Item label="面试问题">
                    <Space direction="vertical" style={{ width: '100%' }}>
                      <List
                        dataSource={questions}
                        renderItem={question => (
                          <List.Item
                            actions={[
                              <Button 
                                icon={<DeleteOutlined />} 
                                onClick={() => removeQuestion(question.id)}
                                danger
                              />
                            ]}
                          >
                            <List.Item.Meta
                              title={`问题 ${question.id}`}
                              description={
                                <Input.TextArea
                                  value={question.content}
                                  onChange={(e) => updateQuestion(question.id, e.target.value)}
                                  placeholder={`请输入第${question.id}个面试问题`}
                                  autoSize={{ minRows: 2, maxRows: 6 }}
                                />
                              }
                            />
                          </List.Item>
                        )}
                      />
                      
                      <Button 
                        type="dashed" 
                        onClick={addQuestion}
                        icon={<PlusOutlined />}
                        block
                      >
                        添加问题
                      </Button>
                    </Space>
                  </Form.Item>

                  <Form.Item>
                    <Space>
                      <Button type="primary" htmlType="submit" icon={<SaveOutlined />}>
                        保存并开始面试
                      </Button>
                      <Button onClick={() => router.push('/interviews/positions')}>
                        取消
                      </Button>
                    </Space>
                  </Form.Item>
                </Form>
              </Card>

              <Card size="small">
                <Space direction="vertical">
                  <Title level={5} style={{ margin: 0 }}>使用说明</Title>
                  <Text>1. 输入面试名称和预计时长</Text>
                  <Text>2. 添加并编辑面试问题</Text>
                  <Text>3. 点击"保存并开始面试"进入面试准备阶段</Text>
                </Space>
              </Card>
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default CustomInterviewPage;