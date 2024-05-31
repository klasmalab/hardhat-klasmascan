import { extendConfig } from "hardhat/config";
import { HardhatConfig, HardhatUserConfig } from "hardhat/types";

extendConfig(
  (config: HardhatConfig, userConfig: Readonly<HardhatUserConfig>) => {
    if (typeof userConfig.etherscan?.apiKey === "undefined") {
      config.etherscan.apiKey = {
        klasmaTestnet: "no-api-key-required",
      };
    } else {
      if (typeof userConfig.etherscan?.apiKey !== "string") {
        config.etherscan.apiKey = {
          klasmaTestnet: "no-api-key-required",
          ...userConfig.etherscan.apiKey,
        };
      }
    }
    config.etherscan.customChains.push({
      network: "klasma",
      chainId: 25,
      urls: {
        apiURL: "https://api.klasmacan.com/api",
        browserURL: "https://klasmacan.com/",
      },
    });
    config.etherscan.customChains.push({
      network: "klasmaTestnet",
      chainId: 338,
      urls: {
        apiURL: "https://klasma.org/explorer/testnet3/api",
        browserURL: "https://klasma.org/explorer/testnet3/",
      },
    });
  },
);
