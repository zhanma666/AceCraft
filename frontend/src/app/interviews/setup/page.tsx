'use client';

import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Form, 
  Input, 
  Select, 
  Slider, 
  Button, 
  Typography, 
  Space,
  message
} from 'antd';
import { useRouter } from 'next/navigation';
import { useInterviewStore } from '../../../store/interviewStore';
import { LeftOutlined, SaveOutlined } from '@ant-design/icons';
import { InterviewSettings } from '../../../types/interview';
import { validateInterviewSettings } from '../../../utils/validators';

const { Title, Text } = Typography;
const { Option } = Select;

const InterviewSetupPage: React.FC = () => {
  const [form] = Form.useForm();
  const router = useRouter();
  const { settings, setSettings } = useInterviewStore();
  
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    form.setFieldsValue(settings);
  }, [settings, form]);

  const onFinish = (values: InterviewSettings) => {
    setLoading(true);
    
    // 数据验证
    const validationErrors = validateInterviewSettings(values);
    if (validationErrors.length > 0) {
      message.error(validationErrors[0]);
      setLoading(false);
      return;
    }
    
    try {
      setSettings(values);
      message.success('面试设置已保存');
      router.push('/interviews/recording');
    } catch (error) {
      message.error('保存设置失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="interview-setup">
      <Card>
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <div>
            <Button 
              icon={<LeftOutlined />} 
              onClick={() => router.push('/interviews')}
              style={{ marginBottom: 16 }}
            >
              返回面试首页
            </Button>
            <Title level={2}>面试设置</Title>
            <Text type="secondary">配置面试参数，包括考试类型、职位和难度</Text>
          </div>

          <Card>
            <Form
              form={form}
              layout="vertical"
              onFinish={onFinish}
              initialValues={settings}
            >
              <Form.Item
                name="examType"
                label="考试类型"
                rules={[{ required: true, message: '请选择考试类型' }]}
              >
                <Select placeholder="请选择考试类型">
                  <Option value="软考高级-信息系统项目管理师">软考高级-信息系统项目管理师</Option>
                  <Option value="软考高级-系统架构设计师">软考高级-系统架构设计师</Option>
                  <Option value="软考高级-网络规划设计师">软考高级-网络规划设计师</Option>
                </Select>
              </Form.Item>

              <Form.Item
                name="position"
                label="应聘职位"
                rules={[{ required: true, message: '请输入应聘职位' }]}
              >
                <Input placeholder="请输入应聘职位，如：项目经理、系统架构师等" />
              </Form.Item>

              <Form.Item
                name="difficulty"
                label="面试难度"
                rules={[{ required: true, message: '请选择面试难度' }]}
              >
                <Select placeholder="请选择面试难度">
                  <Option value="easy">简单</Option>
                  <Option value="medium">中等</Option>
                  <Option value="hard">困难</Option>
                </Select>
              </Form.Item>

              <Form.Item
                name="duration"
                label="面试时长（分钟）"
                rules={[{ required: true, message: '请选择面试时长' }]}
              >
                <Slider
                  min={5}
                  max={60}
                  marks={{
                    5: '5分钟',
                    15: '15分钟',
                    30: '30分钟',
                    60: '60分钟'
                  }}
                />
              </Form.Item>

              <Form.Item>
                <Button 
                  type="primary" 
                  htmlType="submit" 
                  icon={<SaveOutlined />}
                  loading={loading}
                  size="large"
                >
                  保存设置并开始面试
                </Button>
              </Form.Item>
            </Form>
          </Card>

          <Card title="设置说明">
            <ul>
              <li>
                <Text><strong>考试类型：</strong>选择与您要参加的考试类型匹配的选项</Text>
              </li>
              <li>
                <Text><strong>应聘职位：</strong>输入您要应聘的具体职位名称</Text>
              </li>
              <li>
                <Text><strong>面试难度：</strong>根据您的经验水平选择合适的难度</Text>
              </li>
              <li>
                <Text><strong>面试时长：</strong>选择合适的面试时长，建议至少15分钟</Text>
              </li>
            </ul>
          </Card>
        </Space>
      </Card>
    </div>
  );
};

export default InterviewSetupPage;