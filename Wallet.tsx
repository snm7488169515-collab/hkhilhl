import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Wallet as WalletIcon,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  CreditCard,
  Building2,
  Smartphone,
  Check,
  Copy,
  RefreshCw,
  History,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const amountPresets = [100, 500, 1000, 2000, 5000, 10000];

const paymentMethods = [
  { id: 'upi', name: 'UPI', icon: Smartphone, desc: 'Pay using any UPI app' },
  { id: 'card', name: 'Card', icon: CreditCard, desc: 'Credit/Debit card' },
  { id: 'netbanking', name: 'Net Banking', icon: Building2, desc: 'All major banks' },
];

const recentTransactions = [
  { id: '1', type: 'credit', amount: 1000, method: 'UPI', date: '2024-01-28', status: 'success' },
  { id: '2', type: 'debit', amount: 500, method: 'Lifafa Sent', date: '2024-01-27', status: 'success' },
  { id: '3', type: 'credit', amount: 2000, method: 'Card', date: '2024-01-26', status: 'success' },
  { id: '4', type: 'credit', amount: 500, method: 'Net Banking', date: '2024-01-25', status: 'success' },
];

export default function Wallet() {
  const { user, updateUser } = useAuth();
  const [showAddFunds, setShowAddFunds] = useState(false);
  const [amount, setAmount] = useState(500);
  const [selectedMethod, setSelectedMethod] = useState('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [upiId] = useState('infotechlifafa@upi');

  const handleAddFunds = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Update user balance
    if (user) {
      updateUser({
        ...user,
        balance: user.balance + amount,
      });
    }
    
    setIsProcessing(false);
    setPaymentSuccess(true);
    
    // Reset after showing success
    setTimeout(() => {
      setPaymentSuccess(false);
      setShowAddFunds(false);
      setAmount(500);
    }, 2000);
  };

  const copyUpiId = () => {
    navigator.clipboard.writeText(upiId);
    alert('UPI ID copied!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display text-3xl font-bold text-white">Wallet</h1>
        <p className="text-muted-foreground mt-1">Manage your funds and transactions</p>
      </motion.div>

      {/* Balance Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="relative overflow-hidden bg-gradient-to-br from-coral/30 via-navy-light to-navy-light border-coral/30">
          <div className="absolute top-0 right-0 w-96 h-96 bg-coral/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-turquoise/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          
          <CardContent className="relative p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 text-white/80 mb-2">
                  <WalletIcon className="w-5 h-5" />
                  <span>Available Balance</span>
                </div>
                <h2 className="font-display text-6xl font-bold text-white">
                  ₹{user?.balance?.toLocaleString() || '0'}
                </h2>
                <p className="text-white/60 mt-2 flex items-center gap-2">
                  <RefreshCw className="w-4 h-4" />
                  Last updated: Just now
                </p>
              </div>
              
              <Dialog open={showAddFunds} onOpenChange={setShowAddFunds}>
                <DialogTrigger asChild>
                  <Button className="gradient-primary hover:opacity-90 text-white font-semibold px-8 py-6 rounded-xl shadow-glow hover:shadow-glow-lg transition-all">
                    <Plus className="w-5 h-5 mr-2" />
                    Add Funds
                  </Button>
                </DialogTrigger>
                
                <DialogContent className="bg-navy-light border-white/10 text-white max-w-md">
                  <DialogHeader>
                    <DialogTitle className="font-display text-2xl">Add Funds</DialogTitle>
                  </DialogHeader>
                  
                  {!paymentSuccess ? (
                    <div className="space-y-6 mt-4">
                      {/* Amount Selection */}
                      <div className="space-y-3">
                        <label className="text-white/80">Enter Amount</label>
                        <div className="flex items-center gap-3">
                          <span className="text-2xl font-bold">₹</span>
                          <Input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(Number(e.target.value))}
                            className="text-2xl font-bold bg-white/5 border-white/10 text-white h-14"
                          />
                        </div>
                        
                        <div className="flex flex-wrap gap-2">
                          {amountPresets.map((preset) => (
                            <button
                              key={preset}
                              onClick={() => setAmount(preset)}
                              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                                amount === preset
                                  ? 'gradient-primary text-white'
                                  : 'bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-white'
                              }`}
                            >
                              ₹{preset}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Payment Methods */}
                      <div className="space-y-3">
                        <label className="text-white/80">Payment Method</label>
                        <div className="space-y-2">
                          {paymentMethods.map((method) => {
                            const Icon = method.icon;
                            return (
                              <button
                                key={method.id}
                                onClick={() => setSelectedMethod(method.id)}
                                className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                                  selectedMethod === method.id
                                    ? 'border-coral bg-coral/10'
                                    : 'border-white/10 bg-white/5 hover:border-white/20'
                                }`}
                              >
                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                  selectedMethod === method.id ? 'gradient-primary' : 'bg-white/10'
                                }`}>
                                  <Icon className="w-5 h-5 text-white" />
                                </div>
                                <div className="flex-1 text-left">
                                  <p className="font-medium text-white">{method.name}</p>
                                  <p className="text-sm text-muted-foreground">{method.desc}</p>
                                </div>
                                {selectedMethod === method.id && (
                                  <Check className="w-5 h-5 text-coral" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* UPI ID Display (if UPI selected) */}
                      {selectedMethod === 'upi' && (
                        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                          <p className="text-sm text-muted-foreground mb-2">Pay to UPI ID</p>
                          <div className="flex items-center gap-2">
                            <code className="flex-1 text-lg font-mono text-white">{upiId}</code>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={copyUpiId}
                              className="text-coral hover:text-coral-dark"
                            >
                              <Copy className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      )}

                      <Button
                        onClick={handleAddFunds}
                        disabled={isProcessing || amount <= 0}
                        className="w-full gradient-primary hover:opacity-90 text-white font-semibold py-6 rounded-xl"
                      >
                        {isProcessing ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                          />
                        ) : (
                          <>Pay ₹{amount}</>
                        )}
                      </Button>
                    </div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-8"
                    >
                      <div className="w-20 h-20 rounded-full gradient-success flex items-center justify-center mx-auto mb-4">
                        <Check className="w-10 h-10 text-white" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-white">Payment Successful!</h3>
                      <p className="text-muted-foreground mt-2">₹{amount} added to your wallet</p>
                    </motion.div>
                  )}
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-2 gap-4"
      >
        <Card className="bg-navy-light border-white/10">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                <ArrowDownRight className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Total Added</p>
                <p className="font-display text-2xl font-bold text-white">₹15,000</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-navy-light border-white/10">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center">
                <ArrowUpRight className="w-6 h-6 text-red-500" />
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Total Spent</p>
                <p className="font-display text-2xl font-bold text-white">₹8,500</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recent Transactions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="bg-navy-light border-white/10">
          <CardHeader>
            <CardTitle className="font-display text-xl text-white flex items-center gap-2">
              <History className="w-5 h-5 text-coral" />
              Recent Transactions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentTransactions.map((transaction, index) => (
                <motion.div
                  key={transaction.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      transaction.type === 'credit' ? 'bg-green-500/20' : 'bg-red-500/20'
                    }`}>
                      {transaction.type === 'credit' ? (
                        <ArrowDownRight className="w-5 h-5 text-green-500" />
                      ) : (
                        <ArrowUpRight className="w-5 h-5 text-red-500" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-white">{transaction.method}</p>
                      <p className="text-sm text-muted-foreground">{transaction.date}</p>
                    </div>
                  </div>
                  <div className={`font-semibold ${
                    transaction.type === 'credit' ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {transaction.type === 'credit' ? '+' : '-'}₹{transaction.amount}
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
