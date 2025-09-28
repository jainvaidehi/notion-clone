import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to Notion Clone
        </h1>
        <p className="text-lg text-gray-600">
          A modern, collaborative document editing and workspace management application
        </p>
      </header>

      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            🚀 Getting Started
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-800">Features</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Rich text editing</li>
                <li>• Block-based content</li>
                <li>• Real-time collaboration</li>
                <li>• Workspace management</li>
                <li>• Drag & drop interface</li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-800">Tech Stack</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• React 18 + TypeScript</li>
                <li>• Node.js + Express</li>
                <li>• PostgreSQL + Prisma</li>
                <li>• Socket.io</li>
                <li>• TailwindCSS</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-blue-800 mb-4">
                <strong>Ready to start?</strong> Try out the rich text editor and workspace features!
              </p>
              <div className="flex gap-4 flex-wrap">
                <Link
                  to="/workspace/demo-workspace"
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                  Open Workspace
                </Link>
                <Link
                  to="/workspace/demo-workspace/document/demo-doc-1"
                  className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors inline-flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                  Start Writing
                </Link>
              </div>
            </div>
            
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-gray-700">
                <strong>Development:</strong> Set up your database, install dependencies with{' '}
                <code className="bg-gray-200 px-2 py-1 rounded">npm install</code>, and start
                developing your Notion-like application!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;