import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Gift,
  Dice5,
  CircleDot,
  Ticket,
  Search,
  Copy,
  Share2,
  Users,
  Clock,
  CheckCircle2,
  XCircle,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import type { Lifafa } from '@/types';

const mockLifafas: Lifafa[] = [
  { id: '1', type: 'normal', amount: 500, message: 'Happy Birthday!', senderId: '1', senderName: 'You', recipientCount: 1, claimedCount: 1, status: 'claimed', createdAt: '2024-01-28', expiresAt: '2024-02-28', link: 'https://infotechlifafa.com/claim/abc123' },
  { id: '2', type: 'dice', amount: 1000, message: 'Roll the dice!', senderId: '1', senderName: 'You', recipientCount: 5, claimedCount: 3, status: 'active', createdAt: '2024-01-27', expiresAt: '2024-02-27', link: 'https://infotechlifafa.com/claim/def456' },
  { id: '3', type: 'scratch', amount: 250, message: 'Scratch to win!', senderId: '1', senderName: 'You', recipientCount: 1, claimedCount: 0, status: 'active', createdAt: '2024-01-26', expiresAt: '2024-02-26', link: 'https://infotechlifafa.com/claim/ghi789' },
  { id: '4', type: 'toss', amount: 500, message: 'Heads or Tails?', senderId: '1', senderName: 'You', recipientCount: 2, claimedCount: 2, status: 'claimed', createdAt: '2024-01-25', expiresAt: '2024-01-26', link: 'https://infotechlifafa.com/claim/jkl012' },
  { id: '5', type: 'normal', amount: 2000, message: 'Wedding Gift', senderId: '1', senderName: 'You', recipientCount: 1, claimedCount: 0, status: 'expired', createdAt: '2024-01-20', expiresAt: '2024-01-21', link: 'https://infotechlifafa.com/claim/mno345' },
  { id: '6', type: 'dice', amount: 1500, message: 'Try your luck!', senderId: '1', senderName: 'You', recipientCount: 10, claimedCount: 8, status: 'active', createdAt: '2024-01-24', expiresAt: '2024-02-24', link: 'https://infotechlifafa.com/claim/pqr678' },
  { id: '7', type: 'scratch', amount: 100, message: 'Small surprise!', senderId: '1', senderName: 'You', recipientCount: 1, claimedCount: 1, status: 'claimed', createdAt: '2024-01-23', expiresAt: '2024-02-23', link: 'https://infotechlifafa.com/claim/stu901' },
  { id: '8', type: 'normal', amount: 750, message: 'Festival Gift', senderId: '1', senderName: 'You', recipientCount: 3, claimedCount: 2, status: 'active', createdAt: '2024-01-22', expiresAt: '2024-02-22', link: 'https://infotechlifafa.com/claim/vwx234' },
];

const typeIcons = {
  normal: Gift,
  dice: Dice5,
  toss: CircleDot,
  scratch: Ticket,
};

const typeColors = {
  normal: 'from-coral to-orange',
  dice: 'from-purple-500 to-purple-600',
  toss: 'from-green-500 to-green-600',
  scratch: 'from-yellow-500 to-orange-500',
};

const statusConfig = {
  active: { label: 'Active', icon: Sparkles, color: 'text-green-500 bg-green-500/20' },
  claimed: { label: 'Claimed', icon: CheckCircle2, color: 'text-blue-500 bg-blue-500/20' },
  expired: { label: 'Expired', icon: XCircle, color: 'text-red-500 bg-red-500/20' },
};

