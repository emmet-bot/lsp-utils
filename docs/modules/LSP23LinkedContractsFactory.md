# Module: LSP23LinkedContractsFactory

## LSP23

### deployUniversalProfile

▸ **deployUniversalProfile**(`signer`, `mainController`, `additionalDataKeys`, `additionalDataValues`, `additionalControllers`, `salt?`, `factoryAddress?`): `Promise`\<\{ `keyManagerAddress`: `string` ; `universalProfileAddress`: `string` }\>

Deploy Universal Profile with Key Manager using LSP23 Linked Contracts Factory.

#### Parameters

| Name                    | Type                 | Description                                                                                                                                                                                                                                                                                                                                                                                                                       |
| :---------------------- | :------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `signer`                | `Signer` \| `Wallet` | The signer used to deploy the contracts, needs to have native token for gas fees.                                                                                                                                                                                                                                                                                                                                                 |
| `mainController`        | `BytesLike`          | The main controller for the Unviersal Profile.                                                                                                                                                                                                                                                                                                                                                                                    |
| `additionalDataKeys`    | `BytesLike`[]        | Data keys that you want to set on deployment.                                                                                                                                                                                                                                                                                                                                                                                     |
| `additionalDataValues`  | `BytesLike`[]        | Data values that you want to set on deployment.                                                                                                                                                                                                                                                                                                                                                                                   |
| `additionalControllers` | `LSP6Controller`[]   | Additional controllers for the deployed Universal Profile.                                                                                                                                                                                                                                                                                                                                                                        |
| `salt?`                 | `BytesLike`          | Optional salt for the Universal Profile deployment, random if not provided.                                                                                                                                                                                                                                                                                                                                                       |
| `factoryAddress?`       | `string`             | The LSP23 Linked Contracts Factory to use. Defaults to `LSP23LinkedContractsFactoryV2Address`, which every new profile must use. Only pass another factory to redeploy an existing profile (e.g. on another chain) with the same parameters: then pass the factory that profile was created with (`LSP23LinkedContractsFactoryAddress` for every profile created with V1), because the predicted addresses depend on the factory. |

#### Returns

`Promise`\<\{ `keyManagerAddress`: `string` ; `universalProfileAddress`: `string` }\>

The addresses of the Universal Profile & Key Manager.

**`Throws`**

When no contract is deployed at `factoryAddress` on the signer's network.

**`Since`**

v0.0.2

#### Defined in

[LSP23LinkedContractsFactory/deployUniversalProfile/deployUniversalProfile.ts:34](https://github.com/lukso-network/lsp-utils/blob/309c96ce8e1c657ee24b38cdd9cd4a8faba83bcf/src/LSP23LinkedContractsFactory/deployUniversalProfile/deployUniversalProfile.ts#L34)
