"use strict";
// Auto-generated CommonJS bundle for @warganetwork/sdk v1.5.2 (dual ESM + CJS support)

// Auto-generated pure browser-native Vyper 0.4.3 ABIs & verified tokenlist (zero Node builtins)

const WargaCoinAbi = Object.freeze([{"name":"Transfer","inputs":[{"name":"sender","type":"address","indexed":true},{"name":"receiver","type":"address","indexed":true},{"name":"value","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"Approval","inputs":[{"name":"owner","type":"address","indexed":true},{"name":"spender","type":"address","indexed":true},{"name":"value","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"FeeBurned","inputs":[{"name":"burner","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"EmergencyPauseToggled","inputs":[{"name":"paused","type":"bool","indexed":false}],"anonymous":false,"type":"event"},{"name":"GovernanceProposed","inputs":[{"name":"currentGovernance","type":"address","indexed":true},{"name":"pendingGovernance","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"name":"GovernanceUpdated","inputs":[{"name":"previousGovernance","type":"address","indexed":true},{"name":"newGovernance","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"stateMutability":"nonpayable","type":"function","name":"transfer","inputs":[{"name":"to","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"transferFrom","inputs":[{"name":"src","type":"address"},{"name":"dst","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"approve","inputs":[{"name":"spender","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"burn","inputs":[{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"propose_governance_multisig","inputs":[{"name":"_new_governance","type":"address"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"accept_governance_multisig","inputs":[],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"toggle_pause","inputs":[],"outputs":[]},{"stateMutability":"view","type":"function","name":"name","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"symbol","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"decimals","inputs":[],"outputs":[{"name":"","type":"uint8"}]},{"stateMutability":"view","type":"function","name":"totalSupply","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"MAX_SUPPLY","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"POC_ECOSYSTEM_ALLOC","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"TREASURY_LP_ALLOC","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"VALIDATOR_STAKING_ALLOC","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"CORE_STRATEGIC_ALLOC","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"balanceOf","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"allowance","inputs":[{"name":"arg0","type":"address"},{"name":"arg1","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"governance_multisig","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"pending_governance_multisig","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"paused","inputs":[],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"view","type":"function","name":"total_burned","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"nonpayable","type":"constructor","inputs":[{"name":"_poc_ecosystem_vault","type":"address"},{"name":"_treasury_lp_vault","type":"address"},{"name":"_validator_treasury","type":"address"},{"name":"_core_strategic_vault","type":"address"},{"name":"_governance_multisig","type":"address"}],"outputs":[]}]);

const WrgVaultAbi = Object.freeze([{"name":"Deposit","inputs":[{"name":"sender","type":"address","indexed":true},{"name":"token","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"ProposalCreated","inputs":[{"name":"proposal_id","type":"uint256","indexed":true},{"name":"target","type":"address","indexed":true},{"name":"token","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false},{"name":"description","type":"string","indexed":false}],"anonymous":false,"type":"event"},{"name":"ProposalSigned","inputs":[{"name":"proposal_id","type":"uint256","indexed":true},{"name":"signer","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"name":"ProposalExecuted","inputs":[{"name":"proposal_id","type":"uint256","indexed":true},{"name":"target","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"stateMutability":"payable","type":"fallback"},{"stateMutability":"nonpayable","type":"function","name":"propose_transfer","inputs":[{"name":"target","type":"address"},{"name":"token","type":"address"},{"name":"amount","type":"uint256"},{"name":"description","type":"string"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"nonpayable","type":"function","name":"confirm_proposal","inputs":[{"name":"proposal_id","type":"uint256"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"execute_proposal","inputs":[{"name":"proposal_id","type":"uint256"}],"outputs":[]},{"stateMutability":"view","type":"function","name":"is_signer","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"view","type":"function","name":"signers","inputs":[{"name":"arg0","type":"uint256"}],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"threshold","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"proposals","inputs":[{"name":"arg0","type":"uint256"}],"outputs":[{"name":"","type":"tuple","components":[{"name":"target","type":"address"},{"name":"token","type":"address"},{"name":"amount","type":"uint256"},{"name":"description","type":"string"},{"name":"confirmations","type":"uint256"},{"name":"executed","type":"bool"}]}]},{"stateMutability":"view","type":"function","name":"proposal_signed","inputs":[{"name":"arg0","type":"uint256"},{"name":"arg1","type":"address"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"view","type":"function","name":"proposal_count","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"nonpayable","type":"constructor","inputs":[{"name":"_signers","type":"address[]"},{"name":"_threshold","type":"uint256"}],"outputs":[]}]);

const MerchantEscrowAbi = Object.freeze([{"name":"EscrowLocked","inputs":[{"name":"order_id","type":"bytes32","indexed":true},{"name":"buyer","type":"address","indexed":true},{"name":"merchant","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false},{"name":"expires_at","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"EscrowReleasedByBuyer","inputs":[{"name":"order_id","type":"bytes32","indexed":true},{"name":"buyer","type":"address","indexed":true},{"name":"merchant","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"EscrowRefundedByMerchant","inputs":[{"name":"order_id","type":"bytes32","indexed":true},{"name":"merchant","type":"address","indexed":true},{"name":"buyer","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false},{"name":"reason","type":"string","indexed":false}],"anonymous":false,"type":"event"},{"name":"EscrowExpiredClaimed","inputs":[{"name":"order_id","type":"bytes32","indexed":true},{"name":"buyer","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"EscrowDisputed","inputs":[{"name":"order_id","type":"bytes32","indexed":true},{"name":"opened_by","type":"address","indexed":true},{"name":"disputed_at","type":"uint256","indexed":false},{"name":"reason","type":"string","indexed":false}],"anonymous":false,"type":"event"},{"name":"DisputeResolvedByOperator","inputs":[{"name":"order_id","type":"bytes32","indexed":true},{"name":"operator","type":"address","indexed":true},{"name":"recipient","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false},{"name":"released_to_merchant","type":"bool","indexed":false},{"name":"resolution_note","type":"string","indexed":false}],"anonymous":false,"type":"event"},{"name":"DisputeSplitResolved","inputs":[{"name":"order_id","type":"bytes32","indexed":true},{"name":"operator","type":"address","indexed":true},{"name":"merchant_amount","type":"uint256","indexed":false},{"name":"buyer_amount","type":"uint256","indexed":false},{"name":"resolution_note","type":"string","indexed":false}],"anonymous":false,"type":"event"},{"name":"DisputeEvidenceSubmitted","inputs":[{"name":"order_id","type":"bytes32","indexed":true},{"name":"submitted_by","type":"address","indexed":true},{"name":"evidence_hash","type":"bytes32","indexed":false}],"anonymous":false,"type":"event"},{"name":"AbandonedDisputeClaimed","inputs":[{"name":"order_id","type":"bytes32","indexed":true},{"name":"buyer","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"OperatorProposed","inputs":[{"name":"current_operator","type":"address","indexed":true},{"name":"pending_operator","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"name":"OperatorTransferred","inputs":[{"name":"previous_operator","type":"address","indexed":true},{"name":"new_operator","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"stateMutability":"nonpayable","type":"function","name":"lock_order","inputs":[{"name":"order_id","type":"bytes32"},{"name":"merchant","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"lock_order_with_timeout","inputs":[{"name":"order_id","type":"bytes32"},{"name":"merchant","type":"address"},{"name":"amount","type":"uint256"},{"name":"timeout_sec","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"release_escrow","inputs":[{"name":"order_id","type":"bytes32"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"refund_escrow","inputs":[{"name":"order_id","type":"bytes32"},{"name":"reason","type":"string"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"claim_expired_order","inputs":[{"name":"order_id","type":"bytes32"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"open_dispute","inputs":[{"name":"order_id","type":"bytes32"},{"name":"reason","type":"string"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"resolve_dispute","inputs":[{"name":"order_id","type":"bytes32"},{"name":"release_to_merchant","type":"bool"},{"name":"resolution_note","type":"string"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"submit_dispute_evidence","inputs":[{"name":"order_id","type":"bytes32"},{"name":"evidence_hash","type":"bytes32"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"resolve_dispute_split","inputs":[{"name":"order_id","type":"bytes32"},{"name":"merchant_amount","type":"uint256"},{"name":"resolution_note","type":"string"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"claim_abandoned_dispute","inputs":[{"name":"order_id","type":"bytes32"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"propose_operator","inputs":[{"name":"new_operator","type":"address"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"accept_operator","inputs":[],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"recover_stray_token","inputs":[{"name":"token","type":"address"},{"name":"to","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[]},{"stateMutability":"view","type":"function","name":"MIN_TIMEOUT","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"DEFAULT_TIMEOUT","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"MAX_TIMEOUT","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"DISPUTE_TIMELOCK","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"DISPUTE_MAX_DURATION","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"orders","inputs":[{"name":"arg0","type":"bytes32"}],"outputs":[{"name":"","type":"tuple","components":[{"name":"buyer","type":"address"},{"name":"merchant","type":"address"},{"name":"amount","type":"uint256"},{"name":"expires_at","type":"uint256"},{"name":"disputed_at","type":"uint256"},{"name":"is_active","type":"bool"},{"name":"is_settled","type":"bool"},{"name":"is_disputed","type":"bool"}]}]},{"stateMutability":"view","type":"function","name":"buyer_evidence","inputs":[{"name":"arg0","type":"bytes32"}],"outputs":[{"name":"","type":"bytes32"}]},{"stateMutability":"view","type":"function","name":"merchant_evidence","inputs":[{"name":"arg0","type":"bytes32"}],"outputs":[{"name":"","type":"bytes32"}]},{"stateMutability":"view","type":"function","name":"settlement_token","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"operator","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"pending_operator","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"nonpayable","type":"constructor","inputs":[{"name":"_token","type":"address"},{"name":"_operator","type":"address"}],"outputs":[]}]);

const ValidatorRegistryAbi = Object.freeze([{"name":"ValidatorRegistered","inputs":[{"name":"val_id","type":"bytes32","indexed":true},{"name":"node_pubkey","type":"address","indexed":true},{"name":"voting_signer","type":"address","indexed":false},{"name":"treasury_authority","type":"address","indexed":false},{"name":"tier","type":"string","indexed":false},{"name":"stake_weight","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"ValidatorSlashed","inputs":[{"name":"val_id","type":"bytes32","indexed":true},{"name":"slasher","type":"address","indexed":true},{"name":"penalty_weight","type":"uint256","indexed":false},{"name":"reason","type":"string","indexed":false}],"anonymous":false,"type":"event"},{"stateMutability":"nonpayable","type":"function","name":"register_validator","inputs":[{"name":"val_id","type":"bytes32"},{"name":"node_pubkey","type":"address"},{"name":"voting_signer","type":"address"},{"name":"treasury_authority","type":"address"},{"name":"tier","type":"string"},{"name":"region","type":"string"},{"name":"stake_weight","type":"uint256"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"slash_validator","inputs":[{"name":"val_id","type":"bytes32"},{"name":"penalty","type":"uint256"},{"name":"reason","type":"string"}],"outputs":[]},{"stateMutability":"view","type":"function","name":"validators","inputs":[{"name":"arg0","type":"bytes32"}],"outputs":[{"name":"","type":"tuple","components":[{"name":"node_pubkey","type":"address"},{"name":"voting_signer","type":"address"},{"name":"treasury_authority","type":"address"},{"name":"tier","type":"string"},{"name":"region","type":"string"},{"name":"stake_weight","type":"uint256"},{"name":"slashing_count","type":"uint256"},{"name":"is_active","type":"bool"},{"name":"is_jailed","type":"bool"}]}]},{"stateMutability":"view","type":"function","name":"validator_keys","inputs":[{"name":"arg0","type":"uint256"}],"outputs":[{"name":"","type":"bytes32"}]},{"stateMutability":"view","type":"function","name":"total_active_weight","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"governance","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"nonpayable","type":"constructor","inputs":[{"name":"_governance","type":"address"}],"outputs":[]}]);

const MerchantKYCBadgeNFTAbi = Object.freeze([{"name":"Transfer","inputs":[{"name":"sender","type":"address","indexed":true},{"name":"receiver","type":"address","indexed":true},{"name":"tokenId","type":"uint256","indexed":true}],"anonymous":false,"type":"event"},{"name":"Locked","inputs":[{"name":"tokenId","type":"uint256","indexed":true}],"anonymous":false,"type":"event"},{"name":"Unlocked","inputs":[{"name":"tokenId","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"OwnershipProposed","inputs":[{"name":"currentOwner","type":"address","indexed":true},{"name":"pendingOwner","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"name":"MerchantKYCBadgeMinted","inputs":[{"name":"tokenId","type":"uint256","indexed":true},{"name":"recipient","type":"address","indexed":true},{"name":"storeId","type":"string","indexed":false},{"name":"storeName","type":"string","indexed":false},{"name":"kycHash","type":"string","indexed":false},{"name":"verifiedAt","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"MerchantKYCBadgeRevoked","inputs":[{"name":"tokenId","type":"uint256","indexed":true},{"name":"storeId","type":"string","indexed":false},{"name":"revokedBy","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"name":"MinterUpdated","inputs":[{"name":"previousMinter","type":"address","indexed":true},{"name":"newMinter","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"name":"OwnershipTransferred","inputs":[{"name":"previousOwner","type":"address","indexed":true},{"name":"newOwner","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"stateMutability":"view","type":"function","name":"supportsInterface","inputs":[{"name":"interface_id","type":"bytes4"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"view","type":"function","name":"locked","inputs":[{"name":"tokenId","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"view","type":"function","name":"balanceOf","inputs":[{"name":"account","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"ownerOf","inputs":[{"name":"tokenId","type":"uint256"}],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"tokenURI","inputs":[{"name":"tokenId","type":"uint256"}],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"getApproved","inputs":[{"name":"tokenId","type":"uint256"}],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"isApprovedForAll","inputs":[{"name":"account","type":"address"},{"name":"operator","type":"address"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"setMinter","inputs":[{"name":"new_minter","type":"address"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"transferOwnership","inputs":[{"name":"new_owner","type":"address"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"mintBadge","inputs":[{"name":"recipient","type":"address"},{"name":"store_id","type":"string"},{"name":"store_name","type":"string"},{"name":"kyc_hash","type":"string"},{"name":"metadata_uri","type":"string"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"nonpayable","type":"function","name":"revokeBadge","inputs":[{"name":"tokenId","type":"uint256"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"approve","inputs":[{"name":"approved","type":"address"},{"name":"tokenId","type":"uint256"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"setApprovalForAll","inputs":[{"name":"operator","type":"address"},{"name":"approved","type":"bool"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"transferFrom","inputs":[{"name":"sender","type":"address"},{"name":"receiver","type":"address"},{"name":"tokenId","type":"uint256"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"safeTransferFrom","inputs":[{"name":"sender","type":"address"},{"name":"receiver","type":"address"},{"name":"tokenId","type":"uint256"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"safeTransferFrom","inputs":[{"name":"sender","type":"address"},{"name":"receiver","type":"address"},{"name":"tokenId","type":"uint256"},{"name":"data","type":"bytes"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"proposeOwnership","inputs":[{"name":"new_owner","type":"address"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"acceptOwnership","inputs":[],"outputs":[]},{"stateMutability":"view","type":"function","name":"name","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"symbol","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"owner","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"pending_owner","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"minter","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"total_supply","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"next_token_id","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"store_to_token_id","inputs":[{"name":"arg0","type":"string"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"token_to_store_id","inputs":[{"name":"arg0","type":"uint256"}],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"store_name_of","inputs":[{"name":"arg0","type":"uint256"}],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"kyc_hash_of","inputs":[{"name":"arg0","type":"uint256"}],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"verified_at_of","inputs":[{"name":"arg0","type":"uint256"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"is_store_verified","inputs":[{"name":"arg0","type":"string"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"constructor","inputs":[],"outputs":[]}]);

const IDRTokenAbi = Object.freeze([{"name":"Transfer","inputs":[{"name":"sender","type":"address","indexed":true},{"name":"receiver","type":"address","indexed":true},{"name":"value","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"Approval","inputs":[{"name":"owner","type":"address","indexed":true},{"name":"spender","type":"address","indexed":true},{"name":"value","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"MintApproved","inputs":[{"name":"caller","type":"address","indexed":true},{"name":"recipient","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"BurnApproved","inputs":[{"name":"burner","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"DailyMintLimitUpdated","inputs":[{"name":"previousLimit","type":"uint256","indexed":false},{"name":"newLimit","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"CustodianProposed","inputs":[{"name":"currentCustodian","type":"address","indexed":true},{"name":"pendingCustodian","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"name":"CustodianUpdated","inputs":[{"name":"previousCustodian","type":"address","indexed":true},{"name":"newCustodian","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"name":"EmergencyPauseToggled","inputs":[{"name":"paused","type":"bool","indexed":false}],"anonymous":false,"type":"event"},{"stateMutability":"nonpayable","type":"function","name":"transfer","inputs":[{"name":"dst","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"transferFrom","inputs":[{"name":"src","type":"address"},{"name":"dst","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"approve","inputs":[{"name":"spender","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"mint","inputs":[{"name":"to","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"burn","inputs":[{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"set_daily_mint_limit","inputs":[{"name":"new_limit","type":"uint256"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"propose_owner","inputs":[{"name":"_new_owner","type":"address"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"accept_owner","inputs":[],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"toggle_pause","inputs":[],"outputs":[]},{"stateMutability":"view","type":"function","name":"DAY_SECONDS","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"DEFAULT_DAILY_MINT_LIMIT","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"name","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"symbol","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"decimals","inputs":[],"outputs":[{"name":"","type":"uint8"}]},{"stateMutability":"view","type":"function","name":"totalSupply","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"balanceOf","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"allowance","inputs":[{"name":"arg0","type":"address"},{"name":"arg1","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"owner","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"pending_owner","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"paused","inputs":[],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"view","type":"function","name":"daily_mint_limit","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"mint_window_start","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"minted_in_window","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"nonpayable","type":"constructor","inputs":[{"name":"_initial_owner","type":"address"},{"name":"_initial_recipient","type":"address"},{"name":"_initial_supply","type":"uint256"}],"outputs":[]}]);

const USDTTokenAbi = Object.freeze([{"name":"Transfer","inputs":[{"name":"sender","type":"address","indexed":true},{"name":"receiver","type":"address","indexed":true},{"name":"value","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"Approval","inputs":[{"name":"owner","type":"address","indexed":true},{"name":"spender","type":"address","indexed":true},{"name":"value","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"MintApproved","inputs":[{"name":"caller","type":"address","indexed":true},{"name":"recipient","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"BurnApproved","inputs":[{"name":"burner","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"DailyMintLimitUpdated","inputs":[{"name":"previousLimit","type":"uint256","indexed":false},{"name":"newLimit","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"CustodianProposed","inputs":[{"name":"currentCustodian","type":"address","indexed":true},{"name":"pendingCustodian","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"name":"CustodianUpdated","inputs":[{"name":"previousCustodian","type":"address","indexed":true},{"name":"newCustodian","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"name":"EmergencyPauseToggled","inputs":[{"name":"paused","type":"bool","indexed":false}],"anonymous":false,"type":"event"},{"stateMutability":"nonpayable","type":"function","name":"transfer","inputs":[{"name":"dst","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"transferFrom","inputs":[{"name":"src","type":"address"},{"name":"dst","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"approve","inputs":[{"name":"spender","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"mint","inputs":[{"name":"to","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"burn","inputs":[{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"set_daily_mint_limit","inputs":[{"name":"new_limit","type":"uint256"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"propose_owner","inputs":[{"name":"_new_owner","type":"address"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"accept_owner","inputs":[],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"toggle_pause","inputs":[],"outputs":[]},{"stateMutability":"view","type":"function","name":"DAY_SECONDS","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"DEFAULT_DAILY_MINT_LIMIT","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"name","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"symbol","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"decimals","inputs":[],"outputs":[{"name":"","type":"uint8"}]},{"stateMutability":"view","type":"function","name":"totalSupply","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"balanceOf","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"allowance","inputs":[{"name":"arg0","type":"address"},{"name":"arg1","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"owner","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"pending_owner","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"paused","inputs":[],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"view","type":"function","name":"daily_mint_limit","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"mint_window_start","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"minted_in_window","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"nonpayable","type":"constructor","inputs":[{"name":"_initial_owner","type":"address"},{"name":"_initial_recipient","type":"address"},{"name":"_initial_supply","type":"uint256"}],"outputs":[]}]);

const JPYTokenAbi = Object.freeze([{"name":"Transfer","inputs":[{"name":"sender","type":"address","indexed":true},{"name":"receiver","type":"address","indexed":true},{"name":"value","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"Approval","inputs":[{"name":"owner","type":"address","indexed":true},{"name":"spender","type":"address","indexed":true},{"name":"value","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"MintApproved","inputs":[{"name":"caller","type":"address","indexed":true},{"name":"recipient","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"BurnApproved","inputs":[{"name":"burner","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"DailyMintLimitUpdated","inputs":[{"name":"previousLimit","type":"uint256","indexed":false},{"name":"newLimit","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"CustodianProposed","inputs":[{"name":"currentCustodian","type":"address","indexed":true},{"name":"pendingCustodian","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"name":"CustodianUpdated","inputs":[{"name":"previousCustodian","type":"address","indexed":true},{"name":"newCustodian","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"name":"EmergencyPauseToggled","inputs":[{"name":"paused","type":"bool","indexed":false}],"anonymous":false,"type":"event"},{"stateMutability":"nonpayable","type":"function","name":"transfer","inputs":[{"name":"dst","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"transferFrom","inputs":[{"name":"src","type":"address"},{"name":"dst","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"approve","inputs":[{"name":"spender","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"mint","inputs":[{"name":"to","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"burn","inputs":[{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"set_daily_mint_limit","inputs":[{"name":"new_limit","type":"uint256"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"propose_owner","inputs":[{"name":"_new_owner","type":"address"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"accept_owner","inputs":[],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"toggle_pause","inputs":[],"outputs":[]},{"stateMutability":"view","type":"function","name":"DAY_SECONDS","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"DEFAULT_DAILY_MINT_LIMIT","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"name","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"symbol","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"decimals","inputs":[],"outputs":[{"name":"","type":"uint8"}]},{"stateMutability":"view","type":"function","name":"totalSupply","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"balanceOf","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"allowance","inputs":[{"name":"arg0","type":"address"},{"name":"arg1","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"owner","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"pending_owner","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"paused","inputs":[],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"view","type":"function","name":"daily_mint_limit","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"mint_window_start","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"minted_in_window","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"nonpayable","type":"constructor","inputs":[{"name":"_initial_owner","type":"address"},{"name":"_initial_recipient","type":"address"},{"name":"_initial_supply","type":"uint256"}],"outputs":[]}]);

const WargaSwapV3PoolAbi = Object.freeze([{"name":"Transfer","inputs":[{"name":"sender","type":"address","indexed":true},{"name":"receiver","type":"address","indexed":true},{"name":"value","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"Approval","inputs":[{"name":"owner","type":"address","indexed":true},{"name":"spender","type":"address","indexed":true},{"name":"value","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"LiquidityAdded","inputs":[{"name":"provider","type":"address","indexed":true},{"name":"recipient","type":"address","indexed":true},{"name":"amount0","type":"uint256","indexed":false},{"name":"amount1","type":"uint256","indexed":false},{"name":"liquidity","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"LiquidityRemoved","inputs":[{"name":"provider","type":"address","indexed":true},{"name":"recipient","type":"address","indexed":true},{"name":"amount0","type":"uint256","indexed":false},{"name":"amount1","type":"uint256","indexed":false},{"name":"liquidity","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"Swap","inputs":[{"name":"sender","type":"address","indexed":true},{"name":"recipient","type":"address","indexed":true},{"name":"tokenIn","type":"address","indexed":true},{"name":"amountIn","type":"uint256","indexed":false},{"name":"amountOut","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"Sync","inputs":[{"name":"reserve0","type":"uint256","indexed":false},{"name":"reserve1","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"PoolPauseToggled","inputs":[{"name":"paused","type":"bool","indexed":false}],"anonymous":false,"type":"event"},{"name":"OwnerProposed","inputs":[{"name":"currentOwner","type":"address","indexed":true},{"name":"pendingOwner","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"name":"OwnerTransferred","inputs":[{"name":"previousOwner","type":"address","indexed":true},{"name":"newOwner","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"stateMutability":"nonpayable","type":"function","name":"transfer","inputs":[{"name":"to","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"approve","inputs":[{"name":"spender","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"transferFrom","inputs":[{"name":"src","type":"address"},{"name":"dst","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"view","type":"function","name":"lp_balance","inputs":[{"name":"account","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"total_supply","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"get_reserves","inputs":[],"outputs":[{"name":"","type":"uint256"},{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"get_amount_out","inputs":[{"name":"token_in","type":"address"},{"name":"amount_in","type":"uint256"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"nonpayable","type":"function","name":"add_liquidity","inputs":[{"name":"amount0_desired","type":"uint256"},{"name":"amount1_desired","type":"uint256"},{"name":"amount0_min","type":"uint256"},{"name":"amount1_min","type":"uint256"},{"name":"recipient","type":"address"}],"outputs":[{"name":"","type":"uint256"},{"name":"","type":"uint256"},{"name":"","type":"uint256"}]},{"stateMutability":"nonpayable","type":"function","name":"remove_liquidity","inputs":[{"name":"liquidity","type":"uint256"},{"name":"amount0_min","type":"uint256"},{"name":"amount1_min","type":"uint256"},{"name":"recipient","type":"address"}],"outputs":[{"name":"","type":"uint256"},{"name":"","type":"uint256"}]},{"stateMutability":"nonpayable","type":"function","name":"swap","inputs":[{"name":"token_in","type":"address"},{"name":"amount_in","type":"uint256"},{"name":"min_amount_out","type":"uint256"},{"name":"recipient","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"nonpayable","type":"function","name":"toggle_pause","inputs":[],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"propose_owner","inputs":[{"name":"new_owner","type":"address"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"accept_owner","inputs":[],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"recover_stray_token","inputs":[{"name":"token","type":"address"},{"name":"to","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[]},{"stateMutability":"view","type":"function","name":"FEE_BPS","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"BPS_DENOM","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"MINIMUM_LIQUIDITY","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"DEAD_ADDRESS","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"name","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"symbol","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"decimals","inputs":[],"outputs":[{"name":"","type":"uint8"}]},{"stateMutability":"view","type":"function","name":"totalSupply","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"balanceOf","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"allowance","inputs":[{"name":"arg0","type":"address"},{"name":"arg1","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"token0","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"token1","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"reserve0","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"reserve1","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"owner","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"pending_owner","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"paused","inputs":[],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"constructor","inputs":[{"name":"_token0","type":"address"},{"name":"_token1","type":"address"}],"outputs":[]}]);

const QuantumGuardVaultAbi = Object.freeze([{"name":"Deposit","inputs":[{"name":"sender","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"WithdrawalCommitted","inputs":[{"name":"commit_hash","type":"bytes32","indexed":true},{"name":"committer","type":"address","indexed":true},{"name":"commit_block","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"QuantumWithdrawalExecuted","inputs":[{"name":"nonce","type":"uint256","indexed":true},{"name":"recipient","type":"address","indexed":true},{"name":"token","type":"address","indexed":false},{"name":"amount","type":"uint256","indexed":false},{"name":"new_pq_anchor","type":"bytes32","indexed":false}],"anonymous":false,"type":"event"},{"name":"QuantumAnchorRotated","inputs":[{"name":"nonce","type":"uint256","indexed":true},{"name":"new_pq_anchor","type":"bytes32","indexed":false}],"anonymous":false,"type":"event"},{"name":"VaultPauseToggled","inputs":[{"name":"paused","type":"bool","indexed":false}],"anonymous":false,"type":"event"},{"name":"OwnerProposed","inputs":[{"name":"currentOwner","type":"address","indexed":true},{"name":"pendingOwner","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"name":"OwnerTransferred","inputs":[{"name":"previousOwner","type":"address","indexed":true},{"name":"newOwner","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"stateMutability":"payable","type":"fallback"},{"stateMutability":"view","type":"function","name":"compute_commit_hash","inputs":[{"name":"secret_preimage","type":"bytes"},{"name":"next_pq_anchor","type":"bytes32"},{"name":"recipient","type":"address"},{"name":"token","type":"address"},{"name":"amount","type":"uint256"},{"name":"committer","type":"address"},{"name":"vault_nonce","type":"uint256"}],"outputs":[{"name":"","type":"bytes32"}]},{"stateMutability":"view","type":"function","name":"compute_rotate_commit_hash","inputs":[{"name":"secret_preimage","type":"bytes"},{"name":"next_pq_anchor","type":"bytes32"},{"name":"committer","type":"address"},{"name":"vault_nonce","type":"uint256"}],"outputs":[{"name":"","type":"bytes32"}]},{"stateMutability":"nonpayable","type":"function","name":"commit_withdrawal","inputs":[{"name":"commit_hash","type":"bytes32"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"reveal_and_execute","inputs":[{"name":"secret_preimage","type":"bytes"},{"name":"next_pq_anchor","type":"bytes32"},{"name":"recipient","type":"address"},{"name":"token","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"rotate_anchor","inputs":[{"name":"secret_preimage","type":"bytes"},{"name":"next_pq_anchor","type":"bytes32"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"toggle_pause","inputs":[],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"propose_owner","inputs":[{"name":"new_owner","type":"address"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"accept_owner","inputs":[],"outputs":[]},{"stateMutability":"view","type":"function","name":"owner","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"pending_owner","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"current_pq_anchor","inputs":[],"outputs":[{"name":"","type":"bytes32"}]},{"stateMutability":"view","type":"function","name":"min_commit_blocks","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"nonce","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"paused","inputs":[],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"view","type":"function","name":"pending_commits","inputs":[{"name":"arg0","type":"bytes32"}],"outputs":[{"name":"","type":"tuple","components":[{"name":"committer","type":"address"},{"name":"commit_block","type":"uint256"},{"name":"consumed","type":"bool"}]}]},{"stateMutability":"nonpayable","type":"constructor","inputs":[{"name":"_initial_pq_anchor","type":"bytes32"},{"name":"_min_commit_blocks","type":"uint256"}],"outputs":[]}]);

const WargaMultiCurrencyVaultAbi = Object.freeze([{"name":"TokenConfigured","inputs":[{"name":"token","type":"address","indexed":true},{"name":"decimals","type":"uint8","indexed":false},{"name":"daily_limit","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"OraclePriceSubmitted","inputs":[{"name":"token","type":"address","indexed":true},{"name":"oracle","type":"address","indexed":true},{"name":"round_id","type":"uint256","indexed":true},{"name":"price_usd_e8","type":"uint256","indexed":false},{"name":"votes","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"OraclePriceCommitted","inputs":[{"name":"token","type":"address","indexed":true},{"name":"round_id","type":"uint256","indexed":true},{"name":"price_usd_e8","type":"uint256","indexed":false},{"name":"timestamp","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"LiquidityDeposited","inputs":[{"name":"provider","type":"address","indexed":true},{"name":"token","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false},{"name":"shares_minted","type":"uint256","indexed":false},{"name":"new_reserve","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"LiquidityWithdrawn","inputs":[{"name":"provider","type":"address","indexed":true},{"name":"token","type":"address","indexed":true},{"name":"shares_burned","type":"uint256","indexed":false},{"name":"amount_out","type":"uint256","indexed":false},{"name":"new_reserve","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"AutonomousSwapExecuted","inputs":[{"name":"trader","type":"address","indexed":true},{"name":"token_in","type":"address","indexed":true},{"name":"token_out","type":"address","indexed":true},{"name":"amount_in","type":"uint256","indexed":false},{"name":"amount_out","type":"uint256","indexed":false},{"name":"fee_amount","type":"uint256","indexed":false},{"name":"burn_amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"QuantumSwapCommitted","inputs":[{"name":"trader","type":"address","indexed":true},{"name":"commitment","type":"bytes32","indexed":true},{"name":"commit_block","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"QuantumSwapRevealed","inputs":[{"name":"trader","type":"address","indexed":true},{"name":"commitment","type":"bytes32","indexed":true},{"name":"token_in","type":"address","indexed":false},{"name":"token_out","type":"address","indexed":false},{"name":"amount_out","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"TreasuryFeeClaimed","inputs":[{"name":"token","type":"address","indexed":true},{"name":"treasury","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"GovernanceProposed","inputs":[{"name":"current_gov","type":"address","indexed":true},{"name":"pending_gov","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"name":"GovernanceUpdated","inputs":[{"name":"previous_gov","type":"address","indexed":true},{"name":"new_gov","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"name":"GovernanceRenounced","inputs":[{"name":"final_governance","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"stateMutability":"nonpayable","type":"function","name":"configure_token","inputs":[{"name":"_token","type":"address"},{"name":"_decimals","type":"uint8"},{"name":"_initial_price_usd_e8","type":"uint256"},{"name":"_daily_limit","type":"uint256"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"submit_oracle_price","inputs":[{"name":"_token","type":"address"},{"name":"_round_id","type":"uint256"},{"name":"_new_price_usd_e8","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"deposit_liquidity","inputs":[{"name":"_token","type":"address"},{"name":"_amount","type":"uint256"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"nonpayable","type":"function","name":"withdraw_liquidity","inputs":[{"name":"_token","type":"address"},{"name":"_shares","type":"uint256"},{"name":"_min_amount_out","type":"uint256"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"quote_swap","inputs":[{"name":"_token_in","type":"address"},{"name":"_token_out","type":"address"},{"name":"_amount_in","type":"uint256"}],"outputs":[{"name":"","type":"uint256"},{"name":"","type":"uint256"},{"name":"","type":"uint256"}]},{"stateMutability":"nonpayable","type":"function","name":"swap_exact_in","inputs":[{"name":"_token_in","type":"address"},{"name":"_token_out","type":"address"},{"name":"_amount_in","type":"uint256"},{"name":"_min_amount_out","type":"uint256"},{"name":"_recipient","type":"address"},{"name":"_deadline","type":"uint256"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"nonpayable","type":"function","name":"commit_quantum_swap","inputs":[{"name":"_commitment","type":"bytes32"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"reveal_and_swap","inputs":[{"name":"_recipient","type":"address"},{"name":"_token_in","type":"address"},{"name":"_token_out","type":"address"},{"name":"_amount_in","type":"uint256"},{"name":"_min_amount_out","type":"uint256"},{"name":"_deadline","type":"uint256"},{"name":"_salt","type":"bytes32"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"nonpayable","type":"function","name":"claim_treasury_fees","inputs":[{"name":"_token","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"nonpayable","type":"function","name":"set_token_paused","inputs":[{"name":"_token","type":"address"},{"name":"_paused","type":"bool"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"set_global_paused","inputs":[{"name":"_paused","type":"bool"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"propose_governance","inputs":[{"name":"_new_gov","type":"address"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"accept_governance","inputs":[],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"renounce_governance","inputs":[],"outputs":[]},{"stateMutability":"view","type":"function","name":"DEAD_ADDRESS","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"FEE_BPS","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"TREASURY_SHARE_BPS","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"BURN_SHARE_BPS","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"BPS_DENOM","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"MAX_PRICE_AGE_CAP","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"governance","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"pending_governance","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"treasury","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"is_oracle","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"view","type":"function","name":"oracles","inputs":[{"name":"arg0","type":"uint256"}],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"oracle_threshold","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"max_price_age","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"max_deviation_bps","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"global_paused","inputs":[],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"view","type":"function","name":"token_supported","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"view","type":"function","name":"token_paused","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"view","type":"function","name":"token_decimals","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"uint8"}]},{"stateMutability":"view","type":"function","name":"token_reserves","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"treasury_fees","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"lp_shares","inputs":[{"name":"arg0","type":"address"},{"name":"arg1","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"total_lp_shares","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"price_usd_e8","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"price_updated_at","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"latest_round_id","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"oracle_round_voted","inputs":[{"name":"arg0","type":"address"},{"name":"arg1","type":"uint256"},{"name":"arg2","type":"address"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"view","type":"function","name":"oracle_proposal_votes","inputs":[{"name":"arg0","type":"bytes32"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"daily_limit","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"daily_outflow","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"daily_window_start","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"quantum_commit_block","inputs":[{"name":"arg0","type":"bytes32"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"quantum_commit_owner","inputs":[{"name":"arg0","type":"bytes32"}],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"quantum_commit_used","inputs":[{"name":"arg0","type":"bytes32"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"constructor","inputs":[{"name":"_governance","type":"address"},{"name":"_oracles","type":"address[]"},{"name":"_oracle_threshold","type":"uint256"},{"name":"_treasury","type":"address"},{"name":"_max_price_age","type":"uint256"},{"name":"_max_deviation_bps","type":"uint256"}],"outputs":[]}]);

const WargaBridgeVaultAbi = Object.freeze([{"name":"BridgeTokenConfigured","inputs":[{"name":"token","type":"address","indexed":true},{"name":"enabled","type":"bool","indexed":false},{"name":"daily_release_limit","type":"uint256","indexed":false},{"name":"large_release_threshold","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"BridgeLocked","inputs":[{"name":"deposit_id","type":"bytes32","indexed":true},{"name":"token","type":"address","indexed":true},{"name":"sender","type":"address","indexed":true},{"name":"recipient","type":"address","indexed":false},{"name":"amount","type":"uint256","indexed":false},{"name":"source_chain_id","type":"uint256","indexed":false},{"name":"target_chain_id","type":"uint256","indexed":false},{"name":"nonce","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"ReleaseAttested","inputs":[{"name":"deposit_id","type":"bytes32","indexed":true},{"name":"relayer","type":"address","indexed":true},{"name":"attestations","type":"uint256","indexed":false},{"name":"quorum_required","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"ReleaseQueuedForChallenge","inputs":[{"name":"deposit_id","type":"bytes32","indexed":true},{"name":"unlock_at","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"ReleaseVetoed","inputs":[{"name":"deposit_id","type":"bytes32","indexed":true},{"name":"guardian","type":"address","indexed":true},{"name":"reason","type":"string","indexed":false}],"anonymous":false,"type":"event"},{"name":"BridgeReleased","inputs":[{"name":"deposit_id","type":"bytes32","indexed":true},{"name":"token","type":"address","indexed":true},{"name":"recipient","type":"address","indexed":true},{"name":"net_amount","type":"uint256","indexed":false},{"name":"fee_amount","type":"uint256","indexed":false},{"name":"source_chain_id","type":"uint256","indexed":false},{"name":"pqc_attestation_hash","type":"bytes32","indexed":false}],"anonymous":false,"type":"event"},{"name":"LiquiditySeeded","inputs":[{"name":"provider","type":"address","indexed":true},{"name":"token","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"GovernanceProposed","inputs":[{"name":"current_gov","type":"address","indexed":true},{"name":"pending_gov","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"name":"GovernanceUpdated","inputs":[{"name":"previous_gov","type":"address","indexed":true},{"name":"new_gov","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"name":"GovernanceRenounced","inputs":[{"name":"final_governance","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"stateMutability":"nonpayable","type":"function","name":"configure_bridge_token","inputs":[{"name":"_token","type":"address"},{"name":"_enabled","type":"bool"},{"name":"_daily_release_limit","type":"uint256"},{"name":"_large_release_threshold","type":"uint256"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"seed_liquidity","inputs":[{"name":"_token","type":"address"},{"name":"_amount","type":"uint256"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"lock_for_bridge","inputs":[{"name":"_token","type":"address"},{"name":"_amount","type":"uint256"},{"name":"_target_chain_id","type":"uint256"},{"name":"_recipient","type":"address"}],"outputs":[{"name":"","type":"bytes32"}]},{"stateMutability":"nonpayable","type":"function","name":"attest_release","inputs":[{"name":"_deposit_id","type":"bytes32"},{"name":"_token","type":"address"},{"name":"_recipient","type":"address"},{"name":"_amount","type":"uint256"},{"name":"_source_chain_id","type":"uint256"},{"name":"_pqc_attestation_hash","type":"bytes32"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"finalize_release","inputs":[{"name":"_deposit_id","type":"bytes32"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"veto_release","inputs":[{"name":"_deposit_id","type":"bytes32"},{"name":"_reason","type":"string"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"toggle_pause","inputs":[],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"propose_governance","inputs":[{"name":"_new_gov","type":"address"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"accept_governance","inputs":[],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"renounce_governance","inputs":[],"outputs":[]},{"stateMutability":"view","type":"function","name":"BRIDGE_FEE_BPS","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"BPS_DENOM","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"MAX_CHALLENGE_PERIOD","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"governance","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"pending_governance","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"guardian","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"fee_treasury","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"paused","inputs":[],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"view","type":"function","name":"is_relayer","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"view","type":"function","name":"relayers","inputs":[{"name":"arg0","type":"uint256"}],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"relayer_threshold","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"challenge_period","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"deposit_nonce","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"token_enabled","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"view","type":"function","name":"token_locked_balance","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"daily_release_limit","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"large_release_threshold","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"daily_released","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"daily_window_start","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"processed_deposits","inputs":[{"name":"arg0","type":"bytes32"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"view","type":"function","name":"release_pqc_anchor","inputs":[{"name":"arg0","type":"bytes32"}],"outputs":[{"name":"","type":"bytes32"}]},{"stateMutability":"view","type":"function","name":"pending_releases","inputs":[{"name":"arg0","type":"bytes32"}],"outputs":[{"name":"","type":"tuple","components":[{"name":"token","type":"address"},{"name":"recipient","type":"address"},{"name":"amount","type":"uint256"},{"name":"source_chain_id","type":"uint256"},{"name":"pqc_attestation_hash","type":"bytes32"},{"name":"attestations","type":"uint256"},{"name":"quorum_reached_at","type":"uint256"},{"name":"executed","type":"bool"},{"name":"vetoed","type":"bool"}]}]},{"stateMutability":"view","type":"function","name":"release_attested","inputs":[{"name":"arg0","type":"bytes32"},{"name":"arg1","type":"address"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"constructor","inputs":[{"name":"_governance","type":"address"},{"name":"_guardian","type":"address"},{"name":"_fee_treasury","type":"address"},{"name":"_relayers","type":"address[]"},{"name":"_relayer_threshold","type":"uint256"},{"name":"_challenge_period","type":"uint256"}],"outputs":[]}]);

const WargaRegionalTokenAbi = Object.freeze([{"name":"Transfer","inputs":[{"name":"sender","type":"address","indexed":true},{"name":"receiver","type":"address","indexed":true},{"name":"value","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"Approval","inputs":[{"name":"owner","type":"address","indexed":true},{"name":"spender","type":"address","indexed":true},{"name":"value","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"MintApproved","inputs":[{"name":"caller","type":"address","indexed":true},{"name":"recipient","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"BurnApproved","inputs":[{"name":"burner","type":"address","indexed":true},{"name":"amount","type":"uint256","indexed":false}],"anonymous":false,"type":"event"},{"name":"MetadataUpdated","inputs":[{"name":"logo_uri","type":"string","indexed":false},{"name":"flag_uri","type":"string","indexed":false}],"anonymous":false,"type":"event"},{"name":"OwnershipProposed","inputs":[{"name":"current_owner","type":"address","indexed":true},{"name":"pending_owner","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"name":"CustodianUpdated","inputs":[{"name":"previous_custodian","type":"address","indexed":true},{"name":"new_custodian","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"name":"PauseToggled","inputs":[{"name":"paused","type":"bool","indexed":false}],"anonymous":false,"type":"event"},{"stateMutability":"view","type":"function","name":"token_uri","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"nonpayable","type":"function","name":"transfer","inputs":[{"name":"dst","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"transferFrom","inputs":[{"name":"src","type":"address"},{"name":"dst","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"approve","inputs":[{"name":"spender","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"mint","inputs":[{"name":"to","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"burn","inputs":[{"name":"amount","type":"uint256"}],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"function","name":"set_metadata_uris","inputs":[{"name":"_logo_uri","type":"string"},{"name":"_flag_uri","type":"string"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"propose_owner","inputs":[{"name":"_new_owner","type":"address"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"accept_owner","inputs":[],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"toggle_pause","inputs":[],"outputs":[]},{"stateMutability":"view","type":"function","name":"name","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"symbol","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"country_code","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"decimals","inputs":[],"outputs":[{"name":"","type":"uint8"}]},{"stateMutability":"view","type":"function","name":"totalSupply","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"supply_cap","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"logo_uri","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"flag_uri","inputs":[],"outputs":[{"name":"","type":"string"}]},{"stateMutability":"view","type":"function","name":"balanceOf","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"allowance","inputs":[{"name":"arg0","type":"address"},{"name":"arg1","type":"address"}],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"owner","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"pending_owner","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"paused","inputs":[],"outputs":[{"name":"","type":"bool"}]},{"stateMutability":"nonpayable","type":"constructor","inputs":[{"name":"_name","type":"string"},{"name":"_symbol","type":"string"},{"name":"_country_code","type":"string"},{"name":"_decimals","type":"uint8"},{"name":"_logo_uri","type":"string"},{"name":"_flag_uri","type":"string"},{"name":"_supply_cap","type":"uint256"},{"name":"_initial_owner","type":"address"},{"name":"_initial_recipient","type":"address"},{"name":"_initial_supply","type":"uint256"}],"outputs":[]}]);

const WargaTokenRegistryAbi = Object.freeze([{"name":"TokenRegistered","inputs":[{"name":"token_address","type":"address","indexed":true},{"name":"symbol","type":"string","indexed":false},{"name":"country_code","type":"string","indexed":false},{"name":"logo_uri","type":"string","indexed":false},{"name":"flag_uri","type":"string","indexed":false}],"anonymous":false,"type":"event"},{"name":"TokenVerificationUpdated","inputs":[{"name":"token_address","type":"address","indexed":true},{"name":"verified","type":"bool","indexed":false}],"anonymous":false,"type":"event"},{"name":"GovernanceProposed","inputs":[{"name":"current_governance","type":"address","indexed":true},{"name":"pending_governance","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"name":"GovernanceUpdated","inputs":[{"name":"previous_governance","type":"address","indexed":true},{"name":"new_governance","type":"address","indexed":true}],"anonymous":false,"type":"event"},{"stateMutability":"nonpayable","type":"function","name":"register_token","inputs":[{"name":"_token_address","type":"address"},{"name":"_symbol","type":"string"},{"name":"_name","type":"string"},{"name":"_country_code","type":"string"},{"name":"_logo_uri","type":"string"},{"name":"_flag_uri","type":"string"},{"name":"_decimals","type":"uint8"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"set_verified","inputs":[{"name":"_token_address","type":"address"},{"name":"_verified","type":"bool"}],"outputs":[]},{"stateMutability":"view","type":"function","name":"get_token_by_symbol","inputs":[{"name":"_symbol","type":"string"}],"outputs":[{"name":"","type":"tuple","components":[{"name":"token_address","type":"address"},{"name":"symbol","type":"string"},{"name":"name","type":"string"},{"name":"country_code","type":"string"},{"name":"logo_uri","type":"string"},{"name":"flag_uri","type":"string"},{"name":"decimals","type":"uint8"},{"name":"verified","type":"bool"}]}]},{"stateMutability":"nonpayable","type":"function","name":"propose_governance","inputs":[{"name":"_new_governance","type":"address"}],"outputs":[]},{"stateMutability":"nonpayable","type":"function","name":"accept_governance","inputs":[],"outputs":[]},{"stateMutability":"view","type":"function","name":"governance","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"pending_governance","inputs":[],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"token_count","inputs":[],"outputs":[{"name":"","type":"uint256"}]},{"stateMutability":"view","type":"function","name":"token_at","inputs":[{"name":"arg0","type":"uint256"}],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"view","type":"function","name":"metadata_by_address","inputs":[{"name":"arg0","type":"address"}],"outputs":[{"name":"","type":"tuple","components":[{"name":"token_address","type":"address"},{"name":"symbol","type":"string"},{"name":"name","type":"string"},{"name":"country_code","type":"string"},{"name":"logo_uri","type":"string"},{"name":"flag_uri","type":"string"},{"name":"decimals","type":"uint8"},{"name":"verified","type":"bool"}]}]},{"stateMutability":"view","type":"function","name":"address_by_symbol","inputs":[{"name":"arg0","type":"string"}],"outputs":[{"name":"","type":"address"}]},{"stateMutability":"nonpayable","type":"constructor","inputs":[{"name":"_governance","type":"address"}],"outputs":[]}]);

const VERIFIED_TOKEN_LIST = Object.freeze({"name":"Warga Network Official L1 Token List","timestamp":"2026-12-04T06:51:41Z","version":{"major":2,"minor":1,"patch":0},"logoURI":"https://warganetwork.org/assets/tokens/wrg.svg","keywords":["warga-network","umkm-rumahan","asean","apac","vyper","layer-1","882026"],"registryContract":"0x4d272b4ae298ce31bed33a1f821e5250322b38dd","tokens":[{"chainId":882026,"address":"0x71c7656ec7ab88b098defb751b7401b5f6d8976f","symbol":"WRG","name":"Warga Coin ($WRG — 100% Fixed Genesis Supply)","decimals":18,"logoURI":"https://warganetwork.org/assets/tokens/wrg.svg","extensions":{"flagURI":"https://warganetwork.org/assets/tokens/idr.png","countryCode":"ID","registryAddress":"0x4d272b4ae298ce31bed33a1f821e5250322b38dd","compiler":"vyper-0.4.3","verified":true}},{"chainId":882026,"address":"0x4044b274536c7e4d371cfe47f9c3dd4d7811b26c","symbol":"IDR","name":"Warga Rupiah Settlement Wrapper ($IDR)","decimals":18,"logoURI":"https://warganetwork.org/assets/tokens/idr.png","extensions":{"flagURI":"https://warganetwork.org/assets/tokens/idr.png","countryCode":"ID","registryAddress":"0x4d272b4ae298ce31bed33a1f821e5250322b38dd","compiler":"vyper-0.4.3","verified":true}},{"chainId":882026,"address":"0x99ed79a6435be307d025d61831c8688b2a7ff7cb","symbol":"USDT","name":"Warga USD Settlement Wrapper ($USDT)","decimals":18,"logoURI":"https://warganetwork.org/assets/tokens/usdt.png","extensions":{"flagURI":"https://warganetwork.org/assets/tokens/usdt.png","countryCode":"US","registryAddress":"0x4d272b4ae298ce31bed33a1f821e5250322b38dd","compiler":"vyper-0.4.3","verified":true}},{"chainId":882026,"address":"0xf2882d309c0c8711df113ab8336627936183cd38","symbol":"USDC","name":"Warga USD Coin (USDC)","decimals":6,"logoURI":"https://warganetwork.org/assets/tokens/usdc.png","extensions":{"flagURI":"https://warganetwork.org/assets/tokens/usdc.png","countryCode":"US","registryAddress":"0x4d272b4ae298ce31bed33a1f821e5250322b38dd","compiler":"vyper-0.4.3","verified":true}},{"chainId":882026,"address":"0xbae92c718537c5e4eb8b230bc060af4a43450536","symbol":"JPY","name":"Warga Yen Settlement Wrapper ($JPY)","decimals":18,"logoURI":"https://warganetwork.org/assets/tokens/jpy.png","extensions":{"flagURI":"https://warganetwork.org/assets/tokens/jpy.png","countryCode":"JP","registryAddress":"0x4d272b4ae298ce31bed33a1f821e5250322b38dd","compiler":"vyper-0.4.3","verified":true}},{"chainId":882026,"address":"0x485fcbabe014fbb9b0b05942d8121d3d08cef15a","symbol":"MYR","name":"Warga Ringgit Malaysia (MYR)","decimals":18,"logoURI":"https://warganetwork.org/assets/tokens/myr.png","extensions":{"flagURI":"https://warganetwork.org/assets/tokens/myr.png","countryCode":"MY","registryAddress":"0x4d272b4ae298ce31bed33a1f821e5250322b38dd","compiler":"vyper-0.4.3","verified":true}},{"chainId":882026,"address":"0x22d8a9d24ba4088435e38fd32f007da8a734cfc0","symbol":"THB","name":"Warga Baht Thailand (THB)","decimals":18,"logoURI":"https://warganetwork.org/assets/tokens/thb.png","extensions":{"flagURI":"https://warganetwork.org/assets/tokens/thb.png","countryCode":"TH","registryAddress":"0x4d272b4ae298ce31bed33a1f821e5250322b38dd","compiler":"vyper-0.4.3","verified":true}},{"chainId":882026,"address":"0x8b5bb89e1c68c9b82d4fbce502d1c80d4dfe19e3","symbol":"SGD","name":"Warga Dolar Singapura (SGD)","decimals":18,"logoURI":"https://warganetwork.org/assets/tokens/sgd.png","extensions":{"flagURI":"https://warganetwork.org/assets/tokens/sgd.png","countryCode":"SG","registryAddress":"0x4d272b4ae298ce31bed33a1f821e5250322b38dd","compiler":"vyper-0.4.3","verified":true}},{"chainId":882026,"address":"0xacfb55cf63212e8c38e43465b2367939438fb94a","symbol":"AUD","name":"Warga Dolar Australia (AUD)","decimals":18,"logoURI":"https://warganetwork.org/assets/tokens/aud.png","extensions":{"flagURI":"https://warganetwork.org/assets/tokens/aud.png","countryCode":"AU","registryAddress":"0x4d272b4ae298ce31bed33a1f821e5250322b38dd","compiler":"vyper-0.4.3","verified":true}},{"chainId":882026,"address":"0x8e77b07cc64aba56a6fc5ff8578174685e96d6d8","symbol":"VND","name":"Warga Dong Vietnam (VND)","decimals":18,"logoURI":"https://warganetwork.org/assets/tokens/vnd.png","extensions":{"flagURI":"https://warganetwork.org/assets/tokens/vnd.png","countryCode":"VN","registryAddress":"0x4d272b4ae298ce31bed33a1f821e5250322b38dd","compiler":"vyper-0.4.3","verified":true}},{"chainId":882026,"address":"0xd0ba1b489822955e996569d16f2caa62c1267c60","symbol":"KHR","name":"Warga Riel Kamboja (KHR)","decimals":18,"logoURI":"https://warganetwork.org/assets/tokens/khr.png","extensions":{"flagURI":"https://warganetwork.org/assets/tokens/khr.png","countryCode":"KH","registryAddress":"0x4d272b4ae298ce31bed33a1f821e5250322b38dd","compiler":"vyper-0.4.3","verified":true}},{"chainId":882026,"address":"0x2dfd24cd7d46754e67c811eec033dc742ac3023b","symbol":"BND","name":"Warga Dolar Brunei (BND)","decimals":18,"logoURI":"https://warganetwork.org/assets/tokens/bnd.png","extensions":{"flagURI":"https://warganetwork.org/assets/tokens/bnd.png","countryCode":"BN","registryAddress":"0x4d272b4ae298ce31bed33a1f821e5250322b38dd","compiler":"vyper-0.4.3","verified":true}},{"chainId":882026,"address":"0xd0641e4ec24da458ee124ae5ac075b9459a4b274","symbol":"PHP","name":"Warga Peso Filipina (PHP)","decimals":18,"logoURI":"https://warganetwork.org/assets/tokens/php.png","extensions":{"flagURI":"https://warganetwork.org/assets/tokens/php.png","countryCode":"PH","registryAddress":"0x4d272b4ae298ce31bed33a1f821e5250322b38dd","compiler":"vyper-0.4.3","verified":true}}]});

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
  WargaMultiCurrencyVault: WargaMultiCurrencyVaultAbi,
  WargaBridgeVault: WargaBridgeVaultAbi,
  WargaRegionalToken: WargaRegionalTokenAbi,
  WargaTokenRegistry: WargaTokenRegistryAbi,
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
  QuantumGuardVault: "0x3b4bf11dc77385f73842e4953545234f9cd8c1d6",
  WargaMultiCurrencyVault: "0xf5ae069f0ca51cab83ef4a57769f90164e206e65",
  WargaBridgeVault: "0xa0612232b5afdc09315b5a20394e38586c78bed6",
  WargaTokenRegistry: "0x4d272b4ae298ce31bed33a1f821e5250322b38dd",
  USDCToken: "0xf2882d309c0c8711df113ab8336627936183cd38",
  MYRToken: "0x485fcbabe014fbb9b0b05942d8121d3d08cef15a",
  THBToken: "0x22d8a9d24ba4088435e38fd32f007da8a734cfc0",
  SGDToken: "0x8b5bb89e1c68c9b82d4fbce502d1c80d4dfe19e3",
  AUDToken: "0xacfb55cf63212e8c38e43465b2367939438fb94a",
  VNDToken: "0x8e77b07cc64aba56a6fc5ff8578174685e96d6d8",
  KHRToken: "0xd0ba1b489822955e996569d16f2caa62c1267c60",
  BNDToken: "0x2dfd24cd7d46754e67c811eec033dc742ac3023b",
  PHPToken: "0xd0641e4ec24da458ee124ae5ac075b9459a4b274",
});

/**
 * BNB Smart Chain (BSC) Mainnet configuration (live BEP-20 $WRG liquidity).
 */
const BSC_MAINNET = Object.freeze({
  id: 56,
  chainIdHex: "0x38",
  name: "BNB Smart Chain",
  network: "bsc-mainnet",
  nativeCurrency: { name: "BNB", symbol: "BNB", decimals: 18 },
  rpcUrls: {
    default: { http: ["https://bsc-dataseed.binance.org"] },
    public: { http: ["https://bsc-dataseed.binance.org"] },
  },
  blockExplorers: {
    default: { name: "BscScan", url: "https://bscscan.com" },
  },
});

/**
 * BNB Smart Chain (BSC) Testnet configuration.
 */
const BSC_TESTNET = Object.freeze({
  id: 97,
  chainIdHex: "0x61",
  name: "BNB Smart Chain Testnet",
  network: "bsc-testnet",
  nativeCurrency: { name: "tBNB", symbol: "tBNB", decimals: 18 },
  rpcUrls: {
    default: { http: ["https://data-seed-prebsc-1-s1.binance.org:8545"] },
    public: { http: ["https://data-seed-prebsc-1-s1.binance.org:8545"] },
  },
  blockExplorers: {
    default: { name: "BscScan Testnet", url: "https://testnet.bscscan.com" },
  },
  testnet: true,
});

/**
 * Arbitrum One Mainnet configuration (optional EVM preset, retained for backward compatibility).
 */
const ARBITRUM_ONE = Object.freeze({
  id: 42161,
  chainIdHex: "0xa4b1",
  name: "Arbitrum One",
  network: "arbitrum-one",
  nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
  rpcUrls: {
    default: { http: ["https://arb1.arbitrum.io/rpc"] },
    public: { http: ["https://arb1.arbitrum.io/rpc"] },
  },
  blockExplorers: {
    default: { name: "Arbiscan", url: "https://arbiscan.io" },
  },
});

/**
 * Arbitrum Sepolia Testnet configuration.
 */
const ARBITRUM_SEPOLIA = Object.freeze({
  id: 421614,
  chainIdHex: "0x66eee",
  name: "Arbitrum Sepolia",
  network: "arbitrum-sepolia",
  nativeCurrency: { name: "Sepolia Ether", symbol: "ETH", decimals: 18 },
  rpcUrls: {
    default: { http: ["https://sepolia-rollup.arbitrum.io/rpc"] },
    public: { http: ["https://sepolia-rollup.arbitrum.io/rpc"] },
  },
  blockExplorers: {
    default: { name: "Arbiscan Sepolia", url: "https://sepolia.arbiscan.io" },
  },
  testnet: true,
});

const WARGA_NETWORKS = Object.freeze({
  882026: WARGA_MAINNET,
  2027: WARGA_TESTNET,
  56: BSC_MAINNET,
  97: BSC_TESTNET,
  42161: ARBITRUM_ONE,
  421614: ARBITRUM_SEPOLIA,
});

const CONTRACTS_BY_CHAIN = Object.freeze({
  882026: CONTRACTS,
  56: Object.freeze({
    WargaCoin: "0x2c5756e699C897a68A6390040c5FdD3Aa04bc76e",
    canonicalUSDT: "0x55d398326f99059fF775485246999027B3197955",
    canonicalUSDC: "0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d",
    wrgLive: true,
    auditGate: "BEP-20 $WRG live on BSC Mainnet; full escrow/vault suite gated behind independent third-party audit",
  }),
  42161: Object.freeze({
    canonicalUSDC: "0xaf88d065e77c8cc2239327c5edb3a432268e5831",
    canonicalUSDT: "0xfd086bc7cd5c481dcc9c85ebe478a1c0b69fcbb9",
    pendingDeployment: true,
    auditGate: "Independent third-party audit required prior to multi-chain deployment",
  }),
});

const PINNED_TOKEN_ADDRESS_BY_SYMBOL = Object.freeze({
  WRG: CONTRACTS.WargaCoin.toLowerCase(),
  IDR: CONTRACTS.IDRToken.toLowerCase(),
  USDT: CONTRACTS.USDTToken.toLowerCase(),
  USDC: CONTRACTS.USDCToken.toLowerCase(),
  JPY: CONTRACTS.JPYToken.toLowerCase(),
  MYR: CONTRACTS.MYRToken.toLowerCase(),
  THB: CONTRACTS.THBToken.toLowerCase(),
  SGD: CONTRACTS.SGDToken.toLowerCase(),
  AUD: CONTRACTS.AUDToken.toLowerCase(),
  VND: CONTRACTS.VNDToken.toLowerCase(),
  KHR: CONTRACTS.KHRToken.toLowerCase(),
  BND: CONTRACTS.BNDToken.toLowerCase(),
  PHP: CONTRACTS.PHPToken.toLowerCase(),
});

/**
 * Validates any TokenList response against pinned verified L1 contract addresses in CONTRACTS.
 * Prevents DNS/API compromise from injecting counterfeit token contract addresses.
 */
function validateTokenList(tokenList) {
  if (!tokenList || typeof tokenList !== "object" || !Array.isArray(tokenList.tokens) || tokenList.tokens.length === 0) {
    throw new WargaRpcError("Invalid TokenList schema: missing tokens array", {
      code: "TOKENLIST_INVALID",
    });
  }
  for (const tok of tokenList.tokens) {
    if (!tok || typeof tok !== "object" || !isValidAddress(tok.address)) {
      throw new WargaRpcError(`Invalid token address in TokenList for ${tok?.symbol || "unknown"}`, {
        code: "TOKENLIST_INVALID",
      });
    }
    const sym = String(tok.symbol || "").toUpperCase();
    const expected = PINNED_TOKEN_ADDRESS_BY_SYMBOL[sym];
    if (expected && (tok.chainId === undefined || tok.chainId === 882026)) {
      if (tok.address.toLowerCase() !== expected) {
        throw new WargaRpcError(
          `TokenList integrity check failed for ${sym}: expected ${expected}, received ${tok.address}`,
          { code: "TOKENLIST_TAMPERED" }
        );
      }
    }
  }
  return tokenList;
}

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
 * Pure offline, zero-dependency transaction drainer / phishing heuristic scanner.
 * Runs 100% locally in browser or Node.js with strict input schema validation (no backend required).
 */
function scanTransactionLocal(tx) {
  if (!tx || typeof tx !== "object") {
    throw new Error("Transaction payload must be a non-null object");
  }
  if (tx.to !== undefined && tx.to !== null && !isValidAddress(tx.to)) {
    throw new Error(`Invalid transaction recipient address: ${tx.to}`);
  }
  const rawData = String(tx.data ?? tx.input ?? "0x").trim();
  if (!/^0x[0-9a-fA-F]*$/.test(rawData) || rawData.length % 2 !== 0) {
    throw new Error("Invalid hex calldata in transaction payload");
  }

  const data = rawData.toLowerCase();
  const reasons = [];
  let riskLevel = "LOW";
  let drainerDetected = false;

  // 1. Unlimited ERC-20 approve(address,uint256) selector: 0x095ea7b3
  if (data.startsWith("0x095ea7b3") && data.length >= 138) {
    const amountHex = data.slice(74, 138);
    if (/^f{10,}/i.test(amountHex) || amountHex.includes("ffffffffffffffffffff")) {
      riskLevel = "HIGH";
      drainerDetected = true;
      reasons.push("Unlimited ERC-20 allowance approval detected (approve max uint256)");
    }
  }

  // 2. Full NFT collection control setApprovalForAll(address,bool) selector: 0xa22cb465
  if (data.startsWith("0xa22cb465") && data.length >= 138) {
    const approvedWord = data.slice(74, 138);
    if (!/^0+$/.test(approvedWord)) {
      riskLevel = "CRITICAL";
      drainerDetected = true;
      reasons.push("Full NFT collection operator approval detected (setApprovalForAll=true)");
    }
  }

  // 3. Gasless ERC-2612 permit(owner,spender,value,deadline,...) selector: 0xd5054bfd
  if (data.startsWith("0xd5054bfd")) {
    if (data.length >= 202) {
      const valueHex = data.slice(138, 202);
      if (/^f{10,}/i.test(valueHex) || valueHex.includes("ffffffffffffffffffff")) {
        riskLevel = "HIGH";
        drainerDetected = true;
        reasons.push("Unlimited ERC-2612 permit allowance detected (max uint256)");
      } else {
        if (riskLevel === "LOW") riskLevel = "MEDIUM";
        reasons.push("ERC-2612 gasless permit signature detected — verify spender & deadline carefully");
      }
    } else {
      if (riskLevel === "LOW") riskLevel = "MEDIUM";
      reasons.push("ERC-2612 gasless permit signature detected — verify spender & deadline carefully");
    }
  }

  // 4. ERC-20 increaseAllowance(address,uint256) selector: 0x39509351
  if (data.startsWith("0x39509351") && data.length >= 138) {
    const addedHex = data.slice(74, 138);
    if (/^f{10,}/i.test(addedHex) || addedHex.includes("ffffffffffffffffffff")) {
      riskLevel = "HIGH";
      drainerDetected = true;
      reasons.push("Unlimited ERC-20 increaseAllowance detected (max uint256)");
    }
  }

  // 5. Permit2 approve(token,spender,uint160 amount,uint48 expiration) selector: 0x87517c45 & Permit2 permit selectors
  if (data.startsWith("0x87517c45") && data.length >= 266) {
    const amountWord = data.slice(138, 202);
    if (amountWord.endsWith("ffffffffffffffffffffffffffffffffffffffff") || /f{16,}$/i.test(amountWord)) {
      riskLevel = "HIGH";
      drainerDetected = true;
      reasons.push("Unlimited Permit2 token approval detected (max uint160)");
    }
  } else if (data.startsWith("0x2b67b570") || data.startsWith("0x30f28b7a")) {
    if (riskLevel === "LOW") riskLevel = "MEDIUM";
    reasons.push("Permit2 signature approval detected — verify spender, amount & expiration carefully");
  }

  // 6. Governance/contract transferOwnership(address) selector: 0xf2fde38b
  if (data.startsWith("0xf2fde38b") && data.length >= 74) {
    if (riskLevel === "LOW") riskLevel = "MEDIUM";
    reasons.push("Contract transferOwnership call detected — verify new owner address");
  }

  // 7. Known phishing domain keyword patterns
  const origin = String(tx.origin ?? tx.domain ?? "").toLowerCase();
  for (const kw of ["free-airdrop", "claim-gift", "bonus-wrg-drain", "login-metamask-verify", "recovery-phrase"]) {
    if (origin.includes(kw)) {
      riskLevel = "CRITICAL";
      drainerDetected = true;
      reasons.push(`Suspicious phishing origin pattern detected: ${kw}`);
    }
  }

  return {
    isSafe: !drainerDetected,
    riskLevel,
    drainerDetected,
    reasons,
    source: "local-offline",
  };
}

/**
 * Pure zero-dependency JSON-RPC & Explorer REST client for Warga Network Layer-1.
 * Browser-native (zero Node.js built-ins), works in Chrome/Safari/Firefox, Edge Workers, Deno, Bun, and Node >= 18.
 */
class WargaClient {
  constructor(options = {}) {
    const net =
      options.chainId && WARGA_NETWORKS[options.chainId]
        ? WARGA_NETWORKS[options.chainId]
        : options.testnet
        ? WARGA_TESTNET
        : WARGA_MAINNET;
    this.rpcUrl = options.rpcUrl || net.rpcUrls.default.http[0];
    this.fallbackRpcUrls = Array.isArray(options.fallbackRpcUrls)
      ? options.fallbackRpcUrls.filter(Boolean)
      : options.testnet
        ? []
        : ["https://warganetwork.org/rpc2", "https://umkmrumahan.com/rpc"];
    this.apiBaseUrl = (options.apiBaseUrl || "https://warganetwork.org").replace(/\/+$/, "");
    this.timeoutMs = options.timeoutMs || 10000;
    this.retries = options.retries ?? 2;
    this.retryDelayMs = options.retryDelayMs ?? 250;
    this.fetchImpl = options.fetch || globalThis.fetch;
    this._rpcId = 1;
    if (typeof this.fetchImpl !== "function") {
      throw new Error("Fetch API is unavailable. Use a modern browser, Node.js >= 18, or pass options.fetch.");
    }
  }

  async _fetchWithRetry(url, init, methodLabel) {
    let lastErr;
    for (let attempt = 0; attempt <= this.retries; attempt++) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), this.timeoutMs);
      try {
        const res = await this.fetchImpl(url, { ...init, signal: controller.signal });
        if (res.ok) return res;
        const transient = res.status === 429 || res.status >= 500;
        lastErr = new WargaRpcError(`HTTP ${res.status} on ${methodLabel}`, { status: res.status, method: methodLabel });
        if (!transient || attempt === this.retries) throw lastErr;
      } catch (err) {
        if (err instanceof WargaRpcError) {
          lastErr = err;
          if (!err.status || (err.status !== 429 && err.status < 500) || attempt === this.retries) throw err;
        } else if (err && err.name === "AbortError") {
          lastErr = new WargaRpcError(`RPC timeout after ${this.timeoutMs}ms on ${methodLabel}`, { code: "ETIMEDOUT", method: methodLabel });
          if (attempt === this.retries) throw lastErr;
        } else {
          lastErr = new WargaRpcError(err?.message || `Network error on ${methodLabel}`, { method: methodLabel });
          if (attempt === this.retries) throw lastErr;
        }
      } finally {
        clearTimeout(timer);
      }
      await new Promise((r) => setTimeout(r, this.retryDelayMs * (attempt + 1)));
    }
    throw lastErr;
  }

  async rpc(method, params = []) {
    const endpoints = [this.rpcUrl, ...this.fallbackRpcUrls.filter((u) => u !== this.rpcUrl)];
    const payload = JSON.stringify({
      jsonrpc: "2.0",
      id: this._rpcId++,
      method,
      params,
    });

    let lastErr;
    for (let i = 0; i < endpoints.length; i++) {
      try {
        const res = await this._fetchWithRetry(
          endpoints[i],
          { method: "POST", headers: { "Content-Type": "application/json" }, body: payload },
          method
        );
        const data = await res.json();
        if (data.error) {
          throw new WargaRpcError(data.error.message || `RPC error ${data.error.code}`, {
            code: data.error.code,
            method,
          });
        }
        return data.result;
      } catch (err) {
        lastErr = err;
        // Deterministic JSON-RPC application error (e.g., -32601, revert) should NOT fail over
        if (err instanceof WargaRpcError && typeof err.code === "number") {
          throw err;
        }
      }
    }
    throw lastErr;
  }

  /**
   * Execute multiple JSON-RPC calls concurrently.
   */
  async batchRpc(calls) {
    if (!Array.isArray(calls) || calls.length === 0) return [];
    return Promise.all(calls.map((c) => this.rpc(c.method, c.params || [])));
  }

  async getTransactionCount(address, blockTag = "pending") {
    if (!isValidAddress(address)) throw new Error(`Invalid EVM address: ${address}`);
    const hex = await this.rpc("eth_getTransactionCount", [address, blockTag]);
    return Number(BigInt(hex));
  }

  async estimateGas(txObject) {
    if (!txObject || typeof txObject !== "object") throw new Error("txObject is required");
    const hex = await this.rpc("eth_estimateGas", [txObject]);
    return BigInt(hex);
  }

  async sendRawTransaction(signedTxHex) {
    if (typeof signedTxHex !== "string" || !/^0x[0-9a-fA-F]+$/.test(signedTxHex)) {
      throw new Error("signedTxHex must be a valid 0x-prefixed hex string");
    }
    return this.rpc("eth_sendRawTransaction", [signedTxHex]);
  }

  async getTransactionReceipt(txHash) {
    if (typeof txHash !== "string" || !/^0x[0-9a-fA-F]{64}$/.test(txHash)) {
      throw new Error(`Invalid transaction hash: ${txHash}`);
    }
    return this.rpc("eth_getTransactionReceipt", [txHash]);
  }

  async waitForTransaction(txHash, { timeoutMs = 30000, pollMs = 1500 } = {}) {
    const deadline = Date.now() + timeoutMs;
    while (Date.now() <= deadline) {
      const receipt = await this.getTransactionReceipt(txHash);
      if (receipt) return receipt;
      await new Promise((r) => setTimeout(r, pollMs));
    }
    throw new WargaRpcError(`Timed out waiting for transaction ${txHash}`, { code: "ETIMEDOUT", method: "eth_getTransactionReceipt" });
  }

  async getLogs(filter = {}) {
    return this.rpc("eth_getLogs", [filter]);
  }

  /**
   * Browser-native event log poller (no WebSocket required). Returns an unsubscribe function.
   */
  pollLogs(filter, onLogs, { intervalMs = 3000 } = {}) {
    let active = true;
    let lastBlock = null;
    const tick = async () => {
      if (!active) return;
      try {
        const current = await this.getBlockNumber();
        const fromBlock = lastBlock === null ? current : lastBlock + 1;
        if (fromBlock <= current) {
          const logs = await this.getLogs({
            ...filter,
            fromBlock: "0x" + fromBlock.toString(16),
            toBlock: "0x" + current.toString(16),
          });
          if (Array.isArray(logs) && logs.length > 0) onLogs(logs);
          lastBlock = current;
        }
      } catch (_) {
        // Non-fatal polling retry on next tick
      }
      if (active) setTimeout(tick, intervalMs);
    };
    tick();
    return () => {
      active = false;
    };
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

  async scanTransaction(txPayload, { localOnly = false } = {}) {
    // Always validate schema & run deterministic offline scanner first (zero external trust!)
    const localAnalysis = scanTransactionLocal(txPayload);
    if (localOnly) {
      return { success: true, analysis: localAnalysis };
    }
    try {
      const res = await this.fetchImpl(`${this.apiBaseUrl}/api/pqc/scan-tx`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: txPayload.to,
          data: txPayload.data ?? txPayload.input ?? "0x",
          ...(txPayload.origin ? { origin: txPayload.origin } : {}),
        }),
      });
      if (!res.ok) return { success: true, analysis: localAnalysis };
      const remote = await res.json();
      return {
        success: true,
        analysis: remote?.analysis?.drainerDetected ? remote.analysis : localAnalysis,
        remote: remote?.analysis || null,
      };
    } catch (_) {
      return { success: true, analysis: localAnalysis };
    }
  }
  async getLiveOracleRates() {
    const res = await this.fetchImpl(`${this.apiBaseUrl}/api/dex/oracle/rates`);
    if (!res.ok) {
      throw new WargaRpcError(`Live Oracle HTTP ${res.status}`, { status: res.status });
    }
    return res.json();
  }

  async getTokenList({ localOnly = false, fallbackOffline = true, strictVerify = true } = {}) {
    if (localOnly) {
      return VERIFIED_TOKEN_LIST;
    }
    try {
      const res = await this.fetchImpl(`${this.apiBaseUrl}/tokenlist.json`);
      if (!res.ok) {
        if (fallbackOffline) return VERIFIED_TOKEN_LIST;
        throw new WargaRpcError(`TokenList HTTP ${res.status}`, { status: res.status });
      }
      const remoteList = await res.json();
      return strictVerify ? validateTokenList(remoteList) : remoteList;
    } catch (err) {
      if (err instanceof WargaRpcError && (err.code === "TOKENLIST_TAMPERED" || err.code === "TOKENLIST_INVALID")) {
        throw err;
      }
      if (fallbackOffline) {
        return VERIFIED_TOKEN_LIST;
      }
      throw err;
    }
  }
}



/**
 * High-level helper wrapper for MerchantEscrow.vy v2 (timeout, dispute, release, expiry refund).
 * Accepts any ethers v6 Contract instance (or custom contract adapter) — zero hard dependencies!
 */
class WargaEscrow {
  constructor(contract) {
    if (!contract) {
      throw new Error("Pass an initialized MerchantEscrow contract instance (e.g. new ethers.Contract(CONTRACTS.MerchantEscrow, ABIS.MerchantEscrow, signer)).");
    }
    this.contract = contract;
  }

  static create(ethersContractCtor, signerOrProvider, address = CONTRACTS.MerchantEscrow) {
    return new WargaEscrow(new ethersContractCtor(address, ABIS.MerchantEscrow, signerOrProvider));
  }

  async lockOrder(orderId, merchant, amountWei) {
    return this.contract.lock_order(orderId, merchant, amountWei);
  }

  async lockOrderWithTimeout(orderId, merchant, amountWei, timeoutSeconds) {
    return this.contract.lock_order_with_timeout(orderId, merchant, amountWei, timeoutSeconds);
  }

  async openDispute(orderId, reason) {
    return this.contract.open_dispute(orderId, reason);
  }

  async releaseEscrow(orderId) {
    return this.contract.release_escrow(orderId);
  }

  async refundEscrow(orderId, reason) {
    return this.contract.refund_escrow(orderId, reason);
  }

  async claimExpiredOrder(orderId) {
    return this.contract.claim_expired_order(orderId);
  }

  async resolveDispute(orderId, releaseToMerchant, resolutionNote) {
    return this.contract.resolve_dispute(orderId, releaseToMerchant, resolutionNote);
  }

  async submitDisputeEvidence(orderId, evidenceHashBytes32) {
    return this.contract.submit_dispute_evidence(orderId, evidenceHashBytes32);
  }

  async resolveDisputeSplit(orderId, merchantAmountWei, resolutionNote) {
    return this.contract.resolve_dispute_split(orderId, merchantAmountWei, resolutionNote);
  }

  async claimAbandonedDispute(orderId) {
    return this.contract.claim_abandoned_dispute(orderId);
  }

  async getOrder(orderId) {
    return this.contract.orders(orderId);
  }
}

/**
 * High-level helper wrapper for WargaSwapV3Pool.vy v2 (constant-product x*y=k AMM + slippage math).
 */
class WargaPool {
  constructor(contract) {
    if (!contract) {
      throw new Error("Pass an initialized WargaSwapV3Pool contract instance.");
    }
    this.contract = contract;
  }

  static create(ethersContractCtor, signerOrProvider, address = CONTRACTS.WargaSwapV3Pool) {
    return new WargaPool(new ethersContractCtor(address, ABIS.WargaSwapV3Pool, signerOrProvider));
  }

  static computeMinOut(quotedOutWei, slippageBps = 50) {
    const q = BigInt(quotedOutWei);
    if (slippageBps < 0 || slippageBps >= 10000) {
      throw new Error(`Invalid slippageBps: ${slippageBps}`);
    }
    return (q * BigInt(10000 - slippageBps)) / 10000n;
  }

  async getReserves() {
    return this.contract.get_reserves();
  }

  async quoteSwap(tokenIn, amountInWei, slippageBps = 50) {
    const amountOut = await this.contract.get_amount_out(tokenIn, amountInWei);
    return {
      amountOut: BigInt(amountOut),
      minAmountOut: WargaPool.computeMinOut(amountOut, slippageBps),
    };
  }

  async swap(tokenIn, amountInWei, minAmountOutWei, recipient) {
    return this.contract.swap(tokenIn, amountInWei, minAmountOutWei, recipient);
  }

  async addLiquidity(amount0Desired, amount1Desired, amount0Min, amount1Min, recipient) {
    return this.contract.add_liquidity(amount0Desired, amount1Desired, amount0Min, amount1Min, recipient);
  }

  async removeLiquidity(liquidityWei, amount0Min, amount1Min, recipient) {
    return this.contract.remove_liquidity(liquidityWei, amount0Min, amount1Min, recipient);
  }

  async getLpBalance(account) {
    return this.contract.balanceOf(account);
  }
}

/**
 * High-level helper wrapper for MerchantKYCBadgeNFT.vy v2 (ERC-5192 Soulbound e-KYC NFT).
 */
class WargaKycBadge {
  constructor(contract) {
    if (!contract) {
      throw new Error("Pass an initialized MerchantKYCBadgeNFT contract instance.");
    }
    this.contract = contract;
  }

  static create(ethersContractCtor, signerOrProvider, address = CONTRACTS.MerchantKYCBadgeNFT) {
    return new WargaKycBadge(new ethersContractCtor(address, ABIS.MerchantKYCBadgeNFT, signerOrProvider));
  }

  async verifyBadge(tokenId) {
    const [isErc5192, isLocked, owner, uri] = await Promise.all([
      this.contract.supportsInterface("0xb45a3c0e"),
      this.contract.locked(tokenId),
      this.contract.ownerOf(tokenId),
      this.contract.tokenURI(tokenId),
    ]);
    return { isErc5192, isLocked, owner, uri };
  }

  async mintBadge(recipient, storeId, storeName, kycHash, metadataUri) {
    return this.contract.mintBadge(recipient, storeId, storeName, kycHash, metadataUri);
  }

  async revokeBadge(tokenId) {
    return this.contract.revokeBadge(tokenId);
  }
}

/**
 * High-level helper wrapper for QuantumGuardVault.vy v2.1 (Two-Phase SHA-256 Commit-Reveal
 * on BOTH withdrawals AND anti-frontrun anchor rotations, plus 2-step ownership handover).
 */
class WargaQuantumVault {
  constructor(contract) {
    if (!contract) {
      throw new Error("Pass an initialized QuantumGuardVault contract instance.");
    }
    this.contract = contract;
  }

  static create(ethersContractCtor, signerOrProvider, address) {
    if (!address) {
      throw new Error("Pass the deployed QuantumGuardVault contract address.");
    }
    return new WargaQuantumVault(new ethersContractCtor(address, ABIS.QuantumGuardVault, signerOrProvider));
  }

  async getState() {
    const [owner, pendingOwner, currentAnchor, minCommitBlocks, nonce, paused] = await Promise.all([
      this.contract.owner(),
      this.contract.pending_owner(),
      this.contract.current_pq_anchor(),
      this.contract.min_commit_blocks(),
      this.contract.nonce(),
      this.contract.paused(),
    ]);
    return { owner, pendingOwner, currentAnchor, minCommitBlocks, nonce, paused };
  }

  async computeCommitHash(secretPreimage, nextPqAnchor, recipient, token, amountWei, committer, vaultNonce) {
    return this.contract.compute_commit_hash(secretPreimage, nextPqAnchor, recipient, token, amountWei, committer, vaultNonce);
  }

  async computeRotateCommitHash(secretPreimage, nextPqAnchor, committer, vaultNonce) {
    return this.contract.compute_rotate_commit_hash(secretPreimage, nextPqAnchor, committer, vaultNonce);
  }

  async commitWithdrawal(commitHash) {
    return this.contract.commit_withdrawal(commitHash);
  }

  async revealAndExecute(secretPreimage, nextPqAnchor, recipient, token, amountWei) {
    return this.contract.reveal_and_execute(secretPreimage, nextPqAnchor, recipient, token, amountWei);
  }

  async rotateAnchor(secretPreimage, nextPqAnchor) {
    return this.contract.rotate_anchor(secretPreimage, nextPqAnchor);
  }
}

/**
 * High-level helper wrapper for WargaMultiCurrencyVault.vy v2.1 (13-currency autonomous swap vault
 * with live oracle staleness/deviation circuit breakers, slippage protection, and QuantumGuard commit-reveal).
 */
class WargaMultiCurrencyVault {
  constructor(contract) {
    if (!contract) throw new Error("Pass an initialized WargaMultiCurrencyVault contract instance.");
    this.contract = contract;
  }

  static create(ethersContractCtor, signerOrProvider, address = CONTRACTS.WargaMultiCurrencyVault) {
    return new WargaMultiCurrencyVault(new ethersContractCtor(address, ABIS.WargaMultiCurrencyVault, signerOrProvider));
  }

  async depositLiquidity(token, amountWei) {
    return this.contract.deposit_liquidity(token, amountWei);
  }

  async withdrawLiquidity(token, sharesWei, minAmountOutWei = 1n) {
    return this.contract.withdraw_liquidity(token, sharesWei, minAmountOutWei);
  }

  async submitOraclePrice(token, roundId, priceUsdE8) {
    return this.contract.submit_oracle_price(token, roundId, priceUsdE8);
  }

  async quoteSwap(tokenIn, tokenOut, amountInWei) {
    const [netOut, feeTotal, burnAmt] = await this.contract.quote_swap(tokenIn, tokenOut, amountInWei);
    return { netOut: BigInt(netOut), feeTotal: BigInt(feeTotal), burnAmount: BigInt(burnAmt) };
  }

  async swapExactIn(tokenIn, tokenOut, amountInWei, minAmountOutWei, recipient, deadline) {
    return this.contract.swap_exact_in(tokenIn, tokenOut, amountInWei, minAmountOutWei, recipient, deadline);
  }

  async commitQuantumSwap(commitmentBytes32) {
    return this.contract.commit_quantum_swap(commitmentBytes32);
  }

  async revealAndSwap(recipient, tokenIn, tokenOut, amountInWei, minAmountOutWei, deadline, saltBytes32) {
    return this.contract.reveal_and_swap(recipient, tokenIn, tokenOut, amountInWei, minAmountOutWei, deadline, saltBytes32);
  }
}

/**
 * High-level helper wrapper for WargaBridgeVault.vy v2.1 (autonomous 1:1 cross-chain lock & release vault
 * deployable on Arbitrum One, BSC, Polygon, Base, Ethereum, and Warga Network L1).
 */
class WargaBridgeVault {
  constructor(contract) {
    if (!contract) throw new Error("Pass an initialized WargaBridgeVault contract instance.");
    this.contract = contract;
  }

  static create(ethersContractCtor, signerOrProvider, address = CONTRACTS.WargaBridgeVault) {
    return new WargaBridgeVault(new ethersContractCtor(address, ABIS.WargaBridgeVault, signerOrProvider));
  }

  async lockForBridge(token, amountWei, targetChainId, recipient) {
    return this.contract.lock_for_bridge(token, amountWei, targetChainId, recipient);
  }

  async attestRelease(depositId, token, recipient, amountWei, sourceChainId, pqcAttestationHash) {
    return this.contract.attest_release(depositId, token, recipient, amountWei, sourceChainId, pqcAttestationHash);
  }

  async finalizeRelease(depositId) {
    return this.contract.finalize_release(depositId);
  }

  async vetoRelease(depositId, reason) {
    return this.contract.veto_release(depositId, reason);
  }

  async isDepositProcessed(depositId) {
    return this.contract.processed_deposits(depositId);
  }
}

/**
 * High-level helper wrapper for WargaTokenRegistry.vy v2.1 (on-chain 13-token logo & flag directory).
 */
class WargaTokenRegistry {
  constructor(contract) {
    if (!contract) throw new Error("Pass an initialized WargaTokenRegistry contract instance.");
    this.contract = contract;
  }

  static create(ethersContractCtor, signerOrProvider, address = CONTRACTS.WargaTokenRegistry) {
    return new WargaTokenRegistry(new ethersContractCtor(address, ABIS.WargaTokenRegistry, signerOrProvider));
  }

  async getTokenBySymbol(symbol) {
    return this.contract.get_token_by_symbol(symbol);
  }

  async getTokenCount() {
    return this.contract.token_count();
  }
}

/**
 * High-level helper wrapper for WargaRegionalToken.vy v2.1 (ASEAN/APAC ERC-20 with on-chain logo_uri & flag_uri).
 */
class WargaRegionalToken {
  constructor(contract) {
    if (!contract) throw new Error("Pass an initialized WargaRegionalToken contract instance.");
    this.contract = contract;
  }

  static create(ethersContractCtor, signerOrProvider, address) {
    if (!address) throw new Error("Pass a deployed WargaRegionalToken contract address (e.g. CONTRACTS.MYRToken).");
    return new WargaRegionalToken(new ethersContractCtor(address, ABIS.WargaRegionalToken, signerOrProvider));
  }

  async getMetadata() {
    const [name, symbol, countryCode, logoUri, flagUri, tokenUri] = await Promise.all([
      this.contract.name(),
      this.contract.symbol(),
      this.contract.country_code(),
      this.contract.logo_uri(),
      this.contract.flag_uri(),
      this.contract.token_uri(),
    ]);
    return { name, symbol, countryCode, logoUri, flagUri, tokenUri };
  }
}


module.exports = {
  WARGA_MAINNET,
  WARGA_TESTNET,
  BSC_MAINNET,
  BSC_TESTNET,
  ARBITRUM_ONE,
  ARBITRUM_SEPOLIA,
  WARGA_NETWORKS,
  CONTRACTS,
  CONTRACTS_BY_CHAIN,
  ABIS,
  VERIFIED_TOKEN_LIST,
  WargaCoinAbi,
  WrgVaultAbi,
  MerchantEscrowAbi,
  ValidatorRegistryAbi,
  MerchantKYCBadgeNFTAbi,
  IDRTokenAbi,
  USDTTokenAbi,
  JPYTokenAbi,
  WargaSwapV3PoolAbi,
  QuantumGuardVaultAbi,
  WargaMultiCurrencyVaultAbi,
  WargaBridgeVaultAbi,
  WargaRegionalTokenAbi,
  WargaTokenRegistryAbi,
  WargaClient,
  WargaRpcError,
  WargaEscrow,
  WargaPool,
  WargaKycBadge,
  WargaQuantumVault,
  WargaMultiCurrencyVault,
  WargaBridgeVault,
  WargaTokenRegistry,
  WargaRegionalToken,
  formatWrg,
  parseWrg,
  isValidAddress,
  computeQuantumAnchor,
  scanTransactionLocal,
  validateTokenList,
};
