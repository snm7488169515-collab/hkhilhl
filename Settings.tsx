import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/AuthContext';
import {
  User,
  Lock,
  Bell,
  Shield,
  HelpCircle,
  FileText,
  LogOut,
  Camera,
  Check,
  ChevronRight,
  Smartphone,
  Mail,
  BadgeCheck,
  AlertCircle,
} from 'lucide-react';

export default function Settings() {
  const { user, logout, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    marketing: false,
  });

  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    username: user?.username || '',
    email: user?.email || '',
    mobile: user?.mobile || '',
  });

  const handleSaveProfile = () => {
    if (user) {
      updateUser({
        ...user,
        name: profileData.name,
        username: profileData.username,
        email: profileData.email,
        mobile: profileData.mobile,
      });
    }
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display text-3xl font-bold text-white">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account and preferences</p>
      </motion.div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="bg-gradient-to-br from-coral/20 via-navy-light to-navy-light border-white/10 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-coral/10 rounded-full blur-3xl" />
          <CardContent className="p-6 relative">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="relative">
                <div className="w-24 h-24 rounded-full gradient-primary flex items-center justify-center text-3xl font-bold text-white shadow-glow">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors">
                  <Camera className="w-4 h-4 text-white" />
                </button>
              </div>
              <div className="text-center sm:text-left flex-1">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <h2 className="font-display text-2xl font-bold text-white">{user?.name}</h2>
                  {user?.kycStatus === 'verified' && (
                    <BadgeCheck className="w-5 h-5 text-green-500" />
                  )}
                </div>
                <p className="text-muted-foreground">@{user?.username}</p>
                <div className="flex items-center justify-center sm:justify-start gap-4 mt-2 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Mail className="w-4 h-4" />
                    {user?.email}
                  </span>
                  <span className="flex items-center gap-1">
                    <Smartphone className="w-4 h-4" />
                    {user?.mobile}
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className={`px-4 py-2 rounded-full text-sm font-medium ${
                  user?.kycStatus === 'verified' 
                    ? 'bg-green-500/20 text-green-500' 
                    : 'bg-yellow-500/20 text-yellow-500'
                }`}>
                  {user?.kycStatus === 'verified' ? 'KYC Verified' : 'KYC Pending'}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Settings Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-4 bg-navy-light border border-white/10 p-1 mb-6">
            <TabsTrigger
              value="profile"
              className="data-[state=active]:gradient-primary data-[state=active]:text-white rounded-lg"
            >
              <User className="w-4 h-4 mr-2" />
              Profile
            </TabsTrigger>
            <TabsTrigger
              value="security"
              className="data-[state=active]:gradient-primary data-[state=active]:text-white rounded-lg"
            >
              <Lock className="w-4 h-4 mr-2" />
              Security
            </TabsTrigger>
            <TabsTrigger
              value="notifications"
              className="data-[state=active]:gradient-primary data-[state=active]:text-white rounded-lg"
            >
              <Bell className="w-4 h-4 mr-2" />
              Notifications
            </TabsTrigger>
            <TabsTrigger
              value="support"
              className="data-[state=active]:gradient-primary data-[state=active]:text-white rounded-lg"
            >
              <HelpCircle className="w-4 h-4 mr-2" />
              Support
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-4">
            <Card className="bg-navy-light border-white/10">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white flex items-center gap-2">
                  <User className="w-5 h-5 text-coral" />
                  Personal Information
                </CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  {isEditing ? (
                    <>
                      <Check className="w-4 h-4 mr-1" />
                      Save
                    </>
                  ) : (
                    'Edit'
                  )}
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-white/80">Full Name</Label>
                    <Input
                      value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                      disabled={!isEditing}
                      className="bg-white/5 border-white/10 text-white disabled:opacity-50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-white/80">Username</Label>
                    <Input
                      value={profileData.username}
                      onChange={(e) => setProfileData({ ...profileData, username: e.target.value })}
                      disabled={!isEditing}
                      className="bg-white/5 border-white/10 text-white disabled:opacity-50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-white/80">Email</Label>
                    <Input
                      type="email"
                      value={profileData.email}
                      onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                      disabled={!isEditing}
                      className="bg-white/5 border-white/10 text-white disabled:opacity-50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-white/80">Mobile</Label>
                    <Input
                      value={profileData.mobile}
                      onChange={(e) => setProfileData({ ...profileData, mobile: e.target.value })}
                      disabled={!isEditing}
                      className="bg-white/5 border-white/10 text-white disabled:opacity-50"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* KYC Card */}
            <Card className="bg-navy-light border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Shield className="w-5 h-5 text-coral" />
                  KYC Verification
                </CardTitle>
              </CardHeader>
              <CardContent>
                {user?.kycStatus === 'verified' ? (
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-green-500/10 border border-green-500/20">
                    <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                      <Check className="w-6 h-6 text-green-500" />
                    </div>
                    <div>
                      <p className="font-medium text-white">KYC Verified</p>
                      <p className="text-sm text-muted-foreground">Your identity has been verified</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
                    <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center">
                      <AlertCircle className="w-6 h-6 text-yellow-500" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-white">KYC Pending</p>
                      <p className="text-sm text-muted-foreground">Complete KYC to unlock all features</p>
                    </div>
                    <Button className="gradient-primary text-white">
                      Complete KYC
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security" className="space-y-4">
            <Card className="bg-navy-light border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Lock className="w-5 h-5 text-coral" />
                  Change Password
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-white/80">Current Password</Label>
                  <Input
                    type="password"
                    placeholder="Enter current password"
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-white/80">New Password</Label>
                  <Input
                    type="password"
                    placeholder="Enter new password"
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-white/80">Confirm New Password</Label>
                  <Input
                    type="password"
                    placeholder="Confirm new password"
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
                <Button className="gradient-primary text-white">
                  Update Password
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-navy-light border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Smartphone className="w-5 h-5 text-coral" />
                  Two-Factor Authentication
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                  <div>
                    <p className="font-medium text-white">Enable 2FA</p>
                    <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                  </div>
                  <Switch />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-4">
            <Card className="bg-navy-light border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Bell className="w-5 h-5 text-coral" />
                  Notification Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { id: 'email', label: 'Email Notifications', desc: 'Receive updates via email' },
                  { id: 'push', label: 'Push Notifications', desc: 'Receive push notifications' },
                  { id: 'sms', label: 'SMS Alerts', desc: 'Get SMS for important updates' },
                  { id: 'marketing', label: 'Marketing Communications', desc: 'Receive offers and promotions' },
                ].map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-4 rounded-xl bg-white/5"
                  >
                    <div>
                      <p className="font-medium text-white">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                    <Switch
                      checked={notifications[item.id as keyof typeof notifications]}
                      onCheckedChange={(checked) =>
                        setNotifications({ ...notifications, [item.id]: checked })
                      }
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Support Tab */}
          <TabsContent value="support" className="space-y-4">
            <Card className="bg-navy-light border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-coral" />
                  Help & Support
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {[
                  { label: 'FAQs', icon: HelpCircle },
                  { label: 'Contact Support', icon: Mail },
                  { label: 'Privacy Policy', icon: FileText },
                  { label: 'Terms & Conditions', icon: FileText },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      onClick={() => alert(`${item.label} coming soon!`)}
                      className="w-full flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5 text-coral" />
                        <span className="text-white">{item.label}</span>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </button>
                  );
                })}
              </CardContent>
            </Card>

            {/* Logout Button */}
            <Button
              variant="destructive"
              onClick={logout}
              className="w-full bg-red-500/20 text-red-500 hover:bg-red-500/30 border border-red-500/30"
            >
              <LogOut className="w-5 h-5 mr-2" />
              Logout
            </Button>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}
