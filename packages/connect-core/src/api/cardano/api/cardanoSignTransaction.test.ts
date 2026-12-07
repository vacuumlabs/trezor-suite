import type { CardanoCertificate } from '@trezor/connect-common';
import { PROTOCOL_MAGICS } from '@trezor/connect-common/src/constants/cardano';
import { MessagesSchema as PROTO } from '@trezor/protobuf';

import CardanoSignTransaction from './cardanoSignTransaction';

const STAKING_PATH = "m/1852'/1815'/0'/2/0";

const createMethod = (certificates: CardanoCertificate[]) =>
    new CardanoSignTransaction({
        payload: {
            method: 'cardanoSignTransaction',
            signingMode: PROTO.CardanoTxSigningMode.ORDINARY_TRANSACTION,
            inputs: [
                {
                    path: "m/1852'/1815'/0'/0/0",
                    prev_hash: '3b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b7',
                    prev_index: 0,
                },
            ],
            outputs: [
                {
                    address: 'Ae2tdPwUPEZCanmBz5g2GEwFqKTKpNJcGYPKfDxoNeKZ8bRHr8366kseiK2',
                    amount: '3003112',
                },
            ],
            fee: '42',
            ttl: '10',
            certificates,
            protocolMagic: PROTOCOL_MAGICS.mainnet,
            networkId: 1,
        },
    } as any);

describe('CardanoSignTransaction stake certificates', () => {
    it.each([
        PROTO.CardanoCertificateType.STAKE_REGISTRATION,
        PROTO.CardanoCertificateType.STAKE_DEREGISTRATION,
    ])('rejects legacy certificate type %s', type => {
        expect(() => createMethod([{ type, path: STAKING_PATH }])).toThrow(
            expect.objectContaining({
                code: 'Method_InvalidParameter',
                message: expect.stringContaining('STAKE_REGISTRATION_CONWAY (7)'),
            }),
        );
    });
});
