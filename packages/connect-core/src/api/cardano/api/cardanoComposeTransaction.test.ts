import cardano from '@trezor/network-cardano/runtime';

import CardanoComposeTransaction from './cardanoComposeTransaction';
import cardanoSignTransactionFixtures from '../../../../e2e/__fixtures__/cardanoSignTransaction';
import { getCardanoProtocolParams } from '../cardanoProtocolParams';

jest.mock('@trezor/schema-utils', () => {
    const actual = jest.requireActual('@trezor/schema-utils');

    return {
        ...actual,
        Assert: jest.fn(),
    };
});

jest.mock('@trezor/network-cardano/runtime', () => ({
    __esModule: true,
    default: jest.fn(),
}));

jest.mock('../cardanoProtocolParams', () => ({
    getCardanoProtocolParams: jest.fn(),
}));

const DEFAULT_PROTOCOL_PARAMS = {
    minFeeA: '44',
    minFeeB: '155381',
    keyDeposit: '2000000',
    poolDeposit: '500000000',
    coinsPerUtxoByte: '4310',
    maxValueSize: 5000,
    maxTxSize: 16384,
};

const liveProtocolParams = { ...DEFAULT_PROTOCOL_PARAMS, keyDeposit: '3000000' };
const protocolParameters = { ...liveProtocolParams, epoch: 700 };

const payload = {
    method: 'cardanoComposeTransaction',
    account: { descriptor: 'xpub', utxo: [] },
    changeAddress: { address: 'addr1change', path: "m/1852'/1815'/0'/1/0" },
    addressParameters: { addressType: 0, path: "m/1852'/1815'/0'/1/0" },
    outputs: [{ address: 'addr1recipient', amount: '1000000', assets: [] }],
};

const coinSelection = jest.fn();

const createMethod = (params: Record<string, unknown> = {}) =>
    new CardanoComposeTransaction({ payload: { ...payload, ...params } } as any);

