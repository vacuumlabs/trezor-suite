import * as CardanoWasm from '@emurgo/cardano-serialization-lib-nodejs';

import { DEFAULT_PROTOCOL_PARAMS } from '../constants/protocolParams';
import type { Options, ProtocolParams } from '../types/types';

export { DEFAULT_PROTOCOL_PARAMS };

export const getProtocolParams = (options?: Options): ProtocolParams => {
    const protocolParams = options?.protocolParams ?? DEFAULT_PROTOCOL_PARAMS;

    return {
        ...protocolParams,
        minFeeA: options?.feeParams?.a ?? protocolParams.minFeeA,
    };
};

export const getDataCost = (protocolParams: ProtocolParams): CardanoWasm.DataCost =>
    CardanoWasm.DataCost.new_coins_per_byte(
        CardanoWasm.BigNum.from_str(protocolParams.coinsPerUtxoByte),
    );
