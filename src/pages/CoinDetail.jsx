import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Activity, MessageCircle, Info } from 'lucide-react';
import TrendChart from '../components/TrendChart';
import CorrelationChart from '../components/CorrelationChart';
import { fetchCoinData } from '../services/api';
import { ALL_COINS } from './CoinsPage';

const CoinDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [coinData, setCoinData] = useState(null);
  const [activeTab, setActiveTab] = useState('sentiment');

  const coinInfo = ALL_COINS.find(c => c.id === id);

  useEffect(() => {
    if (!coinInfo) return;
    const loadData = async () => {
      const stats = await fetchCoinData(id);
      setCoinData({ ...coinInfo, ...stats });
    };
    loadData();
  }, [id, coinInfo]);

  if (!coinInfo) {
    return <div className="container"><h2>Coin Not Found</h2></div>;
  }

  return (
    <div className="container">
      <button 
        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1rem', fontWeight: 600 }}
        onClick={() => navigate('/coins')}
      >
        <ArrowLeft size={20} /> Back to Coins
      </button>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>{coinInfo.name} <span style={{ color: 'var(--text-muted)', fontSize: '1.25rem', fontWeight: 600 }}>{coinInfo.symbol}</span></h1>
            {coinData ? (
               <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem' }}>
                 <div>
                   <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', display: 'block' }}>Sentiment</span>
                   <span style={{ fontSize: '1.25rem', fontWeight: 700, color: coinData.sentimentLabel === 'Positive' ? 'var(--color-up)' : coinData.sentimentLabel === 'Negative' ? 'var(--color-down)' : 'var(--text-main)' }}>{coinData.sentiment} ({coinData.sentimentLabel})</span>
                 </div>
                 <div>
                   <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', display: 'block' }}>Mentions (24h)</span>
                   <span style={{ fontSize: '1.25rem', fontWeight: 700 }}>{coinData.mentions}</span>
                 </div>
                 <div>
                   <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', display: 'block' }}>Prediction</span>
                   <div className={`badge ${coinData.prediction}`} style={{ marginTop: '0.25rem' }}>{coinData.prediction}</div>
                 </div>
               </div>
            ) : (
               <p>Loading analytics...</p>
            )}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
        <button 
          onClick={() => setActiveTab('sentiment')} 
          style={{ background: 'none', border: 'none', padding: '0.5rem 1rem', fontSize: '1rem', fontWeight: 600, cursor: 'pointer', color: activeTab === 'sentiment' ? '#3b82f6' : 'var(--text-muted)', borderBottom: activeTab === 'sentiment' ? '3px solid #3b82f6' : '3px solid transparent' }}
        >
          <Activity size={18} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'text-bottom' }} /> Trends Over Time
        </button>
        <button 
          onClick={() => setActiveTab('correlation')} 
          style={{ background: 'none', border: 'none', padding: '0.5rem 1rem', fontSize: '1rem', fontWeight: 600, cursor: 'pointer', color: activeTab === 'correlation' ? '#8b5cf6' : 'var(--text-muted)', borderBottom: activeTab === 'correlation' ? '3px solid #8b5cf6' : '3px solid transparent' }}
        >
          <Info size={18} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'text-bottom' }} /> Price Correlation
        </button>
      </div>

      <div className="card">
        {activeTab === 'sentiment' && (
          <div style={{ height: '400px' }}>
             <TrendChart />
          </div>
        )}
        {activeTab === 'correlation' && (
          <div style={{ height: '400px' }}>
             <CorrelationChart />
          </div>
        )}
      </div>
    </div>
  );
};

export default CoinDetail;
