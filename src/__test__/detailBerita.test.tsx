import { render, screen, waitFor } from '@testing-library/react';
import BlogDetailPage from '@/app/berita/lihat/page';
import '@testing-library/jest-dom';
import { useSearchParams } from 'next/navigation';
import { getDoc, getDocs, query, where, doc, collection } from 'firebase/firestore';
import { db } from '@/app/firebaseConfig';

// Mock the necessary modules
jest.mock('next/navigation', () => ({
  useSearchParams: jest.fn(),
}));

jest.mock('firebase/firestore', () => ({
  getFirestore: jest.fn(),
  doc: jest.fn(),
  getDoc: jest.fn(),
  query: jest.fn(),
  where: jest.fn(),
  getDocs: jest.fn(),
  collection: jest.fn(),
}));

describe('BlogDetailPage', () => {
  const mockId = 'testId';
  const mockPost = {
    id: mockId,
    title: 'Test Title',
    content: 'Test Content',
    contentImage: 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQA5p3XPqe2v8SGZodo3nK6fTW_ORGztIUhEnlHiMVdSA5Wdukby6xyV47HfLsOn4eVUvMET63cgDNmADA',
    tags: ['test', 'blog'],
    category: 'TestCategory',
    city: 'TestCity',
    publishedDate: '2024-07-25',
    coverImage: 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQA5p3XPqe2v8SGZodo3nK6fTW_ORGztIUhEnlHiMVdSA5Wdukby6xyV47HfLsOn4eVUvMET63cgDNmADA',
  };

  beforeEach(() => {
    (useSearchParams as jest.Mock).mockReturnValue({
      get: jest.fn().mockReturnValue(mockId),
    });

    (doc as jest.Mock).mockReturnValue({});
    (getDoc as jest.Mock).mockResolvedValue({
      exists: jest.fn().mockReturnValue(true),
      data: jest.fn().mockReturnValue(mockPost),
    });
    (query as jest.Mock).mockReturnValue({});
    (getDocs as jest.Mock).mockResolvedValue({
      docs: [
        {
          id: 'relatedPost1',
          data: jest.fn().mockReturnValue(mockPost),
        },
        {
          id: 'relatedPost2',
          data: jest.fn().mockReturnValue(mockPost),
        },
      ],
    });
    (collection as jest.Mock).mockReturnValue({});
  });

  test('renders the blog detail page with post data', async () => {
    render(<BlogDetailPage />);

    await waitFor(() => {
      expect(screen.getByText(mockPost.content)).toBeInTheDocument();
    });
  });

  test('renders popular tags and cities', async () => {
    render(<BlogDetailPage />);

    await waitFor(() => {
      expect(screen.getByText('Tag Populer')).toBeInTheDocument();
      expect(screen.getByText('Wilayah Populer')).toBeInTheDocument();
    });
  });
});
