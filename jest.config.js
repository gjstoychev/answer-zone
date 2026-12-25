/** @type {import('jest').Config} */
export default {
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/src'],
  transform: {
    // The app's tsconfig is set up for Vite (bundler resolution, no emit), so
    // ts-jest gets its own settings. Type checking stays with `tsc -b`.
    '^.+\\.tsx?$': [
      'ts-jest',
      {
        tsconfig: {
          jsx: 'react-jsx',
          module: 'commonjs',
          moduleResolution: 'node10',
          esModuleInterop: true,
          isolatedModules: true,
          target: 'ES2020',
        },
      },
    ],
  },
  // Report every app source file, also those no test loads; question data and
  // the entry point are not unit tested.
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.test.{ts,tsx}',
    '!src/data/**',
    '!src/main.tsx',
    '!src/vite-env.d.ts',
  ],
  // Jest cannot load CSS: stub out the components' style imports.
  moduleNameMapper: {
    '\\.css$': '<rootDir>/test/styleStub.cjs',
  },
}
