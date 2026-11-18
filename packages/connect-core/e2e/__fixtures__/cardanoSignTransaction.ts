import { NETWORK_IDS, PROTOCOL_MAGICS } from '@trezor/connect-common/src/constants/cardano';
import { MessagesSchema } from '@trezor/protobuf';

const {
    CardanoAddressType,
    CardanoCVoteRegistrationFormat,
    CardanoCertificateType,
    CardanoDRepType,
    CardanoTxOutputSerializationFormat,
    CardanoTxSigningMode,
} = MessagesSchema;

// vectors from https://github.com/trezor/trezor-firmware/tree/main/python/trezorlib/tests/device_tests/test_msg_cardano_sign_transaction.py

const SAMPLE_INPUTS = {
    byron_input: {
        path: "m/44'/1815'/0'/0/1",
        prev_hash: '1af8fa0b754ff99253d983894e63a2b09cbb56c833ba18c3384210163f63dcfc',
        prev_index: 0,
    },
    shelley_input: {
        path: "m/1852'/1815'/0'/0/0",
        prev_hash: '3b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b7',
        prev_index: 0,
    },
    shelley_input_2: {
        path: "m/1852'/1815'/0'/0/1",
        prev_hash: '991af8fa0b754ff99253d983894e63a2b09cbb56c833ba18c3384210163f63dc',
        prev_index: 0,
    },
    external_input: {
        path: undefined,
        prev_hash: '3b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b7',
        prev_index: 0,
    },
    plutus_input: {
        path: "m/1852'/1815'/0'/0/0",
        prev_hash: '1af8fa0b754ff99253d983894e63a2b09cbb56c833ba18c3384210163f63dcfc',
        prev_index: 0,
    },
};

const SAMPLE_OUTPUTS = {
    simple_byron_output: {
        format: CardanoTxOutputSerializationFormat.ARRAY_LEGACY,
        address: 'Ae2tdPwUPEZCanmBz5g2GEwFqKTKpNJcGYPKfDxoNeKZ8bRHr8366kseiK2',
        amount: '3003112',
    },
    byron_change_output: {
        format: CardanoTxOutputSerializationFormat.ARRAY_LEGACY,
        addressParameters: {
            addressType: CardanoAddressType.BYRON,
            path: "m/44'/1815'/0'/0/1",
        },
        amount: '1000000',
    },
    simple_shelley_output: {
        format: CardanoTxOutputSerializationFormat.ARRAY_LEGACY,
        address:
            'addr1q84sh2j72ux0l03fxndjnhctdg7hcppsaejafsa84vh7lwgmcs5wgus8qt4atk45lvt4xfxpjtwfhdmvchdf2m3u3hlsd5tq5r',
        amount: '1',
    },
    base_address_with_script_output: {
        format: CardanoTxOutputSerializationFormat.ARRAY_LEGACY,
        address:
            'addr1z90z7zqwhya6mpk5q929ur897g3pp9kkgalpreny8y304r2dcrtx0sf3dluyu4erzr3xtmdnzvcyfzekkuteu2xagx0qeva0pr',
        amount: '7120787',
    },
    base_address_change_output: {
        format: CardanoTxOutputSerializationFormat.ARRAY_LEGACY,
        addressParameters: {
            addressType: CardanoAddressType.BASE,
            path: "m/1852'/1815'/0'/0/0",
            stakingPath: "m/1852'/1815'/0'/2/0",
        },
        amount: '7120787',
    },
    base_address_change_output_numbers: {
        format: CardanoTxOutputSerializationFormat.ARRAY_LEGACY,
        addressParameters: {
            addressType: CardanoAddressType.BASE,
            path: [0x80000000 + 1852, 0x80000000 + 1815, 0x80000000, 0, 0],
            stakingPath: [0x80000000 + 1852, 0x80000000 + 1815, 0x80000000, 2, 0],
        },
        amount: '7120787',
    },
    staking_key_hash_output: {
        format: CardanoTxOutputSerializationFormat.ARRAY_LEGACY,
        addressParameters: {
            addressType: CardanoAddressType.BASE,
            path: "m/1852'/1815'/0'/0/0",
            stakingKeyHash: '32c728d3861e164cab28cb8f006448139c8f1740ffb8e7aa9e5232dc',
        },
        amount: '7120787',
    },
    pointer_address_output: {
        format: CardanoTxOutputSerializationFormat.ARRAY_LEGACY,
        addressParameters: {
            addressType: CardanoAddressType.POINTER,
            path: "m/1852'/1815'/0'/0/0",
            certificatePointer: {
                blockIndex: 1,
                txIndex: 2,
                certificateIndex: 3,
            },
        },
        amount: '7120787',
    },
    enterprise_address_output: {
        format: CardanoTxOutputSerializationFormat.ARRAY_LEGACY,
        addressParameters: {
            addressType: CardanoAddressType.ENTERPRISE,
            path: "m/1852'/1815'/0'/0/0",
        },
        amount: '7120787',
    },
    testnet_output: {
        format: CardanoTxOutputSerializationFormat.ARRAY_LEGACY,
        address: '2657WMsDfac7BteXkJq5Jzdog4h47fPbkwUM49isuWbYAr2cFRHa3rURP236h9PBe',
        amount: '3003112',
    },
    shelley_testnet_output: {
        format: CardanoTxOutputSerializationFormat.ARRAY_LEGACY,
        address: 'addr_test1vr9s8py7y68e3x66sscs0wkhlg5ssfrfs65084jrlrqcfqqtmut0e',
        amount: '1',
    },
    token_output: {
        format: CardanoTxOutputSerializationFormat.ARRAY_LEGACY,
        address:
            'addr1q84sh2j72ux0l03fxndjnhctdg7hcppsaejafsa84vh7lwgmcs5wgus8qt4atk45lvt4xfxpjtwfhdmvchdf2m3u3hlsd5tq5r',
        amount: '2000000',
        tokenBundle: [
            {
                policyId: '95a292ffee938be03e9bae5657982a74e9014eb4960108c9e23a5b39',
                tokenAmounts: [
                    {
                        assetNameBytes: '74652474436f696e',
                        amount: '7878754',
                    },
                ],
            },
            {
                policyId: '96a292ffee938be03e9bae5657982a74e9014eb4960108c9e23a5b39',
                tokenAmounts: [
                    {
                        assetNameBytes: '74652474436f696e',
                        amount: '7878754',
                    },
                    {
                        assetNameBytes: '75652474436f696e',
                        amount: '1234',
                    },
                ],
            },
        ],
    },
    output_common_with_ledger: {
        format: CardanoTxOutputSerializationFormat.ARRAY_LEGACY,
        address:
            'addr1q84sh2j72ux0l03fxndjnhctdg7hcppsaejafsa84vh7lwgmcs5wgus8qt4atk45lvt4xfxpjtwfhdmvchdf2m3u3hlsd5tq5r',
        amount: '2000000',
        tokenBundle: [
            {
                policyId: '0d63e8d2c5a00cbcffbdf9112487c443466e1ea7d8c834df5ac5c425',
                tokenAmounts: [
                    {
                        assetNameBytes: '74657374436f696e',
                        amount: '7878754',
                    },
                ],
            },
        ],
    },
    output_with_datum_hash: {
        format: CardanoTxOutputSerializationFormat.ARRAY_LEGACY,
        address: 'addr1w9rhu54nz94k9l5v6d9rzfs47h7dv7xffcwkekuxcx3evnqpvuxu0',
        amount: '1',
        datumHash: '3b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b7',
    },
    output_with_datum_hash_and_base_address_paramaters: {
        format: CardanoTxOutputSerializationFormat.ARRAY_LEGACY,
        addressParameters: {
            addressType: CardanoAddressType.BASE,
            path: "m/1852'/1815'/0'/0/0",
            stakingPath: "m/1852'/1815'/0'/2/0",
        },
        amount: '7120787',
        datumHash: '3b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b7',
    },
    output_with_babbage_data: {
        format: CardanoTxOutputSerializationFormat.MAP_BABBAGE,
        address: 'addr1w9rhu54nz94k9l5v6d9rzfs47h7dv7xffcwkekuxcx3evnqpvuxu0',
        amount: '1',
        inlineDatum: 'b7',
        referenceScript:
            '3b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0',
    },
    output_with_long_babbage_data_and_change_address: {
        format: CardanoTxOutputSerializationFormat.MAP_BABBAGE,
        addressParameters: {
            addressType: CardanoAddressType.BASE,
            path: "m/1852'/1815'/0'/0/0",
            stakingPath: "m/1852'/1815'/0'/2/0",
        },
        amount: '1',
        inlineDatum:
            '3b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b7',
        referenceScript:
            '3b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b7b3',
    },
    babbage_output_common_with_ledger: {
        format: CardanoTxOutputSerializationFormat.MAP_BABBAGE,
        address:
            'addr1q84sh2j72ux0l03fxndjnhctdg7hcppsaejafsa84vh7lwgmcs5wgus8qt4atk45lvt4xfxpjtwfhdmvchdf2m3u3hlsd5tq5r',
        amount: '1',
        inlineDatum:
            '3b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b7',
        referenceScript:
            '3b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b73b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b7b3',
    },
};

const SAMPLE_CERTIFICATES = {
    stake_registration_conway: {
        type: CardanoCertificateType.STAKE_REGISTRATION_CONWAY,
        path: "m/1852'/1815'/0'/2/0",
        deposit: '2000000',
    },
    stake_registration_conway_script: {
        type: CardanoCertificateType.STAKE_REGISTRATION_CONWAY,
        scriptHash: '29fb5fd4aa8cadd6705acc8263cee0fc62edca5ac38db593fec2f9fd',
        deposit: '2000000',
    },
    stake_deregistration_conway: {
        type: CardanoCertificateType.STAKE_DEREGISTRATION_CONWAY,
        path: "m/1852'/1815'/0'/2/0",
        deposit: '2000000',
    },
    stake_deregistration_conway_script: {
        type: CardanoCertificateType.STAKE_DEREGISTRATION_CONWAY,
        scriptHash: '29fb5fd4aa8cadd6705acc8263cee0fc62edca5ac38db593fec2f9fd',
        deposit: '2000000',
    },
    stake_deregistration_conway_key_hash: {
        type: CardanoCertificateType.STAKE_DEREGISTRATION_CONWAY,
        keyHash: '3a7f09d3df4cf66a7399c2b05bfa234d5a29560c311fc5db4c490711',
        deposit: '2000000',
    },
    stake_delegation: {
        type: CardanoCertificateType.STAKE_DELEGATION,
        path: "m/1852'/1815'/0'/2/0",
        pool: 'f61c42cbf7c8c53af3f520508212ad3e72f674f957fe23ff0acb4973',
    },
    stake_delegation_script: {
        type: CardanoCertificateType.STAKE_DELEGATION,
        scriptHash: '29fb5fd4aa8cadd6705acc8263cee0fc62edca5ac38db593fec2f9fd',
        pool: 'f61c42cbf7c8c53af3f520508212ad3e72f674f957fe23ff0acb4973',
    },
    stake_pool_registration: {
        type: CardanoCertificateType.STAKE_POOL_REGISTRATION,
        poolParameters: {
            poolId: 'f61c42cbf7c8c53af3f520508212ad3e72f674f957fe23ff0acb4973',
            vrfKeyHash: '198890ad6c92e80fbdab554dda02da9fb49d001bbd96181f3e07f7a6ab0d0640',
            pledge: '500000000',
            cost: '340000000',
            margin: {
                numerator: '1',
                denominator: '2',
            },
            rewardAccount: 'stake1uya87zwnmax0v6nnn8ptqkl6ydx4522kpsc3l3wmf3yswygwx45el',
            owners: [
                {
                    stakingKeyPath: "m/1852'/1815'/0'/2/0",
                    stakingKeyHash: undefined,
                },
                {
                    stakingKeyHash: '3a7f09d3df4cf66a7399c2b05bfa234d5a29560c311fc5db4c490711',
                },
            ],
            relays: [
                {
                    type: 0,
                    ipv4Address: '192.168.0.1',
                    ipv6Address: '2001:0db8:85a3:0000:0000:8a2e:0370:7334',
                    port: 1234,
                },
                {
                    type: 0,
                    ipv6Address: '2001:0db8:85a3:0000:0000:8a2e:0370:7334',
                    ipv4Address: null,
                    port: 1234,
                },
                {
                    type: 0,
                    ipv4Address: '192.168.0.1',
                    port: 1234,
                },
                {
                    type: 1,
                    hostName: 'www.test.test',
                    port: 1234,
                },
                {
                    type: 2,
                    hostName: 'www.test2.test',
                },
            ],
            metadata: {
                url: 'https://www.test.test',
                hash: '914c57c1f12bbf4a82b12d977d4f274674856a11ed4b9b95bd70f5d41c5064a6',
            },
        },
    },
    stake_pool_registration_no_metadata: {
        type: CardanoCertificateType.STAKE_POOL_REGISTRATION,
        poolParameters: {
            poolId: 'f61c42cbf7c8c53af3f520508212ad3e72f674f957fe23ff0acb4973',
            vrfKeyHash: '198890ad6c92e80fbdab554dda02da9fb49d001bbd96181f3e07f7a6ab0d0640',
            pledge: '500000000',
            cost: '340000000',
            margin: {
                numerator: '1',
                denominator: '2',
            },
            rewardAccount: 'stake1uya87zwnmax0v6nnn8ptqkl6ydx4522kpsc3l3wmf3yswygwx45el',
            owners: [
                {
                    stakingKeyPath: "m/1852'/1815'/0'/2/0",
                },
            ],
            relays: [],
            metadata: null,
        },
    },
    vote_delegation_key_hash: {
        type: CardanoCertificateType.VOTE_DELEGATION,
        path: "m/1852'/1815'/0'/2/0",
        dRep: {
            type: CardanoDRepType.KEY_HASH,
            keyHash: '3a7f09d3df4cf66a7399c2b05bfa234d5a29560c311fc5db4c490711',
        },
    },
    vote_delegation_script: {
        type: CardanoCertificateType.VOTE_DELEGATION,
        path: "m/1852'/1815'/0'/2/0",
        dRep: {
            type: CardanoDRepType.SCRIPT_HASH,
            scriptHash: '29fb5fd4aa8cadd6705acc8263cee0fc62edca5ac38db593fec2f9fd',
        },
    },
    vote_delegation_abstain: {
        type: CardanoCertificateType.VOTE_DELEGATION,
        path: "m/1852'/1815'/0'/2/0",
        dRep: {
            type: CardanoDRepType.ABSTAIN,
        },
    },
    vote_delegation_no_confidence: {
        type: CardanoCertificateType.VOTE_DELEGATION,
        path: "m/1852'/1815'/0'/2/0",
        dRep: {
            type: CardanoDRepType.NO_CONFIDENCE,
        },
    },
};

