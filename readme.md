# Nexora AI — Intelligent AI Assistant

Nexora AI is a full-stack AI assistant project built to demonstrate practical backend engineering, Generative AI integration, Retrieval-Augmented Generation (RAG), tool calling, AI agents, MCP, authentication, security, reliability, and AI backend system design.

The project focuses primarily on backend engineering and AI service integration using Node.js, Express.js, and the Gemini API.

---

## Project Overview

Nexora AI provides a single AI backend that can handle different types of requests and route them to the appropriate AI capability.

The system supports:

- General AI conversations
- Programming assistance
- Code review
- Interview coaching
- Structured AI output
- Retrieval-Augmented Generation (RAG)
- Semantic search
- Tool calling
- AI agent workflows
- MCP integration
- User authentication
- Session management
- API security
- Rate limiting
- Request concurrency control
- Timeout handling
- Model fallback
- Error handling
- AI request logging and observability

---

## Key Features

### 1. User Authentication

The application provides authentication APIs using:

- JWT
- bcrypt password hashing
- Protected AI routes
- User registration
- User login

Authentication flow:

```text
User
  ↓
Register / Login
  ↓
Password Hashing
  ↓
JWT Token
  ↓
Protected API
```

---

### 2. AI Modes

The AI service supports multiple modes.

#### General

Used for normal conversations and general questions.

#### Programming

Designed for programming explanations, coding questions, debugging, and technical learning.

#### Code Reviewer

Analyzes code and provides feedback related to:

- Bugs
- Readability
- Performance
- Security
- Maintainability

#### Interview Coach

Helps users prepare for software engineering interviews.

#### Structured Output

Returns AI responses in a predefined JSON structure.

---

## AI Request Orchestration

The project uses an AI orchestration layer to determine how an incoming request should be processed.

```text
User Request
     ↓
AI API
     ↓
Request Validation
     ↓
Request Orchestrator
     ↓
 ┌───────────────┬───────────────┬───────────────┬──────────────┐
 ↓               ↓               ↓               ↓
Chat            RAG            Tool            Agent
 ↓               ↓               ↓               ↓
Gemini        Retrieval       Tools         Agent Workflow
```

The orchestrator identifies the request type and routes it to the appropriate service.

---

## Retrieval-Augmented Generation (RAG)

Nexora AI includes a RAG pipeline for answering questions using retrieved document information.

The RAG flow is:

```text
User Query
    ↓
Generate Query Embedding
    ↓
Semantic Search
    ↓
Retrieve Relevant Chunks
    ↓
Build Context
    ↓
Generate Grounded AI Response
```

The system uses:

- Embeddings
- Semantic similarity
- Document chunking
- Metadata
- ChromaDB
- Context construction
- Grounded prompting

If relevant information cannot be retrieved, the system can return:

```text
I don't have enough information in the provided documents.
```

This helps reduce unsupported answers when document context is unavailable.

---

## Semantic Search

The application converts text into embeddings and uses vector similarity to retrieve relevant information.

Example:

```text
User Question
     ↓
Embedding
     ↓
Vector Search
     ↓
Top Relevant Chunks
     ↓
AI Context
```

Metadata can also be used to filter retrieved information.

---

## Tool Calling

The project includes controlled AI tool execution.

Currently implemented tools include:

- Calculator
- Text length

Example calculator operations:

```text
Addition
Subtraction
Multiplication
Division
```

The tool execution flow is:

```text
User Request
     ↓
AI Agent
     ↓
Tool Selection
     ↓
Tool Validation
     ↓
Tool Execution
     ↓
Tool Result
     ↓
AI Response
```

Tools are allowlisted so that the AI cannot execute arbitrary application functions.

---

## AI Agents

The project includes an AI agent workflow for requests that require multiple steps or tool usage.

The agent can:

1. Understand the request
2. Determine the required action
3. Select an available tool
4. Execute the tool
5. Process the result
6. Return the final response

This demonstrates the difference between a simple chatbot response and an AI workflow that can perform actions.

---

## MCP Integration

The project also includes MCP-related implementation to understand how AI systems can interact with external tools and capabilities through a standardized interface.

The MCP portion demonstrates:

- MCP concepts
- Tool exposure
- Tool communication
- AI-to-tool interaction
- Backend integration

---

## Session Management

The backend includes session management for AI requests.

Sessions track information such as:

- Session ID
- Creation time
- Last activity

Example:

```text
Client
  ↓
Session ID
  ↓
AI Request
  ↓
Session Service
  ↓
AI Processing
```

The current implementation uses in-memory session storage.

---

## Reliability and Failure Handling

The AI backend includes several reliability mechanisms.

### Model Fallback

If one Gemini model is unavailable, the service can attempt another configured model.

Example:

```text
Gemini Model 1
      ↓
   Failed
      ↓
Gemini Model 2
      ↓
   Failed
      ↓
Gemini Model 3
      ↓
Local Fallback
```

### Timeout Handling

AI requests use an application-level timeout to prevent requests from waiting indefinitely.

### Local Fallback

When Gemini is unavailable, the application can return a controlled fallback response instead of crashing.

### Rate Limiting

AI endpoints use request rate limiting to reduce excessive requests.

### Concurrency Control

The backend limits the number of active AI requests and queues additional requests when the concurrency limit is reached.

---

## Security

The project includes several backend security measures.

### Authentication

Protected AI endpoints require a valid JWT token.

### Password Security

Passwords are hashed using bcrypt before being stored.

### Input Validation

The backend validates incoming AI requests.

For example:

- Message must be provided
- Message must be a string
- Maximum message length is enforced

### Prompt Security

System prompts contain instructions to prevent exposure of:

- API keys
- Secrets
- Internal configuration
- Hidden system instructions

### Tool Security

