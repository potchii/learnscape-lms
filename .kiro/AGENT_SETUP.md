# Agent & Hook Setup Guide

## Overview

This workspace is configured with specialized AI agents and automated hooks to enhance development workflow, code quality, security, and testing.

## Specialized Agents

### 🧪 Test Engineer
**Purpose**: Comprehensive testing strategy and TDD implementation
**Capabilities**:
- Test-driven development (TDD) workflows
- Unit, integration, and E2E test creation
- Test coverage analysis (minimum 80% target)
- Performance and load testing
- Test fixture and mock data management

### 🔒 Security Auditor
**Purpose**: Security assessment and vulnerability management
**Capabilities**:
- Security audits and vulnerability assessments
- Input validation and sanitization
- Authentication and authorization review
- Data protection and encryption
- Security monitoring and incident response
- Compliance verification (GDPR, OWASP)

### ⚡ Performance Optimizer
**Purpose**: Application performance and scalability optimization
**Capabilities**:
- Performance profiling and bottleneck identification
- Frontend optimization (React, bundle size, lazy loading)
- Backend optimization (Node.js, database queries, caching)
- Resource utilization analysis
- Real User Monitoring (RUM) setup
- Performance budgets and SLA establishment

### 🏗️ System Architect
**Purpose**: Expert system architect for designing scalable, maintainable software systems
**Capabilities**:
- System design and architecture diagrams
- Technology selection and evaluation
- Database schema and API design
- Scalability planning and fault tolerance
- Architecture decision records (ADRs)
- Security architecture and monitoring strategies

### 👁️ Code Reviewer
**Purpose**: Expert code reviewer specializing in security, performance, and maintainability
**Capabilities**:
- Comprehensive security analysis and vulnerability detection
- Performance review and algorithmic complexity analysis
- Code quality assessment and maintainability evaluation
- Architecture compliance verification
- Constructive feedback with actionable recommendations
- Automated code review integration

### 🔍 Debug Detective
**Purpose**: Expert debugging specialist for investigating complex bugs and root cause analysis
**Capabilities**:
- Systematic debugging methodology and problem isolation
- Log analysis and correlation across distributed systems
- Performance profiling and memory leak detection
- Race condition and concurrency issue investigation
- Error classification and automated recovery systems
- Distributed tracing and observability implementation

### 🚀 DevOps Specialist
**Purpose**: Expert DevOps engineer for CI/CD, infrastructure automation, and cloud deployments
**Capabilities**:
- Infrastructure as Code (Terraform, CloudFormation)
- CI/CD pipeline design and implementation
- Containerization and Kubernetes orchestration
- Blue-green and canary deployment strategies
- Monitoring, alerting, and disaster recovery
- Security scanning and compliance automation

### 📚 Documentation Writer
**Purpose**: Expert technical writer for comprehensive documentation and user guides
**Capabilities**:
- API documentation with interactive examples
- User guides and tutorials with clear step-by-step instructions
- Technical specifications and architecture documentation
- Troubleshooting guides and FAQ creation
- Documentation strategy and information architecture
- Multi-audience documentation planning

## Automated Hooks

### Code Quality Hooks

1. **Auto Format Code** (`auto-format-code`)
   - Triggers: On save of TS/JS/JSON files
   - Action: Runs Prettier to format code
   - Pattern: `**/*.{ts,tsx,js,jsx,json}`

2. **Lint on Save** (`lint-on-save`)
   - Triggers: On save of TS/JS files
   - Action: Runs ESLint with auto-fix
   - Pattern: `**/*.{ts,tsx,js,jsx}`

3. **TypeScript Type Check** (`type-check-on-save`)
   - Triggers: On save of TS files
   - Action: Runs TypeScript compiler check
   - Pattern: `**/*.{ts,tsx}`

### Testing Hooks

4. **Test Related Files** (`test-related-files`)
   - Triggers: On save of source files
   - Action: Runs tests for modified files
   - Pattern: `src/**/*.{ts,tsx}`

5. **Component Test Reminder** (`component-test-reminder`)
   - Triggers: On save of React components
   - Action: Prompts test-engineer agent to review test coverage
   - Pattern: `**/components/**/*.tsx`, `**/pages/**/*.tsx`

### Security Hooks

6. **Security Scan Dependencies** (`security-scan-deps`)
   - Triggers: On save of package files
   - Action: Prompts security-auditor agent to review dependencies
   - Pattern: `package.json`, `package-lock.json`, `yarn.lock`

7. **Validate Environment Changes** (`validate-env-changes`)
   - Triggers: On save of environment files
   - Action: Security review of configuration changes
   - Pattern: `.env*`, `docker-compose.yml`, `Dockerfile`

### Database Hooks

8. **Database Migration Review** (`migration-review`)
   - Triggers: On creation of migration files
   - Action: Comprehensive migration review for safety and performance
   - Pattern: `**/migrations/**/*.{sql,ts,js}`

