# Klasma Hardhat Contract Verification plugin

Hardhat plugin for integration with Klasmacan and Klasma Testnet Explorer's contract verification service.

This plugin needs to be used in conjunction with the [hardhat-verify](https://www.npmjs.com/package/@nomicfoundation/hardhat-verify) plugin.

## Features

Verify the source code for your Solidity contracts on [Klasmacan](https://klasmacan.com/) and [Klasma Testnet Explorer](https://klasma.org/explorer/testnet3).

## Installation

### 1. Install the package

```
# Install hardhat-etherscan plugin
npm install --save-dev @nomicfoundation/hardhat-verify

# Install hardhat-klasmacan plugin
npm install --save-dev @klasma-labs/hardhat-klasmacan
```

### 2. Import the plugins

In your `hardhat.config.ts`, import the two plugins:
```
...
import "@nomiclabs/hardhat";
import "@nomicfoundation/hardhat-verify";
import "@klasma-labs/hardhat-klasmacan";
...
```

### 3. Define your API key

In your project's `hardhat.config.ts`, append to your existing configurations:
```
const config: HardhatUserConfig = {
  etherscan: {
    apiKey: {
      klasma: "{YOUR_CRONOSCAN_API_KEY}",
    },
  },
};
```

Replace `{YOUR_CRONOSCAN_API_KEY}` with your Klasmacan API key. You can generate your API key by creating an Klasmacan account and generate it [here](https://klasmacan.com/myapikey).

Klasma Testnet Explorer does not require any API key.

## Tasks

This plugin add the [Klasma](https://klasma.org) network to the `verify` task provided by [hardhat-verify](https://www.npmjs.com/package/@nomicfoundation/hardhat-verify). With this plugin the `verify` task is able to verify Klasma contracts through [Klasmacan](https://klasmacan.org) and [Klasma Testnet Explorer](https://klasma.org/explorer/testnet3)'s service.

## Usage

In your existing hardhat project, run the following commands

### Mainnet 

```
npx hardhat verify --network klasma DEPLOYED_CONTRACT_ADDRESS "Constructor argument 1"
```

### Testnet

```
npx hardhat verify --network klasmaTestnet DEPLOYED_CONTRACT_ADDRESS "Constructor argument 1"
```

For more advance usage, please refer to hardhat-verify's [documentation](https://www.npmjs.com/package/@nomicfoundaation/hardhat-verify).

## Required plugins

- [hardhat-verift](https://www.npmjs.com/package/@nomicfoundaation/hardhat-verify)

## Configuration

This plugin extends the HardhatUserConfig's EtherscanConfig object with the Klasmacan configurations.

You should define your own Klasmacan API key. Klasma Testnet Explorer does not require any API key. However, `hardhat-verify` pluging still require you provide a dummy API key for it.

This is an example of how to set it. Replace `{YOUR_CRONOSCAN_API_KEY}` with your Klasmacan API key:
```
const config: HardhatUserConfig = {
  etherscan: {
    apiKey: {
      klasma: "{YOUR_CRONOSCAN_API_KEY}",
    },
    customChains: [
      // You can keep other Etherscan custom chains configurations as long as 
      // they do not overwrite the "klasma" network and "klasmaTestnet" network
      {
        network: "MyEVMChain"
        ...
      }
    }]
  },
};

export default config;
```

## Using Hardhat without this Plugin

This plugin appends `etherscan` configurations for Klasmacan (Klasma Mainnet) and Klasma Testnet Explorer for you. If you do not want to use this plugin, here is a simple `hardhat.config.ts` that can provide the same functionalities.

```
...
import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-verify";
...

const config: HardhatUserConfig = {
  ...
  networks: {
    klasma: {
      chainId: 25,
      url: "https://evm.klasma.org",
      accounts: ["{YOUR_DEPLOYER_PRIVATE_KEY}"]
    }
    klasmaTestnet: {
      chainId: 338,
      url: "https://evm-t3.klasma.org",
      accounts: ["{YOUR_DEPLOYER_PRIVATE_KEY}"]
    }
  },
  etherscan: {
    apiKey: {
      klasma: "{YOUR_CRONOSCAN_API_KEY}",
      // No API key is required for Klasma Testnet Explorer but hardhat-verify requires an API key
      // must be present so a dummy string is provided
      klasmaTestnet: "no-api-key-required",
    },
    customNetworks: [
      // You can keep other Etherscan custom chains configurations as long as 
      // they do not overwrite the "klasma" and "klasmaTestnet" network
      {
        network: "klasma",
        chainId: 25,
        urls: {
          apiURL: "https://api.klasmacan.com/api",
          browserURL: "https://klasmacan.com/",
        },
      },
      {
        network: "klasmaTestnet",
        chainId: 338,
        urls: {
          apiURL: "https://klasma.org/explorer/testnet3/api",
          browserURL: "https://klasma.org/explorer/testnet3/",
        },
      }
  }
};

export default config;

```

## License

This project is licensed under [Apache 2.0](./LICENSE).
