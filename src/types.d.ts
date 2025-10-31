export interface TradeDetails {
    signature: string;
    sol_amount: number;
    token_amount: number;
    is_buy: boolean;
    user: string;
    timestamp: number;
    mint: string;
    virtual_sol_reserves: number;
    virtual_token_reserves: number;
    slot: number;
    tx_index: number;
    name: string;
    symbol: string;
    description: string;
    image_uri: string;
    video_uri: string | null;
    metadata_uri: string;
    twitter: string | null;
    telegram: string | null;
    bonding_curve: string;
    associated_bonding_curve: string;
    creator: string;
    created_timestamp: number;
    raydium_pool: string | null;
    complete: boolean;
    total_supply: number;
    website: string | null;
    show_name: boolean;
    king_of_the_hill_timestamp: number;
    market_cap: number;
    reply_count: number;
    last_reply: number;
    last_trade_timestamp: number;
    nsfw: boolean;
    market_id: string | null;
    inverted: boolean | null;
    is_currently_live: boolean;
    creator_username: string | null;
    creator_profile_image: string | null;
    usd_market_cap: number;
}

export type TradeCreatedEvent = [
    'tradeCreated',
    TradeDetails
];