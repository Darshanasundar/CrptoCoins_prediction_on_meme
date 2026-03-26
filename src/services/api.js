// This service simulates real-time data polling backend endpoints

const MOCK_COINS = ['Dogecoin', 'Shiba Inu', 'Pepe', 'Floki', 'Dogwifhat'];

export const fetchTrendingCoins = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 'pepe', name: 'Pepe', mentions: Math.floor(Math.random() * 50000) + 100000, trend: '+15.2%', isUp: true },
        { id: 'doge', name: 'Dogecoin', mentions: Math.floor(Math.random() * 50000) + 50000, trend: '+5.4%', isUp: true },
        { id: 'shib', name: 'Shiba Inu', mentions: Math.floor(Math.random() * 20000) + 30000, trend: '-2.1%', isUp: false },
        { id: 'wif', name: 'Dogwifhat', mentions: Math.floor(Math.random() * 10000) + 20000, trend: '-8.5%', isUp: false },
        { id: 'floki', name: 'Floki', mentions: Math.floor(Math.random() * 15000) + 15000, trend: '+1.2%', isUp: true }
      ]);
    }, 300);
  });
};

export const fetchCoinData = (coinId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const baseMentions = coinId === 'pepe' ? 200 : coinId === 'doge' ? 120 : 80;
      resolve({
        sentiment: Math.floor(Math.random() * 30) + 50, // 50-80 score
        sentimentLabel: Math.random() > 0.6 ? 'Positive' : Math.random() > 0.3 ? 'Neutral' : 'Negative',
        prediction: Math.random() > 0.7 ? 'UP' : Math.random() > 0.4 ? 'RISK' : 'DOWN',
        mentions: baseMentions + Math.floor(Math.random() * 50) + 'K'
      });
    }, 200);
  });
};

export const fetchChartData = (coinId) => {
  // Returns last 7 days of mock data
  return new Promise((resolve) => {
    setTimeout(() => {
      const data = [];
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      let prevMentions = 100;
      let prevSentiment = 50;

      for (let i = 0; i < 7; i++) {
        prevMentions = prevMentions + (Math.random() * 40 - 15);
        prevSentiment = prevSentiment + (Math.random() * 20 - 10);
        data.push({
          name: days[i],
          mentions: Math.max(10, Math.floor(prevMentions)),
          sentiment: Math.max(0, Math.min(100, Math.floor(prevSentiment)))
        });
      }
      resolve(data);
    }, 300);
  });
};

export const fetchCorrelationData = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const data = [];
      for (let i = 1; i <= 10; i++) {
        data.push({
          sentiment: Math.floor(Math.random() * 60) + 40,
          priceChange: (Math.random() * 30) - 10, // -10% to +20%
          coin: MOCK_COINS[i % 5]
        });
      }
      resolve(data);
    }, 400);
  });
};
