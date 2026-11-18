// Parity cases use largest-first selection only; random-improve is not deterministic.
import type {
    CoinSelectionError,
    trezorUtils,
} from '@trezor/network-cardano-coin-selection/runtime';
import type * as types from '@trezor/network-cardano-coin-selection/types';

const BASE_ADDRESS =
    'addr1q84sh2j72ux0l03fxndjnhctdg7hcppsaejafsa84vh7lwgmcs5wgus8qt4atk45lvt4xfxpjtwfhdmvchdf2m3u3hlsd5tq5r';
const RECIPIENT =
    'addr1z90z7zqwhya6mpk5q929ur897g3pp9kkgalpreny8y304r2dcrtx0sf3dluyu4erzr3xtmdnzvcyfzekkuteu2xagx0qeva0pr';
const ACCOUNT_XPUB =
    'd507c8f866691bd96e131334c355188b1a1d0b2fa0ab11545075aab332d77d9eb19657ad13ee581b56b0f8d744d66ca356b93d42fe176b3de007d53e9c4c4e7a';
const STAKE_ADDRESS = 'stake1uya87zwnmax0v6nnn8ptqkl6ydx4522kpsc3l3wmf3yswygwx45el';
const POOL = 'f61c42cbf7c8c53af3f520508212ad3e72f674f957fe23ff0acb4973';
const POLICY_A = '95a427e384527065f2f8946f5e86320d0117839a5e98ea2c0b55fb00';
const POLICY_B = 'd894897411707efa755a76deb66d26dfd50593f2e70863e1661e98a0';
const TOKEN_B = `${POLICY_B}746f6b656e`;
const TTL = 150_000_000;

const toHex = (value: number, length: number) => value.toString(16).padStart(length, '0');

const buildUtxos = (count: number): types.Utxo[] =>
    Array.from({ length: count }, (_, index) => {
        const amount: types.Asset[] = [
            { unit: 'lovelace', quantity: String(1_500_000 + index * 731_000) },
        ];
        if (index % 5 === 0) {
            amount.push({ unit: `${POLICY_A}${toHex(index, 4)}`, quantity: String(10 + index) });
        }
        if (index % 7 === 0) {
            amount.push({ unit: TOKEN_B, quantity: String(1_000 * (index + 1)) });
        }

        return {
            address: BASE_ADDRESS,
            txHash: toHex(index + 1, 8).repeat(8),
            outputIndex: index % 3,
            amount,
        };
    });

const baseParams = {
    utxos: buildUtxos(50),
    changeAddress: BASE_ADDRESS,
    certificates: [],
    withdrawals: [],
    accountPubKey: ACCOUNT_XPUB,
    ttl: TTL,
} satisfies Partial<types.CoinSelectionParams>;

export type ParityCase = {
    params: types.CoinSelectionParams;
    options: types.Options;
    expected: {
        fee: string;
        totalSpent: string;
        hash: string;
        size: number;
        serializedTxHash: string;
    };
};

export const witnesses: Parameters<typeof trezorUtils.signTransaction>[1] = [
    {
        type: 1,
        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
        signature:
            '9d0abbf8a4b5e7f6c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8',
    },
];

export const parityCases = {
    delegationWithTokensAndWithdrawal: {
        params: {
            ...baseParams,
            outputs: [
                {
                    address: RECIPIENT,
                    amount: '3000000',
                    assets: [{ unit: TOKEN_B, quantity: '1500' }],
                },
            ],
            certificates: [
                { type: 7, deposit: '2000000' },
                { type: 2, pool: POOL },
                { type: 9, dRep: { type: 2 } },
            ],
            withdrawals: [{ stakeAddress: STAKE_ADDRESS, amount: '1234567' }],
        },
        options: {},
        expected: {
            fee: '189173',
            totalSpent: '5189173',
            hash: 'c0a5f2aa79fbe6ab73640bb9c86908ab4084815a8f5e96abbac59790f07455f2',
            size: 764,
            serializedTxHash: '5d1b820c4c5f6826766149fbf7c044c18c1ed96229a2834e4f6417fd891ad1a3',
        },
    },
    conwayRegistrationWithDelegation: {
        params: {
            ...baseParams,
            outputs: [{ address: RECIPIENT, amount: '3000000', assets: [] }],
            certificates: [
                { type: 7, deposit: '2000000' },
                { type: 2, pool: POOL },
                { type: 9, dRep: { type: 2 } },
            ],
        },
        options: {},
        expected: {
            fee: '181209',
            totalSpent: '5181209',
            hash: 'e050d29bc95fe562b64cdec9059d7d65eb0e12f9b3e7c541141295a9657a86d6',
            size: 583,
            serializedTxHash: '83d6ed4265c1a67c54ec34d3495b6d9ea559ef889b411f2b538763f44638e6d1',
        },
    },
    conwayDeregistrationWithWithdrawal: {
        params: {
            ...baseParams,
            outputs: [],
            certificates: [{ type: 8, deposit: '2000000' }],
            withdrawals: [{ stakeAddress: STAKE_ADDRESS, amount: '1234567' }],
        },
        options: {},
        expected: {
            fee: '180065',
            totalSpent: '180065',
            hash: 'f6511463b36d1646b7e7e6ef3d26b747e4b6963d8ccab4634d5b9239ec69b1f8',
            size: 557,
            serializedTxHash: '38a57984dfc18c78c94ada0effc3de6a880211a9a432ba89a9b3d1cef60efcdd',
        },
    },
    plainSend: {
        params: {
            ...baseParams,
            outputs: [{ address: RECIPIENT, amount: '12345678', assets: [] }],
        },
        options: { forceLargestFirstSelection: true },
        expected: {
            fee: '170429',
            totalSpent: '12516107',
            hash: '8873131e7e46331e2bef32ec4f8ebd3edde1635c02d95f684705b9be4ff8ff56',
            size: 338,
            serializedTxHash: '19be2111ac264e482b8395a42afc1bf36560bd613152d5eb790852a69a4ef3cd',
        },
    },
    sendMax: {
        params: {
            ...baseParams,
            outputs: [{ address: RECIPIENT, amount: undefined, assets: [], setMax: true }],
        },
        options: {},
        expected: {
            fee: '251609',
            totalSpent: '968979430',
            hash: '4dfac9e046d8481866b1fbec22fb83819b64df64ad9a8491ee7e4810ce182bb5',
            size: 2183,
            serializedTxHash: '6da4f1422969629ea4306dce5818da30db8220f41a830cab68888d283a233170',
        },
    },
} satisfies Record<string, ParityCase>;

