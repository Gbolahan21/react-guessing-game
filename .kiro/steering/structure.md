# Project Structure

This workspace is currently empty. Update this file as the project structure develops.

## General Organization Principles
- Keep related files together in logical directories
- Separate source code from configuration and documentation
- Use clear, descriptive folder and file names
- Maintain a clean root directory

## Common Directory Patterns
Update based on your chosen technology stack:

### Web Applications
```
src/           # Source code
  components/  # Reusable components
  pages/       # Page components
  utils/       # Utility functions
  types/       # Type definitions
public/        # Static assets
tests/         # Test files
docs/          # Documentation
```

### Backend Services
```
src/           # Source code
  controllers/ # Request handlers
  models/      # Data models
  services/    # Business logic
  middleware/  # Middleware functions
  config/      # Configuration files
tests/         # Test files
migrations/    # Database migrations
```

### General Purpose
```
src/           # Source code
lib/           # Library code
bin/           # Executable scripts
docs/          # Documentation
tests/         # Test files
examples/      # Usage examples
```

## File Naming Conventions
- Use kebab-case for directories: `user-management/`
- Use camelCase or kebab-case for files consistently
- Use descriptive names that indicate purpose
- Group related files with common prefixes when appropriate

## Configuration Files
- Keep configuration files in the root or a dedicated `config/` directory
- Use environment-specific config files when needed
- Document required environment variables