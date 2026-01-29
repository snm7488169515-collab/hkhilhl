import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { useAuth } from '@/contexts/AuthContext';
import {
  Gift,
  Dice5,
  CircleDot,
  Ticket,
  ArrowRight,
  ArrowLeft,
  Check,
  Copy,
  Share2,
  MessageSquare,
  Users,
  Shuffle,
  Sparkles,
  RefreshCw,
} from 'lucide-react';

// Confetti effect function
const triggerConfetti = () => {
  const colors = ['#FF6B6B', '#FF8E53', '#4ECDC4', '#FFE66D'];
  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '9999';
  document.body.appendChild(canvas);
  
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const particles: Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    color: string;
    size: number;
    rotation: number;
    rotationSpeed: number;
  }> = [];
  
  for (let i = 0; i < 100; i++) {
    particles.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 20,
      vy: (Math.random() - 0.5) * 20 - 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 10 + 5,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.2,
    });
  }
  
  let animationId: number;
  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.3;
      p.rotation += p.rotationSpeed;
      
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      ctx.restore();
      
      if (p.y > canvas.height + 50) {
        particles.splice(i, 1);
      }
    });
    
    if (particles.length > 0) {
      animationId = requestAnimationFrame(animate);
    } else {
      document.body.removeChild(canvas);
    }
  };
  
  animate();
  
  setTimeout(() => {
    cancelAnimationFrame(animationId);
    if (document.body.contains(canvas)) {
      document.body.removeChild(canvas);
    }
  }, 3000);
};

type LifafaType = 'normal' | 'dice' | 'toss' | 'scratch';
type Step = 1 | 2 | 3 | 4;

const lifafaTypes = [
  {
    id: 'normal' as LifafaType,
    name: 'Normal',
    description: 'Classic digital envelope',
    icon: Gift,
    color: 'from-coral to-orange',
    features: ['Fixed amount', 'Personal message', 'Instant delivery'],
  },
  {
    id: 'dice' as LifafaType,
    name: 'Dice',
    description: 'Roll for random amount',
    icon: Dice5,
    color: 'from-purple-500 to-purple-600',
    features: ['Random amount', 'Fun & exciting', 'Multiple winners'],
  },
  {
    id: 'toss' as LifafaType,
    name: 'Toss',
    description: 'Coin toss decides',
    icon: CircleDot,
    color: 'from-green-500 to-green-600',
    features: ['Heads or tails', '50-50 chance', 'Quick decision'],
  },
  {
    id: 'scratch' as LifafaType,
    name: 'Scratch',
    description: 'Scratch to reveal',
    icon: Ticket,
    color: 'from-yellow-500 to-orange-500',
    features: ['Hidden amount', 'Interactive', 'Surprise element'],
  },
];

const amountPresets = [100, 200, 500, 1000, 2000, 5000];