Only explicitly allowed tools can be executed by the AI workflow.

### Environment Variables

Sensitive configuration is stored using environment variables.

API keys are not committed to GitHub.

---

## AI Observability

The backend logs important information during AI request processing.

Examples include:

- Incoming request
- AI mode
- Request type
- Context availability
- Selected model
- Model errors
- Request failures
- Fallback usage
- Session information

This helps with debugging and monitoring AI requests.

---

## Backend Architecture

The backend follows a modular service-based structure.

```text
Client
  ↓
Express API
  ↓
Middleware
  ├── Authentication
  ├── Rate Limiting
  ├── Security
  ├── Observability
  └── Concurrency Control
  ↓
Routes
  ↓
AI Orchestrator
  ├── AI Service
  ├── RAG Service
  ├── Tool Service
  ├── Agent Service
  └── Session Service
  ↓
Gemini / ChromaDB / Tools / MCP
```

---

## Project Structure

```text
Nexora AI — Intelligent AI Assistant
│
├── backend
│   │
│   ├── mcp
│   │
│   ├── src
│   │   ├── agents
│   │   ├── config
│   │   ├── controllers
│   │   ├── middleware
│   │   ├── routes
│   │   ├── services
│   │   ├── tools
│   │   └── utils
│   │
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── README.md
│
└── frontend
    └── React application
```

---

## Technology Stack

### Frontend

- React.js
- JavaScript
- HTML
- CSS
- Fetch API

### Backend

- Node.js
- Express.js
- JavaScript

### AI

- Google Gemini API
- Generative AI
- Prompt Engineering
- Embeddings
- RAG
- Tool Calling
- AI Agents
- MCP

### Database / Vector Storage

- ChromaDB

### Authentication & Security

- JWT
- bcrypt
- Express Rate Limit
- Environment Variables
- Input Validation

### Development Tools

- Git
- GitHub
- VS Code
- npm
- Nodemon

---

## Environment Variables

Create a `.env` file in the backend directory.

Example:

```env
PORT=5000
FRONTEND_URL=http://localhost:5173
JWT_SECRET=your_jwt_secret_here
GEMINI_API_KEY=your_gemini_api_key_here
```

Never commit the actual `.env` file or API keys to GitHub.

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/sripravallika05/Nexora-AI-Intelligent-AI-Assistant.git
```

### 2. Open the backend directory

```bash
cd "Nexora AI — Intelligent AI Assistant/backend"
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create environment variables

Create a `.env` file:

```env
PORT=5000
FRONTEND_URL=http://localhost:5173
JWT_SECRET=your_jwt_secret_here
GEMINI_API_KEY=your_gemini_api_key_here
```

### 5. Start the backend

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

---

## Frontend Setup

Open another terminal and move to the frontend directory:

```bash
cd "C:\Users\hp\Desktop\Nexora AI — Intelligent AI Assistant\frontend"
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

The frontend runs on:

```text
http://localhost:5173
```

---

## API Endpoints

### Health Check

```http
GET /
```

### Authentication

```http
POST /api/auth/register
```

```http
POST /api/auth/login
```

### AI Orchestration

```http
POST /api/ai/orchestrate
```

The AI endpoint requires authentication.

Example request:

```json
{
  "message": "Explain Express.js",
  "mode": "programming",
  "context": "",
  "sessionId": "frontend-session"
}
```

Example response:

```json
{
  "success": true,
  "sessionId": "frontend-session",
  "type": "chat",
  "answer": "Express.js is a Node.js web framework...",
  "sources": []
}
```

---

## Example AI Request Flow

For a normal programming question:

```text
Frontend
   ↓
POST /api/ai/orchestrate
   ↓
JWT Authentication
   ↓
Request Validation
   ↓
AI Security Middleware
   ↓
AI Observability
   ↓
Request Orchestrator
   ↓
AI Service
   ↓
Gemini API
   ↓
AI Response
   ↓
Frontend
```

For a document-based question:

```text
Frontend
   ↓
AI Orchestrator
   ↓
RAG Service
   ↓
Embedding Generation
   ↓
ChromaDB Search
   ↓
Relevant Context
   ↓
Gemini
   ↓
Grounded Response
```

For a tool request:

```text
Frontend
   ↓
AI Orchestrator
   ↓
Agent
   ↓
Tool Selection
   ↓
Tool Execution
   ↓
Tool Result
   ↓
Final AI Response
```

---

## Error Handling

The backend handles common AI service failures including:

- Rate limit errors
- Quota errors
- Service unavailable errors
- Timeout errors
- Network errors
- Invalid requests
- Unexpected AI failures

The application returns controlled error responses instead of exposing internal implementation details.

---

## Development Focus

This project was developed as a hands-on engineering project to strengthen practical skills in:

- Backend development
- REST API design
- Authentication
- API security
- AI API integration
- Prompt engineering
- RAG architecture
- Vector search
- Tool calling
- AI agents
- MCP
- System design
- Reliability engineering
- Error handling
- Observability

The primary engineering focus is the backend architecture and AI integration layer.

---

## Future Improvements

Possible future improvements include:

- Persistent database for users
- Persistent conversation history
- Redis-based session storage
- Production vector database
- Streaming AI responses
- Advanced agent planning
- Background job processing
- Distributed rate limiting
- Production deployment
- Automated testing
- CI/CD pipeline
- Docker containerization

---

## Project Status

The project is currently developed as a full-stack AI backend learning and engineering project with working implementations for authentication, AI orchestration, RAG, tool calling, agents, MCP, security, and reliability features.

---

## Author

**Sri Pravallika Malla**

Full-Stack / Backend Engineer  
AI & Generative AI Engineering

---

## License

This project is intended for learning, portfolio, and demonstration purposes.
