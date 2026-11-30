import { createBrowserRouter, redirect } from 'react-router-dom';

import { AppLayout, NotFound } from '@/components';
import { AuctionPage, AuctionsListPage, CreateAuctionPage, LivePage } from '@/features';

export const router = createBrowserRouter([
  { path: '/auctions/:id/live', element: <LivePage /> },
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, loader: () => redirect('/auctions') },
      { path: 'auctions', element: <AuctionsListPage /> },
      { path: 'auctions/new', element: <CreateAuctionPage /> },
      { path: 'auctions/:id', element: <AuctionPage /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