export default function LifafaHistory() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLifafas = mockLifafas.filter((lifafa) => {
    if (activeTab === 'all') return true;
    return lifafa.type === activeTab;
  }).filter((lifafa) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      lifafa.message.toLowerCase().includes(query) ||
      lifafa.amount.toString().includes(query) ||
      lifafa.type.toLowerCase().includes(query)
    );
  });

  const copyLink = (link: string) => {
    navigator.clipboard.writeText(link);
    alert('Link copied to clipboard!');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display text-3xl font-bold text-white">Lifafa History</h1>
        <p className="text-muted-foreground mt-1">View and manage all your created lifafas</p>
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
            placeholder="Search lifafas..."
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
          <TabsList className="grid grid-cols-5 bg-navy-light border border-white/10 p-1 mb-6">
            {['all', 'normal', 'dice', 'toss', 'scratch'].map((tab) => (
              <TabsTrigger
                key={tab}
                value={tab}
                className="capitalize data-[state=active]:gradient-primary data-[state=active]:text-white rounded-lg"
              >
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value={activeTab} className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredLifafas.map((lifafa, index) => {
                const Icon = typeIcons[lifafa.type];
                const status = statusConfig[lifafa.status];
                const StatusIcon = status.icon;
                
                return (
                  <motion.div
                    key={lifafa.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card className={`bg-navy-light border-white/10 hover-lift overflow-hidden ${
                      lifafa.status === 'expired' ? 'opacity-60' : ''
                    }`}>
                      <CardContent className="p-0">
                        {/* Top Section with Gradient */}
                        <div className={`h-24 bg-gradient-to-br ${typeColors[lifafa.type]} relative`}>
                          <div className="absolute inset-0 bg-black/20" />
                          <div className="absolute top-4 left-4">
                            <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                              <Icon className="w-6 h-6 text-white" />
                            </div>
                          </div>
                          <div className="absolute top-4 right-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${status.color}`}>
                              <StatusIcon className="w-3 h-3" />
                              {status.label}
                            </span>
                          </div>
                          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                            <div>
                              <p className="text-white/80 text-sm capitalize">{lifafa.type} Lifafa</p>
                              <p className="font-display text-2xl font-bold text-white">₹{lifafa.amount}</p>
                            </div>
                          </div>
                        </div>

                        {/* Content Section */}
                        <div className="p-4 space-y-3">
                          <p className="text-white font-medium line-clamp-1">"{lifafa.message}"</p>
                          
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              <span>{lifafa.claimedCount}/{lifafa.recipientCount} claimed</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              <span>{new Date(lifafa.createdAt).toLocaleDateString()}</span>
                            </div>
                          </div>

                          {/* Progress Bar for Active Lifafas */}
                          {lifafa.status === 'active' && (
                            <div className="space-y-1">
                              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                <div 
                                  className="h-full gradient-primary rounded-full transition-all"
                                  style={{ width: `${(lifafa.claimedCount / lifafa.recipientCount) * 100}%` }}
                                />
                              </div>
                              <p className="text-xs text-muted-foreground">
                                Expires on {new Date(lifafa.expiresAt).toLocaleDateString()}
                              </p>
                            </div>
                          )}

                          {/* Actions */}
                          {lifafa.status === 'active' && (
                            <div className="flex gap-2 pt-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => copyLink(lifafa.link)}
                                className="flex-1 border-white/20 text-white hover:bg-white/10"
                              >
                                <Copy className="w-4 h-4 mr-1" />
                                Copy
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => alert('Share feature coming soon!')}
                                className="flex-1 border-white/20 text-white hover:bg-white/10"
                              >
                                <Share2 className="w-4 h-4 mr-1" />
                                Share
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => window.open(lifafa.link, '_blank')}
                                className="border-white/20 text-white hover:bg-white/10"
                              >
                                <ExternalLink className="w-4 h-4" />
                              </Button>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            {filteredLifafas.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                  <Gift className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground">No lifafas found</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </motion.div>

      {/* Stats Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {[
          { label: 'Total Created', value: mockLifafas.length, color: 'text-white' },
          { label: 'Active', value: mockLifafas.filter(l => l.status === 'active').length, color: 'text-green-500' },
          { label: 'Claimed', value: mockLifafas.filter(l => l.status === 'claimed').length, color: 'text-blue-500' },
          { label: 'Expired', value: mockLifafas.filter(l => l.status === 'expired').length, color: 'text-red-500' },
        ].map((stat) => (
          <Card key={stat.label} className="bg-navy-light border-white/10">
            <CardContent className="p-4 text-center">
              <p className="text-muted-foreground text-sm">{stat.label}</p>
              <p className={`font-display text-2xl font-bold ${stat.color} mt-1`}>{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </motion.div>
    </div>
  );
}
