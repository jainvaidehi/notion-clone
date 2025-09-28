# Notion Clone

A modern, collaborative document editing and workspace management application inspired by Notion.

## 🚀 Features

- **Rich Text Editing**: Advanced text editor with formatting options
- **Block-based Content**: Modular content blocks (text, headings, lists, images, etc.)
- **Real-time Collaboration**: Multi-user editing with live updates
- **Workspace Management**: Organize content in workspaces and pages
- **Drag & Drop**: Intuitive content organization
- **Templates**: Pre-built page templates for common use cases
- **Search**: Powerful search across all content
- **Comments & Mentions**: Collaborative features for team communication
- **Export/Import**: Support for various file formats

## 🏗️ Architecture

This project follows a monorepo structure with separate packages:

- **`client/`**: React-based frontend application
- **`server/`**: Node.js/Express backend API
- **`shared/`**: Shared types and utilities
- **`docs/`**: Documentation and project resources

## 🛠️ Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for build tooling
- TailwindCSS for styling
- Zustand for state management
- React Router for navigation
- Socket.io for real-time features

### Backend
- Node.js with Express
- TypeScript
- PostgreSQL with Prisma ORM
- Socket.io for WebSocket connections
- JWT for authentication
- Redis for caching and sessions

### Development Tools
- ESLint & Prettier for code quality
- Husky for git hooks
- Jest for testing
- Docker for containerization

## 📋 Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- PostgreSQL >= 14
- Redis >= 6.0

## 🚀 Getting Started

1. **Clone and install dependencies**:
   ```bash
   git clone <your-repo-url>
   cd notion-clone
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp server/.env.example server/.env
   # Edit server/.env with your database and other configurations
   ```

3. **Set up the database**:
   ```bash
   cd server
   npm run db:migrate
   npm run db:seed
   ```

4. **Start the development servers**:
   ```bash
   npm run dev
   ```

   This will start both the client (http://localhost:5173) and server (http://localhost:3000).

## 📦 Available Scripts

- `npm run dev` - Start both client and server in development mode
- `npm run build` - Build all packages for production
- `npm run test` - Run tests across all packages
- `npm run lint` - Lint code across all packages
- `npm run format` - Format code with Prettier

## 🗂️ Project Structure

```
notion-clone/
├── client/                 # Frontend React application
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── components/    # Reusable React components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── utils/         # Client utilities
│   │   └── ...
├── server/                # Backend API
│   ├── src/
│   │   ├── routes/        # API route handlers
│   │   ├── models/        # Database models
│   │   ├── middleware/    # Express middleware
│   │   ├── utils/         # Server utilities
│   │   └── ...
├── shared/                # Shared types and utilities
├── docs/                  # Documentation
└── ...
```

## 🔧 Development

### Adding New Features

1. Create feature branches from `main`
2. Add types to `shared/` if they're used across client/server
3. Implement backend API endpoints in `server/src/routes/`
4. Create frontend components in `client/src/components/`
5. Write tests for new functionality
6. Update documentation as needed

### Database Changes

1. Modify the Prisma schema in `server/prisma/schema.prisma`
2. Generate migration: `cd server && npm run db:migrate:dev`
3. Update seed data if necessary

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔮 Roadmap

- [ ] Basic text editing functionality
- [ ] Block system implementation
- [ ] Real-time collaboration
- [ ] User authentication and workspaces
- [ ] Advanced formatting options
- [ ] File uploads and media support
- [ ] Mobile responsiveness
- [ ] API documentation
- [ ] Performance optimizations
- [ ] Plugin system

## 📞 Support

If you have any questions or need help, please:

1. Check the [documentation](./docs/)
2. Search existing [issues](https://github.com/username/notion-clone/issues)
3. Create a new issue if needed

---

Happy coding! 🎉