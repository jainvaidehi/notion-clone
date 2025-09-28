import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

// Simple local types
interface SimpleDocument {
  id: string;
  title: string;
  createdAt: Date;
  updatedAt: Date;
}

interface SimpleWorkspace {
  id: string;
  name: string;
  description?: string;
}

function WorkspacePage() {
  const { workspaceId } = useParams();
  const navigate = useNavigate();
  
  const [workspace, setWorkspace] = useState<SimpleWorkspace | null>(null);
  const [documents, setDocuments] = useState<SimpleDocument[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Mock workspace and documents data
  useEffect(() => {
    const mockWorkspace: SimpleWorkspace = {
      id: workspaceId || 'demo-workspace',
      name: 'My Workspace',
      description: 'A collaborative workspace for documents'
    };

    const mockDocuments: SimpleDocument[] = [
      {
        id: 'demo-doc-1',
        title: 'Getting Started Guide',
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-01')
      },
      {
        id: 'demo-doc-2',
        title: 'Project Planning',
        createdAt: new Date('2024-01-02'),
        updatedAt: new Date('2024-01-02')
      },
      {
        id: 'demo-doc-3',
        title: 'Meeting Notes',
        createdAt: new Date('2024-01-03'),
        updatedAt: new Date('2024-01-03')
      }
    ];

    setTimeout(() => {
      setWorkspace(mockWorkspace);
      setDocuments(mockDocuments);
      setIsLoading(false);
    }, 500);
  }, [workspaceId]);

  const createNewDocument = () => {
    const newDoc: SimpleDocument = {
      id: `doc-${Date.now()}`,
      title: 'Untitled',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    setDocuments(prev => [newDoc, ...prev]);
    navigate(`/workspace/${workspaceId}/document/${newDoc.id}`);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500">Loading workspace...</div>
      </div>
    );
  }

  if (!workspace) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-red-500">Workspace not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link 
                to="/"
                className="text-gray-500 hover:text-gray-700"
              >
                ← Home
              </Link>
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">{workspace.name}</h1>
                {workspace.description && (
                  <p className="text-gray-600 mt-1">{workspace.description}</p>
                )}
              </div>
            </div>
            <button
              onClick={createNewDocument}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              + New Document
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Recent Documents</h2>
          
          {documents.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No documents yet</h3>
              <p className="text-gray-500 mb-4">Get started by creating your first document</p>
              <button
                onClick={createNewDocument}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Create Document
              </button>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {documents.map(doc => (
                <Link
                  key={doc.id}
                  to={`/workspace/${workspaceId}/document/${doc.id}`}
                  className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow group"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                        {doc.title}
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">
                        Updated {formatDate(doc.updatedAt)}
                      </p>
                    </div>
                    <div className="text-gray-400">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="mt-12">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <button
              onClick={createNewDocument}
              className="bg-white border border-gray-200 rounded-lg p-4 text-left hover:shadow-md transition-shadow"
            >
              <div className="text-blue-600 mb-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <h3 className="font-medium text-gray-900">New Document</h3>
              <p className="text-sm text-gray-500">Start writing with a blank document</p>
            </button>
            
            <div className="bg-white border border-gray-200 rounded-lg p-4 text-left opacity-50">
              <div className="text-gray-400 mb-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="font-medium text-gray-900">Invite Team</h3>
              <p className="text-sm text-gray-500">Coming soon - collaborate with others</p>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg p-4 text-left opacity-50">
              <div className="text-gray-400 mb-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                </svg>
              </div>
              <h3 className="font-medium text-gray-900">Templates</h3>
              <p className="text-sm text-gray-500">Coming soon - pre-built templates</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WorkspacePage;