const SAMPLE_WITHDRAWALS = {
    basic: {
        path: "m/1852'/1815'/0'/2/0",
        amount: '1000',
    },
    script: {
        scriptHash: '29fb5fd4aa8cadd6705acc8263cee0fc62edca5ac38db593fec2f9fd',
        amount: '1000',
    },
    key_hash: {
        keyHash: '3a7f09d3df4cf66a7399c2b05bfa234d5a29560c311fc5db4c490711',
        amount: '1000',
    },
};

const SAMPLE_MINTS = {
    basic: [
        {
            policyId: '95a292ffee938be03e9bae5657982a74e9014eb4960108c9e23a5b39',
            tokenAmounts: [
                {
                    assetNameBytes: '74652474436f696e',
                    mintAmount: '7878754',
                },
                {
                    assetNameBytes: '75652474436f696e',
                    mintAmount: '-7878754',
                },
            ],
        },
        {
            policyId: '96a292ffee938be03e9bae5657982a74e9014eb4960108c9e23a5b39',
            tokenAmounts: [
                {
                    assetNameBytes: '74652474436f696e',
                    mintAmount: '7878754',
                },
                {
                    assetNameBytes: '75652474436f696e',
                    mintAmount: '-1234',
                },
            ],
        },
    ],
    common_with_ledger: [
        {
            policyId: '0d63e8d2c5a00cbcffbdf9112487c443466e1ea7d8c834df5ac5c425',
            tokenAmounts: [
                {
                    assetNameBytes: '74657374436f696e',
                    mintAmount: '7878754',
                },
                {
                    assetNameBytes: '75657374436f696e',
                    mintAmount: '-7878754',
                },
            ],
        },
    ],
};

const FEE = '42';
const TTL = '10';
const VALIDITY_INTERVAL_START = '47';
const SCRIPT_DATA_HASH = 'd593fd793c377ac50a3169bb8378ffc257c944da31aa8f355dfa5a4f6ff89e02';
const TOTAL_COLLATERAL = '1000';

const legacyResults = {
    minConnectVersion: {
        // older FW does support Cardano but Connect does not
        rules: ['<2.6.0', '1'],
        payload: false,
    },
    beforeConway: {
        // older FW doesn't support Conway certificates
        rules: ['<2.7.1', '1'],
        payload: false,
    },
};

