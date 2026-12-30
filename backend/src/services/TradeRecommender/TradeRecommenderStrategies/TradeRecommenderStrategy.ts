import { MarketSummary, RecommendedTradeData } from "#src/models/index";
import TradeData from "#src/models/TradeData";

export default interface TradeRecommenderStrategy {
  recommendTrade(characterId: number, budget: number, marketSummary: MarketSummary, priorTrades: TradeData[]): RecommendedTradeData;
}
