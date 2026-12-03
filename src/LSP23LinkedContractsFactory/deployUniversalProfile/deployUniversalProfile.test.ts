import { ethers } from 'hardhat';
import { expect } from 'chai';

// utils
import {
    deployUniversalProfile,
    LSP23LinkedContractsFactoryAddress,
    LSP23LinkedContractsFactoryV2Address,
} from '../..';

describe('deployUniversalProfile', () => {
    // TODO Find a way to test contract deployemnt without hardhat environment
    it.skip('should deploy and set data keys and data values correctly', async () => {});

    it('should use the LSP23 V2 factory by default and fail if it is not deployed on the network', async () => {
        const [signer] = await ethers.getSigners();

        await expect(deployUniversalProfile(signer, signer.address, [], [], [])).to.be.rejectedWith(
            `No LSP23 Linked Contracts Factory deployed at ${LSP23LinkedContractsFactoryV2Address} on this network.`,
        );
    });

    it('should use the factory passed as parameter (e.g. V1 for an existing V1 profile)', async () => {
        const [signer] = await ethers.getSigners();

        await expect(
            deployUniversalProfile(
                signer,
                signer.address,
                [],
                [],
                [],
                undefined,
                LSP23LinkedContractsFactoryAddress,
            ),
        ).to.be.rejectedWith(
            `No LSP23 Linked Contracts Factory deployed at ${LSP23LinkedContractsFactoryAddress} on this network.`,
        );
    });
});
