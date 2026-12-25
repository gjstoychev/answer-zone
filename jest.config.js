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
  // Jest cannot load CSS: stub out the components' style imports.
  moduleNameMapper: {
    '\\.css$': '<rootDir>/test/styleStub.cjs',
  },
}