const cardanoSignTransaction: TestCase = {
    method: 'cardanoSignTransaction',
    enabledCoins: ['ada'] as const,
    setup: {
        mnemonic: 'mnemonic_all',
    },
    tests: [
        {
            description: 'signMainnetNoChange',
            params: {
                inputs: [SAMPLE_INPUTS.byron_input],
                outputs: [SAMPLE_OUTPUTS.simple_byron_output],
                fee: FEE,
                ttl: TTL,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: '73e09bdebf98a9e0f17f86a2d11e0f14f4f8dae77cdf26ff1678e821f20c8db6',
                witnesses: [
                    {
                        type: 0,
                        pubKey: '89053545a6c254b0d9b1464e48d2b5fcf91d4e25c128afb1fcfc61d0843338ea',
                        signature:
                            'da07ac5246e3f20ebd1276476a4ae34a019dd4b264ffc22eea3c28cb0f1a6bb1c7764adeecf56bcb0bc6196fd1dbe080f3a7ef5b49f56980fe5b2881a4fdfa00',
                        chainCode:
                            '26308151516f3b0e02bb1638142747863c520273ce9bd3e5cd91e1d46fe2a635',
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'signMainnetChange',
            params: {
                inputs: [SAMPLE_INPUTS.byron_input],
                outputs: [SAMPLE_OUTPUTS.simple_byron_output, SAMPLE_OUTPUTS.byron_change_output],
                fee: FEE,
                ttl: TTL,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: '81b14b7e62972127eb33c0b1198de6430540ad3a98eec621a3194f2baac43a43',
                witnesses: [
                    {
                        type: 0,
                        pubKey: '89053545a6c254b0d9b1464e48d2b5fcf91d4e25c128afb1fcfc61d0843338ea',
                        signature:
                            'd909b16038c4fd772a177038242e6793be39c735430b03ee924ed18026bd28d06920b5846247945f1204276e4b759aa5ac05a4a73b49ce705ab0e5e54a3a170e',
                        chainCode:
                            '26308151516f3b0e02bb1638142747863c520273ce9bd3e5cd91e1d46fe2a635',
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'signMainnetBaseAddress',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [
                    SAMPLE_OUTPUTS.simple_shelley_output,
                    SAMPLE_OUTPUTS.base_address_change_output,
                ],
                fee: FEE,
                ttl: TTL,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: '16fe72bb198be423677577e6326f1f648ec5fc11263b072006382d8125a6edda',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            '6a78f07836dcf4a303448d2b16b217265a9226be3984a69a04dba5d04f4dbb2a47b5e1cbb345f474c0b9634a2f37b921ab26e6a65d5dfd015dacb4455fb8430a',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'signMainnetBaseHashAddress',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [
                    SAMPLE_OUTPUTS.simple_shelley_output,
                    SAMPLE_OUTPUTS.staking_key_hash_output,
                ],
                fee: FEE,
                ttl: TTL,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: 'd1610bb89bece22ed3158738bc1fbb31c6af0685053e2993361e3380f49afad9',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            '622f22d03bc9651ddc5eb2f5dc709ac4240a64d2b78c70355dd62106543c407d56e8134c4df7884ba67c8a1b5c706fc021df5c4d0ff37385c30572e73c727d00',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'signMainnetPointerAddress',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [
                    SAMPLE_OUTPUTS.simple_shelley_output,
                    SAMPLE_OUTPUTS.pointer_address_output,
                ],
                fee: FEE,
                ttl: TTL,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: '40535fa8f88515f1da008d3cdf544cf9dbf1675c3cb0adb13b74b9293f1b7096',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            'dbbf050cc13d0696b1884113613318a275e6f0f8c7cb3e7828c4f2f3c158b2622a5d65ea247f1eed758a0f6242a52060c319d6f37c8460f5d14be24456cd0b08',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'signMainnetEnterpriseAddress',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [
                    SAMPLE_OUTPUTS.simple_shelley_output,
                    SAMPLE_OUTPUTS.enterprise_address_output,
                ],
                fee: FEE,
                ttl: TTL,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: 'd3570557b197604109481a80aeb66cd2cfabc57f802ad593bacc12eb658e5d72',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            'c5996650c438c4493b2c8a94229621bb9b151b8d61d75fb868c305e917031e9a1654f35023f7dbf5d1839ab9d57b153c7f79c2666af51ecf363780397956e00a',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'signStakeRegistrationConway',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                certificates: [SAMPLE_CERTIFICATES.stake_registration_conway],
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
                tagCborSets: false,
            },
            result: {
                hash: 'e200b2c91f3493a1f3b9cfc8b6c141f70181741025e53941e9d57d22b1470c5c',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            '79a357517a08c7256b0fab1e93a92a477386f4c2d72cea7bc68527c0133c32472305f010350665d72e8017bb6c2080b5742680ce7700bbddda561c917f294a07',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'bc65be1b0b9d7531778a1317c2aa6de936963c3f9ac7d5ee9e9eda25e0c97c5e',
                        signature:
                            'dca542910d0362fc22744e7a24732343db4e013495a7d9b47562886f09af8eb56ecaa105e20a9df3e4248fdab61dd91b6fb2a3bfc15d0d9a0442671c07e1ba02',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
            legacyResults: [legacyResults.beforeConway],
        },

        {
            description: 'signStakeRegistrationConwayWith258TaggedSets',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                certificates: [SAMPLE_CERTIFICATES.stake_registration_conway],
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
                tagCborSets: true,
            },
            result: {
                hash: '5e27f8fba938603411452a8cb373462fb64305539573b7a9edc9155be5cd6473',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            '13c136487d8048ab7bbb081a324aa6b999e0b3237f956503b5446a4c409ec1062091b82e9e5459dee7ab0ba67ed874692d788872c8bbdb5ad4a3975c465fea09',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'bc65be1b0b9d7531778a1317c2aa6de936963c3f9ac7d5ee9e9eda25e0c97c5e',
                        signature:
                            'f0674db7194d8e04d7df416af8ad9dcf1b1203ca4b78f14c1e394d47418c8f7e95fd41a8f01c43eeeb39df6264359c865a41621fc1e6b540819b25c7c4df5803',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
            legacyResults: [legacyResults.beforeConway],
        },

        {
            description: 'signStakeRegistrationNoOutputs',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [],
                fee: FEE,
                ttl: TTL,
                certificates: [SAMPLE_CERTIFICATES.stake_registration_conway],
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: '94d9a6175efcbeb4902e75c80d39d465de8ea19d2a3eff349efa7690a0d02f63',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            'dbbc6e258f36773a199e1563d2763657ca9123ad52722e1e362985ccec266e40753cd08d7c4a15c58fb1e3b05a9dbb09f0c991375e69b95d3d66967b7426900c',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'bc65be1b0b9d7531778a1317c2aa6de936963c3f9ac7d5ee9e9eda25e0c97c5e',
                        signature:
                            'd0a9dce36e1ad5344b078e4b7cfd09ccb81aeff9bcb96459b13af4763e97c4f4feb5622fca4b6c1f3712c8b46ccb1a10e99067b6d19fbc7ab9e0f27fc9124a00',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
            legacyResults: [legacyResults.beforeConway],
        },

        {
            description: 'signStakeRegistrationAndDelegation',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                certificates: [
                    SAMPLE_CERTIFICATES.stake_registration_conway,
                    SAMPLE_CERTIFICATES.stake_delegation,
                ],
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: '64c7ce4442a75471e7c74172e2f949e229a8f15f4425bd0d35a509b43735880c',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            'd1503994872fd48b8259bcd08275098dc8d54d0b666badd89fca1b884b1d01414e50e00ba5489b66866fd8a73d95aa2ed74ed0e68090ac6ffdec5b9b710ed605',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'bc65be1b0b9d7531778a1317c2aa6de936963c3f9ac7d5ee9e9eda25e0c97c5e',
                        signature:
                            'dae6365f0fe57cab239bfccfaedc06975e339813660df17130821044bf1805d787af00d7ddcb33e045ed311e6b0ab0020d369c637ab3bd701f333ec34e843c0b',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
            legacyResults: [legacyResults.beforeConway],
        },

        {
            description: 'signStakeDeregistrationConway',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                certificates: [SAMPLE_CERTIFICATES.stake_deregistration_conway],
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: '564ad55097101e1ca85629cffe839f43a19bf33aa1940c99a62eb8f14392eebb',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            'a0fa6630498f57249b305824ad4d32157653820e7d651332a58af70a80364df882ee8b0471e76dd7a335eea84a18c52b12c02508779d46b193bc418c22e8a00f',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'bc65be1b0b9d7531778a1317c2aa6de936963c3f9ac7d5ee9e9eda25e0c97c5e',
                        signature:
                            '5d282fcd2685ee47f3770f84b2badf4046e8e76bfdaa26f74e292ecd16bcf89fb330b99edff13bc9c81e8c6523864f69a3ac7cde29d5a648707724c5cb48730e',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
            legacyResults: [legacyResults.beforeConway],
        },

        {
            description: 'signStakeDeregistrationAndWithdrawal',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                certificates: [SAMPLE_CERTIFICATES.stake_deregistration_conway],
                withdrawals: [SAMPLE_WITHDRAWALS.basic],
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: '445065d6dfd5416696f141a3f25ef7023ad6fe973d246523b883418d04d01d6b',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            '0a31fe29fe2bbfa78d60ac7a1e2edbfa4c33bb56589da36a339f5c652dd0bff70d49cbf1f1cff345f8dac0724c217af46df82d1b889215cc58e3d9a37755b800',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'bc65be1b0b9d7531778a1317c2aa6de936963c3f9ac7d5ee9e9eda25e0c97c5e',
                        signature:
                            'b72b84e801113ed79a66202f84cab5192f8fcb49c600384b5ddf9e9c23b5ea831ec2f85f63e5f66217090a6d38fde48710bd39edeb15860430210b41d656fc0b',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
            legacyResults: [legacyResults.beforeConway],
        },

        {
            // Body composed by the cardanoComposeTransaction coin selection (account 0, one 10 ADA
            // UTXO, ttl 10). Connect fails when the device hash differs from unsignedTx.hash.
            description: 'signComposedStakeRegistrationConwayAndDelegations',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [
                    {
                        addressParameters: {
                            addressType: CardanoAddressType.BASE,
                            path: "m/1852'/1815'/0'/1/0",
                            stakingPath: "m/1852'/1815'/0'/2/0",
                        },
                        amount: '7823675',
                    },
                ],
                fee: '176325',
                ttl: TTL,
                certificates: [
                    SAMPLE_CERTIFICATES.stake_registration_conway,
                    SAMPLE_CERTIFICATES.stake_delegation,
                    SAMPLE_CERTIFICATES.vote_delegation_abstain,
                ],
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
                tagCborSets: true,
                unsignedTx: {
                    body: 'a500d90102818258203b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b70001818258390113272d0cfeadc3d8555693c285b71dcb09d0e4abdb986de2e5297498122a946b9ad3d2ddf029d3a828f0468aece76895f15c9efbd69b42771a0077613b021a0002b0c5030a04d901028383078200581c122a946b9ad3d2ddf029d3a828f0468aece76895f15c9efbd69b42771a001e848083028200581c122a946b9ad3d2ddf029d3a828f0468aece76895f15c9efbd69b4277581cf61c42cbf7c8c53af3f520508212ad3e72f674f957fe23ff0acb497383098200581c122a946b9ad3d2ddf029d3a828f0468aece76895f15c9efbd69b42778102',
                    hash: 'cb87ae4bce07497f14bf9a8fce15001ce771d0b492899d417397c74f5485b5dd',
                },
            },
            result: {
                hash: 'cb87ae4bce07497f14bf9a8fce15001ce771d0b492899d417397c74f5485b5dd',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            '846f08f2507cc44275c47acbd6b5f8ab12453ba876249aeb56e1aaf5e1ff49e6f787f97862d5a409d0e26e7b7066d93a010a933a33bd6f34830021ace563590c',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'bc65be1b0b9d7531778a1317c2aa6de936963c3f9ac7d5ee9e9eda25e0c97c5e',
                        signature:
                            '3d250820534d4664383cb490c3982454a716c9e0392d201d124554fc856e34534d6098d6f32cd7aba8f66f5791f4427c5f8f2266a649c653a19e4c6945bf730d',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
            legacyResults: [legacyResults.beforeConway],
        },

        {
            // Body composed by the cardanoComposeTransaction coin selection (account 0, one 10 ADA
            // UTXO, ttl 10). Connect fails when the device hash differs from unsignedTx.hash.
            description: 'signComposedStakeDeregistrationConwayAndWithdrawal',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [
                    {
                        addressParameters: {
                            addressType: CardanoAddressType.BASE,
                            path: "m/1852'/1815'/0'/1/0",
                            stakingPath: "m/1852'/1815'/0'/2/0",
                        },
                        amount: '11827491',
                    },
                ],
                fee: '173509',
                ttl: TTL,
                certificates: [SAMPLE_CERTIFICATES.stake_deregistration_conway],
                withdrawals: [SAMPLE_WITHDRAWALS.basic],
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
                tagCborSets: true,
                unsignedTx: {
                    body: 'a600d90102818258203b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b70001818258390113272d0cfeadc3d8555693c285b71dcb09d0e4abdb986de2e5297498122a946b9ad3d2ddf029d3a828f0468aece76895f15c9efbd69b42771a00b47923021a0002a5c5030a04d901028183088200581c122a946b9ad3d2ddf029d3a828f0468aece76895f15c9efbd69b42771a001e848005a1581de1122a946b9ad3d2ddf029d3a828f0468aece76895f15c9efbd69b42771903e8',
                    hash: 'f3754c35841ebbf89ed8f12c0a8cc60f89464bb8d14e510d103d00729f10a44f',
                },
            },
            result: {
                hash: 'f3754c35841ebbf89ed8f12c0a8cc60f89464bb8d14e510d103d00729f10a44f',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            'fb083261a67d1d40994044f0a7e3eae24b38346c20a6904c3ccb6d0bdbaad06d85d9e54c13dab03b360b8104e8859d36deed6ad8e55cb3f852a451091b56340b',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'bc65be1b0b9d7531778a1317c2aa6de936963c3f9ac7d5ee9e9eda25e0c97c5e',
                        signature:
                            '4a96bed62782834ac8e9755db044574252d02daa362cd2874739b56af85ef23e3bb3ebdfa6da1f8e7df0031948d8e79f08ce1badff28ba60dc935d3c26e13502',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
            legacyResults: [legacyResults.beforeConway],
        },

        {
            description: 'signMetadata',
            skip: ['>2.3.6'],
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                metadata:
                    'a200a11864a118c843aa00ff01a119012c590100aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: false,
        },

        {
            description: 'signAuxiliaryData with blob instead of hash',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                auxiliaryData: {
                    blob: 'a200a11864a118c843aa00ff01a119012c590100aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
                },
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: false,
        },

        {
            description: 'signAuxiliaryData',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                auxiliaryData: {
                    hash: 'ea4c91860dd5ec5449f8f985d227946ff39086b17f10b5afb93d12ee87050b6a',
                },
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: '1875f1d59a53f1cb4c43949867d72bcfd857fa3b64feb88f41b78ddaa1a21cbf',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            'b2015772a91043aeb04b98111744a098afdade0db5e30206538d7f2814965a5800d45240137f4d0dc81845a71e67cda38beaf816a520d73c4decbf7cbf0f6d08',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'signCVoteRegistrationWithPath',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                auxiliaryData: {
                    cVoteRegistrationParameters: {
                        votePublicKey:
                            '1af8fa0b754ff99253d983894e63a2b09cbb56c833ba18c3384210163f63dcfc',
                        stakingPath: "m/1852'/1815'/0'/2/0",
                        paymentAddressParameters: {
                            addressType: CardanoAddressType.REWARD,
                            path: "m/1852'/1815'/0'/2/0",
                        },
                        nonce: '22634813',
                    },
                },
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: '7ab0767e0142e1d53b534f5bad053273709ad5ca4037aef20f205fffd44a8463',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            'bab6bd91c481ee822258e2a7d31a33bfc40ddbfb09147f19f07de690eeae431d2349752f9f77c58df25a68310f7a15f56d12fab5acd20c5ccaded6c263f8240c',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: {
                    type: 1,
                    auxiliaryDataHash:
                        'b712ad07750007ba68d7558abeeab103b36a09133062ba9fa6611953085d9137',
                    cVoteRegistrationSignature:
                        'ed3335aead65c665ceee21f2549c0ef4c9137b94c13fa642bea4a2c24e44e7f1ee06b47e14151efcf8d5569a404260c01f277b3ba516b5826a15c8ba2c97f70c',
                },
            },
        },

        {
            description: 'signCVoteRegistrationWithStakingPath',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                auxiliaryData: {
                    cVoteRegistrationParameters: {
                        votePublicKey:
                            '1af8fa0b754ff99253d983894e63a2b09cbb56c833ba18c3384210163f63dcfc',
                        stakingPath: "m/1852'/1815'/0'/2/0",
                        paymentAddressParameters: {
                            addressType: CardanoAddressType.REWARD,
                            stakingPath: "m/1852'/1815'/0'/2/0",
                        },
                        nonce: '22634813',
                    },
                },
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: '7ab0767e0142e1d53b534f5bad053273709ad5ca4037aef20f205fffd44a8463',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            'bab6bd91c481ee822258e2a7d31a33bfc40ddbfb09147f19f07de690eeae431d2349752f9f77c58df25a68310f7a15f56d12fab5acd20c5ccaded6c263f8240c',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: {
                    type: 1,
                    auxiliaryDataHash:
                        'b712ad07750007ba68d7558abeeab103b36a09133062ba9fa6611953085d9137',
                    cVoteRegistrationSignature:
                        'ed3335aead65c665ceee21f2549c0ef4c9137b94c13fa642bea4a2c24e44e7f1ee06b47e14151efcf8d5569a404260c01f277b3ba516b5826a15c8ba2c97f70c',
                },
            },
        },

        {
            description: 'signTransactionWithCIP36RegistrationAndVotingPurposeNotSpecified',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                auxiliaryData: {
                    cVoteRegistrationParameters: {
                        stakingPath: "m/1852'/1815'/0'/2/0",
                        paymentAddressParameters: {
                            addressType: CardanoAddressType.BASE,
                            path: "m/1852'/1815'/0'/0/0",
                            stakingPath: "m/1852'/1815'/0'/2/0",
                        },
                        nonce: '22634813',
                        format: CardanoCVoteRegistrationFormat.CIP36,
                        delegations: [
                            {
                                votePublicKey:
                                    '1af8fa0b754ff99253d983894e63a2b09cbb56c833ba18c3384210163f63dcfc',
                                weight: 1,
                            },
                            {
                                votePublicKey:
                                    '2af8fa0b754ff99253d983894e63a2b09cbb56c833ba18c3384210163f63dcfc',
                                weight: 2,
                            },
                        ],
                    },
                },
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: '15e4e382d913a743776b93d730fee3ca39bfa3ee203801205333bc9aad249612',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            'c984c65a5d6ee16c9cdd9fd332a5f64907f25438ef2d1e6d625bdd5c76d15acdf3e5700338b6b5c0ca30d25dd604e1b33ab5ee3459ff8ce3ca5a11e774a18605',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: {
                    type: 1,
                    auxiliaryDataHash:
                        '9d4c00f5b5b67760931fd7ed9850ff8e14dcdf957685191ab4bc755c52f0ed56',
                    cVoteRegistrationSignature:
                        '2671b8e668ffce235647ac89deda6cc222e7b31a3d44606c2723fcf711b29f9af1e30b0c6b4f87ba37ddf9f6adf0226c39c09e655255890644a3dc4e64c3a001',
                },
            },
        },

        {
            description: 'signTransactionWithCIP36RegistrationAndOtherVotingPurpose',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                auxiliaryData: {
                    cVoteRegistrationParameters: {
                        stakingPath: "m/1852'/1815'/0'/2/0",
                        paymentAddressParameters: {
                            addressType: CardanoAddressType.BASE,
                            path: "m/1852'/1815'/0'/0/0",
                            stakingPath: "m/1852'/1815'/0'/2/0",
                        },
                        nonce: '22634813',
                        format: CardanoCVoteRegistrationFormat.CIP36,
                        delegations: [
                            {
                                votePublicKey:
                                    '1af8fa0b754ff99253d983894e63a2b09cbb56c833ba18c3384210163f63dcfc',
                                weight: 1,
                            },
                        ],
                        votingPurpose: 1,
                    },
                },
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: '98357cec961c4c2bfef747bb204a06945ab55077166ec4367b644882136b8b39',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            '9ac45a56c7002a8bca2121b9f0bae52a7201336b7528495c22d49b845b514d93a70ca1571e8a4dd418fbf4c260018c264843e54fbd2a8c6486e8f00f93cd5103',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: {
                    type: 1,
                    auxiliaryDataHash:
                        '28b7ffa6800833bdfe5421739eaa21d4a49cde1d84e762b147001169f7c0a385',
                    cVoteRegistrationSignature:
                        'ebc00c615f988c6fc2e132d4419a719f04bbec56fe2569a00746a9e9b0d6e5bdd0809515cb2522c773c991c5ae39834403654d36b37e70b14897c0e98c8c0a0c',
                },
            },
        },

        {
            description: 'signTransactionWithCIP36RegistrationAndExternalPaymentAddress',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                auxiliaryData: {
                    cVoteRegistrationParameters: {
                        stakingPath: "m/1852'/1815'/0'/2/0",
                        nonce: '22634813',
                        format: CardanoCVoteRegistrationFormat.CIP36,
                        delegations: [
                            {
                                votePublicKey:
                                    '1af8fa0b754ff99253d983894e63a2b09cbb56c833ba18c3384210163f63dcfc',
                                weight: 1,
                            },
                        ],
                        paymentAddress:
                            'addr1q84sh2j72ux0l03fxndjnhctdg7hcppsaejafsa84vh7lwgmcs5wgus8qt4atk45lvt4xfxpjtwfhdmvchdf2m3u3hlsd5tq5r',
                    },
                },
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: 'a5c5506777fb62aa98e6c45f1c85ab9ddf706a1f199e777c43f2288a6b4fdcab',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            '98e68184bc090fe95c461bd8d26b462861d382dbfce051bc9cb04a7d51c2ba293960e19ac9099c6d10912c89a3102fcd958c31e87eb9e142136b6411ab55f107',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: {
                    type: 1,
                    auxiliaryDataHash:
                        '3830a90f2c5dc23ddd478cefcb8642f0b36afa77769239146d9cba83ed196e41',
                    cVoteRegistrationSignature:
                        'ba05ac525e5dcc74e5a6cdbb7fb111d8e21163d79fe76777a5b730fe93512f09415f6f7b4904b12c6f12fe33b6c553d9889beb024299fa1256a0d3e98c8ff203',
                },
            },
        },

        {
            description: 'signOutputWithDatumHash',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.output_with_datum_hash],
                fee: FEE,
                ttl: TTL,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: '8ea2765f1e46d84f02d8b25a5f0cf445aaeaadcab913e17e59388a4f898ca812',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            'ccc4e3c2adbf63561881212c8dffd42a02850460256da9b393aaed2cbd131fbb2798a92a2adf59c31d22e1e33c3dad011d91e09aa2d5b15ba64fa995bf241900',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'signScriptDataHash',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                scriptDataHash: SCRIPT_DATA_HASH,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: '8606e5b69b5c40bd359d7bad6ed6f77810b8e8acba6cbca298c13f92b11178d4',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            'c8676cf593554f347e2d6a5ffc6a1371638156eaaddb3e7f94ae9a7488a6adb01c3660d8aff1da08e01c4899615158e69c5c797841ef7747740ab56d3b452f0c',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'signTestnet',
            params: {
                inputs: [SAMPLE_INPUTS.byron_input],
                outputs: [
                    SAMPLE_OUTPUTS.testnet_output,
                    SAMPLE_OUTPUTS.shelley_testnet_output,
                    SAMPLE_OUTPUTS.byron_change_output,
                ],
                fee: FEE,
                ttl: TTL,
                protocolMagic: 42,
                networkId: NETWORK_IDS.testnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: '47cf79f20c6c62edb4162b3b232a57afc1bd0b57c7fd8389555276408a004776',
                witnesses: [
                    {
                        type: 0,
                        pubKey: '89053545a6c254b0d9b1464e48d2b5fcf91d4e25c128afb1fcfc61d0843338ea',
                        signature:
                            'cc11adf81cb3c3b75a438325f8577666f5cbb4d5d6b73fa6dbbcf5ab36897df34eecacdb54c3bc3ce7fc594ebb2c7aa4db4700f4290facad9b611a035af8710a',
                        chainCode:
                            '26308151516f3b0e02bb1638142747863c520273ce9bd3e5cd91e1d46fe2a635',
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'signStakePoolRegistration',
            params: {
                inputs: [SAMPLE_INPUTS.external_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                certificates: [SAMPLE_CERTIFICATES.stake_pool_registration],
                signingMode: CardanoTxSigningMode.POOL_REGISTRATION_AS_OWNER,
            },
            result: {
                hash: 'e3b9a5657bf62609465a930c8359d774c73944973cfc5a104a0f0ed1e1e8db21',
                witnesses: [
                    {
                        type: 1,
                        pubKey: 'bc65be1b0b9d7531778a1317c2aa6de936963c3f9ac7d5ee9e9eda25e0c97c5e',
                        signature:
                            '06305b52f76d2d2da6925c02036a9a28456976009f8c6432513f273110d09ea26db79c696cec322b010e5cbb7d90a6b473b157e65df846a1487062569a5f5a04',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'signStakePoolRegistrationNoMetadata',
            params: {
                inputs: [SAMPLE_INPUTS.external_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                certificates: [SAMPLE_CERTIFICATES.stake_pool_registration_no_metadata],
                signingMode: CardanoTxSigningMode.POOL_REGISTRATION_AS_OWNER,
            },
            result: {
                hash: '504f9214142996e0b7e315103b25d88a4afa3d01dd5be22376921b52b01483c3',
                witnesses: [
                    {
                        type: 1,
                        pubKey: 'bc65be1b0b9d7531778a1317c2aa6de936963c3f9ac7d5ee9e9eda25e0c97c5e',
                        signature:
                            'aa2099208399fcc27c18d7ef0c7e873f9e22f0935b7e912cddd34b33b8cafd541a878dc01c042ce490e4c9bad3c62c2f59acaa009d336c9ff875c5f153d34900',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'signVoteDelegationKeyHash',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                certificates: [SAMPLE_CERTIFICATES.vote_delegation_key_hash],
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: '154e0164e1d06e11a569054309b02a2926c5af1de7832473120a96465713bdc5',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            '2bd248ab6172b1757bd28573a36839a08e189d032a34f0ecaafa421b31c76af2f1f48ecb9c12c4a225d52873f7390938ab442842c55f1196f6213e4e971e6903',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'bc65be1b0b9d7531778a1317c2aa6de936963c3f9ac7d5ee9e9eda25e0c97c5e',
                        signature:
                            '4b4f43f599eb55b2a9489c6696d6d0812fd02bba1d0d4b2d68b2db8f1641e6cfdcfc1bc602428543a37abd981e0e3ba28516c2617396ec7675b361e3eb0bde0e',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
            legacyResults: [legacyResults.beforeConway],
        },

        {
            description: 'signVoteDelegationScript',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                certificates: [SAMPLE_CERTIFICATES.vote_delegation_script],
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: 'fccf753e4f96e20c880e5ea933041ed33509ec6c0dc1aee8b25a1fe3d562b7aa',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            'bde0242fee0de5b862d2f02847d789ebe10e8f82bf15837370f115c89c1b413f1b0fa5a470210127af92059c4d3ebff297d39e93143667d3823476f12f0f6f07',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'bc65be1b0b9d7531778a1317c2aa6de936963c3f9ac7d5ee9e9eda25e0c97c5e',
                        signature:
                            'cd8a2fca634c1aa2c88609042de7e4fce232bf233b1271612b5edc7b806e11ff44e6b6b15feb5b6e76b7e16a8d703e7653d860c00981edf6fe3b1e4cbeaba406',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
            legacyResults: [legacyResults.beforeConway],
        },

        {
            description: 'signVoteDelegationAbstain',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                certificates: [SAMPLE_CERTIFICATES.vote_delegation_abstain],
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: '01d0f76fadc899087c5352befac56cbfdc2e868ac715fbfe00230bab3f7fa751',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            '52c57d9c0e06fc9883285db4eec1a1504e27726dc5afce943d6f54df22188f05c3eeee06d052375eceb55df83c314237b3718f07fccef6198bda8c20d794b102',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'bc65be1b0b9d7531778a1317c2aa6de936963c3f9ac7d5ee9e9eda25e0c97c5e',
                        signature:
                            '6de4940ff99738aaf3659ffeb8e4f6f01ff88ddb65c24028d75a847ca684d07af000e32eaa4c915c8031f6d928b2bcbe8c6f57e389299d3eafe213bd0ab1190c',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
            legacyResults: [legacyResults.beforeConway],
        },

        {
            description: 'signVoteDelegationNoConfidence',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                certificates: [SAMPLE_CERTIFICATES.vote_delegation_no_confidence],
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: '567e9bd00787190f1ab51879dcf834002b76007130c526b2e4d1bf9a996f5ad0',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            '20e3f9ecc3a1b97cbda08cf610b2e72b45d0e0916af2be2ad472d4c8d2be4b13818497818961c8d27379754f0057b00fa286bce0d59f177f24eeee4e2b24940f',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'bc65be1b0b9d7531778a1317c2aa6de936963c3f9ac7d5ee9e9eda25e0c97c5e',
                        signature:
                            '898fb2cef0c4b954f22c4218fc9a188a5da340ddb5c6d5bba01c67520bbf537f5743814b6d40dd7f299ece7e39d7efb16a1cb597e8d421649a9483f631371703',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
            legacyResults: [legacyResults.beforeConway],
        },

        {
            description: 'signMaryWithValidityIntervalStart',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                validityIntervalStart: VALIDITY_INTERVAL_START,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: 'ab331c5a1b098763e20cd85aecb65e2364ceb4b35db56e1fb3c36c8d508c9cec',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            '476b84a2d93c0b1f3f9cc29248ad1e7c11ccd7e2dd69b33e753cb12f52fe57630a1dcc75284a2d863fbbe47df29c0662b62f0498519b77e797b115095095f60f',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'signMaryTokenSending',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.token_output],
                fee: FEE,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: 'b6cbcb21d6622b81c37a721e37a704524fa4dc10a0b4afc2288c676e8a6ac288',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            '613cf030d3edd562ae1d003e615baa03e41f96f4a470cf854d9588c8da3bcbe09228c064e42eaf101fc4c82fcae1d93cedf160e5465d4f1fd47dd6dacc1cf403',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'ordinaryTransactionWithTokenMinting',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.token_output],
                fee: FEE,
                ttl: TTL,
                validityIntervalStart: VALIDITY_INTERVAL_START,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
                mint: SAMPLE_MINTS.basic,
                additionalWitnessRequests: ["m/1855'/1815'/0'"],
            },
            result: {
                hash: '042c1d3a6eab693d2ea6b186a88aed038159e7eb581da80464bca7339fb9afe0',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            'ff10637250efa74970675169585720dd5b663c49ecf523ac6214e11a74858f80ec6ef4c86ea66666ec7102fe78c92bcc4e76d50a7bff1fd9660757e94863ba09',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'b75258e4f61eb7b313d8554c2fe10673cf214ca2d762bfd53ec3b7846e2ee872',
                        signature:
                            'd42665ef7855bfe6898b440476ec8967f8ce786a30865a27e0c091b912b8fd87cad2f7d2f1adeb0e2a7201f2ca020a41f48fb982cb3b7f278dab848192d42e0d',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'multisigTransactionWithTokenMinting',
            params: {
                inputs: [SAMPLE_INPUTS.external_input],
                outputs: [SAMPLE_OUTPUTS.token_output],
                fee: FEE,
                ttl: TTL,
                validityIntervalStart: VALIDITY_INTERVAL_START,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.MULTISIG_TRANSACTION,
                mint: SAMPLE_MINTS.basic,
                additionalWitnessRequests: ["m/1854'/1815'/0'/0/0", "m/1855'/1815'/0'"],
            },
            result: {
                hash: '042c1d3a6eab693d2ea6b186a88aed038159e7eb581da80464bca7339fb9afe0',
                witnesses: [
                    {
                        type: 1,
                        pubKey: 'b10be5c0d11ad8292bbe69e220ca0cfbe154610b3041a8e72f9d515c226ab3b1',
                        signature:
                            'ef08436c998df4fd4aade2ce240d92d8851783b688a949c167aa070e885ffb592943767ddae0b826265a307405cf9865b6f66fbfa2e5a39797950104b7b13d0d',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'b75258e4f61eb7b313d8554c2fe10673cf214ca2d762bfd53ec3b7846e2ee872',
                        signature:
                            'd42665ef7855bfe6898b440476ec8967f8ce786a30865a27e0c091b912b8fd87cad2f7d2f1adeb0e2a7201f2ca020a41f48fb982cb3b7f278dab848192d42e0d',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'multisigWithStakeRegistration',
            params: {
                inputs: [SAMPLE_INPUTS.external_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                certificates: [SAMPLE_CERTIFICATES.stake_registration_conway_script],
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.MULTISIG_TRANSACTION,
                additionalWitnessRequests: ["m/1854'/1815'/0'/0/0"],
            },
            result: {
                hash: 'aa7a68fb2e61a8924b237dea9756dbcad936d7dcf639a65aef622189f391fcfe',
                witnesses: [
                    {
                        type: 1,
                        pubKey: 'b10be5c0d11ad8292bbe69e220ca0cfbe154610b3041a8e72f9d515c226ab3b1',
                        signature:
                            'd9364ea5b18ddc2416a474bd8756959a41f44c7fb92edfb9fddb29d71dbf718b6872336e342f27de20f04de88eb56f3b6dc8251641ac6cbd65f584c4697fa705',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
            legacyResults: [legacyResults.beforeConway],
        },

        {
            description: 'multisigWithStakeRegistrationAndStakeDelegation',
            params: {
                inputs: [SAMPLE_INPUTS.external_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                certificates: [
                    SAMPLE_CERTIFICATES.stake_registration_conway_script,
                    SAMPLE_CERTIFICATES.stake_delegation_script,
                ],
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.MULTISIG_TRANSACTION,
                additionalWitnessRequests: ["m/1854'/1815'/0'/0/0", "m/1854'/1815'/0'/2/0"],
            },
            result: {
                hash: '4a121b4c7951c1678db54352516c100e2043fcb17168f8c97a42318e06e022fb',
                witnesses: [
                    {
                        type: 1,
                        pubKey: 'b10be5c0d11ad8292bbe69e220ca0cfbe154610b3041a8e72f9d515c226ab3b1',
                        signature:
                            'a81274a87b3d52abce35b1b1c60528f3769a65c44abf0cf855ae6c7a24ac16268bf7cfdd587652d75cda5a0f593b28bf05c5a1b24e8b198bdf97056fc773fa0e',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'f2ef4ecd21ad28a8d270ca7be7e96c87f60dc821e13c0d0c5870344e9693637c',
                        signature:
                            'f46bb97d6b16780f0c4964cbb38a0d1a5fd61952ce488a034c91b9fbc4c2d4cbb3b765241bb33b8fd48908ff9c635d02d0ef4e8fb24ab794fc5b3948b1732d0b',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
            legacyResults: [legacyResults.beforeConway],
        },

        {
            description: 'multisigWithStakeDeregistration',
            params: {
                inputs: [SAMPLE_INPUTS.external_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                certificates: [SAMPLE_CERTIFICATES.stake_deregistration_conway_script],
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.MULTISIG_TRANSACTION,
                additionalWitnessRequests: ["m/1854'/1815'/0'/0/0", "m/1854'/1815'/0'/2/0"],
            },
            result: {
                hash: '4c71346b661d4870e3211465a297eb89f1596e30c28753a6585e45fb2db7c5bf',
                witnesses: [
                    {
                        type: 1,
                        pubKey: 'b10be5c0d11ad8292bbe69e220ca0cfbe154610b3041a8e72f9d515c226ab3b1',
                        signature:
                            'c98e3d9c6f174cdc6f79b87205590dcb98c1ceda8a5f061a8821390869f9d3c8d3cc775f765061f250f6106f70f811f8003616de44383f148b39bf4c6dea7c0c',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'f2ef4ecd21ad28a8d270ca7be7e96c87f60dc821e13c0d0c5870344e9693637c',
                        signature:
                            '8403dc08cf0d06d2cdff979489d327f764c4f22c2db2996b628fd89f5af45d5208cf8becb8bef7ef742ddeba079d3efa126766bca106a63c0eea28511d26dc0f',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
            legacyResults: [legacyResults.beforeConway],
        },

        {
            description: 'multisigWithStakeDeregistrationAndWithdrawal',
            params: {
                inputs: [SAMPLE_INPUTS.external_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                certificates: [SAMPLE_CERTIFICATES.stake_deregistration_conway_script],
                withdrawals: [SAMPLE_WITHDRAWALS.script],
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.MULTISIG_TRANSACTION,
                additionalWitnessRequests: ["m/1854'/1815'/0'/0/0", "m/1854'/1815'/0'/2/0"],
            },
            result: {
                hash: 'e40db7c6dd34e9c0d197ece186a94beb8e4527f3ec20fb592b0817e64eb5253e',
                witnesses: [
                    {
                        type: 1,
                        pubKey: 'b10be5c0d11ad8292bbe69e220ca0cfbe154610b3041a8e72f9d515c226ab3b1',
                        signature:
                            '5cb332a381501818b07651681e3da519a51bcb520654119e5bbf13e4ba4857e4f1be76467987ecbc0c6dd90062dc6e47399047cc3fc4a6d07f2fffc3f34ede01',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'f2ef4ecd21ad28a8d270ca7be7e96c87f60dc821e13c0d0c5870344e9693637c',
                        signature:
                            '6ba95eabdac5abfa499ec73596b767490b93146e6e6503c1f6a4cd1c55e0705159b8a998c35ff2b484e34058249e211cc19b8fcce18630982a2804781bed5d07',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
            legacyResults: [legacyResults.beforeConway],
        },

        {
            description: 'multisigWithMostElementsFilledAndSharedWithLedger',
            params: {
                inputs: [SAMPLE_INPUTS.external_input],
                outputs: [
                    SAMPLE_OUTPUTS.output_common_with_ledger,
                    SAMPLE_OUTPUTS.output_with_datum_hash,
                ],
                fee: FEE,
                ttl: TTL,
                validityIntervalStart: VALIDITY_INTERVAL_START,
                certificates: [
                    SAMPLE_CERTIFICATES.stake_registration_conway_script,
                    SAMPLE_CERTIFICATES.stake_deregistration_conway_script,
                    SAMPLE_CERTIFICATES.stake_delegation_script,
                ],
                withdrawals: [SAMPLE_WITHDRAWALS.script],
                auxiliaryData: {
                    hash: '58ec01578fcdfdc376f09631a7b2adc608eaf57e3720484c7ff37c13cff90fdf',
                },
                mint: SAMPLE_MINTS.common_with_ledger,
                scriptDataHash: '3b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b7',
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.MULTISIG_TRANSACTION,
                additionalWitnessRequests: [
                    "m/1854'/1815'/0'/0/0",
                    "m/1854'/1815'/0'/2/0",
                    "m/1855'/1815'/0'",
                ],
                includeNetworkId: true,
            },
            result: {
                hash: '36894005b63d47eb3c5fc765709506c616377590eaa3ad82a43c84bc4978ce8a',
                witnesses: [
                    {
                        type: 1,
                        pubKey: 'b10be5c0d11ad8292bbe69e220ca0cfbe154610b3041a8e72f9d515c226ab3b1',
                        signature:
                            '0316081b1c682c084215d9f31344a1a486ea7a4a8c7493d8ed5731eb187789cc36c850641cd67ad63774d40a91220000bb85a476d83ac6dad0bfdf15996bc004',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'f2ef4ecd21ad28a8d270ca7be7e96c87f60dc821e13c0d0c5870344e9693637c',
                        signature:
                            '70d79f341c054679bf1fcadcea5a16b4387c82ac0e3e96cc86800f64488c37f29501888db32645441e144146bcfb466864cbc0012aa9d4c2e8de5b4047f5bc05',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'b75258e4f61eb7b313d8554c2fe10673cf214ca2d762bfd53ec3b7846e2ee872',
                        signature:
                            'dc8f4790e3b0f725c10f6024eb56526111ab551842e82cc08a2820e0407b5f7d14f0ccec21ee3361dae8682c75965fa57a8283761e84a0f7e75568abe45dee00',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
            legacyResults: [legacyResults.beforeConway],
        },

        {
            description: 'signTtlIs0',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [
                    SAMPLE_OUTPUTS.simple_shelley_output,
                    SAMPLE_OUTPUTS.base_address_change_output,
                ],
                fee: FEE,
                ttl: '0',
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: 'f4b7315ec080d05024d1f7bf6795dd234c6624970d8e272a245702de539feaa2',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            '60728614d19e61dbcf5b9258b361f1e5b8d398c85f7c43ff1eff266d736826a80e3ecd038ca6d3a40609ffa3fc062581c3490068d25a799e88cf74840451540a',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'signValidityIntervalIs0',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [
                    SAMPLE_OUTPUTS.simple_shelley_output,
                    SAMPLE_OUTPUTS.base_address_change_output,
                ],
                fee: FEE,
                ttl: TTL,
                validityIntervalStart: '0',
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: 'cabc87a76ad8944e8a97a7cbf9c893a77ed7d1bd963c428c3786d663adb7f0dd',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            'a1f28828038757949ac319ca24bcd41d6af41ced07db20d5b6ed7392e4b6aa663ee92e873fa571a257ddeef945bee76694107da50edbd4f6c12b8654e0a22b02',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'signWithEverythingSetExceptPoolRegistrationCertificate',
            customTimeout: 40000,
            params: {
                inputs: [
                    {
                        path: "m/1852'/1815'/0'/0/0",
                        prev_hash:
                            'd593fd793c377ac50a3169bb8378ffc257c944da31aa8f355dfa5a4f6ff89e02',
                        prev_index: 0,
                    },
                    {
                        path: "m/1852'/1815'/0'/0/1",
                        prev_hash:
                            'd593fd793c377ac50a3169bb8378ffc257c944da31aa8f355dfa5a4f6ff89e02',
                        prev_index: 0,
                    },
                    {
                        path: "m/1852'/1815'/0'/0/2",
                        prev_hash:
                            'd593fd793c377ac50a3169bb8378ffc257c944da31aa8f355dfa5a4f6ff89e02',
                        prev_index: 0,
                    },
                ],
                outputs: [
                    {
                        format: CardanoTxOutputSerializationFormat.ARRAY_LEGACY,
                        address:
                            'addr1q84sh2j72ux0l03fxndjnhctdg7hcppsaejafsa84vh7lwgmcs5wgus8qt4atk45lvt4xfxpjtwfhdmvchdf2m3u3hlsd5tq5r',
                        amount: '1234',
                    },
                    {
                        format: CardanoTxOutputSerializationFormat.ARRAY_LEGACY,
                        addressParameters: {
                            addressType: CardanoAddressType.BASE,
                            path: "m/1852'/1815'/0'/0/0",
                            stakingPath: "m/1852'/1815'/0'/2/0",
                        },
                        amount: '7120787',
                    },
                    {
                        format: CardanoTxOutputSerializationFormat.ARRAY_LEGACY,
                        addressParameters: {
                            addressType: CardanoAddressType.BASE,
                            path: "m/1852'/1815'/0'/0/0",
                            stakingKeyHash:
                                '32c728d3861e164cab28cb8f006448139c8f1740ffb8e7aa9e5232dc',
                        },
                        amount: '7120787',
                    },
                    {
                        format: CardanoTxOutputSerializationFormat.ARRAY_LEGACY,
                        addressParameters: {
                            addressType: CardanoAddressType.POINTER,
                            path: "m/1852'/1815'/0'/0/0",
                            certificatePointer: {
                                blockIndex: 1,
                                txIndex: 2,
                                certificateIndex: 3,
                            },
                        },
                        amount: '7120787',
                    },
                    {
                        format: CardanoTxOutputSerializationFormat.ARRAY_LEGACY,
                        addressParameters: {
                            addressType: CardanoAddressType.ENTERPRISE,
                            path: "m/1852'/1815'/0'/0/0",
                        },
                        amount: '7120787',
                    },
                    {
                        format: CardanoTxOutputSerializationFormat.ARRAY_LEGACY,
                        addressParameters: {
                            addressType: CardanoAddressType.BYRON,
                            path: "m/44'/1815'/0'/0/1",
                        },
                        amount: '1000000',
                    },
                    {
                        format: CardanoTxOutputSerializationFormat.ARRAY_LEGACY,
                        address:
                            'addr1q84sh2j72ux0l03fxndjnhctdg7hcppsaejafsa84vh7lwgmcs5wgus8qt4atk45lvt4xfxpjtwfhdmvchdf2m3u3hlsd5tq5r',
                        amount: '1234',
                        tokenBundle: [
                            {
                                policyId:
                                    '95a292ffee938be03e9bae5657982a74e9014eb4960108c9e23a5b39',
                                tokenAmounts: [
                                    {
                                        assetNameBytes: '74652474436f696e',
                                        amount: '7878754',
                                    },
                                    {
                                        assetNameBytes: '84652474436f696e',
                                        amount: '12321',
                                    },
                                ],
                            },
                            {
                                policyId:
                                    'a5a292ffee938be03e9bae5657982a74e9014eb4960108c9e23a5b39',
                                tokenAmounts: [
                                    {
                                        assetNameBytes: '74652474436f696e',
                                        amount: '7878754',
                                    },
                                ],
                            },
                        ],
                    },
                ],
                fee: FEE,
                ttl: TTL,
                certificates: [
                    SAMPLE_CERTIFICATES.stake_registration_conway,
                    SAMPLE_CERTIFICATES.stake_delegation,
                    SAMPLE_CERTIFICATES.stake_deregistration_conway,
                ],
                withdrawals: [SAMPLE_WITHDRAWALS.basic],
                auxiliaryData: {
                    cVoteRegistrationParameters: {
                        stakingPath: "m/1852'/1815'/0'/2/0",
                        paymentAddressParameters: {
                            addressType: CardanoAddressType.BASE,
                            path: "m/1852'/1815'/0'/0/0",
                            stakingPath: "m/1852'/1815'/0'/2/0",
                        },
                        nonce: '22634813',
                        format: CardanoCVoteRegistrationFormat.CIP36,
                        delegations: [
                            {
                                votePublicKey:
                                    '1af8fa0b754ff99253d983894e63a2b09cbb56c833ba18c3384210163f63dcfc',
                                weight: 1,
                            },
                        ],
                        votingPurpose: 0,
                    },
                },
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: '6ee80afd1f3d2856648c1b2005934ec7f17d3d34283f4ec2ee7840f25b13eb36',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            '890085b9246500a901a4de71aafa004e97fbc5f124cb2103fa11f40d082b4803e02e854ad20941e4390f29d7df70081fa0667129c6858e11d08e667f171ee502',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: '36a8ef21d5b98fdf23a27325cf643deaac35e912c835e35037f23d1061ae5b16',
                        signature:
                            'c5978cd60f4ce49f78f9459ae0d9e4fa35c7d2a28ec778417d6a8c8f92a992e7b7b57d97204d6b3b860e0c690d73b4ce65f7fc6b0724d00134459b31620a3802',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'e90d7b0a6cf831b0042d37961dd528842860e77914e715bcece676c75353b812',
                        signature:
                            '89a0ea08cc489ac793c9a5ac21e73047845b76b4f37d1257958c069f33678da08d394aecf1429b84254416663bfb2ae83b930d3fa558c831b5380d2f1d4ecf01',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'bc65be1b0b9d7531778a1317c2aa6de936963c3f9ac7d5ee9e9eda25e0c97c5e',
                        signature:
                            '8bc7e4d83e2759c246c928a3b1523961f0d5662fd0d447ece4e0b035bba8b2c488389023ed90b5bec7d4e26b2e0ccdc2793d61c6ec2dc9d766339ef38988690c',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: {
                    type: 1,
                    auxiliaryDataHash:
                        '544c9ae849c82e31224865ff936decc6160047409eee4a6b4178b729fe3d286c',
                    cVoteRegistrationSignature:
                        '3064949c9f186138f95e228075d0119dd5cb50e1b7e75d24d569fa547e018a597615da7c79a39ca8e394ee1ba8acb83e70be80f37e69aef3b86e7c4a6bd44903',
                },
            },
            legacyResults: [legacyResults.beforeConway],
        },

        {
            description: 'signWithIncludeNetworkId',
            params: {
                inputs: [SAMPLE_INPUTS.byron_input],
                outputs: [SAMPLE_OUTPUTS.simple_byron_output],
                fee: FEE,
                ttl: TTL,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
                includeNetworkId: true,
            },
            result: {
                hash: '4fcd4532bb0a9dfff2368e60be80d46819a92a9acfb2c64a7bf5975040789bac',
                witnesses: [
                    {
                        type: 0,
                        pubKey: '89053545a6c254b0d9b1464e48d2b5fcf91d4e25c128afb1fcfc61d0843338ea',
                        signature:
                            '7223909207fc1fa0c6125ffd4fbf7e1d845b7ca77078de7705aa34e4b6f416bb2efaaadfa022a91437ba4f33875b9a688f78d6fb30542b59417650a169afde01',
                        chainCode:
                            '26308151516f3b0e02bb1638142747863c520273ce9bd3e5cd91e1d46fe2a635',
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'plutusWithDeviceOwnedOutput',
            params: {
                inputs: [SAMPLE_INPUTS.external_input],
                outputs: [
                    SAMPLE_OUTPUTS.simple_shelley_output,
                    SAMPLE_OUTPUTS.base_address_change_output,
                ],
                fee: FEE,
                ttl: TTL,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.PLUTUS_TRANSACTION,
                scriptDataHash: SCRIPT_DATA_HASH,
                collateralInputs: [SAMPLE_INPUTS.shelley_input],
            },
            result: {
                hash: 'b201b4b2d889f931020fe0f3f637cd3fbe79fae460ab24fd61182e48e9bc975a',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            'd84707a76565c5f748679cd3a46b93ba0c1aec37e49d8e87fbb6785738c19bd10b311af9eddc22e520b43ef0a4a6e934be7917ff87456522a6378d84e431d207',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'plutusTransactionWithTokenMinting',
            params: {
                inputs: [SAMPLE_INPUTS.external_input],
                outputs: [SAMPLE_OUTPUTS.token_output],
                fee: FEE,
                ttl: TTL,
                validityIntervalStart: VALIDITY_INTERVAL_START,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.PLUTUS_TRANSACTION,
                mint: SAMPLE_MINTS.basic,
                scriptDataHash: SCRIPT_DATA_HASH,
                collateralInputs: [SAMPLE_INPUTS.shelley_input],
                additionalWitnessRequests: ["m/1854'/1815'/0'/0/0", "m/1855'/1815'/0'"],
            },
            result: {
                hash: '0bccf5125597d7459b3e19c807c0264b8e49864608ae271e3f37d602e28b5a5a',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            '064c4876b3ddc6da4bc869f69b1a4408792469a7ba0f2646b7399f999bd76e2cb4d8da82e21b9b164ba56e14e5d8b78f3360ee52a29ca97ec4151368fbeb9f0d',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'b10be5c0d11ad8292bbe69e220ca0cfbe154610b3041a8e72f9d515c226ab3b1',
                        signature:
                            'c31e0e311c9dd3cac3cfd3214c1cf8fb02537df8b56afde06c57e7d56029eef2aee18a4422a22e64894fad48aaf745c7b019dd42fe562575986a93ec25a6250f',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'b75258e4f61eb7b313d8554c2fe10673cf214ca2d762bfd53ec3b7846e2ee872',
                        signature:
                            'd1f1727457d4905ad15b5f40756fd137647f09f7cafa36fd5de285193cf527dc36b4e403b64fd34ba0b9cad4f4a6a4906425d3d5f7fd07697ec3899598300e0a',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'plutusWithStakeRegistration',
            params: {
                inputs: [SAMPLE_INPUTS.external_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                certificates: [SAMPLE_CERTIFICATES.stake_registration_conway_script],
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.PLUTUS_TRANSACTION,
                scriptDataHash: SCRIPT_DATA_HASH,
                collateralInputs: [SAMPLE_INPUTS.shelley_input],
                additionalWitnessRequests: ["m/1854'/1815'/0'/0/0"],
            },
            result: {
                hash: 'df693479fbaa49fe1596f6b4ce00afe59e8b97ea4877be112fa5141c68732d7b',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            '3f68fb9128b3daa67cca94bfa96a22efb77f41258cdac828994ef7ddbb24c3e4e1d38ac11fe4bf7a0909d8a9246bb3460aad749fa117b2bef9bc063972dd8c01',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'b10be5c0d11ad8292bbe69e220ca0cfbe154610b3041a8e72f9d515c226ab3b1',
                        signature:
                            '1f1272cb0e43604f7d22b38c10010a6005b4b35e91f79d354b0a48e1bf3c826cd5743b2c47d836fd508d370636ac2a564809f2dc720ecf7953ea8340af213707',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
            legacyResults: [legacyResults.beforeConway],
        },

        {
            description: 'plutusWithStakeRegistrationAndStakeDelegation',
            params: {
                inputs: [SAMPLE_INPUTS.external_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                certificates: [
                    SAMPLE_CERTIFICATES.stake_registration_conway_script,
                    SAMPLE_CERTIFICATES.stake_delegation_script,
                ],
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.PLUTUS_TRANSACTION,
                scriptDataHash: SCRIPT_DATA_HASH,
                collateralInputs: [SAMPLE_INPUTS.shelley_input],
                additionalWitnessRequests: ["m/1854'/1815'/0'/0/0", "m/1854'/1815'/0'/2/0"],
            },
            result: {
                hash: '3180d5bd2b9223b673ff3ad60fa287a6e316f2a79ceb4dd05f628aab1474e094',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            '2b6a46c21340031ac54131728c1b5da5e74b4d1be1624136cbd9438ad2a64bf3d5301fdfe5d33cf78474cb87679f871080b8fc1ae53328324f29f0d882775a0f',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'b10be5c0d11ad8292bbe69e220ca0cfbe154610b3041a8e72f9d515c226ab3b1',
                        signature:
                            'f1bed392e4ac523e2fc6881ad1c14260e095f0d6c3ef10e011c49944474db467d4958f1013a1d86b7cb32269adb51db116d414fd850c32a615f8622c62c51602',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'f2ef4ecd21ad28a8d270ca7be7e96c87f60dc821e13c0d0c5870344e9693637c',
                        signature:
                            'e8e5c9ce4d60e2cbd6f555f7d1a24ad679cc03e604df57fbd2e401b4e0bdd1bad78200659baffe3034c4fb61b2144a8eca0bc44ee15bf6c67126e1f1bde94306',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
            legacyResults: [legacyResults.beforeConway],
        },

        {
            description: 'plutusWithStakeDeregistration',
            params: {
                inputs: [SAMPLE_INPUTS.external_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                certificates: [SAMPLE_CERTIFICATES.stake_deregistration_conway_script],
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.PLUTUS_TRANSACTION,
                scriptDataHash: SCRIPT_DATA_HASH,
                collateralInputs: [SAMPLE_INPUTS.shelley_input],
                additionalWitnessRequests: ["m/1854'/1815'/0'/0/0", "m/1854'/1815'/0'/2/0"],
            },
            result: {
                hash: 'ca8bc39049d09b7e8666d141b3fa9e512f1a84b386a045566535286df9e235e9',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            '8e179621749c006064ecf902d8e1a93c14bc28da81caee72fce64c01bbe19a9c1f7afb5c2b0141910e3117f995c10284b8a5c80832811d2a98e4ca2e6483cb01',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'b10be5c0d11ad8292bbe69e220ca0cfbe154610b3041a8e72f9d515c226ab3b1',
                        signature:
                            '9d8d3ccdda2e8ebeb5c928c3a68baaeba1e2b62f20cff500fe66247adba90f34eb4e95de4676a23c014d6a9af34923e611c09e68c25a1e008a7bf888b1d24901',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'f2ef4ecd21ad28a8d270ca7be7e96c87f60dc821e13c0d0c5870344e9693637c',
                        signature:
                            '1eb095e5cb1cc195b3a3c6005d956b8096d6bdc7f7a9fb18660862d83e314aa055db39c641a4fc93f811a6f49c4d305453c395db15a0886bce8d062f7e120605',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
            legacyResults: [legacyResults.beforeConway],
        },

        {
            description: 'plutusWithStakeDeregistrationAndWithdrawal',
            params: {
                inputs: [SAMPLE_INPUTS.external_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                certificates: [SAMPLE_CERTIFICATES.stake_deregistration_conway_script],
                withdrawals: [SAMPLE_WITHDRAWALS.script],
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.PLUTUS_TRANSACTION,
                scriptDataHash: SCRIPT_DATA_HASH,
                collateralInputs: [SAMPLE_INPUTS.shelley_input],
                additionalWitnessRequests: ["m/1854'/1815'/0'/0/0", "m/1854'/1815'/0'/2/0"],
            },
            result: {
                hash: '8d7654db5e3251190782ae84d09cbba2f6728e00ffb44de920a7350c9ce2b09e',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            'd3e26b6fcb6fbe45d818dc085b86310efbf1ea67156e563f09710d09fe6de0d9f8e295d06eed46572ceba7e1af84a3743ab0c800656143280e4e46cef6a19e00',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'b10be5c0d11ad8292bbe69e220ca0cfbe154610b3041a8e72f9d515c226ab3b1',
                        signature:
                            '6d874c8d4f6476e01bd62421ed01b33bf33bd4e8803553bd87a39e3d7fe0e69c9401d3004ace8e650f406d66c2a52eef91a4b332d0407851693e38c523498007',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'f2ef4ecd21ad28a8d270ca7be7e96c87f60dc821e13c0d0c5870344e9693637c',
                        signature:
                            '3d68314b6b453fa24624087d1ff036badf55a6621b719c087e609b7fe11260d84686b51ba077330293b08544d16fcfb98a73c9a327b5510a3b3ed01332d4900b',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
            legacyResults: [legacyResults.beforeConway],
        },

        {
            description: 'plutusWithPathStakeCredentials',
            params: {
                inputs: [SAMPLE_INPUTS.external_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                certificates: [SAMPLE_CERTIFICATES.stake_deregistration_conway],
                withdrawals: [SAMPLE_WITHDRAWALS.basic],
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.PLUTUS_TRANSACTION,
                scriptDataHash: SCRIPT_DATA_HASH,
                collateralInputs: [SAMPLE_INPUTS.shelley_input],
                additionalWitnessRequests: ["m/1854'/1815'/0'/0/0", "m/1854'/1815'/0'/2/0"],
            },
            result: {
                hash: 'f3916f21ef3dad904e459618b0cc64f62703c1dde3b64d349aa32b8c3aa135cf',
                witnesses: [
                    {
                        type: 1,
                        pubKey: 'bc65be1b0b9d7531778a1317c2aa6de936963c3f9ac7d5ee9e9eda25e0c97c5e',
                        signature:
                            'ef8c5f7254164dae3917145d876f7475a3d453eb24d2c6b5e05ce142606d58de717f2a5f2aba3cfa531dc7fbf00534b6c095ef1cb13f5932c9c650feaaae2406',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            '3fd9c33c8e3dcfe2a06ee8757f9175edccc8054591b31cdc0a9357ba1296f135ca3570de66d78e3bfa018b448c89e0b1d77a840e0f748626251ae1f7fb63160d',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'b10be5c0d11ad8292bbe69e220ca0cfbe154610b3041a8e72f9d515c226ab3b1',
                        signature:
                            '851a877a8a1a44d3a75352dc3eef93d55cc9feaa786e7220ec4ba1f87106530d501e5d5be8cd9f525353c1ebb2d4b3e3c79cba8fbc4b6f5e268f62a1aaca570c',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'f2ef4ecd21ad28a8d270ca7be7e96c87f60dc821e13c0d0c5870344e9693637c',
                        signature:
                            'a9aee25fd4df8f5cfb5c7f0206c95bd923716595a00723f087d905907a48042ada48fe13236005229a8cebf78ac81d838b9bff22c8610a6763ef31abbf034c01',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
            legacyResults: [legacyResults.beforeConway],
        },

        {
            description: 'plutusWithKeyHashStakeCredentials',
            params: {
                inputs: [SAMPLE_INPUTS.external_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                certificates: [SAMPLE_CERTIFICATES.stake_deregistration_conway_key_hash],
                withdrawals: [SAMPLE_WITHDRAWALS.key_hash],
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.PLUTUS_TRANSACTION,
                scriptDataHash: SCRIPT_DATA_HASH,
                collateralInputs: [SAMPLE_INPUTS.shelley_input],
                additionalWitnessRequests: ["m/1854'/1815'/0'/0/0", "m/1854'/1815'/0'/2/0"],
            },
            result: {
                hash: '8a8b24381b70cfd8deafe48c139df5ec7ad5121e1b6e2df7ae107abad83f3404',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            'a0967f227bcf91b80f4b49f2688f45879533d198654aeb42dd1d626572d6b7f0a2c8ea3bd90ef120715e1ce8d3c8a735c559c88fb2d70e6c782398d02ca4ff07',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'b10be5c0d11ad8292bbe69e220ca0cfbe154610b3041a8e72f9d515c226ab3b1',
                        signature:
                            '3396715e20cb6f6e40b0cfdc767bd8ec8e6ebb6304f208b9facb38f947ca64280178f986626ed6f0887bb7fd282b44a86e9346ff6d542e1bb0a92631bdcc7e00',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'f2ef4ecd21ad28a8d270ca7be7e96c87f60dc821e13c0d0c5870344e9693637c',
                        signature:
                            'b8416b4cc480f873641314e4440398c86fdd656b9278df7257d3e4399fa5e936b1fa32bece707e60af5e1f13887975128ffbb6c956e09c1b2b556af3b6241603',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
            legacyResults: [legacyResults.beforeConway],
        },

        {
            description: 'plutusWithRequiredSigners',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.PLUTUS_TRANSACTION,
                scriptDataHash: SCRIPT_DATA_HASH,
                collateralInputs: [SAMPLE_INPUTS.shelley_input_2],
                requiredSigners: [
                    { keyPath: "m/1852'/1815'/0'/0/0" },
                    { keyPath: "m/1854'/1815'/0'/0/0" },
                    { keyHash: '3a7f09d3df4cf66a7399c2b05bfa234d5a29560c311fc5db4c490711' },
                ],
            },
            result: {
                hash: 'a95ab5e64e225cef28ba889580ca55ec2d95c7154e3f970015f725c0489ba8f6',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            'd6463e5436b97d06cffe8785fe2da73325b749279c10f56b69c1b1d66a2825ff9c943a57efdce35cf8e0172512635b3cde4d0058f376406f07000c13c4d4c600',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: '36a8ef21d5b98fdf23a27325cf643deaac35e912c835e35037f23d1061ae5b16',
                        signature:
                            '77d3a31d8ab3636eff7f6a92124635d6049b9e62adc83aca06afe1613159151361b4334a56e05385f83dd42cf43ab375cb96a31afa3c0085c07a48f61b41a400',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'b10be5c0d11ad8292bbe69e220ca0cfbe154610b3041a8e72f9d515c226ab3b1',
                        signature:
                            '0edd219618307ebf9be9618d35136f38efcefdc242ca3d42324c88199cdadb1e773bf76f0f731746ffc7b14a9ae92e692ab6a3886f19f7b28f148c2a08825e06',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'plutusWithRequiredSignersAndReferenceInputAnd258TaggedSets',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.PLUTUS_TRANSACTION,
                scriptDataHash: SCRIPT_DATA_HASH,
                collateralInputs: [SAMPLE_INPUTS.shelley_input_2],
                requiredSigners: [
                    { keyPath: "m/1852'/1815'/0'/0/0" },
                    { keyPath: "m/1854'/1815'/0'/0/0" },
                    { keyHash: '3a7f09d3df4cf66a7399c2b05bfa234d5a29560c311fc5db4c490711' },
                ],
                referenceInput: [SAMPLE_INPUTS.plutus_input],
                tagCborSets: true,
            },
            result: {
                hash: 'eee852948723773f059bbbc9f4378473e339a62ec518ac3aeb8ecdf27abf8581',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            'ccf25b4926d4ea953f9330196f881ec6974b3979a05fd679e846eb0fd90f5e5d64cdba51fad9354a50343a29c09dfda8177fd1717ca8d105c9d923a31071b909',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: '36a8ef21d5b98fdf23a27325cf643deaac35e912c835e35037f23d1061ae5b16',
                        signature:
                            '39231ff0df125987c5a7583f307d74d3bdcb9702baafc8588aa16002d19d595725da64518603bb0617bfba851fe96f0cf75c19d75b0749443e09fdc8aebb4603',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'b10be5c0d11ad8292bbe69e220ca0cfbe154610b3041a8e72f9d515c226ab3b1',
                        signature:
                            'e78e5a21c07ed5f613d01d20f9684a3b807b30ca211f69a2a0391ab3137d3b1260c51bdf08079e213e2487f3b8c36d6b42d7d15733113cf725ca3f162f030001',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
            legacyResults: [legacyResults.beforeConway],
        },

        {
            description: 'plutusWithManyWitnesses',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                certificates: [SAMPLE_CERTIFICATES.stake_deregistration_conway_script],
                withdrawals: [SAMPLE_WITHDRAWALS.script],
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.PLUTUS_TRANSACTION,
                scriptDataHash: SCRIPT_DATA_HASH,
                collateralInputs: [SAMPLE_INPUTS.shelley_input_2],
                requiredSigners: [
                    { keyPath: "m/1852'/1815'/0'/0/2" },
                    { keyPath: "m/1854'/1815'/0'/0/2" },
                    { keyPath: "m/1855'/1815'/0'" },
                ],
                additionalWitnessRequests: ["m/1852'/1815'/0'/0/3", "m/1854'/1815'/0'/0/3"],
            },
            result: {
                hash: '9cb675299c39c0f3e954ec6e5c0ce4c9b76e0ab396274123e47708c675492c8b',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            '3b0b44d3bd4aff51623bacf3f53b7f200115903b780340b1baa1a008461634698f11a676f7f321a0c1612bea48d8b5302f15fc3caadf9d0d2b8ddd155b9bb30f',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: '36a8ef21d5b98fdf23a27325cf643deaac35e912c835e35037f23d1061ae5b16',
                        signature:
                            '623373762dbaac1d51cf967fe0aa885365731890b3ae5527d4df34cc2792215ae6d7acffd7665bdbe3d905354e353f202991316ef6122f6f6bfa637e14d6510e',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'e90d7b0a6cf831b0042d37961dd528842860e77914e715bcece676c75353b812',
                        signature:
                            '4a80addbb8880e708e5bf7fd03b3c10ae7fbcc657daa35c0eabec6d2bdc8b044048145beae5f13c4515a7316fdd33e0ee39a59290e943c2e4a31197bb90a9c07',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'e03c8b809288457c44e6dac9bc03d7c91cc0b26b482ae370f6b58da7c1fa90ec',
                        signature:
                            '70ec90af594fd41327f5125468c29984a3d2616b71a0062915c654305da2410bdd7bcf9bd88fb6877e34cf3dc584c5ac3d85b12069d3ed9dbb377b816ef84901',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'b75258e4f61eb7b313d8554c2fe10673cf214ca2d762bfd53ec3b7846e2ee872',
                        signature:
                            '7a44869898e8ea1fd66444b3695ce0c6e2a09f90cc2f7d29f25998280f7ec283b3ce6015f4c8a16123cf54ee2c6fa1fc54e47498b7163ace45febae92b42d309',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: '10ae189d1d30bef9214e006a0287fc5f2caf56576f04c9d3ef381f0f67856166',
                        signature:
                            'b165ec8094f146c3500cc437256251e0232b83bead9099334fdb81134670f42a6d3bdff1b48880930b0478e3c039e5fe1016d9e69d4d2b20c99a29a135f2cc00',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: '6ca4df772965773f096792f45f5241e01aa065ccb6ac12091483e418a04721e9',
                        signature:
                            'a37be4c247d557f0884075bb54c8115d8fdbcf5e628379a70b2c7aba9b0ee67b49f74bc1da737cd4a8248a3c973b696bd9f594d346ca67dd6eebe6196395760a',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
            legacyResults: [legacyResults.beforeConway],
        },

        {
            description: 'ordinaryTransactionWithOutputDatumHashAndBaseAddressParameters',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.output_with_datum_hash_and_base_address_paramaters],
                fee: FEE,
                ttl: TTL,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: 'b90ad6dd0e1155559bd3e66f2fce91f4c85598d47c90922f01e121ea4f51f96e',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            'bce7857e140ad2edefdc2c162fe3bfadd7693337da49d0231e04ab23f837afd9a041a807ed3fb2d76fb67377d89b5af0f627cb0109a7983b4663bf8b3e8a250e',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'ordinaryTransactionWithRequiredSigner',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
                requiredSigners: [{ keyPath: "m/1852'/1815'/0'/0/1" }],
            },
            result: {
                hash: '8c328640f974f47cecbcaed56e46c3ba4f2ea6769e6e3528915deb3bb518aa06',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            '795cde3de6c43c4cd8030d80b5eb29c8bf60c6d90a641aa86b6590fce97e920261f947a7783193faad2ad26bf8e8f1f2c2eab3ee4a56f105c0acd97b0a779d00',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: '36a8ef21d5b98fdf23a27325cf643deaac35e912c835e35037f23d1061ae5b16',
                        signature:
                            '53635fa332a154b8d345279e47d264c55533a897490016da76542fb960434afe99a759580b273e89233c45c7a2a193d7fae2e3b1181fcfba24988a045f7aea03',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'multisigTransactionWithRequiredSigner',
            params: {
                inputs: [SAMPLE_INPUTS.external_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.MULTISIG_TRANSACTION,
                requiredSigners: [{ keyPath: "m/1854'/1815'/0'/0/1" }],
                additionalWitnessRequests: ["m/1854'/1815'/0'/0/2"],
            },
            result: {
                hash: '2cb5fd3a027578e5c0d06853690fb91b9403b6feda9032b1bf8df83bbad15465',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '021a000e3be05eb09051983cbf728322149cc5687a79f0a1dbccd25b3a754c59',
                        signature:
                            '7c69ad3122964c8f37f0a0a364ad187cc28b424ddca5c14429fc97461d416fa270c9cbd65a26b83149220f61c87b40c252638640c2b02f9a82489f12fe98be04',
                        chainCode: null,
                    },
                    {
                        type: 1,
                        pubKey: 'e03c8b809288457c44e6dac9bc03d7c91cc0b26b482ae370f6b58da7c1fa90ec',
                        signature:
                            '47685f84c364f2db7a7249119f159375adf539b721dcdee3959fb83389209166c433c22384fa3ef52f690f63c40904efbcce0d86fda1e826e4fe063a0255e503',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'ordinaryTransactionWithBothOutputFormats',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [
                    {
                        format: CardanoTxOutputSerializationFormat.ARRAY_LEGACY,
                        address: 'addr1w9rhu54nz94k9l5v6d9rzfs47h7dv7xffcwkekuxcx3evnqpvuxu0',
                        amount: '1',
                        tokenBundle: [
                            {
                                policyId:
                                    '95a292ffee938be03e9bae5657982a74e9014eb4960108c9e23a5b39',
                                tokenAmounts: [
                                    {
                                        assetNameBytes: '74652474436f696e',
                                        amount: '7878754',
                                    },
                                ],
                            },
                        ],
                        datumHash:
                            '3b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b7',
                    },
                    {
                        format: CardanoTxOutputSerializationFormat.MAP_BABBAGE,
                        address: 'addr1w9rhu54nz94k9l5v6d9rzfs47h7dv7xffcwkekuxcx3evnqpvuxu0',
                        amount: '1',
                        tokenBundle: [
                            {
                                policyId:
                                    '95a292ffee938be03e9bae5657982a74e9014eb4960108c9e23a5b39',
                                tokenAmounts: [
                                    {
                                        assetNameBytes: '74652474436f696e',
                                        amount: '7878754',
                                    },
                                ],
                            },
                        ],
                        datumHash:
                            '3b40265111d8bb3c3c608d95b3a0bf83461ace32d79336579a1939b3aad1c0b7',
                    },
                ],
                fee: FEE,
                ttl: TTL,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: 'b664d33bfcbfc1b54f34c813438ab4dac788ce715a3461f85142c4d19460e949',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            'e9ecd38c4c8219eca08971a6949971f3afb33e64f727e9958bfc51b42b913f445adec954d938b9bad0759740979d45f5e97da1581d1d588ff0acfbf53232e90e',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'ordinaryTransactionWithBabbageOutput',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.output_with_babbage_data],
                fee: FEE,
                ttl: TTL,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: '719d33e1e2811f82046951dccee1a9af82d8fe1d8abc36d581a9eccc421c3204',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            '57831ef649d0fd3fcda9ec218d071889dfd9296643a908101ae4a8030d053df4141b201dea9866ff63533547274db060abe7513989ab1299852b94db6236b20e',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'ordinaryTransactionWithLongBabbageOutput',
            params: {
                inputs: [SAMPLE_INPUTS.shelley_input],
                outputs: [SAMPLE_OUTPUTS.output_with_long_babbage_data_and_change_address],
                fee: FEE,
                ttl: TTL,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.ORDINARY_TRANSACTION,
            },
            result: {
                hash: '821e8163c5cf225c09f338f385c81e4326610f830e2abb89f9961e20741e6b70',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            '563c135e4a7eddbdcdf2e34f4f18b6e6d813d150a81cdeed2290fdc4b4884e2af0a849d7191713f4a26b15ebe35cb362b6d289b4030f79128070d5a5733c8909',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'plutusWithBabbageElementsAndSharedWithLedger',
            params: {
                inputs: [SAMPLE_INPUTS.plutus_input],
                outputs: [
                    SAMPLE_OUTPUTS.output_common_with_ledger,
                    SAMPLE_OUTPUTS.babbage_output_common_with_ledger,
                ],
                fee: FEE,
                ttl: TTL,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.PLUTUS_TRANSACTION,
                scriptDataHash: SCRIPT_DATA_HASH,
                collateralInputs: [SAMPLE_INPUTS.plutus_input],
                collateralReturn: {
                    format: CardanoTxOutputSerializationFormat.ARRAY_LEGACY,
                    address:
                        'addr1q84sh2j72ux0l03fxndjnhctdg7hcppsaejafsa84vh7lwgmcs5wgus8qt4atk45lvt4xfxpjtwfhdmvchdf2m3u3hlsd5tq5r',
                    amount: '2000000',
                    tokenBundle: [
                        {
                            policyId: '95a292ffee938be03e9bae5657982a74e9014eb4960108c9e23a5b39',
                            tokenAmounts: [
                                {
                                    assetNameBytes: '74652474436f696e',
                                    amount: '7878754',
                                },
                            ],
                        },
                    ],
                },
                totalCollateral: TOTAL_COLLATERAL,
                referenceInput: [SAMPLE_INPUTS.plutus_input],
            },
            result: {
                hash: '699d3267d8c59cfcb838385cd2fee864e9c2043b7b85d80e6626d88c1966dd71',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            '0ea26710d9fc8a321163139de2641241df4e54137641809b090b75b2d54a9aa868ff9c6e25d596498a17d6d75fc99bf3c45bebad520982075a5c12c836cdbb0d',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },

        {
            description: 'plutusWithDeviceOwnedCollateralReturn',
            params: {
                inputs: [SAMPLE_INPUTS.plutus_input],
                outputs: [SAMPLE_OUTPUTS.simple_shelley_output],
                fee: FEE,
                ttl: TTL,
                protocolMagic: PROTOCOL_MAGICS.mainnet,
                networkId: NETWORK_IDS.mainnet,
                signingMode: CardanoTxSigningMode.PLUTUS_TRANSACTION,
                scriptDataHash: SCRIPT_DATA_HASH,
                collateralInputs: [SAMPLE_INPUTS.plutus_input],
                collateralReturn: {
                    format: CardanoTxOutputSerializationFormat.ARRAY_LEGACY,
                    addressParameters: {
                        addressType: CardanoAddressType.BASE,
                        path: "m/1852'/1815'/0'/0/0",
                        stakingPath: "m/1852'/1815'/0'/2/0",
                    },
                    amount: '2000000',
                    tokenBundle: [
                        {
                            policyId: '95a292ffee938be03e9bae5657982a74e9014eb4960108c9e23a5b39',
                            tokenAmounts: [
                                {
                                    assetNameBytes: '74652474436f696e',
                                    amount: '7878754',
                                },
                            ],
                        },
                    ],
                },
            },
            result: {
                hash: 'c95a6f99f5763d89926b44b8a0f7fa12f14ee3978c120e42c581a3f47638d490',
                witnesses: [
                    {
                        type: 1,
                        pubKey: '5d010cf16fdeff40955633d6c565f3844a288a24967cf6b76acbeb271b4f13c1',
                        signature:
                            '495b8941fac6fd3f61de87c592f65f06bd4c8499a683a396382c3da89faca348d8559d3775bb5046be6213f4623a917fc3412b26065f943731769df3452d6308',
                        chainCode: null,
                    },
                ],
                auxiliaryDataSupplement: undefined,
            },
        },
    ].map(test => {
        if (test.legacyResults) {
            return test;
        }

        return { ...test, legacyResults: [legacyResults.minConnectVersion] };
    }),
};

export default cardanoSignTransaction;
