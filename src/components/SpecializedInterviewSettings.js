import React from 'react';
import { Select, Button } from 'antd';

const { Option } = Select;

const SpecializedInterviewSettings = () => {
    const [selectedSkill, setSelectedSkill] = React.useState('算法与数据结构');

    const handleStartTraining = () => {
        // 处理开始训练逻辑
        console.log('开始专项训练', selectedSkill);
    };

    return (
        <div>
            {/* ... existing code ... */}
            <section>
                <h3>专项突击</h3>
                <div>
                    <label htmlFor="specialized-skill">选择专项技能:</label>
                    <Select
                        id="specialized-skill"
                        value={selectedSkill}
                        onChange={(value) => setSelectedSkill(value)}
                        style={{ width: '100%' }}
                    >
                        <Option value="algorithm-and-data-structures">算法与数据结构</Option>
                        <Option value="database-management">数据库管理</Option>
                        <Option value="network-security">网络安全</Option>
                        <Option value="software-engineering">软件工程</Option>
                    </Select>
                </div>
                <div>
                    <label>技能标签:</label>
                    <span className="skill-tag">算法</span>
                    <span className="skill-tag">编程</span>
                    <span className="skill-tag">面试题</span>
                </div>
                <Button type="primary" onClick={handleStartTraining} block>
                    开始专项训练
                </Button>
            </section>
            {/* ... existing code ... */}
        </div>
    );
};

export default SpecializedInterviewSettings;