module.exports = {
  testEnvironment: 'jsdom',

  testEnvironmentOptions: {
    customExportConditions: ['node', 'node-addons'],
  },

  setupFiles: [
    '<rootDir>/src/tests/polyfills.cjs',
  ],

  setupFilesAfterEnv: [
    '<rootDir>/src/tests/setup.js',
  ],

  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest',
  },

  extensionsToTreatAsEsm: ['.jsx'],

  testMatch: [
    '<rootDir>/src/tests/**/*.test.js',
    '<rootDir>/src/tests/**/*.test.jsx',
  ],

  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/tests/**',
    '!src/main.jsx',
  ],

  coverageDirectory: 'coverage',

  coverageProvider: 'v8',

  coverageReporters: [
    'text',
    'html',
    'lcov',
  ],

  coverageThreshold: {
    global: {
      branches: 90,
      functions: 90,
      lines: 90,
      statements: 90,
    },
  },

  clearMocks: true,
  restoreMocks: true,
}