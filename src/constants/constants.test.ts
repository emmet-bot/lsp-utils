import { expect } from 'chai';
import { getAddress } from 'ethers';

// constants
import { LSP23LinkedContractsFactoryAddress, LSP23LinkedContractsFactoryV2Address } from '..';

describe('constants', () => {
    describe('LSP23LinkedContractsFactory', () => {
        it('should keep the V1 factory address unchanged (existing profiles only)', () => {
            expect(LSP23LinkedContractsFactoryAddress).to.equal(
                '0x2300000A84D25dF63081feAa37ba6b62C4c89a30',
            );
        });

        it('should export the V2 factory address (new profiles)', () => {
            expect(LSP23LinkedContractsFactoryV2Address).to.equal(
                '0x2302222D55e2087a5e092E57e1D35Ed24C4123E3',
            );
        });

        it('should export checksummed and distinct factory addresses', () => {
            expect(getAddress(LSP23LinkedContractsFactoryAddress)).to.equal(
                LSP23LinkedContractsFactoryAddress,
            );
            expect(getAddress(LSP23LinkedContractsFactoryV2Address)).to.equal(
                LSP23LinkedContractsFactoryV2Address,
            );
            expect(LSP23LinkedContractsFactoryV2Address).to.not.equal(
                LSP23LinkedContractsFactoryAddress,
            );
        });
    });
});
