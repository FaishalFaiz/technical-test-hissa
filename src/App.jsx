import { useState, useEffect } from 'react';
import stocksData from './assets/stocks.json';

const MarketWatch = () => {
  const [stocks, setStocks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setStocks(stocksData);
  }, []);

  const filteredStocks = stocks.filter(stock =>
    stock.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    stock.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800">Technical Test - Faiz Faishal N.</h1>
          <p className="text-slate-500">Dashboard Monitoring Emiten Syaham</p>
        </header>

        <div className="mb-6">
          <input
            type="text"
            placeholder="Cari nama atau kode (contoh: TLKM, BRIS)"
            className="w-full md:w-1/3 p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="hidden md:block overflow-x-auto bg-white rounded-xl shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-100 text-slate-600 uppercase text-sm">
              <tr>
                <th className="p-4">Emiten</th>
                <th className="p-4">Code</th>
                <th className="p-4 text-right">Harga (IDR)</th>
                <th className="p-4 text-right">Change (%)</th>
              </tr>
            </thead>
            <tbody>
              {filteredStocks.map(stock => (
                <tr key={stock.id} className="border-b hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-semibold">{stock.name}</td>
                  <td className="p-4 text-slate-500">{stock.code}</td>
                  <td className="p-4 text-right font-mono">{stock.price.toLocaleString()}</td>
                  <td className={`p-4 text-right font-bold ${stock.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {stock.change > 0 ? `+${stock.change}` : stock.change}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 gap-4 md:hidden">
          {filteredStocks.map(stock => (
            <div key={stock.id} className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-blue-500">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-lg">{stock.name}</h3>
                  <span className="text-sm text-slate-400 bg-slate-100 px-2 py-1 rounded">{stock.code}</span>
                </div>
                <p className={`font-bold ${stock.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {stock.change > 0 ? `+${stock.change}` : stock.change}%
                </p>
              </div>
              <p className="text-2xl font-mono text-slate-700">Rp {stock.price.toLocaleString()}</p>
            </div>
          ))}
        </div>

        {filteredStocks.length === 0 && (
          <div className="text-center py-10 text-gray-500">No stocks match your search.</div>
        )}
      </div>
    </div>
  );
};

export default MarketWatch;