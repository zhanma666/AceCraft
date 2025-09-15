import { Typography, Button } from 'antd';
import { UserOutlined } from '@ant-design/icons'; // 添加具体图标组件
const { Title, Text } = Typography;

import { useRouter } from 'next/navigation'; // 使用 next/navigation 替代 next/router

export default function InterviewPage() {
  const router = useRouter();

  return (
    <div className="interview-page">
      <Title level={2}>面试系统</Title>
      <Text>欢迎使用智能面试系统</Text>

      {/* 添加导航按钮 */}
      <Button onClick={() => router.push('/dashboard')}>
        返回首页
      </Button>

      {/* 使用具体图标 */}
      <UserOutlined />
    </div>
  );
}
