const PaperList: React.FC<PaperListProps> = ({ onEdit, onView, onDelete }) => {

  const handleDelete = (id: string) => {
    if (window.confirm('确定要删除这篇论文吗？')) {
      onDelete(id);
    }
  };

  const handleView = (paper: Paper) => {
    onView(paper);
  };

  const handleEdit = (paper: Paper) => {
    onEdit(paper);
  };

  return (
    <div>
      <Card title="我的论文">
        {/* ... existing code ... */}
        
        <List
          dataSource={papers}
          renderItem={(paper) => (
            <List.Item key={paper.id}>
              <Card 
                style={{ width: '100%' }}
                bodyStyle={{ padding: '16px' }}
              >
                {/* ... existing code ... */}
                
                <div style={{ display: 'flex', gap: 8 }}>
                  {paper.status === 'draft' && (
                    <Button 
                      type="primary" 
                      icon={<EditOutlined />} 
                      onClick={() => handleEdit(paper)}
                    >
                      继续写作
                    </Button>
                  )}
                  
                  <Button 
                    icon={<EyeOutlined />} 
                    onClick={() => handleView(paper)}
                  >
                    查看
                  </Button>
                  
                  {paper.status === 'draft' && (
                    <Button 
                      danger 
                      icon={<DeleteOutlined />} 
                      onClick={() => handleDelete(paper.id)}
                    >
                      删除
                    </Button>
                  )}
                </div>
              </Card>
            </List.Item>
          )}
        />
      </Card>
    </div>
  );
};

export default PaperList;