### Documentation Hooks

9. **Update API Documentation** (`update-docs-on-api-change`)
   - Triggers: On save of API files
   - Action: Reminds to update API documentation
   - Pattern: `**/routes/**/*.ts`, `**/api/**/*.ts`

10. **README Update Reminder** (`readme-update-reminder`)
    - Triggers: On save of core application files
    - Action: Reminds to update README
    - Pattern: `package.json`, `src/main.ts`, `src/index.ts`

## Usage

### Invoking Agents Manually

You can invoke specialized agents in your prompts:

```
"Use the test-engineer agent to create comprehensive tests for the UserService"
"Use the security-auditor agent to review this authentication implementation"
"Use the performance-optimizer agent to analyze this database query"
"Use the architect agent to design a scalable microservices architecture"
"Use the code-reviewer agent to review this pull request for security and performance"
"Use the debug-detective agent to investigate this memory leak issue"
"Use the devops-specialist agent to set up CI/CD pipeline for this project"
"Use the documentation-writer agent to create API documentation for these endpoints"
```

### Managing Hooks

**View Hooks**: Open the Agent Hooks panel in the Kiro sidebar

**Enable/Disable Hooks**: Toggle hooks on/off in the Agent Hooks UI

**Edit Hooks**: Modify hook files in `.kiro/hooks/` directory

**Create New Hooks**: Use the "Open Kiro Hook UI" command from the command palette

## Global Setup

To use these agents across all workspaces:

1. **Agent Files**: Already copied to `~/.kiro/agents/`
2. **Hook Templates**: Copy `.kiro/hooks/hookfile-watchers.json` to new workspaces
3. **Steering Rules**: Copy `.kiro/steering/` files to maintain consistency

## Best Practices

### When to Use Each Agent

**Test Engineer**:
- Before implementing new features (TDD approach)
- When test coverage drops below 80%
- For performance and load testing
- When refactoring critical business logic

**Security Auditor**:
- Before deploying to production
- When adding new dependencies
- After implementing authentication/authorization
- When handling sensitive user data
- During security incident response

**Performance Optimizer**:
- When page load times exceed 3 seconds
- Before scaling to handle more users
- When database queries are slow
- After adding new features that impact performance
- During capacity planning

**System Architect**:
- When designing new systems or major features
- During technology selection and evaluation
- For scalability planning and system design
- When creating architecture documentation
- During system refactoring or modernization

**Code Reviewer**:
- Before merging pull requests
- During code quality audits
- When implementing critical business logic
- For security-sensitive code changes
- During team code review sessions

**Debug Detective**:
- When facing complex, hard-to-reproduce bugs
- For performance issues and memory leaks
- During production incident investigation
- When debugging distributed system issues
- For root cause analysis of system failures

**DevOps Specialist**:
- When setting up new deployment pipelines
- For infrastructure automation and scaling
- During containerization and orchestration setup
- When implementing monitoring and alerting
- For disaster recovery planning

**Documentation Writer**:
- When creating or updating API documentation
- For user guide and tutorial creation
- During onboarding documentation updates
- When documenting complex system architectures
- For troubleshooting guide development

### Hook Configuration Tips

1. **Disable Noisy Hooks**: If a hook triggers too frequently, disable it temporarily
2. **Customize Patterns**: Adjust file patterns to match your project structure
3. **Command Hooks**: Ensure commands work in your environment (Windows/Mac/Linux)
4. **Agent Prompts**: Customize agent prompts to match your workflow

## Troubleshooting

### Hooks Not Triggering

1. Check if hooks are enabled in the Agent Hooks panel
2. Verify file patterns match your file structure
3. Check hook logs in the Kiro output panel

### Commands Failing

1. Ensure required tools are installed (Prettier, ESLint, etc.)
2. Check command syntax for your OS (Windows CMD vs PowerShell vs Bash)
3. Verify file paths are correct

### Agent Responses

1. Agents work best with specific, detailed prompts
2. Provide context about the codebase and requirements
3. Share relevant code snippets or file contents

## Configuration Files

- **Hooks**: `.kiro/hooks/hookfile-watchers.json`
- **Agents**: `.kiro/agents/*.md`
- **Steering**: `.kiro/steering/*.md`

## Next Steps

1. ✅ Agents are set up and ready to use
2. ✅ Hooks are configured and active
3. ✅ Global agent files are copied
4. 📝 Customize hook prompts to match your workflow
5. 🧪 Test hooks by editing files that match patterns
6. 🔄 Copy configuration to other workspaces as needed

## Support

For issues or questions:
- Check the Kiro documentation
- Review hook logs in the output panel
- Adjust hook configurations as needed
- Disable problematic hooks temporarily

---

**Remember**: These agents and hooks are here to enhance your workflow, not slow you down. Customize them to match your needs and disable any that don't add value to your specific project.