export default function CreateLifafa() {
  const { user } = useAuth();
  const [step, setStep] = useState<Step>(1);
  const [selectedType, setSelectedType] = useState<LifafaType>('normal');
  const [amount, setAmount] = useState(500);
  const [message, setMessage] = useState('');
  const [recipientType, setRecipientType] = useState<'single' | 'multiple' | 'random'>('single');
  const [recipientCount, setRecipientCount] = useState(1);
  const [isCreating, setIsCreating] = useState(false);
  const [isCreated, setIsCreated] = useState(false);
  const [lifafaLink, setLifafaLink] = useState('');
  const [diceResult, setDiceResult] = useState<number | null>(null);
  const [tossResult, setTossResult] = useState<'heads' | 'tails' | null>(null);
  const [isTossing, setIsTossing] = useState(false);

  const handleCreate = async () => {
    setIsCreating(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate mock link
    const link = `https://infotechlifafa.com/claim/${Math.random().toString(36).substring(2, 10)}`;
    setLifafaLink(link);
    setIsCreated(true);
    setIsCreating(false);
    
    // Trigger confetti
    triggerConfetti();
  };

  const handleDiceRoll = () => {
    setDiceResult(null);
    let rolls = 0;
    const interval = setInterval(() => {
      setDiceResult(Math.floor(Math.random() * 6) + 1);
      rolls++;
      if (rolls >= 10) {
        clearInterval(interval);
        setDiceResult(Math.floor(Math.random() * 6) + 1);
      }
    }, 100);
  };

  const handleToss = () => {
    setIsTossing(true);
    setTossResult(null);
    
    setTimeout(() => {
      setTossResult(Math.random() > 0.5 ? 'heads' : 'tails');
      setIsTossing(false);
    }, 1500);
  };

  const copyLink = () => {
    navigator.clipboard.writeText(lifafaLink);
    alert('Link copied to clipboard!');
  };

  const renderStep1 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="font-display text-2xl font-bold text-white">Select Lifafa Type</h2>
        <p className="text-muted-foreground mt-2">Choose how you want to send your gift</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {lifafaTypes.map((type) => {
          const Icon = type.icon;
          const isSelected = selectedType === type.id;
          
          return (
            <motion.button
              key={type.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedType(type.id)}
              className={`relative p-6 rounded-2xl border-2 transition-all duration-300 text-left ${
                isSelected
                  ? 'border-coral bg-coral/10'
                  : 'border-white/10 bg-navy-light hover:border-white/20'
              }`}
            >
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-4 right-4 w-6 h-6 rounded-full gradient-primary flex items-center justify-center"
                >
                  <Check className="w-4 h-4 text-white" />
                </motion.div>
              )}
              
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${type.color} flex items-center justify-center mb-4 shadow-lg`}>
                <Icon className="w-7 h-7 text-white" />
              </div>
              
              <h3 className="font-display text-lg font-semibold text-white">{type.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{type.description}</p>
              
              <div className="mt-4 space-y-1">
                {type.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Sparkles className="w-3 h-3 text-coral" />
                    {feature}
                  </div>
                ))}
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );

  const renderStep2 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="font-display text-2xl font-bold text-white">Enter Details</h2>
        <p className="text-muted-foreground mt-2">Set the amount and add a personal message</p>
      </div>

      {/* Amount Selection */}
      <div className="space-y-4">
        <Label className="text-white">Amount (₹)</Label>
        <div className="flex items-center gap-4">
          <span className="text-3xl font-bold text-white">₹</span>
          <Input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="text-3xl font-bold bg-white/5 border-white/10 text-white h-16"
          />
        </div>
        
        <div className="flex flex-wrap gap-2">
          {amountPresets.map((preset) => (
            <button
              key={preset}
              onClick={() => setAmount(preset)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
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

      {/* Message */}
      <div className="space-y-2">
        <Label className="text-white">Personal Message</Label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write a heartfelt message..."
          rows={3}
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-muted-foreground focus:border-coral focus:outline-none resize-none"
        />
      </div>

      {/* Type-specific mini-games */}
      {selectedType === 'dice' && (
        <Card className="bg-navy-light border-white/10">
          <CardContent className="p-6 text-center">
            <p className="text-muted-foreground mb-4">Roll the dice to test your luck!</p>
            <button
              onClick={handleDiceRoll}
              className="w-24 h-24 rounded-2xl gradient-primary flex items-center justify-center mx-auto shadow-glow hover:scale-105 transition-transform"
            >
              {diceResult ? (
                <span className="text-4xl font-bold text-white">{diceResult}</span>
              ) : (
                <Dice5 className="w-10 h-10 text-white" />
              )}
            </button>
            {diceResult && (
              <p className="mt-4 text-coral font-medium">
                Winner gets ₹{Math.floor(amount / diceResult)}!
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {selectedType === 'toss' && (
        <Card className="bg-navy-light border-white/10">
          <CardContent className="p-6 text-center">
            <p className="text-muted-foreground mb-4">Flip a coin!</p>
            <button
              onClick={handleToss}
              disabled={isTossing}
              className={`w-24 h-24 rounded-full gradient-primary flex items-center justify-center mx-auto shadow-glow transition-all ${
                isTossing ? 'animate-spin' : 'hover:scale-105'
              }`}
            >
              {tossResult ? (
                <span className="text-2xl font-bold text-white uppercase">{tossResult}</span>
              ) : (
                <CircleDot className="w-10 h-10 text-white" />
              )}
            </button>
            {tossResult && (
              <p className="mt-4 text-coral font-medium">
                {tossResult === 'heads' ? 'You win!' : 'Try again!'}
              </p>
            )}
          </CardContent>
        </Card>
      )}
    </motion.div>
  );

  const renderStep3 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="font-display text-2xl font-bold text-white">Choose Distribution</h2>
        <p className="text-muted-foreground mt-2">How do you want to distribute the amount?</p>
      </div>

      <div className="space-y-4">
        {[
          { id: 'single', label: 'Single Recipient', icon: Users, desc: 'Send to one person' },
          { id: 'multiple', label: 'Multiple Recipients', icon: Users, desc: 'Split equally among many' },
          { id: 'random', label: 'Random Split', icon: Shuffle, desc: 'Random amounts for fun' },
        ].map((option) => {
          const Icon = option.icon;
          const isSelected = recipientType === option.id;
          
          return (
            <button
              key={option.id}
              onClick={() => setRecipientType(option.id as any)}
              className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                isSelected
                  ? 'border-coral bg-coral/10'
                  : 'border-white/10 bg-navy-light hover:border-white/20'
              }`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                isSelected ? 'gradient-primary' : 'bg-white/10'
              }`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-left">
                <h4 className="font-medium text-white">{option.label}</h4>
                <p className="text-sm text-muted-foreground">{option.desc}</p>
              </div>
              {isSelected && <Check className="w-5 h-5 text-coral" />}
            </button>
          );
        })}
      </div>

      {recipientType !== 'single' && (
        <div className="space-y-2">
          <Label className="text-white">Number of Recipients</Label>
          <div className="flex items-center gap-4">
            <Slider
              value={[recipientCount]}
              onValueChange={(value) => setRecipientCount(value[0])}
              max={50}
              min={2}
              step={1}
              className="flex-1"
            />
            <span className="w-16 text-center font-bold text-white text-xl">{recipientCount}</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Each recipient will get approximately ₹{Math.floor(amount / recipientCount)}
          </p>
        </div>
      )}
    </motion.div>
  );

  const renderStep4 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      {!isCreated ? (
        <>
          <div className="text-center mb-8">
            <h2 className="font-display text-2xl font-bold text-white">Preview & Confirm</h2>
            <p className="text-muted-foreground mt-2">Review your Lifafa before creating</p>
          </div>

          {/* Preview Card */}
          <Card className="bg-gradient-to-br from-coral/20 via-navy-light to-navy-light border-coral/30 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-coral/20 rounded-full blur-2xl" />
            <CardContent className="p-6 relative">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
                  <Gift className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-white capitalize">{selectedType} Lifafa</p>
                  <p className="text-xs text-muted-foreground">From {user?.name}</p>
                </div>
              </div>
              
              <div className="text-center py-6">
                <p className="text-5xl font-display font-bold text-white">₹{amount}</p>
                {message && (
                  <p className="mt-4 text-muted-foreground italic">"{message}"</p>
                )}
              </div>
              
              <div className="flex items-center justify-between text-sm text-muted-foreground pt-4 border-t border-white/10">
                <span>Recipients: {recipientCount}</span>
                <span>Type: {recipientType}</span>
              </div>
            </CardContent>
          </Card>

          <Button
            onClick={handleCreate}
            disabled={isCreating}
            className="w-full gradient-primary hover:opacity-90 text-white font-semibold py-6 rounded-xl shadow-glow"
          >
            {isCreating ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
              />
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                Create Lifafa
              </>
            )}
          </Button>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-6"
        >
          <div className="w-20 h-20 rounded-full gradient-success flex items-center justify-center mx-auto shadow-lg">
            <Check className="w-10 h-10 text-white" />
          </div>
          
          <div>
            <h2 className="font-display text-2xl font-bold text-white">Lifafa Created!</h2>
            <p className="text-muted-foreground mt-2">Share this link with your recipients</p>
          </div>

          <Card className="bg-navy-light border-white/10">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={lifafaLink}
                  readOnly
                  className="flex-1 bg-transparent text-sm text-muted-foreground outline-none"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={copyLink}
                  className="text-coral hover:text-coral-dark"
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => alert('WhatsApp sharing coming soon!')}
              className="flex-1 border-white/20 text-white hover:bg-white/10"
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              WhatsApp
            </Button>
            <Button
              variant="outline"
              onClick={() => alert('More sharing options coming soon!')}
              className="flex-1 border-white/20 text-white hover:bg-white/10"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>

          <Button
            onClick={() => {
              setStep(1);
              setIsCreated(false);
              setAmount(500);
              setMessage('');
              setRecipientCount(1);
              setRecipientType('single');
            }}
            variant="ghost"
            className="text-coral hover:text-coral-dark"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Create Another
          </Button>
        </motion.div>
      )}
    </motion.div>
  );

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          {step > 1 && !isCreated && (
            <button
              onClick={() => setStep((prev) => (prev - 1) as Step)}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
          )}
          <div>
            <h1 className="font-display text-3xl font-bold text-white">Create Lifafa</h1>
            <p className="text-muted-foreground">Send a digital gift envelope</p>
          </div>
        </div>

        {/* Progress */}
        {!isCreated && (
          <div className="flex items-center gap-2 mb-8">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`flex-1 h-2 rounded-full transition-all duration-300 ${
                  s <= step ? 'gradient-primary' : 'bg-white/10'
                }`}
              />
            ))}
          </div>
        )}

        {/* Step Content */}
        <AnimatePresence mode="wait">
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}
          {step === 4 && renderStep4()}
        </AnimatePresence>

        {/* Navigation Buttons */}
        {!isCreated && step < 4 && (
          <div className="mt-8">
            <Button
              onClick={() => setStep((prev) => (prev + 1) as Step)}
              className="w-full gradient-primary hover:opacity-90 text-white font-semibold py-6 rounded-xl shadow-glow"
            >
              Continue
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
