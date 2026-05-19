// __mocks__/firebaseConfig.ts
import { jest } from '@jest/globals';

// Mock untuk Firestore
const collection = jest.fn().mockReturnValue({
  onSnapshot: jest.fn((callback) => {
    callback({
      forEach: jest.fn((cb) => {
        cb({
          id: 'mockId',
          data: () => ({ link: 'https://mock-link.com' })
        });
      })
    });
    return jest.fn(); // unsubscribe function
  })
});

// Mock untuk Firestore, Auth, dan Storage
export const getFirestore = jest.fn(() => ({
  collection
}));

export const getAuth = jest.fn(() => ({}));
export const getStorage = jest.fn(() => ({}));

// Mock untuk Firebase app
export const getApp = jest.fn();
export const getApps = jest.fn(() => []);
export const initializeApp = jest.fn();
