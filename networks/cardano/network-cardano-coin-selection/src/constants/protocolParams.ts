import type { ProtocolParams } from '../types/types';

/**
 * Cardano mainnet protocol parameters as of epoch 656 (September 2026). Used as a fallback when
 * the caller does not provide live values; live values must be preferred whenever available
 * because these change through on-chain governance.
 *
 * Kept free of Cardano Serialization Lib imports, so callers can read the defaults without
 * loading it.
 */
export const DEFAULT_PROTOCOL_PARAMS: ProtocolParams = {
    minFeeA: '44',
    minFeeB: '155381',
    keyDeposit: '2000000',
    poolDeposit: '500000000',
    coinsPerUtxoByte: '4310',
    maxValueSize: 5000,
    maxTxSize: 16384,
};
