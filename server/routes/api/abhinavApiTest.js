const express = require('express');
const router = express.Router();
const { ethers } = require('ethers');


router.get('/', async (req, res) => {
  try {
    
    const provider = new ethers.JsonRpcProvider('https://eth-mainnet.g.alchemy.com/v2/KcRPDoJl4nfoMaGAISiNy');
    console.log('Connected to Ethereum Mainnet via 1RPC');

    //  Address WETH
    const contractAddress = '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2';

    //  ABI 
    const abi = [{"constant":true,"inputs":[],"name":"name","outputs":[{"name":"","type":"string"}],"payable":false,"stateMutability":"view","type":"function"},{"constant":false,"inputs":[{"name":"guy","type":"address"},{"name":"wad","type":"uint256"}],"name":"approve","outputs":[{"name":"","type":"bool"}],"payable":false,"stateMutability":"nonpayable","type":"function"},{"constant":true,"inputs":[],"name":"totalSupply","outputs":[{"name":"","type":"uint256"}],"payable":false,"stateMutability":"view","type":"function"},{"constant":false,"inputs":[{"name":"src","type":"address"},{"name":"dst","type":"address"},{"name":"wad","type":"uint256"}],"name":"transferFrom","outputs":[{"name":"","type":"bool"}],"payable":false,"stateMutability":"nonpayable","type":"function"},{"constant":false,"inputs":[{"name":"wad","type":"uint256"}],"name":"withdraw","outputs":[],"payable":false,"stateMutability":"nonpayable","type":"function"},{"constant":true,"inputs":[],"name":"decimals","outputs":[{"name":"","type":"uint8"}],"payable":false,"stateMutability":"view","type":"function"},{"constant":true,"inputs":[{"name":"","type":"address"}],"name":"balanceOf","outputs":[{"name":"","type":"uint256"}],"payable":false,"stateMutability":"view","type":"function"},{"constant":true,"inputs":[],"name":"symbol","outputs":[{"name":"","type":"string"}],"payable":false,"stateMutability":"view","type":"function"},{"constant":false,"inputs":[{"name":"dst","type":"address"},{"name":"wad","type":"uint256"}],"name":"transfer","outputs":[{"name":"","type":"bool"}],"payable":false,"stateMutability":"nonpayable","type":"function"},{"constant":false,"inputs":[],"name":"deposit","outputs":[],"payable":true,"stateMutability":"payable","type":"function"},{"constant":true,"inputs":[{"name":"","type":"address"},{"name":"","type":"address"}],"name":"allowance","outputs":[{"name":"","type":"uint256"}],"payable":false,"stateMutability":"view","type":"function"},{"payable":true,"stateMutability":"payable","type":"fallback"},{"anonymous":false,"inputs":[{"indexed":true,"name":"src","type":"address"},{"indexed":true,"name":"guy","type":"address"},{"indexed":false,"name":"wad","type":"uint256"}],"name":"Approval","type":"event"},{"anonymous":false,"inputs":[{"indexed":true,"name":"src","type":"address"},{"indexed":true,"name":"dst","type":"address"},{"indexed":false,"name":"wad","type":"uint256"}],"name":"Transfer","type":"event"},{"anonymous":false,"inputs":[{"indexed":true,"name":"dst","type":"address"},{"indexed":false,"name":"wad","type":"uint256"}],"name":"Deposit","type":"event"},{"anonymous":false,"inputs":[{"indexed":true,"name":"src","type":"address"},{"indexed":false,"name":"wad","type":"uint256"}],"name":"Withdrawal","type":"event"}];

    // connection
    const contract = new ethers.Contract(contractAddress, abi, provider);
    console.log('Contract instance created \n');

  
    const name = await contract.name();
    const symbol = await contract.symbol();
    const decimals = await contract.decimals();
    const totalSupply = await contract.totalSupply();

  
    const decimalsNum = Number(decimals);
    const totalSupplyStr = totalSupply.toString();
    const formattedTotalSupply = ethers.formatUnits(totalSupply, decimalsNum);


   console.log('--- Smart Contract Data Retrieved ---\n');

    console.log(`Name: ${name}`);
    console.log(`Symbol: ${symbol}`);
    console.log(`Decimals: ${decimalsNum}`);
    console.log(`Total Supply: ${formattedTotalSupply}\n`);

    console.log('-------------------------------------');
   

    // Send response
    res.json({
      success: true,
      data: {
        name,
        symbol,
        decimals: decimalsNum,
        totalSupply: totalSupplyStr,
        formattedTotalSupply: formattedTotalSupply
      }
    });
  } catch (err) {
    console.error('Blockchain Error:', err.message);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve data from blockchain',
      message: err.message
    });
  }
});

module.exports = router;
