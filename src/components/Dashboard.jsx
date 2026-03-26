import React, { useState, useEffect } from 'react';
import CoinCard from './CoinCard';
import TrendChart from './TrendChart';
import CorrelationChart from './CorrelationChart';
import TrendingList from './TrendingList';
import AlertPanel from './AlertPanel';
import PredictionSnapshot from './PredictionSnapshot';
import { fetchTrendingCoins, fetchCoinData } from '../services/api';

const COIN_LIST = [
  { id: 'doge', name: 'Dogecoin', symbol: 'DOGE' },
  { id: 'shib', name: 'Shiba Inu', symbol: 'SHIB' },
  { id: 'pepe', name: 'Pepe', symbol: 'PEPE' }
];

const Dashboard = ({ onNewAlert, setLastUpdated, alertHistory }) => {
  const [trending, setTrending] = useState([]);
  const [coinDataMap, setCoinDataMap] = useState({});

  useEffect(() => {
    // Initial fetch
    fetchData();

    // Polling interval (every 10 seconds)
    const interval = setInterval(() => {
      fetchData();
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      // Fetch trending list
      const trendingData = await fetchTrendingCoins();
      setTrending(trendingData);

      // Detect spike
      const topSpike = trendingData.find(c => parseFloat(c.trend) > 10);
      if (topSpike) {
        onNewAlert({
          title: `Massive Sentiment Spike Detected!`,
          message: `${topSpike.name} mentions surged by ${topSpike.trend} in the last hour.`
        });
      }

      // Fetch individual coin stats
      const newCoinDataMap = {};
      for (const coin of COIN_LIST) {
        const stats = await fetchCoinData(coin.id);
        newCoinDataMap[coin.id] = { ...coin, ...stats };
      }
      
      setCoinDataMap(newCoinDataMap);
      setLastUpdated(new Date());
      
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  return (
    <div className="container">
      {/* Coin Summary Cards */}
      <section className="coins-grid">
        {COIN_LIST.map(coin => (
          coinDataMap[coin.id] ? (
            <CoinCard key={coin.id} coin={coinDataMap[coin.id]} />
          ) : (
            <div key={coin.id} className="card coin-card" style={{ height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: 'var(--text-muted)' }}>Loading {coin.name}...</span>
            </div>
          )
        ))}
      </section>

      {/* Main Content Layout */}
      <section className="dashboard-grid">
        <div className="main-column">
          <TrendChart />
          <CorrelationChart />
        </div>
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <PredictionSnapshot coinDataMap={coinDataMap} />
          <TrendingList trending={trending} />
          <AlertPanel alertHistory={alertHistory || []} />
        </aside>
      </section>
    </div>
  );
};

export default Dashboard;
