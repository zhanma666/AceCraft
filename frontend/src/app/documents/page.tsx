'use client';

import React, { useState } from 'react';
import { 
  Card, 
  Row, 
  Col, 
  Typography, 
  Button, 
  Upload, 
  List, 
  Space, 
  Tag,
  Progress,
  Modal,
  Tabs,
  App,
  Select,
  Divider
} from 'antd';
import { 
  UploadOutlined, 
  FilePdfOutlined, 
  FileWordOutlined,
  FileTextOutlined,
  EyeOutlined,
  DownloadOutlined,
  DeleteOutlined,
  HomeOutlined,
  LeftOutlined,
  StarOutlined
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useThemeStore } from '../../store/themeStore';

const { Title, Text, Paragraph } = Typography;
const { Dragger } = Upload;
const { Option } = Select;

// 定义文档类型
interface Document {
  id: number;
  name: string;
  type: string;
  size: string;
  uploadDate: string;
  status: 'uploaded' | 'processing' | 'processed';
  progress?: number;
  summary?: string;
  keywords?: string[];
  knowledgePoints?: KnowledgePoint[];
  graphData?: any;
}

// 定义知识点类型
interface KnowledgePoint {
  id: string;
  title: string;
  importance: number; // 1-5星级
  category: string;
  description: string;
}

