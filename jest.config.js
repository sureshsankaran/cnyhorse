module.exports = {
  preset: 'react-native',
  testMatch: ['<rootDir>/tests/**/*.e2e.ts', '<rootDir>/tests/**/*.e2e.tsx', '<rootDir>/**/*.test.ts'],
  setupFilesAfterEnv: ['<rootDir>/tests/setup.ts'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  transformIgnorePatterns: [
    'node_modules/(?!(react-native|@react-native|react-native-safe-area-context)/)',
  ],
};
