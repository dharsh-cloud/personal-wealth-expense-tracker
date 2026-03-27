import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';

interface SummaryCardsProps {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
}

export default function SummaryCards({
  totalIncome,
  totalExpenses,
  balance,
}: SummaryCardsProps) {
  const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-lg p-6 text-white transform hover:scale-105 transition-all">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold">Total Income</h3>
          <TrendingUp size={24} />
        </div>
        <p className="text-3xl font-bold">{formatCurrency(totalIncome)}</p>
      </div>

      <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-lg shadow-lg p-6 text-white transform hover:scale-105 transition-all">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold">Total Expenses</h3>
          <TrendingDown size={24} />
        </div>
        <p className="text-3xl font-bold">{formatCurrency(totalExpenses)}</p>
      </div>

      <div className={`bg-gradient-to-br ${
        balance >= 0 ? 'from-blue-500 to-blue-600' : 'from-orange-500 to-orange-600'
      } rounded-lg shadow-lg p-6 text-white transform hover:scale-105 transition-all`}>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold">Net Balance</h3>
          <Wallet size={24} />
        </div>
        <p className="text-3xl font-bold">{formatCurrency(balance)}</p>
      </div>
    </div>
  );
}
