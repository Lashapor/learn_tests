# Learn Tests - Multi-Language Testing Structure

This project is designed for learning testing concepts across multiple programming languages. Each language has its own folder with a consistent structure.

## Current Structure

```
learn_tests/
├── ts/                          # TypeScript learning
│   ├── functions/
│   │   ├── math/                # Mathematical functions
│   │   │   ├── sum.ts
│   │   │   ├── multiply.ts
│   │   │   └── __tests__/
│   │   │       ├── sum.test.ts
│   │   │       └── multiply.test.ts
│   │   ├── utils/               # Utility functions
│   │   │   ├── helpers.ts
│   │   │   └── __tests__/
│   │   │       └── helpers.test.ts
│   │   └── algorithms/          # Algorithm implementations
│   │       ├── sorting.ts
│   │       └── __tests__/
│   │           └── sorting.test.ts
│   ├── package.json
│   ├── jest.config.js
│   └── tsconfig.json
└── README.md                    # This file
```

## Future Structure (Planned)

```
learn_tests/
├── ts/                          # TypeScript (Current)
├── python/                      # Python learning
│   ├── functions/
│   │   ├── math/
│   │   ├── utils/
│   │   └── algorithms/
│   ├── requirements.txt
│   ├── pytest.ini
│   └── pyproject.toml
├── js/                          # JavaScript learning
│   ├── functions/
│   │   ├── math/
│   │   ├── utils/
│   │   └── algorithms/
│   ├── package.json
│   └── jest.config.js
└── README.md
```

## TypeScript Setup

### Prerequisites
- Node.js (v16 or higher)
- npm

### Installation
```bash
cd ts/
npm install
```

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Project Structure Benefits

1. **Language Isolation**: Each language has its own complete setup
2. **Consistent Organization**: Same pattern across all languages
3. **Scalable**: Easy to add new languages (Go, Rust, etc.)
4. **Independent**: Each language can be developed/tested separately
5. **Learning Focus**: Clear separation by functionality (math, utils, algorithms)

### Function Categories

- **math/**: Basic mathematical operations (sum, multiply, divide)
- **utils/**: Helper functions (capitalize, reverse, formatting)
- **algorithms/**: Algorithm implementations (sorting, searching)

### Testing Philosophy

Each function category has comprehensive tests covering:
- Happy path scenarios
- Edge cases (empty inputs, single elements)
- Error conditions
- Boundary values
- Type safety (TypeScript)

## Adding New Languages

When adding a new language (e.g., Python):

1. Create new folder: `python/`
2. Set up language-specific testing framework
3. Follow the same folder structure
4. Update this README with new language details

## Learning Goals

- Understand testing fundamentals
- Practice TDD (Test-Driven Development)
- Compare testing approaches across languages
- Learn best practices for test organization
- Master different testing frameworks