// 使用 App 组件提供的全局 API
const DocumentsPage: React.FC = () => {
  const router = useRouter();
  const { darkMode } = useThemeStore();
  const [documents, setDocuments] = useState<Document[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [currentDocument, setCurrentDocument] = useState<Document | null>(null);
  const [selectedPosition, setSelectedPosition] = useState<string>(''); // 选择的求职岗位
  
  const { message: messageApi } = App.useApp();

  // 莫兰迪色系配色
  const colorPalette = {
    primary: darkMode ? '#6B7280' : '#D1D5DB',     // 灰蓝色
    secondary: darkMode ? '#8B5CF6' : '#C4B5FD',   // 紫灰色
    accent: darkMode ? '#10B981' : '#6EE7B7',      // 绿灰色
    background: darkMode ? '#000000' : '#f0f2f5',
    cardBackground: darkMode ? '#1F2937' : '#FFFFFF',
    textColor: darkMode ? '#F9FAFB' : '#111827',
    secondaryText: darkMode ? '#9CA3AF' : '#6B7280',
    success: darkMode ? '#10B981' : '#059669',
    processing: darkMode ? '#F59E0B' : '#D97706'
  };
  
  // 使用全局主题样式
  const themeStyles = {
    background: darkMode ? '#000000' : '#f0f2f5',
    cardBackground: darkMode ? '#1F2937' : '#FFFFFF',
    textColor: darkMode ? '#F9FAFB' : '#111827',
    secondaryText: darkMode ? '#9CA3AF' : '#6B7280',
    borderColor: darkMode ? '#374151' : '#E5E7EB'
  };

  // 求职岗位选项
  const positionOptions = [
    { value: 'software-engineer', label: '软件工程师' },
    { value: 'system-architect', label: '系统架构师' },
    { value: 'project-manager', label: '项目经理' },
    { value: 'data-scientist', label: '数据科学家' },
    { value: 'product-manager', label: '产品经理' },
    { value: 'ui-ux-designer', label: 'UI/UX设计师' },
    { value: 'devops-engineer', label: 'DevOps工程师' },
    { value: 'cyber-security', label: '网络安全工程师' }
  ];

  const handleUpload = (file: any) => {
    // 验证文件类型和大小
    const isValidType = file.type === 'application/pdf' || 
                       file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
                       file.type === 'application/msword' ||
                       file.name.endsWith('.pdf') ||
                       file.name.endsWith('.doc') ||
                       file.name.endsWith('.docx');
    
    if (!isValidType) {
      messageApi.error('只能上传PDF或Word文档!');
      return false;
    }
    
    const isValidSize = file.size / 1024 / 1024 < 50;
    if (!isValidSize) {
      messageApi.error('文档大小不能超过50MB!');
      return false;
    }
    
    // 检查是否选择了求职岗位
    if (!selectedPosition) {
      messageApi.warning('请选择您的求职岗位，以便AI为您提供针对性分析');
      return false;
    }
    
    // 添加到待处理队列而不是立即处理
    const newDocument: Document = {
      id: documents.length + 1,
      name: file.name,
      type: file.name.split('.').pop() || 'unknown',
      size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
      uploadDate: new Date().toISOString().split('T')[0],
      status: 'uploaded', // 改为uploaded状态，等待用户主动开始解析
      progress: 0
    };

    setDocuments([...documents, newDocument]);
    messageApi.success('文件上传成功，请点击"开始解析"按钮启动AI分析');
    return false;
  };

  // 添加开始解析函数
  const handleStartProcessing = (docId: number) => {
    setDocuments(prev => prev.map(doc => {
      if (doc.id === docId && doc.status === 'uploaded') {
        // 开始处理文档
        const processingDoc = { ...doc, status: 'processing' as const };
        
        // 模拟处理进度
        const interval = setInterval(() => {
          setDocuments(prevDocs => prevDocs.map(d => {
            if (d.id === docId && d.status === 'processing') {
              const progress = (d.progress || 0) + 10;
              if (progress >= 100) {
                clearInterval(interval);
                // 根据岗位生成不同的知识点
                const knowledgePoints: KnowledgePoint[] = generateKnowledgePoints(selectedPosition);
                
                return {
                  ...d,
                  status: 'processed' as const,
                  progress: 100,
                  summary: generateSummary(selectedPosition),
                  keywords: generateKeywords(selectedPosition),
                  knowledgePoints: knowledgePoints,
                  graphData: generateGraphData(knowledgePoints)
                };
              }
              return { ...d, progress };
            }
            return d;
          }));
        }, 500);
        
        return processingDoc;
      }
      return doc;
    }));
  };

  // 根据岗位生成摘要
  const generateSummary = (position: string) => {
    const summaries: Record<string, string> = {
      'software-engineer': `本文档详细介绍了现代软件开发的核心技术栈和最佳实践。主要内容包括：
1. 微服务架构设计原则：通过将大型应用拆分为独立的服务单元，提高系统的可维护性和可扩展性。
2. 容器化技术应用：使用Docker和Kubernetes实现应用的快速部署和弹性伸缩。
3. 持续集成/持续部署(CI/CD)：建立自动化测试和部署流水线，提升开发效率和代码质量。
4. 云原生应用开发：利用云平台提供的服务构建高可用、高性能的应用系统。
5. 敏捷开发方法论：采用Scrum和看板等敏捷实践，提高团队协作效率。`,
      
      'system-architect': `本文档深入探讨了企业级系统架构设计的关键要素。核心内容涵盖：
1. 分布式系统设计：解决数据一致性、服务发现和负载均衡等关键问题。
2. 系统性能优化：通过缓存策略、数据库优化和异步处理提升系统响应速度。
3. 安全架构设计：实现身份认证、授权和数据加密等多层次安全防护。
4. 灾难恢复与高可用性：设计容错机制和备份策略，确保业务连续性。
5. 技术选型策略：根据业务需求选择合适的技术栈和框架。`,
      
      'project-manager': `本文档系统阐述了项目管理的核心方法和实践技巧。主要内容包括：
1. 项目规划与范围管理：制定详细的项目计划，明确项目目标和交付物。
2. 风险识别与应对策略：建立风险清单，制定预防和应急措施。
3. 团队管理与沟通协调：构建高效团队，促进跨部门协作。
4. 进度控制与里程碑管理：使用甘特图等工具跟踪项目进展。
5. 质量管理与验收标准：建立质量保证体系，确保项目交付质量。`,
      
      default: `文档处理完成，已生成摘要和关键词。该文档详细介绍了相关领域的核心知识点，包括基础理论、实践方法和最新发展趋势。通过AI分析，提取出以下关键要点：
1. 核心概念1：系统架构设计的基本原则
2. 核心概念2：可扩展性设计方法
3. 核心概念3：安全性考虑要点
4. 实践案例：典型架构设计案例分析`
    };
    
    return summaries[position] || summaries.default;
  };

  // 根据岗位生成关键词
  const generateKeywords = (position: string) => {
    const keywords: Record<string, string[]> = {
      'software-engineer': ['微服务', '容器化', 'CI/CD', '云原生', '敏捷开发', 'DevOps', 'Docker', 'Kubernetes'],
      'system-architect': ['分布式系统', '高可用性', '性能优化', '安全架构', '技术选型', '容错设计', '负载均衡'],
      'project-manager': ['项目规划', '风险管理', '团队管理', '进度控制', '质量管理', '沟通协调', '敏捷项目'],
      default: ['AI处理', '自动生成', '要点提炼', '技术文档']
    };
    
    return keywords[position] || keywords.default;
  };

  // 根据岗位生成知识点
  const generateKnowledgePoints = (position: string) => {
    const points: Record<string, KnowledgePoint[]> = {
      'software-engineer': [
        {
          id: 'se-1',
          title: '微服务架构设计',
          importance: 5,
          category: '架构设计',
          description: '掌握微服务拆分原则、服务间通信机制、分布式事务处理等核心技术'
        },
        {
          id: 'se-2',
          title: '容器化技术',
          importance: 4,
          category: '部署运维',
          description: '熟练使用Docker进行容器化部署，掌握Kubernetes集群管理'
        },
        {
          id: 'se-3',
          title: '持续集成/持续部署',
          importance: 4,
          category: '开发流程',
          description: '搭建CI/CD流水线，实现自动化测试和部署'
        },
        {
          id: 'se-4',
          title: '云原生应用开发',
          importance: 5,
          category: '云计算',
          description: '熟悉云平台服务，构建高可用、弹性伸缩的云原生应用'
        },
        {
          id: 'se-5',
          title: '敏捷开发方法',
          importance: 3,
          category: '项目管理',
          description: '掌握Scrum、看板等敏捷实践，提升团队协作效率'
        }
      ],
      
      'system-architect': [
        {
          id: 'sa-1',
          title: '分布式系统设计',
          importance: 5,
          category: '架构设计',
          description: '掌握分布式系统的核心概念，解决数据一致性、服务发现等关键问题'
        },
        {
          id: 'sa-2',
          title: '系统性能优化',
          importance: 5,
          category: '性能调优',
          description: '通过缓存、数据库优化、异步处理等手段提升系统性能'
        },
        {
          id: 'sa-3',
          title: '安全架构设计',
          importance: 4,
          category: '安全',
          description: '实现多层次安全防护，包括身份认证、授权和数据加密'
        },
        {
          id: 'sa-4',
          title: '高可用性设计',
          importance: 5,
          category: '可靠性',
          description: '设计容错机制和备份策略，确保系统7x24小时稳定运行'
        },
        {
          id: 'sa-5',
          title: '技术选型策略',
          importance: 4,
          category: '技术管理',
          description: '根据业务需求选择合适的技术栈和框架'
        }
      ],
      
      'project-manager': [
        {
          id: 'pm-1',
          title: '项目规划与范围管理',
          importance: 5,
          category: '项目启动',
          description: '制定详细的项目计划，明确项目目标、范围和交付物'
        },
        {
          id: 'pm-2',
          title: '风险管理',
          importance: 4,
          category: '风险控制',
          description: '识别项目风险，制定预防和应急措施'
        },
        {
          id: 'pm-3',
          title: '团队管理',
          importance: 5,
          category: '人力资源',
          description: '构建高效团队，促进团队成员协作和沟通'
        },
        {
          id: 'pm-4',
          title: '进度控制',
          importance: 4,
          category: '项目执行',
          description: '使用项目管理工具跟踪项目进展，确保按时交付'
        },
        {
          id: 'pm-5',
          title: '质量管理',
          importance: 4,
          category: '质量保证',
          description: '建立质量保证体系，确保项目交付质量'
        }
      ],
      
      default: [
        {
          id: 'default-1',
          title: '系统架构设计',
          importance: 4,
          category: '技术基础',
          description: '掌握系统架构设计的基本原则和方法'
        },
        {
          id: 'default-2',
          title: '可扩展性设计',
          importance: 3,
          category: '架构优化',
          description: '了解系统可扩展性设计的关键技术'
        },
        {
          id: 'default-3',
          title: '安全性考虑',
          importance: 4,
          category: '安全',
          description: '掌握系统安全设计的基本要点'
        }
      ]
    };
    
    return points[position] || points.default;
  };

  // 生成知识图谱数据
  const generateGraphData = (points: KnowledgePoint[]) => {
    // 简化的图谱数据结构
    const nodes = points.map(point => ({
      id: point.id,
      label: point.title,
      importance: point.importance,
      category: point.category
    }));
    
    // 创建更丰富的连接关系
    const links = [];
    if (points.length > 1) {
      // 连接相邻的知识点
      for (let i = 0; i < points.length - 1; i++) {
        links.push({
          source: points[i].id,
          target: points[i + 1].id,
          type: '关联'
        });
      }
      
      // 添加一些交叉连接以增加图谱的丰富性
      if (points.length > 3) {
        links.push({
          source: points[0].id,
          target: points[Math.floor(points.length / 2)].id,
          type: '关联'
        });
        
        links.push({
          source: points[Math.floor(points.length / 2)].id,
          target: points[points.length - 1].id,
          type: '关联'
        });
      }
    }
    
    return { nodes, links };
  };

  const handleViewDocument = (doc: Document) => {
    setCurrentDocument(doc);
    setIsModalVisible(true);
  };

  const handleDownloadDocument = (id: number) => {
    // 模拟下载文档
    messageApi.info(`开始下载文档 ${id}`);
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return <FilePdfOutlined style={{ fontSize: '24px', color: '#EF4444' }} />;
      case 'docx':
      case 'doc':
        return <FileWordOutlined style={{ fontSize: '24px', color: '#3B82F6' }} />;
      default:
        return <FileTextOutlined style={{ fontSize: '24px', color: '#10B981' }} />;
    }
  };

  // 渲染星级评分
  const renderStars = (count: number) => {
    return (
      <span>
        {[...Array(5)].map((_, i) => (
          <StarOutlined 
            key={i} 
            style={{ 
              color: i < count ? '#FBBF24' : '#D1D5DB',
              marginRight: 2
            }} 
          />
        ))}
      </span>
    );
  };

  // 使用items属性替代TabPane
  const summaryItems = [
    {
      key: '1',
      label: <span style={{ color: themeStyles.textColor }}>文档概览</span>,
      children: (
        <div>
          <Paragraph style={{ color: colorPalette.textColor, whiteSpace: 'pre-line' }}>
            {currentDocument?.summary || '暂无摘要内容'}
          </Paragraph>
        </div>
      )
    },
    {
      key: '2',
      label: <span style={{ color: themeStyles.textColor }}>关键信息</span>,
      children: (
        <div>
          <Title level={5} style={{ color: themeStyles.textColor }}>关键词</Title>
          <Space style={{ marginBottom: 16 }}>
            {currentDocument?.keywords?.map((kw: string) => (
              <Tag key={kw} color={darkMode ? 'blue' : 'blue'}>{kw}</Tag>
            ))}
          </Space>
          <div>
            <Title level={5} style={{ color: themeStyles.textColor }}>要点分析</Title>
            <Paragraph style={{ color: themeStyles.textColor }}>
              本文档主要涵盖了相关领域的核心知识点，包括基础理论、实践方法和最新发展趋势。
              通过AI分析，提取出以下关键要点：
            </Paragraph>
            <ul>
              <li style={{ color: themeStyles.textColor }}>核心概念1：系统架构设计的基本原则</li>
              <li style={{ color: themeStyles.textColor }}>核心概念2：可扩展性设计方法</li>
              <li style={{ color: themeStyles.textColor }}>核心概念3：安全性考虑要点</li>
              <li style={{ color: themeStyles.textColor }}>实践案例：典型架构设计案例分析</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      key: '3',
      label: <span style={{ color: themeStyles.textColor }}>知识评估</span>,
      children: (
        <div>
          <Title level={5} style={{ color: themeStyles.textColor }}>根据岗位重要性标注</Title>
          <Paragraph style={{ color: themeStyles.secondaryText }}>
            以下知识点根据您选择的岗位进行了重要性评估：
          </Paragraph>
          
          <List
            dataSource={currentDocument?.knowledgePoints || []}
            renderItem={point => (
              <List.Item>
                <List.Item.Meta
                  title={
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Text strong style={{ color: themeStyles.textColor }}>
                        {point.title}
                      </Text>
                      <span>{renderStars(point.importance)}</span>
                    </div>
                  }
                  description={
                    <div>
                      <Tag color={darkMode ? 'purple' : 'purple'}>{point.category}</Tag>
                      <Paragraph style={{ color: themeStyles.textColor, marginBottom: 0 }}>
                        {point.description}
                      </Paragraph>
                    </div>
                  }
                />
              </List.Item>
            )}
          />
        </div>
      )
    },
    {
      key: '4',
      label: <span style={{ color: themeStyles.textColor }}>知识结构</span>,
      children: (
        <div style={{ padding: 20 }}>
          <Title level={5} style={{ color: themeStyles.textColor, marginBottom: 16 }}>
            知识点框架结构
          </Title>
          <Paragraph style={{ color: themeStyles.secondaryText, marginBottom: 24 }}>
            以下为基于文档内容构建的知识框架，展示知识点的层次结构和关联关系
          </Paragraph>
          
          {currentDocument?.graphData ? (
            <div style={{ 
              backgroundColor: darkMode ? '#1F2937' : '#F9FAFB',
              borderRadius: 8,
              padding: 20,
              border: `1px solid ${themeStyles.borderColor}`
            }}>
              {/* 知识框架可视化展示 */}
              <div style={{ 
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 20
              }}>
                {currentDocument.graphData.nodes.map((node: any, index: number) => (
                  <div 
                    key={node.id}
                    style={{
                      width: '100%',
                      maxWidth: 600,
                      backgroundColor: darkMode ? '#374151' : '#FFFFFF',
                      borderRadius: 8,
                      padding: 16,
                      border: `2px solid ${
                        node.importance >= 4 ? '#10B981' : 
                        node.importance >= 3 ? '#F59E0B' : '#6B7280'
                      }`,
                      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                      position: 'relative'
                    }}
                  >
                    {/* 连接线（除了第一个节点） */}
                    {index > 0 && (
                      <div style={{
                        position: 'absolute',
                        top: -20,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: 2,
                        height: 20,
                        backgroundColor: darkMode ? '#9CA3AF' : '#6B7280'
                      }} />
                    )}
                    
                    {/* 节点内容 */}
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center',
                      gap: 12
                    }}>
                      {/* 重要性指示器 */}
                      <div style={{
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        backgroundColor: 
                          node.importance >= 4 ? '#10B981' : 
                          node.importance >= 3 ? '#F59E0B' : '#6B7280',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: 'bold',
                        fontSize: 12
                      }}>
                        {node.importance}
                      </div>
                      
                      {/* 节点标题 */}
                      <Text strong style={{ 
                        color: colorPalette.textColor,
                        fontSize: 16,
                        flex: 1
                      }}>
                        {node.label}
                      </Text>
                      
                      {/* 重要性星级 */}
                      <div>
                        {renderStars(node.importance)}
                      </div>
                    </div>
                    
                    {/* 节点描述 */}
                    <div style={{ 
                      marginTop: 12,
                      paddingLeft: 36
                    }}>
                      <Tag 
                        color={darkMode ? 'purple' : 'purple'}
                        style={{ marginBottom: 8 }}
                      >
                        {node.category}
                      </Tag>
                      <Paragraph 
                        style={{ 
                          color: colorPalette.textColor,
                          marginBottom: 0,
                          fontSize: 14
                        }}
                      >
                        {node.description}
                      </Paragraph>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* 关联关系说明 */}
              <div style={{ 
                marginTop: 32,
                padding: 16,
                backgroundColor: darkMode ? '#1F2937' : '#F3F4F6',
                borderRadius: 8
              }}>
                <Title level={5} style={{ 
                  color: colorPalette.textColor,
                  marginTop: 0,
                  marginBottom: 12
                }}>
                  知识点关联说明
                </Title>
                <ul style={{ 
                  paddingLeft: 20,
                  margin: 0
                }}>
                  {currentDocument.graphData.links.map((link: any, index: number) => {
                    const sourceNode = currentDocument.graphData.nodes.find((n: any) => n.id === link.source);
                    const targetNode = currentDocument.graphData.nodes.find((n: any) => n.id === link.target);
                    
                    if (!sourceNode || !targetNode) return null;
                    
                    return (
                      <li 
                        key={index} 
                        style={{ 
                          color: colorPalette.secondaryText,
                          marginBottom: 8
                        }}
                      >
                        <Text style={{ color: colorPalette.textColor }}>
                          {sourceNode.label}
                        </Text>
                        <Text type="secondary" style={{ margin: '0 8px' }}>
                          关联到
                        </Text>
                        <Text style={{ color: colorPalette.textColor }}>
                          {targetNode.label}
                        </Text>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          ) : (
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center',
              color: colorPalette.textColor,
              padding: 40
            }}>
              <FileTextOutlined style={{ fontSize: '48px', marginBottom: 16 }} />
              <Text style={{ color: colorPalette.textColor }}>暂无知识框架数据</Text>
              <Text type="secondary" style={{ color: colorPalette.secondaryText, marginTop: 8 }}>
                请先选择岗位并开始解析文档
              </Text>
            </div>
          )}
        </div>
      )
    }
  ];

  return (
    <div 
      className="documents-page"
      style={{ 
        minHeight: '100vh', 
        padding: '20px',
        backgroundColor: themeStyles.background
      }}
    >
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <Button 
            icon={<LeftOutlined />} 
            onClick={() => router.push('/')}
          >
            返回主界面
          </Button>
          {/* 根据界面导航与按钮设计规范，只保留一个返回按钮 */}
        </div>
        <Row gutter={[24, 24]}>
          <Col span={24}>
            <Card
              style={{ 
                backgroundColor: themeStyles.cardBackground,
                borderColor: themeStyles.borderColor,
                borderRadius: '16px'
              }}
            >
              <Space direction="vertical" size="large" style={{ width: '100%' }}>
                <div>
                  <Title level={2} style={{ color: themeStyles.textColor, margin: 0 }}>
                    文献速读
                  </Title>
                  <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                    上传文档，AI帮您快速提取要点和生成摘要
                  </Text>
                </div>

                <Card size="small" style={{ 
                  backgroundColor: themeStyles.cardBackground,
                  borderColor: themeStyles.borderColor,
                  borderRadius: '12px'
                }}>
                  <div style={{ marginBottom: 16 }}>
                    <Text strong style={{ color: themeStyles.textColor, display: 'block', marginBottom: 8 }}>
                      选择您的求职岗位（用于AI针对性分析）:
                    </Text>
                    <Select
                      style={{ width: '100%' }}
                      placeholder="请选择求职岗位"
                      value={selectedPosition}
                      onChange={setSelectedPosition}
                      styles={{ 
                        popup: {
                          root: {
                            backgroundColor: darkMode ? '#1F2937' : '#FFFFFF',
                            color: darkMode ? '#F9FAFB' : '#111827'
                          }
                        }
                      }}
                    >
                      {positionOptions.map(option => (
                        <Option 
                          key={option.value} 
                          value={option.value}
                          style={{ color: darkMode ? '#F9FAFB' : '#111827' }}
                        >
                          {option.label}
                        </Option>
                      ))}
                    </Select>
                  </div>
                  
                  <Divider style={{ borderColor: themeStyles.borderColor }} />
                  
                  <Dragger
                    beforeUpload={handleUpload}
                    multiple
                    accept=".pdf,.doc,.docx"
                    style={{ 
                      backgroundColor: darkMode ? '#111827' : '#F9FAFB',
                      borderColor: themeStyles.borderColor
                    }}
                  >
                    <p className="ant-upload-drag-icon">
                      <UploadOutlined style={{ color: colorPalette.primary }} />
                    </p>
                    <p className="ant-upload-text" style={{ color: colorPalette.textColor }}>
                      点击或拖拽文件到此区域上传
                    </p>
                    <p className="ant-upload-hint" style={{ color: colorPalette.secondaryText }}>
                      支持PDF、Word文档、TXT文本文件，单个文件不超过50MB
                    </p>
                  </Dragger>
                </Card>

                <List
                  dataSource={documents}
                  renderItem={doc => (
                    <List.Item
                      actions={[
                        doc.status === 'processed' && (
                          <Button 
                            icon={<EyeOutlined />} 
                            onClick={() => handleViewDocument(doc)}
                            style={{
                              border: 'none',
                              backgroundColor: themeStyles.cardBackground,
                              color: themeStyles.textColor
                            }}
                          >
                            查看摘要
                          </Button>
                        ),
                        doc.status === 'uploaded' && (
                          <Button 
                            icon={<FileTextOutlined />} 
                            onClick={() => handleStartProcessing(doc.id)}
                            type="primary"
                            style={{
                              border: 'none',
                              backgroundColor: themeStyles.cardBackground,
                              color: themeStyles.textColor
                            }}
                          >
                            开始解析
                          </Button>
                        ),
                        <Button 
                          icon={<DownloadOutlined />} 
                          onClick={() => handleDownloadDocument(doc.id)}
                          style={{
                            border: 'none',
                            backgroundColor: themeStyles.cardBackground,
                            color: themeStyles.textColor
                          }}
                        >
                          下载
                        </Button>
                      ].filter(Boolean)}
                      style={{ 
                        backgroundColor: themeStyles.cardBackground,
                        borderColor: themeStyles.borderColor,
                        borderRadius: '12px',
                        marginBottom: '12px'
                      }}
                    >
                      <List.Item.Meta
                        avatar={getFileIcon(doc.type)}
                        title={
                          <Space>
                            <Text strong style={{ color: themeStyles.textColor }}>
                              {doc.name}
                            </Text>
                            <Tag color={
                              doc.status === 'processed' ? 'success' : 
                              doc.status === 'processing' ? 'processing' : 
                              'default'
                            }>
                              {doc.status === 'processed' ? '已处理' : 
                               doc.status === 'processing' ? '处理中' : 
                               '待处理'}
                            </Tag>
                          </Space>
                        }
                        description={
                          <Space direction="vertical" size="small">
                            {doc.status === 'processing' && doc.progress !== undefined && (
                              <div>
                                <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                                  处理进度:
                                </Text>
                                <Progress 
                                  percent={doc.progress} 
                                  size="small" 
                                  style={{ width: 200, marginLeft: 8 }} 
                                  strokeColor={themeStyles.secondaryText}
                                />
                              </div>
                            )}
                            
                            {doc.summary && (
                              <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                                {doc.summary.substring(0, 100)}...
                              </Text>
                            )}
                            
                            <Space size="middle">
                              <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                                大小: {doc.size}
                              </Text>
                              <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                                上传时间: {doc.uploadDate}
                              </Text>
                              {doc.keywords && (
                                <Space>
                                  {doc.keywords.slice(0, 3).map((kw: string) => (
                                    <Tag key={kw} color="blue">{kw}</Tag>
                                  ))}
                                </Space>
                              )}
                            </Space>
                          </Space>
                        }
                      />
                    </List.Item>
                  )}
                />

                <Card 
                  title={
                    <span style={{ color: themeStyles.textColor, fontWeight: 600 }}>
                      功能说明
                    </span>
                  }
                  style={{ 
                    backgroundColor: themeStyles.cardBackground,
                    borderColor: themeStyles.borderColor,
                    borderRadius: '12px'
                  }}
                >
                  <Space direction="vertical">
                    <Text style={{ color: colorPalette.textColor }}>
                      <strong>文献速读功能：</strong>
                    </Text>
                    <Text style={{ color: colorPalette.textColor }}>
                      1. 智能摘要：AI自动提取文档核心内容，生成简洁明了的摘要
                    </Text>
                    <Text style={{ color: colorPalette.textColor }}>
                      2. 要点提炼：识别文档中的关键知识点和重要信息
                    </Text>
                    <Text style={{ color: colorPalette.textColor }}>
                      3. 知识图谱：可视化展示文档中的知识结构和关联关系
                    </Text>
                    <Text style={{ color: colorPalette.textColor }}>
                      4. 快速检索：通过关键词快速定位文档中的相关内容
                    </Text>
                  </Space>
                </Card>
              </Space>
            </Card>
          </Col>
        </Row>
      </div>

      <Modal
        title={
          <span style={{ color: themeStyles.textColor }}>
            {currentDocument?.name}
          </span>
        }
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        width={900}
        footer={null}
        styles={{ 
          body: { backgroundColor: themeStyles.cardBackground }
        }}
        style={{ 
          borderRadius: '16px' 
        }}
      >
        <Tabs 
          defaultActiveKey="1" 
          items={summaryItems} 
          tabBarStyle={{ 
            color: themeStyles.textColor,
            borderColor: themeStyles.borderColor
          }}
          style={{
            color: themeStyles.textColor
          }}
        />
      </Modal>
    </div>
  );
};

export default DocumentsPage;