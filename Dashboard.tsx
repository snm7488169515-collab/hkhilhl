import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Wallet,
  Send,
  Download,
  Gift,
  TrendingUp,
  TrendingDown,
  Users,
  ArrowRight,
  Plus,
  Sparkles,
  Clock,
} from 'lucide-react';
import type { Transaction, Lifafa } from '@/types';

// Mock data
const mockTransactions: Transaction[] = [
  { id: '1', type: 'received', amount: 500, description: 'Birthday Lifafa', counterparty: 'John Doe', status: 'completed', createdAt: '2024-01-28T10:30:00' },
  { id: '2', type: 'sent', amount: 200, description: 'Festival Gift', counterparty: 'Jane Smith', status: 'completed', createdAt: '2024-01-27T15:45:00' },
  { id: '3', type: 'add_fund', amount: 1000, description: 'Wallet Top-up', status: 'completed', createdAt: '2024-01-26T09:00:00' },
  { id: '4', type: 'received', amount: 150, description: 'Random Lifafa', counterparty: 'Mike Johnson', status: 'completed', createdAt: '2024-01-25T18:20:00' },
  { id: '5', type: 'sent', amount: 300, description: 'Wedding Gift', counterparty: 'Sarah Williams', status: 'completed', createdAt: '2024-01-24T12:10:00' },
];

const mockLifafas: Lifafa[] = [
  { id: '1', type: 'normal', amount: 500, message: 'Happy Birthday!', senderId: '1', senderName: 'You', recipientCount: 1, claimedCount: 1, status: 'claimed', createdAt: '2024-01-28', expiresAt: '2024-02-28', link: '#' },
  { id: '2', type: 'dice', amount: 1000, message: 'Roll the dice!', senderId: '1', senderName: 'You', recipientCount: 5, claimedCount: 3, status: 'active', createdAt: '2024-01-27', expiresAt: '2024-02-27', link: '#' },
  { id: '3', type: 'scratch', amount: 250, message: 'Scratch to win!', senderId: '1', senderName: 'You', recipientCount: 1, claimedCount: 0, status: 'active', createdAt: '2024-01-26', expiresAt: '2024-02-26', link: '#' },
];

const stats = [
  { label: 'Total Sent', value: 2500, icon: TrendingUp, color: 'from-red-500 to-red-600' },
  { label: 'Total Received', value: 3650, icon: TrendingDown, color: 'from-green-500 to-green-600' },
  { label: 'Active Lifafas', value: 2, icon: Gift, color: 'from-coral to-orange' },
  { label: 'Transactions', value: 48, icon: Clock, color: 'from-purple-500 to-purple-600' },
];

const quickActions = [
  { label: 'Create Lifafa', icon: Gift, path: '/create-lifafa', color: 'gradient-primary' },
  { label: 'Add Funds', icon: Plus, path: '/wallet', color: 'gradient-success' },
  { label: 'Share', icon: Users, path: '/create-lifafa', color: 'gradient-purple' },
];

function AnimatedCounter({ value, prefix = '' }: { value: number; prefix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  return <span>{prefix}{count.toLocaleString()}</span>;
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div>
          <h1 className="font-display text-3xl font-bold text-white">
            Welcome back, <span className="text-gradient">{user?.name?.split(' ')[0]}</span>! 👋
          </h1>
          <p className="text-muted-foreground mt-1">
            Here's what's happening with your account today.
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </motion.div>

      {/* Balance Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="relative overflow-hidden bg-gradient-to-br from-coral/20 via-navy-light to-navy-light border-white/10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-coral/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <CardContent className="relative p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <p className="text-muted-foreground flex items-center gap-2">
                  <Wallet className="w-5 h-5" />
                  Wallet Balance
                </p>
                <h2 className="font-display text-5xl font-bold text-white mt-2">
                  ₹<AnimatedCounter value={user?.balance || 0} />
                </h2>
                <p className="text-sm text-muted-foreground mt-2">
                  Last updated: Just now
                </p>
              </div>
              <div className="flex gap-3">
                <Button
                  onClick={() => navigate('/create-lifafa')}
                  className="gradient-primary hover:opacity-90 text-white shadow-glow"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Lifafa
                </Button>
                <Button
                  variant="outline"
                  onClick={() => navigate('/wallet')}
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Add Funds
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + index * 0.05 }}
            >
              <Card className="bg-navy-light border-white/10 hover-lift cursor-pointer">
                <CardContent className="p-6">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-muted-foreground text-sm">{stat.label}</p>
                  <p className="font-display text-2xl font-bold text-white mt-1">
                    <AnimatedCounter value={stat.value} prefix={stat.label.includes('Amount') ? '₹' : ''} />
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h3 className="font-display text-xl font-semibold text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-3 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <motion.button
                key={action.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.05 }}
                onClick={() => navigate(action.path)}
                className="group relative overflow-hidden rounded-2xl p-6 bg-navy-light border border-white/10 hover:border-coral/50 transition-all duration-300"
              >
                <div className={`absolute inset-0 ${action.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                <div className={`w-14 h-14 rounded-xl ${action.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <p className="font-medium text-white group-hover:text-coral transition-colors">{action.label}</p>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Recent Transactions & Active Lifafas */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-xl font-semibold text-white">Recent Transactions</h3>
            <Button
              variant="ghost"
              onClick={() => navigate('/transactions')}
              className="text-coral hover:text-coral-dark"
            >
              View All
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <Card className="bg-navy-light border-white/10">
            <CardContent className="p-0">
              <div className="divide-y divide-white/5">
                {mockTransactions.slice(0, 5).map((transaction, index) => (
                  <motion.div
                    key={transaction.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.05 }}
                    className="flex items-center gap-4 p-4 hover:bg-white/5 transition-colors"
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      transaction.type === 'received' ? 'bg-green-500/20' :
                      transaction.type === 'sent' ? 'bg-red-500/20' :
                      'bg-blue-500/20'
                    }`}>
                      {transaction.type === 'received' ? <Download className="w-5 h-5 text-green-500" /> :
                       transaction.type === 'sent' ? <Send className="w-5 h-5 text-red-500" /> :
                       <Plus className="w-5 h-5 text-blue-500" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-white truncate">{transaction.description}</p>
                      <p className="text-sm text-muted-foreground">
                        {transaction.counterparty || 'Wallet'} • {new Date(transaction.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className={`font-semibold ${
                      transaction.type === 'received' ? 'text-green-500' :
                      transaction.type === 'sent' ? 'text-red-500' :
                      'text-blue-500'
                    }`}>
                      {transaction.type === 'received' ? '+' : transaction.type === 'sent' ? '-' : ''}
                      ₹{transaction.amount}
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Active Lifafas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-xl font-semibold text-white">Active Lifafas</h3>
            <Button
              variant="ghost"
              onClick={() => navigate('/lifafa-history')}
              className="text-coral hover:text-coral-dark"
            >
              View All
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <div className="space-y-3">
            {mockLifafas.filter(l => l.status === 'active').map((lifafa, index) => (
              <motion.div
                key={lifafa.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.05 }}
              >
                <Card className="bg-navy-light border-white/10 hover-lift cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform">
                        <Sparkles className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-white capitalize">{lifafa.type} Lifafa</p>
                          <span className="px-2 py-0.5 text-xs rounded-full bg-green-500/20 text-green-500">
                            Active
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-1">{lifafa.message}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-display font-bold text-white">₹{lifafa.amount}</p>
                        <p className="text-xs text-muted-foreground">
                          {lifafa.claimedCount}/{lifafa.recipientCount} claimed
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
