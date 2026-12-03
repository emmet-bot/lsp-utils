import { LSP3ProfileMetadataJSON, LSP4DigitalAssetMetadataJSON } from '@lukso/lsp-smart-contracts';

export const defaultLSP3ProfileMetadata: LSP3ProfileMetadataJSON = {
    LSP3Profile: {
        name: '',
        description: '',
        links: [],
        avatar: [],
        profileImage: [],
        backgroundImage: [],
        tags: [],
    },
};

export const defaultLSP4AssetMetadata: LSP4DigitalAssetMetadataJSON = {
    LSP4Metadata: {
        name: '',
        description: '',
        links: [],
        images: [],
        assets: [],
        icon: [],
        attributes: [],
    },
};

export const defaultIpfsGateway = 'https://api.universalprofile.cloud/ipfs/';

/**
 * LSP23 Linked Contracts Factory V1. **Existing profiles only.**
 *
 * V1 does not include the primary contract's initialization calldata in the proxy salt,
 * so a third party can occupy a predicted address with a different initialization.
 * Keep using it only to redeploy (e.g. cross-chain) a profile that was originally created with V1,
 * because the profile's address depends on the factory it was created with.
 * New profiles must use {@link LSP23LinkedContractsFactoryV2Address}.
 */
export const LSP23LinkedContractsFactoryAddress = '0x2300000A84D25dF63081feAa37ba6b62C4c89a30';

/**
 * LSP23 Linked Contracts Factory V2. Use it for **new profiles**.
 *
 * Same ABI, events and structs as V1, but the primary proxy salt also commits to
 * `primaryContractDeploymentInit.initializationCalldata`.
 * Deployed at the same address on every chain where it exists (currently LUKSO mainnet and testnet).
 */
export const LSP23LinkedContractsFactoryV2Address = '0x2302222D55e2087a5e092E57e1D35Ed24C4123E3';

export const upPostDeploymentModuleAddress = '0x000000000066093407b6704B89793beFfD0D8F00';

export const UniversalProfileInitAddress = '0x3024D38EA2434BA6635003Dc1BDC0daB5882ED4F';
export const LSP6KeyManagerInitAddress = ' 0x2Fe3AeD98684E7351aD2D408A43cE09a738BF8a4';
export const LSP7MintableInitAddress = '0x28B7CcdaD1E15cCbDf380c439Cc1F2EBe7f5B2d8';
export const LSP8MintableInitAddress = '0xd787a2f6B14d4dcC2fb897f40b87f2Ff63a07997';
export const LSP1UniversalReceiverDelegateUPAddress = '0x7870C5B8BC9572A8001C3f96f7ff59961B23500D';
