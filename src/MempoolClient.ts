import axios, { type AxiosInstance } from 'axios';

// Types for Mempool API
export interface RecommendedFees {
  fastestFee: number;
  halfHourFee: number;
  hourFee: number;
  economyFee: number;
  minimumFee: number;
}

export interface DifficultyAdjustment {
  progressPercent: number;
  difficultyChange: number;
  estimatedRetargetDate: number;
  remainingBlocks: number;
  remainingTime: number;
  previousRetarget: number;
  nextRetargetHeight: number;
  timeAvg: number;
  timeLeft: number;
}

export interface MempoolStats {
  count: number;
  vsize: number;
  total_fee: number;
  fee_histogram: number[][];
}

export type Network = 'mainnet' | 'signet' | 'testnet';

const api: AxiosInstance = axios.create({
  baseURL: 'https://mempool.space/api',
});

export const setNetwork = (network: Network) => {
  const networks: Record<Network, string> = {
    mainnet: 'https://mempool.space/api',
    signet: 'https://mempool.space/signet/api',
    testnet: 'https://mempool.space/testnet/api',
  };
  api.defaults.baseURL = networks[network] || networks.mainnet;
};

export const MempoolClient = {
  // General
  getDifficultyAdjustment: () => api.get<DifficultyAdjustment>('/v1/difficulty-adjustment'),

  // Addresses
  getAddress: (address: string) => api.get(`/address/${address}`),
  getAddressTransactions: (address: string) => api.get(`/address/${address}/txs`),
  getAddressTransactionsChain: (address: string) => api.get(`/address/${address}/txs/chain`),
  getAddressTransactionsMempool: (address: string) => api.get(`/address/${address}/txs/mempool`),
  getAddressUtxo: (address: string) => api.get(`/address/${address}/utxo`),
  validateAddress: (address: string) => api.get(`/address-validation/${address}`),

  // Blocks
  getBlock: (hash: string) => api.get(`/block/${hash}`),
  getBlockV1: (hash: string) => api.get(`/v1/block/${hash}`),
  getBlockHeader: (hash: string) => api.get(`/block/${hash}/header`),
  getBlockHeight: (height: string | number) => api.get(`/block-height/${height}`),
  getBlockTimestamp: (timestamp: number) => api.get(`/block-timestamp/${timestamp}`),
  getBlockRaw: (hash: string) => api.get(`/block/${hash}/raw`),
  getBlockStatus: (hash: string) => api.get(`/block/${hash}/status`),
  getBlockTipHeight: () => api.get<number>('/blocks/tip/height'),
  getBlockTipHash: () => api.get<string>('/blocks/tip/hash'),
  getBlockTransactionId: (hash: string, index: number) => api.get(`/block/${hash}/txid/${index}`),
  getBlockTransactionIds: (hash: string) => api.get(`/block/${hash}/txids`),
  getBlockTransactions: (hash: string, start_index = 0) => api.get(`/block/${hash}/txs/${start_index}`),
  getBlocks: (start_height?: number) => api.get(`/blocks/${start_height}`),
  getBlocksV1: (start_height?: number) => api.get(`/v1/blocks/${start_height}`),
  getBlocksBulk: (hashes: string[]) => api.get(`/blocks/bulk?hashes=${hashes.join(',')}`),

  // Mining
  getMiningPools: (interval: string) => api.get(`/v1/mining/pools/${interval}`),
  getMiningPool: (slug: string) => api.get(`/v1/mining/pool/${slug}`),
  getMiningPoolHashrates: (interval: string) => api.get(`/v1/mining/hashrate/pools/${interval}`),
  getMiningPoolHashrate: (slug: string) => api.get(`/v1/mining/pool/${slug}/hashrate`),
  getMiningPoolBlocks: (slug: string, blockHeight: number) => api.get(`/v1/mining/pool/${slug}/blocks/${blockHeight}`),
  getHashrate: () => api.get('/v1/mining/hashrate/3d'),
  getDifficultyAdjustments: () => api.get('/v1/difficulty-adjustment'),
  getRewardStats: (blockHeight: number) => api.get(`/v1/mining/reward-stats/${blockHeight}`),
  getBlockFees: (interval: string) => api.get(`/v1/mining/blocks/fees/${interval}`),
  getBlockRewards: (interval: string) => api.get(`/v1/mining/blocks/rewards/${interval}`),
  getBlockFeerates: (interval: string) => api.get(`/v1/mining/blocks/feerates/${interval}`),
  getBlockSizesAndWeights: (interval: string) => api.get(`/v1/mining/blocks/sizes-weights/${interval}`),
  getBlockPredictions: () => api.get('/v1/mining/blocks/predictions'),
  getBlockAuditScore: (hash: string) => api.get(`/v1/mining/block/${hash}/audit-score`),
  getBlocksAuditScores: (interval: string) => api.get(`/v1/mining/blocks/audit-scores/${interval}`),
  getBlockAuditSummary: () => api.get('/v1/mining/blocks/audit-summary'),

  // Fees
  getMempoolBlocksFees: () => api.get('/v1/fees/mempool-blocks'),
  getRecommendedFees: () => api.get<RecommendedFees>('/v1/fees/recommended'),
  getRecommendedFeesPrecise: () => api.get('/v1/fees/recommended-precise'),

  // Mempool
  getMempool: () => api.get<MempoolStats>('/mempool'),
  getMempoolTransactionIds: () => api.get('/mempool/txids'),
  getMempoolRecent: () => api.get('/mempool/recent'),
  getMempoolRbfTransactions: () => api.get('/v1/mempool/rbf/all'),
  getMempoolFullRbfTransactions: () => api.get('/v1/mempool/full-rbf/all'),

  // Transactions
  getChildrenPayForParent: (txid: string) => api.get(`/v1/tx/${txid}/cpfp`),
  getTransaction: (txid: string) => api.get(`/tx/${txid}`),
  getTransactionHex: (txid: string) => api.get(`/tx/${txid}/hex`),
  getTransactionMerkleblockProof: (txid: string) => api.get(`/tx/${txid}/merkleblock-proof`),
  getTransactionMerkleProof: (txid: string) => api.get(`/tx/${txid}/merkle-proof`),
  getTransactionOutspend: (txid: string, vout: number) => api.get(`/tx/${txid}/outspend/${vout}`),
  getTransactionOutspends: (txid: string) => api.get(`/tx/${txid}/outspends`),
  getTransactionRaw: (txid: string) => api.get(`/tx/${txid}/raw`),
  getTransactionRbfTimeline: (txid: string) => api.get(`/v1/tx/${txid}/rbf`),
  getTransactionStatus: (txid: string) => api.get(`/tx/${txid}/status`),
  getTransactionTimes: (txid: string) => api.get(`/v1/tx/${txid}/times`),
  postTransaction: (hex: string) => api.post('/tx', hex),

  // Lightning
  getLightningNetworkStats: () => api.get('/v1/lightning/statistics/latest'),
  getLightningNodesChannels: () => api.get('/v1/lightning/nodes-channels'),
  getLightningNodesInCountry: (country: string) => api.get(`/v1/lightning/nodes/country/${country}`),
  getLightningNodeStatsPerCountry: () => api.get('/v1/lightning/nodes/countries'),
  getLightningIspNodes: (isp: string) => api.get(`/v1/lightning/nodes/isp/${isp}`),
  getLightningNodeStatsPerIsp: () => api.get('/v1/lightning/nodes/isps'),
  getLightningTop100Nodes: () => api.get('/v1/lightning/nodes/rank/connectivity'),
  getLightningTop100NodesLiquidity: () => api.get('/v1/lightning/nodes/rank/liquidity'),
  getLightningTop100NodesConnectivity: () => api.get('/v1/lightning/nodes/rank/connectivity'),
  getLightningTop100OldestNodes: () => api.get('/v1/lightning/nodes/rank/age'),
  getLightningNodeStats: (pubkey: string) => api.get(`/v1/lightning/nodes/${pubkey}`),
  getLightningHistoricalNodeStats: (pubkey: string) => api.get(`/v1/lightning/nodes/${pubkey}/statistics`),
  getLightningChannel: (id: string) => api.get(`/v1/lightning/channels/${id}`),
  getLightningChannelsFromTxid: (txid: string) => api.get(`/v1/lightning/channels/txid/${txid}`),
  getLightningChannelsFromNodePubkey: (pubkey: string) => api.get(`/v1/lightning/channels?public_key=${pubkey}`),
  getLightningChannelGeodata: (id: string) => api.get(`/v1/lightning/channels/${id}/geodata`),
  getLightningChannelGeodataForNode: (pubkey: string) => api.get(`/v1/lightning/nodes/${pubkey}/geodata`),
};
