import type { BidError, BuyNowError } from '@shared/events';
import type { AuctionSnapshot, BidDto, Result, WinnerDto } from '@shared/types';

export type BidFailure = BidError | 'timeout' | 'offline';
export type BuyNowFailure = BuyNowError | 'timeout' | 'offline';
export type BidOutcome = Result<BidDto, BidFailure>;
export type BuyNowOutcome = Result<WinnerDto, BuyNowFailure>;

export type LivePhase = 'loading' | 'not_found' | 'error' | 'ready';

export interface LiveState {
  phase: LivePhase;
  auction: AuctionSnapshot | null;
  clockOffsetMs: number;
  connected: boolean;
  extendedAt: number | null;
  sessionExpired: boolean;
}
