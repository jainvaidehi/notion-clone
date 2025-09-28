import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

// Simple local types to avoid import issues
type BlockType = 'paragraph' | 'heading1' | 'heading2' | 'heading3' | 'bulletList' | 'numberedList' | 'quote' | 'code' | 'divider';

interface SimpleBlock {
  id: string;
  type: BlockType;
  content: string;
  order: number;
}

interface SimpleDocument {
  id: string;
  title: string;
  content: SimpleBlock[];
  workspaceId: string;
}

function DocumentEditor() {
  const { workspaceId, documentId } = useParams();
  const navigate = useNavigate();
  
  const [document, setDocument] = useState<SimpleDocument | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Mock document data - replace with API call later
  useEffect(() => {
    // Simulate loading a document
    const mockDocument: SimpleDocument = {
      id: documentId || 'demo-doc',
      title: 'Untitled Document',
      content: [
        {
          id: 'block-1',
          type: 'paragraph',
          content: 'Start typing here...',
          order: 0
        }
      ],
      workspaceId: workspaceId || 'demo-workspace'
    };
    
    setTimeout(() => {
      setDocument(mockDocument);
      setIsLoading(false);
    }, 100);
  }, [documentId, workspaceId]);

  const handleTitleChange = (newTitle: string) => {
    if (document) {
      setDocument({ ...document, title: newTitle });
    }
  };

  const handleBlockChange = (blockId: string, content: string) => {
    if (document) {
      const updatedContent = document.content.map(block =>
        block.id === blockId ? { ...block, content } : block
      );
      setDocument({ ...document, content: updatedContent });
    }
  };

  const handleAddBlock = (afterBlockId?: string) => {
    if (!document) return;
    
    const newBlock: SimpleBlock = {
      id: `block-${Date.now()}`,
      type: 'paragraph',
      content: '',
      order: document.content.length
    };
    
    let newContent;
    if (afterBlockId) {
      const index = document.content.findIndex(block => block.id === afterBlockId);
      newContent = [
        ...document.content.slice(0, index + 1),
        newBlock,
        ...document.content.slice(index + 1)
      ];
    } else {
      newContent = [...document.content, newBlock];
    }
    
    setDocument({ ...document, content: newContent });
  };

  const handleBlockTypeChange = (blockId: string, newType: BlockType) => {
    if (document) {
      const updatedContent = document.content.map(block =>
        block.id === blockId ? { ...block, type: newType } : block
      );
      setDocument({ ...document, content: updatedContent });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, blockId: string) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAddBlock(blockId);
    }
  };

  const renderBlock = (block: SimpleBlock) => {
    if (block.type === 'divider') {
      return <hr key={block.id} className="border-t border-gray-300 my-6" />;
    }

    let className = "w-full p-3 border border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none resize-none bg-white text-gray-900 placeholder-gray-400 ";
    let placeholder = "Start typing...";
    
    switch (block.type) {
      case 'heading1':
        className += "text-3xl font-bold text-gray-900";
        placeholder = "Heading 1";
        break;
      case 'heading2':
        className += "text-2xl font-semibold text-gray-900";
        placeholder = "Heading 2";
        break;
      case 'heading3':
        className += "text-xl font-semibold text-gray-900";
        placeholder = "Heading 3";
        break;
      case 'quote':
        className += "italic border-l-4 border-blue-300 bg-blue-50 text-blue-900";
        placeholder = "Quote";
        break;
      case 'code':
        className += "font-mono bg-gray-50 text-gray-800";
        placeholder = "Code";
        break;
      default:
        className += "text-base text-gray-900";
        placeholder = "Type something...";
    }

    return (
      <div key={block.id} className="mb-4 group">
        <div className="flex items-start gap-2">
          {/* Simple type indicator */}
          <button
            onClick={() => {
              const types: BlockType[] = ['paragraph', 'heading1', 'heading2', 'heading3', 'quote', 'code'];
              const currentIndex = types.indexOf(block.type);
              const nextType = types[(currentIndex + 1) % types.length];
              handleBlockTypeChange(block.id, nextType);
            }}
            className="mt-2 px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded opacity-0 group-hover:opacity-100 transition-opacity"
          >
            {block.type === 'paragraph' ? 'P' :
             block.type === 'heading1' ? 'H1' :
             block.type === 'heading2' ? 'H2' :
             block.type === 'heading3' ? 'H3' :
             block.type === 'quote' ? 'Q' :
             block.type === 'code' ? 'C' : 'P'}
          </button>
          
          {/* Text input */}
          <textarea
            value={block.content}
            onChange={(e) => handleBlockChange(block.id, e.target.value)}
            onKeyDown={(e) => handleKeyDown(e, block.id)}
            placeholder={placeholder}
            className={className}
            rows={Math.max(1, Math.ceil(block.content.length / 50))}
            style={{ minHeight: '50px' }}
          />
        </div>
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-gray-500">Loading document...</div>
      </div>
    );
  }

  if (!document) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-red-500">Document not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 px-4 py-2">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate('/workspace/' + workspaceId)}
            className="text-gray-500 hover:text-gray-700"
          >
            ← Back to Workspace
          </button>
          <div className="text-sm text-gray-500">
            Auto-saved
          </div>
        </div>
      </div>

      {/* Document Editor */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Document Title */}
        <input
          type="text"
          value={document.title}
          onChange={(e) => handleTitleChange(e.target.value)}
          placeholder="Untitled"
          className="w-full text-4xl font-bold border-none outline-none bg-white text-gray-900 mb-8 placeholder-gray-400 p-2 rounded"
        />

        {/* Document Content - Blocks */}
        <div className="space-y-2">
          {document.content.map(block => renderBlock(block))}
        </div>

        {/* Add new block button */}
        <button
          onClick={() => handleAddBlock()}
          className="mt-4 text-gray-400 hover:text-gray-600 text-sm"
        >
          + Add a block
        </button>
      </div>
    </div>
  );
}

export default DocumentEditor;