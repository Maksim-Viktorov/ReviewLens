module.exports = {
    transform: {'^.+\\.ts?$': 'ts-jest'},
    testEnvironment: 'node',
    testRegex: '/tests/.*\\.(test|spec)?\\.(ts|tsx)$',
    moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
    preset: 'ts-jest', // Use ts-jest to transform TypeScript files
    testEnvironment: 'node', // If you're running tests in a Node environment
    moduleNameMapper: {
      '^@src/(.*)$': '<rootDir>/src/$1',  // This tells Jest to resolve @src to the src folder
    },
    moduleFileExtensions: ['js', 'ts'], // Add .ts to supported extensions
  };