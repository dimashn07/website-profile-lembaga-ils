import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import Sejarah from '@/app/tentang-kami/sejarah/page';
import StrukturOrganisasi from '@/app/tentang-kami/strukturorganisasi/page';
import VisiMisi from '@/app/tentang-kami/visimisi/page';
import Kerjasama from '@/app/pelaksana/kerjasama/page';
import SebaranWilayah from '@/app/pelaksana/sebaran-wilayah/page';
import Dashboard from '@/app/page';
import ErrorPage from '@/app/error/page';
import { describe} from 'node:test';

jest.mock('next/navigation');

const components = [
  { id: 'TC-01', Component: Sejarah, name: 'Sejarah' },
  { id: 'TC-02', Component: StrukturOrganisasi, name: 'StrukturOrganisasi' },
  { id: 'TC-03', Component: VisiMisi, name: 'VisiMisi' },
  { id: 'TC-04', Component: Kerjasama, name: 'Kerjasama' },
  { id: 'TC-05', Component: SebaranWilayah, name: 'SebaranWilayah' },
  { id: 'TC-06', Component: Dashboard, name: 'Dashboard' },
  { id: 'TC-07', Component: ErrorPage, name: 'ErrorPage' },
];

describe('Beranda, Tentang Kami, Pelaksana', () => {
  components.forEach(({ id, Component, name }) => {
    it(`${id} - should render ${name} component correctly`, () => {
      const { asFragment } = render(<Component />);
      expect(asFragment()).toMatchSnapshot();
    });
  });
});
