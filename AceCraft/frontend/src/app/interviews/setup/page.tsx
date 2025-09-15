import { Form, Input, Select, Radio, Button, Space } from 'antd';

const InterviewSetupPage: React.FC = () => {
  const [form] = Form.useForm();
  const router = useRouter();

  const handleFinish = (values: any) => {
    // 处理表单提交逻辑
    console.log('提交的值:', values);
    
    // 模拟保存到后端
    fetch('/api/save-interview-settings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(values),
    })
    .then(response => response.json())
    .then(data => {
      message.success('设置保存成功');
      router.push('/interviews/recording');
    })
    .catch(error => {
      message.error('保存失败，请稍后重试');
      console.error('保存错误:', error);
    });
  };

  return (
    <div className="interview-setup">
      <Card>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleFinish}
          initialValues={{
            examType: '软考高级-信息系统项目管理师',
            position: 'Java工程硕士',
            difficulty: '中等',
            duration: 15,
            jobDescription: ''
          }}
        >
          <Form.Item
            label="应聘职位"
            name="position"
            rules={[{ required: true, message: '请选择应聘职位' }]}
          >
            <Select placeholder="请选择应聘职位">
              <Select.Option value="java-engineer">Java工程师</Select.Option>
              <Select.Option value="frontend-engineer">前端工程师</Select.Option>
              <Select.Option value="ai-product-manager">AI产品经理</Select.Option>
              <Select.Option value="go-engineer">Go工程师</Select.Option>
              <Select.Option value="hardware-engineer">硬件工程师</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item
            label="岗位JD"
            name="jobDescription"
            rules={[{ required: true, message: '请输入岗位JD' }]}
          >
            <Input.TextArea 
              placeholder="请输入岗位描述" 
              autoSize={{ minRows: 4, maxRows: 8 }}
            />
          </Form.Item>

          <Form.Item
            label="面试难度"
            name="difficulty"
            rules={[{ required: true, message: '请选择面试难度' }]}
          >
            <Radio.Group>
              <Radio.Button value="简单">简单</Radio.Button>
              <Radio.Button value="中等">中等</Radio.Button>
              <Radio.Button value="困难">困难</Radio.Button>
            </Radio.Group>
          </Form.Item>

          <Form.Item
            label="面试时长（分钟）"
            name="duration"
            rules={[{ required: true, message: '请选择面试时长' }]}
          >
            <Slider 
              min={5} 
              max={30} 
              step={5} 
              marks={{
                5: '5分钟',
                15: '15分钟',
                30: '30分钟'
              }} 
            />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" style={{ width: '100%' }}>
              保存设置并开始面试
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default InterviewSetupPage;