const BYRON_RECIPIENT = 'Ae2tdPwUPEZFRbyhz3cpfC2CumGzNkFBN2L42rcUc2yjQpEkxDbkPodpMAi';
const plainSendParams = parityCases.plainSend.params;

export type SmokeScenario = {
    name: string;
    params: types.CoinSelectionParams;
    options?: types.Options;
} & (
    { expectedResultType: 'final' | 'nonfinal' } | { expectedErrorCode: CoinSelectionError['code'] }
);

// Code paths the parity cases do not reach; no expected output.
export const smokeScenarios: SmokeScenario[] = [
    {
        name: 'random-improve selection',
        expectedResultType: 'final',
        params: {
            ...plainSendParams,
            outputs: [{ address: RECIPIENT, amount: '12345678', assets: [] }],
        },
    },
    {
        name: 'Byron recipient',
        expectedResultType: 'final',
        params: {
            ...plainSendParams,
            outputs: [{ address: BYRON_RECIPIENT, amount: '12345678', assets: [] }],
        },
        options: { forceLargestFirstSelection: true },
    },
    {
        name: 'draft without recipient address',
        expectedResultType: 'nonfinal',
        params: {
            ...plainSendParams,
            outputs: [{ address: undefined, amount: '12345678', assets: [], setMax: false }],
        },
    },
    {
        name: 'send max of a token',
        expectedResultType: 'final',
        params: {
            ...plainSendParams,
            outputs: [
                {
                    address: RECIPIENT,
                    amount: undefined,
                    assets: [{ unit: TOKEN_B, quantity: '0' }],
                    setMax: true,
                },
            ],
        },
    },
    {
        name: 'output below minimum ADA',
        params: { ...plainSendParams, outputs: [{ address: RECIPIENT, amount: '1', assets: [] }] },
        options: { forceLargestFirstSelection: true },
        expectedErrorCode: 'UTXO_VALUE_TOO_SMALL',
    },
    {
        name: 'change split across many tokens',
        expectedResultType: 'final',
        params: {
            ...plainSendParams,
            utxos: Array.from({ length: 3 }, (_, utxoIndex) => ({
                address: BASE_ADDRESS,
                txHash: toHex(utxoIndex + 9, 8).repeat(8),
                outputIndex: 0,
                amount: [
                    { unit: 'lovelace', quantity: '900000000' },
                    ...Array.from({ length: 60 }, (_, tokenIndex) => ({
                        unit: `${POLICY_A}${toHex(tokenIndex + 1000 * utxoIndex, 4)}`,
                        quantity: '5',
                    })),
                ],
            })),
            outputs: [{ address: RECIPIENT, amount: '2000000', assets: [] }],
        },
        options: { forceLargestFirstSelection: true },
    },
    {
        name: 'deregistration with key-hash, script-hash and no-confidence DRep',
        expectedResultType: 'final',
        params: {
            ...plainSendParams,
            certificates: [
                { type: 8, deposit: '2000000' },
                { type: 9, dRep: { type: 0, keyHash: POOL } },
                { type: 9, dRep: { type: 1, scriptHash: POOL } },
                { type: 9, dRep: { type: 3 } },
            ],
            outputs: [{ address: RECIPIENT, amount: '2000000', assets: [] }],
        },
    },
    {
        name: 'insufficient balance',
        params: {
            ...plainSendParams,
            outputs: [{ address: RECIPIENT, amount: '999999999999', assets: [] }],
        },
        expectedErrorCode: 'UTXO_BALANCE_INSUFFICIENT',
    },
    {
        name: 'custom fee coefficient',
        expectedResultType: 'final',
        params: {
            ...plainSendParams,
            outputs: [{ address: RECIPIENT, amount: '2000000', assets: [] }],
        },
        options: { feeParams: { a: '50' } },
    },
];
