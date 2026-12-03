"use strict";
// Auto-generated CommonJS bundle for @warganetwork/sdk (dual ESM + CJS support)

// Auto-generated pure-JS browser-compatible ABI bundle (Vyper 0.4.3+commit.bff19ea2)
// Pure JavaScript ESM exports — works natively in browsers, Edge runtimes, and Node.js.

const WargaCoinAbi = Object.freeze([{"name":"Transfer","inputs":[{"name":"sender","type":"address","indexed":true},{"name":"receiver","type":"address","indexed":true},{"name":"value","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"Approval","inputs":[{"name":"owner","type":"address","indexed":true},{"name":"spender","type":"address","indexed":true},{"name":"value","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"FeeBurned","inputs":[{"name":"burner","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"EmergencyPauseToggled","inputs":[{"name":"paused","type":"bool","indexed":false}],"anonymous":false,"type":"event"},{"name":"GovernanceUpdated","inputs":[{"name":"previousGovernance","type":"address","indexed":true},{"name":"newGovernance","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"stateMutability":"nonpayable","type":"function","name":"transfer","inputs":[{"name":"to","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"transferFrom","inputs":[{"name":"src","type":"address"},{"name":"dst","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"approve","inputs":[{"name":"spender","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"burn","inputs":[{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"set_governance_multisig","inputs":[{"name":"_new_governance","type":"address"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"toggle_pause","inputs":[],"outputs":[]},{"stateMutability":"view","type":"function","name":"name","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"symbol","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"decimals","inputs":[],"outputs":[{"name":"","type":"uint8"}]},{"stateMutability":"view","type":"function","name":"totalSupply","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"MAX_SUPPLY","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"POC_ECOSYSTEM_ALLOC","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"TREASURY_LP_ALLOC","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"VALIDATOR_STAKING_ALLOC","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"CORE_STRATEGIC_ALLOC","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"balanceOf","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"allowance","inputs":[{"name":"arg0","type":"address"},{"name":"arg1","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"governance_multisig","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"paused","inputs":[],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"view","type":"function","name":"total_burned","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"nonpayable","type":"constructor","inputs":[{"name":"_poc_ecosystem_vault","type":"address"},{"name":"_treasury_lp_vault","type":"address"},{"name":"_validator_treasury","type":"address"},{"name":"_core_strategic_vault","type":"address"},{"name":"_governance_multisig","type":"address"}],"outputs":[]}]);

const WrgVaultAbi = Object.freeze([{"name":"Deposit","inputs":[{"name":"sender","type":"address","indexed":true},{"name":"token","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"ProposalCreated","inputs":[{"name":"proposal_id","type":"uint256","indexed":true},{"name":"target","type":"address","indexed":true},{"name":"token","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false},{"name":"description","type":"string","indexed":false}],"anonymous":false,"type":"event"},{"name":"ProposalSigned","inputs":[{"name":"proposal_id","type":"uint256","indexed":true},{"name":"signer","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"name":"ProposalExecuted","inputs":[{"name":"proposal_id","type":"uint256","indexed":true},{"name":"target","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"stateMutability":"payable","type":"fallback"},{"stateMutability":"nonpayable","type":"function","name":"propose_transfer","inputs":[{"name":"target","type":"address"},{"name":"token","type":"address"},{"name":"amount","type":"uint256"},{"name":"description","type":"string"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"nonpayable","type":"function","name":"confirm_proposal","inputs":[{"name":"proposal_id","type":"uint256"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"execute_proposal","inputs":[{"name":"proposal_id","type":"uint256"}],"outputs":[]},{"stateMutability":"view","type":"function","name":"is_signer","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"view","type":"function","name":"signers","inputs":[{"name":"arg0","type":"uint256"}],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"threshold","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"proposals","inputs":[{"name":"arg0","type":"uint256"}],"outputs":[{"name":"","type":"tuple","components":[{"name":"target","type":"address"},{"name":"token","type":"address"},{"name":"amount","type":"uint256"},{"name":"description","type":"string"},{"name":"confirmations","type":"uint256"},{"name":"executed","type":"bool"}]}]},{"stateMutability":"view","type":"function","name":"proposal_signed","inputs":[{"name":"arg0","type":"uint256"},{"name":"arg1","type":"address"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"view","type":"function","name":"proposal_count","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"nonpayable","type":"constructor","inputs":[{"name":"_signers","type":"address[]"},{"name":"_threshold","type":"uint256"}],"outputs":[]}]);

const MerchantEscrowAbi = Object.freeze([{"name":"EscrowLocked","inputs":[{"name":"order_id","type":"bytes32","indexed":true},{"name":"buyer","type":"address","indexed":true},{"name":"merchant","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"EscrowReleased","inputs":[{"name":"order_id","type":"bytes32","indexed":true},{"name":"merchant","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"EscrowRefunded","inputs":[{"name":"order_id","type":"bytes32","indexed":true},{"name":"buyer","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false},{"name":"reason","type":"string","indexed":false}],"anonymous":false,"type":"event"},{"stateMutability":"nonpayable","type":"function","name":"lock_order","inputs":[{"name":"order_id","type":"bytes32"},{"name":"merchant","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"release_escrow","inputs":[{"name":"order_id","type":"bytes32"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"refund_escrow","inputs":[{"name":"order_id","type":"bytes32"},{"name":"reason","type":"string"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"view","type":"function","name":"orders","inputs":[{"name":"arg0","type":"bytes32"}],"outputs":[{"name":"","type":"tuple","components":[{"name":"buyer","type":"address"},{"name":"merchant","type":"address"},{"name":"amount","type":"uint256"},{"name":"is_active","type":"bool"},{"name":"is_settled","type":"bool"}]}]},{"stateMutability":"view","type":"function","name":"settlement_token","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"operator","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"nonpayable","type":"constructor","inputs":[{"name":"_token","type":"address"},{"name":"_operator","type":"address"}],"outputs":[]}]);

const ValidatorRegistryAbi = Object.freeze([{"name":"ValidatorRegistered","inputs":[{"name":"val_id","type":"bytes32","indexed":true},{"name":"node_pubkey","type":"address","indexed":true},{"name":"voting_signer","type":"address","indexed":false},{"name":"treasury_authority","type":"address","indexed":false},{"name":"tier","type":"string","indexed":false},{"name":"stake_weight","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"ValidatorSlashed","inputs":[{"name":"val_id","type":"bytes32","indexed":true},{"name":"slasher","type":"address","indexed":true},{"name":"penalty_weight","type":"uint256","indexed":false},{"name":"reason","type":"string","indexed":false}],"anonymous":false,"type":"event"},{"stateMutability":"nonpayable","type":"function","name":"register_validator","inputs":[{"name":"val_id","type":"bytes32"},{"name":"node_pubkey","type":"address"},{"name":"voting_signer","type":"address"},{"name":"treasury_authority","type":"address"},{"name":"tier","type":"string"},{"name":"region","type":"string"},{"name":"stake_weight","type":"uint256"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"slash_validator","inputs":[{"name":"val_id","type":"bytes32"},{"name":"penalty","type":"uint256"},{"name":"reason","type":"string"}],"outputs":[]},{"stateMutability":"view","type":"function","name":"validators","inputs":[{"name":"arg0","type":"bytes32"}],"outputs":[{"name":"","type":"tuple","components":[{"name":"node_pubkey","type":"address"},{"name":"voting_signer","type":"address"},{"name":"treasury_authority","type":"address"},{"name":"tier","type":"string"},{"name":"region","type":"string"},{"name":"stake_weight","type":"uint256"},{"name":"slashing_count","type":"uint256"},{"name":"is_active","type":"bool"},{"name":"is_jailed","type":"bool"}]}]},{"stateMutability":"view","type":"function","name":"validator_keys","inputs":[{"name":"arg0","type":"uint256"}],"outputs":[{"name":"","type":"bytes32"}]},{"stateMutability":"view","type":"function","name":"total_active_weight","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"governance","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"nonpayable","type":"constructor","inputs":[{"name":"_governance","type":"address"}],"outputs":[]}]);

const MerchantKYCBadgeNFTAbi = Object.freeze([{"name":"Transfer","inputs":[{"name":"sender","type":"address","indexed":true},{"name":"receiver","type":"address","indexed":true},{"name":"tokenId","type":"uint256","indexed":true}],"anonymous":false,"type":"event"},{"name":"Locked","inputs":[{"name":"tokenId","type":"uint256","indexed":true}],"anonymous":false,"type":"event"},{"name":"MerchantKYCBadgeMinted","inputs":[{"name":"tokenId","type":"uint256","indexed":true},{"name":"recipient","type":"address","indexed":true},{"name":"storeId","type":"string","indexed":false},{"name":"storeName","type":"string","indexed":false},{"name":"kycHash","type":"string","indexed":false},{"name":"verifiedAt","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"MerchantKYCBadgeRevoked","inputs":[{"name":"tokenId","type":"uint256","indexed":true},{"name":"storeId","type":"string","indexed":false},{"name":"revokedBy","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"name":"MinterUpdated","inputs":[{"name":"previousMinter","type":"address","indexed":true},{"name":"newMinter","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"name":"OwnershipTransferred","inputs":[{"name":"previousOwner","type":"address","indexed":true},{"name":"newOwner","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"stateMutability":"view","type":"function","name":"supportsInterface","inputs":[{"name":"interface_id","type":"bytes4"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"view","type":"function","name":"locked","inputs":[{"name":"tokenId","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"view","type":"function","name":"balanceOf","inputs":[{"name":"account","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"ownerOf","inputs":[{"name":"tokenId","type":"uint256"}],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"tokenURI","inputs":[{"name":"tokenId","type":"uint256"}],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"getApproved","inputs":[{"name":"tokenId","type":"uint256"}],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"isApprovedForAll","inputs":[{"name":"account","type":"address"},{"name":"operator","type":"address"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"setMinter","inputs":[{"name":"new_minter","type":"address"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"transferOwnership","inputs":[{"name":"new_owner","type":"address"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"mintBadge","inputs":[{"name":"recipient","type":"address"},{"name":"store_id","type":"string"},{"name":"store_name","type":"string"},{"name":"kyc_hash","type":"string"},{"name":"metadata_uri","type":"string"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"nonpayable","type":"function","name":"revokeBadge","inputs":[{"name":"tokenId","type":"uint256"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"approve","inputs":[{"name":"approved","type":"address"},{"name":"tokenId","type":"uint256"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"setApprovalForAll","inputs":[{"name":"operator","type":"address"},{"name":"approved","type":"bool"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"transferFrom","inputs":[{"name":"sender","type":"address"},{"name":"receiver","type":"address"},{"name":"tokenId","type":"uint256"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"safeTransferFrom","inputs":[{"name":"sender","type":"address"},{"name":"receiver","type":"address"},{"name":"tokenId","type":"uint256"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"safeTransferFrom","inputs":[{"name":"sender","type":"address"},{"name":"receiver","type":"address"},{"name":"tokenId","type":"uint256"},{"name":"data","type":"bytes"}],"outputs":[]},{"stateMutability":"view","type":"function","name":"name","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"symbol","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"owner","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"minter","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"total_supply","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"next_token_id","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"store_to_token_id","inputs":[{"name":"arg0","type":"string"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"token_to_store_id","inputs":[{"name":"arg0","type":"uint256"}],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"store_name_of","inputs":[{"name":"arg0","type":"uint256"}],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"kyc_hash_of","inputs":[{"name":"arg0","type":"uint256"}],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"verified_at_of","inputs":[{"name":"arg0","type":"uint256"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"is_store_verified","inputs":[{"name":"arg0","type":"string"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"constructor","inputs":[],"outputs":[]}]);

const IDRTokenAbi = Object.freeze([{"name":"Transfer","inputs":[{"name":"sender","type":"address","indexed":true},{"name":"receiver","type":"address","indexed":true},{"name":"value","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"Approval","inputs":[{"name":"owner","type":"address","indexed":true},{"name":"spender","type":"address","indexed":true},{"name":"value","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"MintApproved","inputs":[{"name":"caller","type":"address","indexed":true},{"name":"recipient","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"BurnApproved","inputs":[{"name":"burner","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"CustodianUpdated","inputs":[{"name":"previousCustodian","type":"address","indexed":true},{"name":"newCustodian","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"stateMutability":"nonpayable","type":"function","name":"transfer","inputs":[{"name":"dst","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"transferFrom","inputs":[{"name":"src","type":"address"},{"name":"dst","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"approve","inputs":[{"name":"spender","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"mint","inputs":[{"name":"to","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"burn","inputs":[{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"set_owner","inputs":[{"name":"_new_owner","type":"address"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"toggle_pause","inputs":[],"outputs":[]},{"stateMutability":"view","type":"function","name":"name","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"symbol","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"decimals","inputs":[],"outputs":[{"name":"","type":"uint8"}]},{"stateMutability":"view","type":"function","name":"totalSupply","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"balanceOf","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"allowance","inputs":[{"name":"arg0","type":"address"},{"name":"arg1","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"owner","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"paused","inputs":[],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"constructor","inputs":[{"name":"_initial_owner","type":"address"},{"name":"_initial_recipient","type":"address"},{"name":"_initial_supply","type":"uint256"}],"outputs":[]}]);

const USDTTokenAbi = Object.freeze([{"name":"Transfer","inputs":[{"name":"sender","type":"address","indexed":true},{"name":"receiver","type":"address","indexed":true},{"name":"value","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"Approval","inputs":[{"name":"owner","type":"address","indexed":true},{"name":"spender","type":"address","indexed":true},{"name":"value","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"MintApproved","inputs":[{"name":"caller","type":"address","indexed":true},{"name":"recipient","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"BurnApproved","inputs":[{"name":"burner","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"CustodianUpdated","inputs":[{"name":"previousCustodian","type":"address","indexed":true},{"name":"newCustodian","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"stateMutability":"nonpayable","type":"function","name":"transfer","inputs":[{"name":"dst","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"transferFrom","inputs":[{"name":"src","type":"address"},{"name":"dst","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"approve","inputs":[{"name":"spender","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"mint","inputs":[{"name":"to","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"burn","inputs":[{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"set_owner","inputs":[{"name":"_new_owner","type":"address"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"toggle_pause","inputs":[],"outputs":[]},{"stateMutability":"view","type":"function","name":"name","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"symbol","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"decimals","inputs":[],"outputs":[{"name":"","type":"uint8"}]},{"stateMutability":"view","type":"function","name":"totalSupply","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"balanceOf","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"allowance","inputs":[{"name":"arg0","type":"address"},{"name":"arg1","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"owner","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"paused","inputs":[],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"constructor","inputs":[{"name":"_initial_owner","type":"address"},{"name":"_initial_recipient","type":"address"},{"name":"_initial_supply","type":"uint256"}],"outputs":[]}]);

const JPYTokenAbi = Object.freeze([{"name":"Transfer","inputs":[{"name":"sender","type":"address","indexed":true},{"name":"receiver","type":"address","indexed":true},{"name":"value","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"Approval","inputs":[{"name":"owner","type":"address","indexed":true},{"name":"spender","type":"address","indexed":true},{"name":"value","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"MintApproved","inputs":[{"name":"caller","type":"address","indexed":true},{"name":"recipient","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"BurnApproved","inputs":[{"name":"burner","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"CustodianUpdated","inputs":[{"name":"previousCustodian","type":"address","indexed":true},{"name":"newCustodian","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"stateMutability":"nonpayable","type":"function","name":"transfer","inputs":[{"name":"dst","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"transferFrom","inputs":[{"name":"src","type":"address"},{"name":"dst","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"approve","inputs":[{"name":"spender","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"mint","inputs":[{"name":"to","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"burn","inputs":[{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"set_owner","inputs":[{"name":"_new_owner","type":"address"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"toggle_pause","inputs":[],"outputs":[]},{"stateMutability":"view","type":"function","name":"name","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"symbol","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"decimals","inputs":[],"outputs":[{"name":"","type":"uint8"}]},{"stateMutability":"view","type":"function","name":"totalSupply","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"balanceOf","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"allowance","inputs":[{"name":"arg0","type":"address"},{"name":"arg1","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"owner","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"paused","inputs":[],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"constructor","inputs":[{"name":"_initial_owner","type":"address"},{"name":"_initial_recipient","type":"address"},{"name":"_initial_supply","type":"uint256"}],"outputs":[]}]);

const WargaSwapV3PoolAbi = Object.freeze([{"name":"LiquidityAdded","inputs":[{"name":"provider","type":"address","indexed":true},{"name":"recipient","type":"address","indexed":true},{"name":"amount0","type":"uint256","indexed":false},{"name":"amount1","type":"uint256","indexed":false},{"name":"liquidity","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"LiquidityRemoved","inputs":[{"name":"provider","type":"address","indexed":true},{"name":"recipient","type":"address","indexed":true},{"name":"amount0","type":"uint256","indexed":false},{"name":"amount1","type":"uint256","indexed":false},{"name":"liquidity","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"Swap","inputs":[{"name":"sender","type":"address","indexed":true},{"name":"recipient","type":"address","indexed":true},{"name":"tokenIn","type":"address","indexed":true},{"name":"amountIn","type":"uint256","indexed":false},{"name":"amountOut","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"Sync","inputs":[{"name":"reserve0","type":"uint256","indexed":false},{"name":"reserve1","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"stateMutability":"view","type":"function","name":"get_reserves","inputs":[],"outputs":[{"name":"","type":"uint256"},{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"get_amount_out","inputs":[{"name":"token_in","type":"address"},{"name":"amount_in","type":"uint256"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"nonpayable","type":"function","name":"add_liquidity","inputs":[{"name":"amount0_desired","type":"uint256"},{"name":"amount1_desired","type":"uint256"},{"name":"amount0_min","type":"uint256"},{"name":"amount1_min","type":"uint256"},{"name":"recipient","type":"address"}],"outputs":[{"name":"","type":"uint256"},{"name":"","type":"uint256"},{"name":"","type":"uint256"}]},{"stateMutability":"nonpayable","type":"function","name":"remove_liquidity","inputs":[{"name":"liquidity","type":"uint256"},{"name":"amount0_min","type":"uint256"},{"name":"amount1_min","type":"uint256"},{"name":"recipient","type":"address"}],"outputs":[{"name":"","type":"uint256"},{"name":"","type":"uint256"}]},{"stateMutability":"nonpayable","type":"function","name":"swap","inputs":[{"name":"token_in","type":"address"},{"name":"amount_in","type":"uint256"},{"name":"min_amount_out","type":"uint256"},{"name":"recipient","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"FEE_BPS","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"BPS_DENOM","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"MINIMUM_LIQUIDITY","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"token0","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"token1","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"reserve0","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"reserve1","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"total_supply","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"lp_balance","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"nonpayable","type":"constructor","inputs":[{"name":"_token0","type":"address"},{"name":"_token1","type":"address"}],"outputs":[]}]);

const QuantumGuardVaultAbi = Object.freeze([{"name":"Deposit","inputs":[{"name":"sender","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"WithdrawalCommitted","inputs":[{"name":"commit_hash","type":"bytes32","indexed":true},{"name":"committer","type":"address","indexed":true},{"name":"commit_block","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"QuantumWithdrawalExecuted","inputs":[{"name":"nonce","type":"uint256","indexed":true},{"name":"recipient","type":"address","indexed":true},{"name":"token","type":"address","indexed":false},{"name":"amount","type":"uint256","indexed":false},{"name":"new_pq_anchor","type":"bytes32","indexed":false}],"anonymous":false,"type":"event"},{"name":"QuantumAnchorRotated","inputs":[{"name":"nonce","type":"uint256","indexed":true},{"name":"new_pq_anchor","type":"bytes32","indexed":false}],"anonymous":false,"type":"event"},{"stateMutability":"payable","type":"fallback"},{"stateMutability":"view","type":"function","name":"compute_commit_hash","inputs":[{"name":"secret_preimage","type":"bytes"},{"name":"next_pq_anchor","type":"bytes32"},{"name":"recipient","type":"address"},{"name":"token","type":"address"},{"name":"amount","type":"uint256"},{"name":"committer","type":"address"},{"name":"vault_nonce","type":"uint256"}],"outputs":[{"name":"","type":"bytes32"}]},{"stateMutability":"nonpayable","type":"function","name":"commit_withdrawal","inputs":[{"name":"commit_hash","type":"bytes32"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"reveal_and_execute","inputs":[{"name":"secret_preimage","type":"bytes"},{"name":"next_pq_anchor","type":"bytes32"},{"name":"recipient","type":"address"},{"name":"token","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"rotate_anchor","inputs":[{"name":"secret_preimage","type":"bytes"},{"name":"next_pq_anchor","type":"bytes32"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"toggle_pause","inputs":[],"outputs":[]},{"stateMutability":"view","type":"function","name":"owner","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"current_pq_anchor","inputs":[],"outputs":[{"name":"","type":"bytes32"}]},{"stateMutability":"view","type":"function","name":"min_commit_blocks","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"nonce","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"paused","inputs":[],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"view","type":"function","name":"pending_commits","inputs":[{"name":"arg0","type":"bytes32"}],"outputs":[{"name":"","type":"tuple","components":[{"name":"committer","type":"address"},{"name":"commit_block","type":"uint256"},{"name":"consumed","type":"bool"}]}]},{"stateMutability":"nonpayable","type":"constructor","inputs":[{"name":"_initial_pq_anchor","type":"bytes32"},{"name":"_min_commit_blocks","type":"uint256"}],"outputs":[]}]);

const ABIS = Object.freeze({
  WargaCoin: WargaCoinAbi,
  WrgVault: WrgVaultAbi,
  MerchantEscrow: MerchantEscrowAbi,
  ValidatorRegistry: ValidatorRegistryAbi,
  MerchantKYCBadgeNFT: MerchantKYCBadgeNFTAbi,
  IDRToken: IDRTokenAbi,
  USDTToken: USDTTokenAbi,
  JPYToken: JPYTokenAbi,
  WargaSwapV3Pool: WargaSwapV3PoolAbi,
  QuantumGuardVault: QuantumGuardVaultAbi,
});


/**
 * Warga Network Layer-1 Mainnet configuration (compatible with browsers, ethers v6, & viem).
 */
const WARGA_MAINNET = Object.freeze({
  id: 882026,
  chainIdHex: "0xd756a",
  name: "Warga Network Mainnet",
  network: "warga-mainnet",
  nativeCurrency: {
    name: "WargaCoin",
    symbol: "WRG",
    decimals: 18,
  },
  rpcUrls: {
    default: { http: ["https://warganetwork.org/rpc"] },
    public: { http: ["https://warganetwork.org/rpc"] },
  },
  blockExplorers: {
    default: {
      name: "WargaScan",
      url: "https://warganetwork.org/explorer",
    },
  },
  iconUrls: [
    "https://warganetwork.org/wrg-token.png",
    "https://warganetwork.org/wrg-256.png",
  ],
});

/**
 * Warga Network Public Testnet configuration.
 */
const WARGA_TESTNET = Object.freeze({
  id: 2027,
  chainIdHex: "0x7eb",
  name: "Warga Network Testnet",
  network: "warga-testnet",
  nativeCurrency: {
    name: "Test WargaCoin",
    symbol: "tWRG",
    decimals: 18,
  },
  rpcUrls: {
    default: { http: ["https://warganetwork.org/rpc/testnet"] },
    public: { http: ["https://warganetwork.org/rpc/testnet"] },
  },
  blockExplorers: {
    default: {
      name: "WargaScan Testnet",
      url: "https://warganetwork.org/explorer",
    },
  },
  testnet: true,
});

/**
 * Verified live Warga Network L1 (Chain ID 882026) Vyper 0.4.3 contract addresses.
 */
const CONTRACTS = Object.freeze({
  WargaCoin: "0x71c7656ec7ab88b098defb751b7401b5f6d8976f",
  WrgVault: "0xb59057f75ab910c587993d84a56da7c5b8442fdc",
  MerchantEscrow: "0x8fab0a68e8f0722c20f1285c30fb97d735e575fe",
  ValidatorRegistry: "0x069ccee0cb1fc3ee67eb0772188b1fdd1103df9e",
  MerchantKYCBadgeNFT: "0x05c622c9664b2876e0dd69fcbb20f0aaef3becc1",
  IDRToken: "0x4044b274536c7e4d371cfe47f9c3dd4d7811b26c",
  USDTToken: "0x99ed79a6435be307d025d61831c8688b2a7ff7cb",
  JPYToken: "0xbae92c718537c5e4eb8b230bc060af4a43450536",
  WargaSwapV3Pool: "0xc6e96ec9b017e3c924e6a0332a89e839dffcbbe7",
});

/**
 * Structured error thrown by WargaClient on RPC / HTTP / timeout failures.
 */
class WargaRpcError extends Error {
  constructor(message, { code = null, method = null, status = null } = {}) {
    super(message);
    this.name = "WargaRpcError";
    this.code = code;
    this.method = method;
    this.status = status;
  }
}

const WEI_PER_WRG = 10n ** 18n;

/**
 * Format wei (bigint, hex string, or decimal string) into human-readable WRG string.
 */
function formatWrg(wei, maxDecimals = 6) {
  const val = typeof wei === "bigint" ? wei : BigInt(wei);
  const negative = val < 0n;
  const abs = negative ? -val : val;
  const whole = abs / WEI_PER_WRG;
  const frac = abs % WEI_PER_WRG;
  if (frac === 0n || maxDecimals <= 0) {
    return `${negative ? "-" : ""}${whole.toString()}`;
  }
  const fracStr = frac.toString().padStart(18, "0").slice(0, maxDecimals).replace(/0+$/, "");
  return fracStr ? `${negative ? "-" : ""}${whole.toString()}.${fracStr}` : `${negative ? "-" : ""}${whole.toString()}`;
}

/**
 * Parse a decimal WRG amount (string or number) into exact wei bigint.
 */
function parseWrg(amount) {
  const str = String(amount).trim();
  if (!/^\d+(\.\d+)?$/.test(str)) {
    throw new Error(`Invalid WRG amount: ${amount}`);
  }
  const [wholePart, fracPart = ""] = str.split(".");
  if (fracPart.length > 18) {
    throw new Error(`WRG amount exceeds 18 decimals: ${amount}`);
  }
  return BigInt(wholePart) * WEI_PER_WRG + BigInt(fracPart.padEnd(18, "0"));
}

/**
 * Validate a 20-byte hexadecimal EVM address.
 */
function isValidAddress(address) {
  return typeof address === "string" && /^0x[0-9a-fA-F]{40}$/.test(address);
}

/**
 * Browser-native (WebCrypto SHA-256) helper to compute a QuantumGuardVault.vy anchor
 * from a 32-byte+ secret preimage (string, 0x-hex, or Uint8Array). Zero Node.js imports!
 */
async function computeQuantumAnchor(secretPreimage) {
  if (!globalThis.crypto?.subtle) {
    throw new Error("WebCrypto crypto.subtle is unavailable in this runtime.");
  }
  let bytes;
  if (secretPreimage instanceof Uint8Array) {
    bytes = secretPreimage;
  } else if (typeof secretPreimage === "string" && /^0x[0-9a-fA-F]+$/.test(secretPreimage)) {
    const clean = secretPreimage.slice(2);
    if (clean.length % 2 !== 0) throw new Error("Invalid hex preimage length");
    bytes = new Uint8Array(clean.length / 2);
    for (let i = 0; i < bytes.length; i++) {
      bytes[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
    }
  } else {
    bytes = new TextEncoder().encode(String(secretPreimage));
  }
  if (bytes.length < 32) {
    throw new Error("Quantum preimage must be at least 32 bytes (256-bit entropy)");
  }
  const digest = await globalThis.crypto.subtle.digest("SHA-256", bytes);
  return "0x" + Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Pure zero-dependency JSON-RPC & Explorer REST client for Warga Network Layer-1.
 * Browser-native (zero Node.js built-ins), works in Chrome/Safari/Firefox, Edge Workers, Deno, Bun, and Node >= 18.
 */
class WargaClient {
  constructor(options = {}) {
    const net = options.testnet ? WARGA_TESTNET : WARGA_MAINNET;
    this.rpcUrl = options.rpcUrl || net.rpcUrls.default.http[0];
    this.apiBaseUrl = (options.apiBaseUrl || "https://warganetwork.org").replace(/\/+$/, "");
    this.timeoutMs = options.timeoutMs || 10000;
    this.fetchImpl = options.fetch || globalThis.fetch;
    this._rpcId = 1;
    if (typeof this.fetchImpl !== "function") {
      throw new Error("Fetch API is unavailable. Use a modern browser, Node.js >= 18, or pass options.fetch.");
    }
  }

  async rpc(method, params = []) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);
    try {
      const res = await this.fetchImpl(this.rpcUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: this._rpcId++,
          method,
          params,
        }),
        signal: controller.signal,
      });
      if (!res.ok) {
        throw new WargaRpcError(`RPC HTTP ${res.status} on ${method}`, { status: res.status, method });
      }
      const data = await res.json();
      if (data.error) {
        throw new WargaRpcError(data.error.message || `RPC error ${data.error.code}`, {
          code: data.error.code,
          method,
        });
      }
      return data.result;
    } catch (err) {
      if (err instanceof WargaRpcError) throw err;
      if (err && err.name === "AbortError") {
        throw new WargaRpcError(`RPC timeout after ${this.timeoutMs}ms on ${method}`, { code: "ETIMEDOUT", method });
      }
      throw new WargaRpcError(err?.message || `RPC network error on ${method}`, { method });
    } finally {
      clearTimeout(timer);
    }
  }

  async getChainId() {
    const hex = await this.rpc("eth_chainId");
    return Number(BigInt(hex));
  }

  async getBlockNumber() {
    const hex = await this.rpc("eth_blockNumber");
    return Number(BigInt(hex));
  }

  async getGasPrice() {
    const hex = await this.rpc("eth_gasPrice");
    return BigInt(hex);
  }

  async getBalance(address, blockTag = "latest") {
    if (!isValidAddress(address)) {
      throw new Error(`Invalid EVM address: ${address}`);
    }
    const hex = await this.rpc("eth_getBalance", [address, blockTag]);
    const wei = BigInt(hex);
    return {
      address,
      wei,
      wrg: formatWrg(wei),
    };
  }

  async lookupWallet(query) {
    const res = await this.fetchImpl(
      `${this.apiBaseUrl}/api/warganetwork/explorer/lookup?q=${encodeURIComponent(query)}`
    );
    if (!res.ok) {
      throw new WargaRpcError(`Explorer lookup HTTP ${res.status}`, { status: res.status });
    }
    return res.json();
  }

  async getPqcStatus() {
    const res = await this.fetchImpl(`${this.apiBaseUrl}/api/pqc/status`);
    if (!res.ok) {
      throw new WargaRpcError(`PQC status HTTP ${res.status}`, { status: res.status });
    }
    return res.json();
  }

  async getPqcPubKey() {
    const res = await this.fetchImpl(`${this.apiBaseUrl}/api/pqc/pubkey`);
    if (!res.ok) {
      throw new WargaRpcError(`PQC pubkey HTTP ${res.status}`, { status: res.status });
    }
    return res.json();
  }

  async getPqcAttestation() {
    const res = await this.fetchImpl(`${this.apiBaseUrl}/api/pqc/attestation`);
    if (!res.ok) {
      throw new WargaRpcError(`PQC attestation HTTP ${res.status}`, { status: res.status });
    }
    return res.json();
  }

  async verifyMLDSA65(message, signatureHex, publicKeyHex = null) {
    const res = await this.fetchImpl(`${this.apiBaseUrl}/api/pqc/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message,
        signature_hex: signatureHex,
        ...(publicKeyHex ? { public_key_hex: publicKeyHex } : {}),
      }),
    });
    if (!res.ok) {
      throw new WargaRpcError(`ML-DSA-65 verify HTTP ${res.status}`, { status: res.status });
    }
    return res.json();
  }

  async scanTransaction(txPayload) {
    const res = await this.fetchImpl(`${this.apiBaseUrl}/api/pqc/scan-tx`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(txPayload || {}),
    });
    if (!res.ok) {
      throw new WargaRpcError(`Tx scan HTTP ${res.status}`, { status: res.status });
    }
    return res.json();
  }
}



module.exports = { WARGA_MAINNET, WARGA_TESTNET, CONTRACTS, ABIS, WargaCoinAbi, WrgVaultAbi, MerchantEscrowAbi, ValidatorRegistryAbi, MerchantKYCBadgeNFTAbi, IDRTokenAbi, USDTTokenAbi, JPYTokenAbi, WargaSwapV3PoolAbi, QuantumGuardVaultAbi, WargaClient, WargaRpcError, formatWrg, parseWrg, isValidAddress, computeQuantumAnchor };