describe('cardanoComposeTransaction', () => {
    beforeEach(() => {
        jest.mocked(cardano).mockResolvedValue({
            coinSelection,
            trezorUtils: {},
            asCoinSelectionError: () => undefined,
            DEFAULT_PROTOCOL_PARAMS,
        } as any);
        jest.mocked(getCardanoProtocolParams).mockReturnValue(liveProtocolParams);
        coinSelection.mockReturnValue({
            type: 'nonfinal',
            fee: '170000',
            totalSpent: '4170000',
            deposit: '3000000',
            withdrawal: '0',
        });
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('composes with the given protocol params for every fee level', async () => {
        const result = await createMethod({
            feeLevels: [{ feePerUnit: '44' }, {}],
            protocolParameters,
        }).run();

        expect(getCardanoProtocolParams).toHaveBeenCalledTimes(1);
        expect(getCardanoProtocolParams).toHaveBeenCalledWith(
            protocolParameters,
            DEFAULT_PROTOCOL_PARAMS,
        );
        expect(coinSelection).toHaveBeenCalledTimes(2);
        expect(coinSelection).toHaveBeenNthCalledWith(1, expect.anything(), {
            feeParams: { a: '44' },
            protocolParams: liveProtocolParams,
        });
        expect(coinSelection).toHaveBeenNthCalledWith(2, expect.anything(), {
            feeParams: undefined,
            protocolParams: liveProtocolParams,
        });
        expect(result).toEqual([
            expect.objectContaining({ type: 'nonfinal', deposit: '3000000', feePerByte: '44' }),
            expect.objectContaining({ type: 'nonfinal', deposit: '3000000', feePerByte: '0' }),
        ]);
    });

    it('composes with the defaults without protocol params', async () => {
        await createMethod().run();

        expect(getCardanoProtocolParams).toHaveBeenCalledWith(undefined, DEFAULT_PROTOCOL_PARAMS);
    });

    describe('Conway stake certificates', () => {
        const STAKING_PATH = "m/1852'/1815'/0'/2/0";
        // Account 0 of the "all all ... all" mnemonic, used by the Connect e2e fixtures.
        const accountPayload = {
            account: {
                descriptor:
                    'd507c8f866691bd96e131334c355188b1a1d0b2fa0ab11545075aab332d77d9eb19657ad13ee581b56b0f8d744d66ca356b93d42fe176b3de007d53e9c4c4e7a',
                utxo: [
                    {
                        address:
                            'addr1qxq0nckg3ekgzuqg7w5p9mvgnd9ym28qh5grlph8xd2z92sj922xhxkn6twlq2wn4q50q352annk3903tj00h45mgfmsl3s9zt',
                        txid: '3b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b7',
                        vout: 0,
                        amount: '10000000',
                        blockHeight: 1,
                        confirmations: 1,
                        path: "m/1852'/1815'/0'/0/0",
                        cardanoSpecific: { unit: 'lovelace' },
                    },
                ],
            },
            changeAddress: {
                address:
                    'addr1qyfjwtgvl6ku8kz426fu9pdhrh9sn58y40desm0zu55hfxqj922xhxkn6twlq2wn4q50q352annk3903tj00h45mgfmsceducf',
                path: "m/1852'/1815'/0'/1/0",
            },
            addressParameters: {
                addressType: 0,
                path: "m/1852'/1815'/0'/1/0",
                stakingPath: STAKING_PATH,
            },
            outputs: [],
        };
        const withdrawal = {
            stakeAddress: 'stake1uyfz49rtntfa9h0s98f6s28sg69weemgjhc4e8hm66d5yacalmqha',
            amount: '1000',
        };

        beforeEach(() => {
            const actualCardano = jest.requireActual<{ default: typeof cardano }>(
                '@trezor/network-cardano/runtime',
            );
            jest.mocked(cardano).mockImplementation(actualCardano.default);
            jest.mocked(getCardanoProtocolParams).mockReturnValue(DEFAULT_PROTOCOL_PARAMS);
            // getTtl derives the TTL from the current time; this timestamp makes it 10, the TTL
            // of the e2e fixtures.
            jest.spyOn(Date.prototype, 'getTime').mockReturnValue(1591559101000);
        });

        afterEach(() => {
            jest.restoreAllMocks();
        });

        // The e2e fixtures sign these composed transactions on the device, so the composed body
        // has to stay equal to their unsignedTx.
        const getSignFixtureParams = (description: string) => {
            const fixture = cardanoSignTransactionFixtures.tests.find(
                test => test.description === description,
            );
            if (!fixture) throw new Error(`Missing e2e fixture ${description}`);

            return fixture.params;
        };

        it('composes a stake registration with the deposit', async () => {
            const [result] = await createMethod({
                ...accountPayload,
                certificates: [
                    { type: 7, path: STAKING_PATH, deposit: '2000000' },
                    {
                        type: 2,
                        path: STAKING_PATH,
                        pool: 'f61c42cbf7c8c53af3f520508212ad3e72f674f957fe23ff0acb4973',
                    },
                    { type: 9, path: STAKING_PATH, dRep: { type: 2 } },
                ],
            }).run();

            if (result?.type !== 'final') {
                throw new Error(`Expected a final plan, got ${JSON.stringify(result)}`);
            }
            const signParams = getSignFixtureParams(
                'signComposedStakeRegistrationConwayAndDelegations',
            );
            expect(result.deposit).toBe('2000000');
            expect(Number(result.totalSpent)).toBe(Number(result.fee) + 2000000);
            expect(result.ttl).toBe(10);
            expect(result.fee).toBe(signParams.fee);
            expect(result.inputs).toEqual(signParams.inputs);
            expect(result.outputs).toEqual(signParams.outputs);
            expect(result.unsignedTx).toEqual({ ...signParams.unsignedTx, size: 472 });
        });

        it('composes a stake deregistration with the refund', async () => {
            const [result] = await createMethod({
                ...accountPayload,
                certificates: [{ type: 8, path: STAKING_PATH, deposit: '2000000' }],
                withdrawals: [withdrawal],
            }).run();

            if (result?.type !== 'final') {
                throw new Error(`Expected a final plan, got ${JSON.stringify(result)}`);
            }
            const signParams = getSignFixtureParams(
                'signComposedStakeDeregistrationConwayAndWithdrawal',
            );
            expect(result.deposit).toBe('-2000000');
            expect(result.totalSpent).toBe(result.fee);
            expect(result.ttl).toBe(10);
            expect(result.fee).toBe(signParams.fee);
            expect(result.inputs).toEqual(signParams.inputs);
            expect(result.outputs).toEqual(signParams.outputs);
            expect(result.unsignedTx).toEqual({ ...signParams.unsignedTx, size: 408 });
        });

        it('compares the registration deposit with keyDeposit of the given protocol params', async () => {
            const actualProtocolParams = jest.requireActual<{
                getCardanoProtocolParams: typeof getCardanoProtocolParams;
            }>('../cardanoProtocolParams');
            jest.mocked(getCardanoProtocolParams).mockImplementation(
                actualProtocolParams.getCardanoProtocolParams,
            );
            // The drift from the compiled-in defaults is reported by a console warning.
            jest.spyOn(console, 'warn').mockImplementation(() => {});
            const createRegistration = (deposit: string) =>
                createMethod({
                    ...accountPayload,
                    protocolParameters: {
                        ...DEFAULT_PROTOCOL_PARAMS,
                        keyDeposit: '3000000',
                        epoch: 700,
                    },
                    certificates: [{ type: 7, path: STAKING_PATH, deposit }],
                });

            const [result] = await createRegistration('3000000').run();

            expect(result).toMatchObject({ type: 'final', deposit: '3000000' });
            await expect(createRegistration('2000000').run()).rejects.toThrow(
                'deposit of STAKE_REGISTRATION_CONWAY must equal keyDeposit 3000000',
            );
        });
    });
});
