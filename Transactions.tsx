import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  ArrowDownRight,
  ArrowUpRight,
  Plus,
  Gift,
  Wallet,
  Filter,
  Search,
  Calendar,
  ChevronDown,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface Transaction {
  id: string;
  type: 'sent' | 'received' | 'add_fund' | 'withdraw';
  amount: number;
  description: string;
  counterparty?: string;
  status: 'completed' | 'pending' | 'failed';
  createdAt: string;
  category: string;
}

const mockTransactions: Transaction[] = [
  { id: '1', type: 'received', amount: 500, description: 'Birthday Lifafa', counterparty: 'John Doe', status: 'completed', createdAt: '2024-01-28T10:30:00', category: 'lifafa' },
  { id: '2', type: 'sent', amount: 200, description: 'Festival Gift', counterparty: 'Jane Smith', status: 'completed', createdAt: '2024-01-27T15:45:00', category: 'lifafa' },
  { id: '3', type: 'add_fund', amount: 1000, description: 'Wallet Top-up via UPI', status: 'completed', createdAt: '2024-01-26T09:00:00', category: 'wallet' },
  { id: '4', type: 'received', amount: 150, description: 'Random Dice Lifafa', counterparty: 'Mike Johnson', status: 'completed', createdAt: '2024-01-25T18:20:00', category: 'lifafa' },
  { id: '5', type: 'sent', amount: 300, description: 'Wedding Gift', counterparty: 'Sarah Williams', status: 'completed', createdAt: '2024-01-24T12:10:00', category: 'lifafa' },
  { id: '6', type: 'add_fund', amount: 2000, description: 'Added via Card', status: 'completed', createdAt: '2024-01-23T14:30:00', category: 'wallet' },
  { id: '7', type: 'received', amount: 750, description: 'Scratch Card Win', counterparty: 'David Brown', status: 'completed', createdAt: '2024-01-22T11:15:00', category: 'lifafa' },
  { id: '8', type: 'sent', amount: 100, description: 'Toss Lifafa', counterparty: 'Emily Davis', status: 'pending', createdAt: '2024-01-21T16:45:00', category: 'lifafa' },
  { id: '9', type: 'withdraw', amount: 500, description: 'Bank Transfer', status: 'completed', createdAt: '2024-01-20T10:00:00', category: 'wallet' },
  { id: '10', type: 'received', amount: 2000, description: 'New Year Gift', counterparty: 'Robert Wilson', status: 'completed', createdAt: '2024-01-19T09:30:00', category: 'lifafa' },
];

const getTransactionIcon = (type: string) => {
  switch (type) {
    case 'received':
      return { icon: ArrowDownRight, color: 'bg-green-500/20 text-green-500' };
    case 'sent':
      return { icon: ArrowUpRight, color: 'bg-red-500/20 text-red-500' };
    case 'add_fund':
      return { icon: Plus, color: 'bg-blue-500/20 text-blue-500' };
    case 'withdraw':
      return { icon: Wallet, color: 'bg-purple-500/20 text-purple-500' };
    default:
      return { icon: Gift, color: 'bg-coral/20 text-coral' };
  }
};

const getAmountPrefix = (type: string) => {
  switch (type) {
    case 'received':
    case 'add_fund':
      return '+';
    case 'sent':
    case 'withdraw':
      return '-';
    default:
      return '';
  }
};

const getAmountColor = (type: string) => {
  switch (type) {
    case 'received':
    case 'add_fund':
      return 'text-green-500';
    case 'sent':
    case 'withdraw':
      return 'text-red-500';
    default:
      return 'text-white';
  }
};

export default function Transactions() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTransactions = mockTransactions.filter((transaction) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'sent') return transaction.type === 'sent';
    if (activeTab === 'received') return transaction.type === 'received' || transaction.type === 'add_fund';
    if (activeTab === 'add_fund') return transaction.type === 'add_fund' || transaction.type === 'withdraw';
    return true;
  }).filter((transaction) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      transaction.description.toLowerCase().includes(query) ||
      transaction.counterparty?.toLowerCase().includes(query) ||
      transaction.amount.toString().includes(query)
    );
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div>
          <h1 className="font-display text-3xl font-bold text-white">Transactions</h1>
          <p className="text-muted-foreground mt-1">View all your transaction history</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
            <Calendar className="w-4 h-4 mr-2" />
            This Month
            <ChevronDown className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 bg-navy-light border-white/10 text-white h-12"
          />
        </div>
      </motion.div>

      {/* Tabs & Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-4 bg-navy-light border border-white/10 p-1 mb-6">
            {['all', 'sent', 'received', 'add_fund'].map((tab) => (
              <TabsTrigger
                key={tab}
                value={tab}
                className="capitalize data-[state=active]:gradient-primary data-[state=active]:text-white rounded-lg"
              >
                {tab.replace('_', ' ')}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value={activeTab} className="mt-0">
            <Card className="bg-navy-light border-white/10">
              <CardContent className="p-0">
                {filteredTransactions.length > 0 ? (
                  <div className="divide-y divide-white/5">
                    {filteredTransactions.map((transaction, index) => {
                      const { icon: Icon, color } = getTransactionIcon(transaction.type);
                      return (
                        <motion.div
                          key={transaction.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.03 }}
                          className="flex items-center gap-4 p-4 hover:bg-white/5 transition-colors"
                        >
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
                            <Icon className="w-6 h-6" />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="font-medium text-white truncate">{transaction.description}</p>
                              {transaction.status === 'pending' && (
                                <span className="px-2 py-0.5 text-xs rounded-full bg-yellow-500/20 text-yellow-500">
                                  Pending
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {transaction.counterparty || 'Wallet'} • {new Date(transaction.createdAt).toLocaleDateString('en-IN', { 
                                day: 'numeric', 
                                month: 'short', 
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </p>
                          </div>
                          
                          <div className={`font-semibold text-lg ${getAmountColor(transaction.type)}`}>
                            {getAmountPrefix(transaction.type)}₹{transaction.amount}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                      <Filter className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <p className="text-muted-foreground">No transactions found</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>

      {/* Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-3 gap-4"
      >
        <Card className="bg-navy-light border-white/10">
          <CardContent className="p-4 text-center">
            <p className="text-muted-foreground text-sm">Total In</p>
            <p className="font-display text-xl font-bold text-green-500 mt-1">
              +₹{mockTransactions
                .filter(t => t.type === 'received' || t.type === 'add_fund')
                .reduce((sum, t) => sum + t.amount, 0)
                .toLocaleString()}
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-navy-light border-white/10">
          <CardContent className="p-4 text-center">
            <p className="text-muted-foreground text-sm">Total Out</p>
            <p className="font-display text-xl font-bold text-red-500 mt-1">
              -₹{mockTransactions
                .filter(t => t.type === 'sent' || t.type === 'withdraw')
                .reduce((sum, t) => sum + t.amount, 0)
                .toLocaleString()}
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-navy-light border-white/10">
          <CardContent className="p-4 text-center">
            <p className="text-muted-foreground text-sm">Net Balance</p>
            <p className="font-display text-xl font-bold text-white mt-1">
              ₹{(
                mockTransactions.filter(t => t.type === 'received' || t.type === 'add_fund').reduce((sum, t) => sum + t.amount, 0) -
                mockTransactions.filter(t => t.type === 'sent' || t.type === 'withdraw').reduce((sum, t) => sum + t.amount, 0)
              ).toLocaleString()}
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
