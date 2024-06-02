// tslint:disable-next-line no-implicit-dependencies
import { assert } from "chai";

import { useEnvironment } from "./helpers";

describe("Klasmacan Hardhat plugin", function () {
  useEnvironment("hardhat-project");

  it("Should add the Klasmacan config to the etherscan config", function () {
    assert.deepEqual(this.hre.config.etherscan.customChains, [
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
      },
    ]);
  });
});
