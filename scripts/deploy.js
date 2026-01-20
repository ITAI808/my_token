const hre = require("hardhat");

async function main() {
  // Get the contract factory
  const MyToken = await hre.ethers.getContractFactory("MyToken");

  // Deploy with constructor arguments
  const myToken = await MyToken.deploy(
    "My Token",            // name
    "MTK",                 // symbol
    hre.ethers.parseUnits("1000000", 18) // 1,000,000 tokens
  );

  await myToken.waitForDeployment();

  // Get the deployed address
  console.log(`MyToken deployed to: ${myToken.target}`); // for ethers v6
  // For ethers v5: console.log(`MyToken deployed to: ${myToken.address}`);
}

// Run the deployment
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
