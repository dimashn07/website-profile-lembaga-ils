import type { Config } from 'jest'
import nextJest from 'next/jest.js'
 
const createJestConfig = nextJest({
  // Provide the path to your Next.js app to load next.config.js and .env files in your test environment
  dir: './',
})
 
// Add any custom config to be passed to Jest
const config: Config = {
  modulePaths: ['<rootDir>/src'],
  collectCoverage: true,
  coverageProvider: 'v8',
  testEnvironment: 'jsdom',
  collectCoverageFrom: [
    '**/*.{js,tsx}',
    '!**/*.d.ts',
    '!**/node_modules/**',
    '!**/coverage/**',
    '!**/*.type.ts',
    '!<rootDir>/.next/**',
    '!<rootDir>/*.config.js',
    '!<rootDir>/lib/**',
    '!<rootDir>/src/components/Admin/**',
    '!<rootDir>/src/components/Berita/**',
    '!<rootDir>/src/components/CakupanKerja/**',
    '!<rootDir>/src/components/Common/**',
    '!<rootDir>/src/components/Footer/**',
    '!<rootDir>/src/components/Kerjasama/**',
    '!<rootDir>/src/components/Kontribusi/**',
    '!<rootDir>/src/components/LayananForm/**',
    '!<rootDir>/src/components/LayananIkon/**',
    '!<rootDir>/src/components/LayananUtils/**',
    '!<rootDir>/src/components/Program/**',
    '!<rootDir>/src/components/ScrollToTop/**',
    '!<rootDir>/src/components/SebaranWilayah/**',
    '!<rootDir>/src/components/SosialMedia/**',
    '!<rootDir>/src/components/VideoProfil/**',
    '!<rootDir>/src/controller/**',
    '!<rootDir>/pages/**',
    '!<rootDir>/src/app/firebaseConfig.tsx',
    '!<rootDir>/src/app/layout.tsx',
    '!<rootDir>/src/app/providers.tsx',
    '!<rootDir>/src/app/sessionProvider.tsx',
    '!<rootDir>/src/app/forgot-password/**',
    '!<rootDir>/src/app/login/**',
    '!<rootDir>/src/app/signup/**',
    //'!<rootDir>/src/app/berita/**',
    '!<rootDir>/src/app/berita/eliminasi-tb/**',
    '!<rootDir>/src/app/berita/layanan-kesehatan-publik/**',
    '!<rootDir>/src/app/berita/umkm/**',
    '!<rootDir>/src/app/berita/page.tsx',
    '!<rootDir>/src/app/admin/**',
    //'!<rootDir>/src/components/Header/**',
  ],
  moduleNameMapper: {
    '^lib/api$': '<rootDir>/src/__mocks__/lib/api.ts',
    '^/useRouter$': '<rootDir>/src/__mocks__/useRouter.ts',
  },
  // Add more setup options before each test is run
  //setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
};
 
// createJestConfig is exported this way to ensure that next/jest can load the Next.js config which is async
export default createJestConfig(config)