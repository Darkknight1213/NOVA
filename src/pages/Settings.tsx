import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Link } from "react-router-dom";
import { ArrowLeft, Settings as SettingsIcon, User, Bell, Shield, Trash2, Download } from "lucide-react";
import heroGalaxy from "@/assets/hero-galaxy.jpg";

const Settings = () => {
  return (
    <div 
      className="min-h-screen bg-cover bg-center relative"
      style={{ backgroundImage: `url(${heroGalaxy})` }}
    >
      <div className="absolute inset-0 bg-background/50 backdrop-blur-sm" />
      
      {/* Header */}
      <div className="relative z-10 p-6 glass-card border-b border-border/30">
        <div className="flex items-center gap-4">
          <Link to="/dashboard">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-heading font-bold gradient-text flex items-center gap-2">
              <SettingsIcon className="w-6 h-6" />
              Settings & Profile
            </h1>
            <p className="text-sm text-muted-foreground">Customize your cosmic wellness space</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 container mx-auto p-6 max-w-4xl">
        <div className="space-y-6">
          {/* Profile Card */}
          <Card className="glass-card glow-primary">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Profile Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary via-secondary to-star-gold flex items-center justify-center glow-gold">
                  <span className="text-2xl">🌟</span>
                </div>
                <div>
                  <h3 className="font-heading font-semibold">Cosmic Traveler</h3>
                  <p className="text-sm text-muted-foreground">Anonymous User</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium">Anonymous Mode</label>
                  <p className="text-xs text-muted-foreground">Keep your identity private</p>
                </div>
                <Switch defaultChecked />
              </div>
              
              <Button variant="nebula" size="sm">
                Edit Profile
              </Button>
            </CardContent>
          </Card>

          {/* Preferences */}
          <Card className="glass-card glow-secondary">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <SettingsIcon className="w-5 h-5" />
                Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-sm font-medium">Dark Mode</label>
                    <p className="text-xs text-muted-foreground">Toggle cosmic theme</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Language</label>
                  <Select defaultValue="english">
                    <SelectTrigger className="glass-card">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="glass-card">
                      <SelectItem value="english">English</SelectItem>
                      <SelectItem value="hindi">हिन्दी (Hindi)</SelectItem>
                      <SelectItem value="bengali">বাংলা (Bengali)</SelectItem>
                      <SelectItem value="tamil">தமிழ் (Tamil)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Galaxy Animation</label>
                  <Select defaultValue="smooth">
                    <SelectTrigger className="glass-card">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="glass-card">
                      <SelectItem value="smooth">Smooth</SelectItem>
                      <SelectItem value="reduced">Reduced Motion</SelectItem>
                      <SelectItem value="minimal">Minimal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card className="glass-card glow-accent">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium">Daily Check-in Reminders</label>
                  <p className="text-xs text-muted-foreground">Gentle nudges for self-care</p>
                </div>
                <Switch defaultChecked />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium">Mood Pattern Insights</label>
                  <p className="text-xs text-muted-foreground">Weekly wellness summaries</p>
                </div>
                <Switch />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium">Crisis Support Alerts</label>
                  <p className="text-xs text-muted-foreground">Important safety notifications</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>

          {/* Privacy & Security */}
          <Card className="glass-card glow-gold">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Privacy & Security
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="glass-card p-4 border-star-gold/30">
                <h4 className="font-semibold mb-2">🔒 Your Data is Sacred</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  All entries are encrypted end-to-end. Only you can access your cosmic journey.
                </p>
                <div className="space-y-2">
                  <Button variant="hero" size="sm" className="w-full justify-start">
                    <Download className="w-4 h-4 mr-2" />
                    Export Your Data
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Shield className="w-4 h-4 mr-2" />
                    Privacy Settings
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Data Management */}
          <Card className="glass-card border-destructive/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <Trash2 className="w-5 h-5" />
                Data Management
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm text-muted-foreground">
                <p className="mb-3">
                  Need a fresh start? You can clear your data while keeping your account.
                </p>
                <p className="text-xs mb-4">
                  ⚠️ This action cannot be undone. Consider exporting your data first.
                </p>
              </div>
              
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full">
                  Clear Journal Entries
                </Button>
                <Button variant="outline" size="sm" className="w-full">
                  Reset Mood History
                </Button>
                <Button variant="destructive" size="sm" className="w-full">
                  Delete All Data
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* App Info */}
          <Card className="glass-card">
            <CardContent className="pt-6 text-center">
              <div className="text-2xl mb-2">✨</div>
              <h3 className="font-heading font-bold gradient-text mb-2">NOVA v1.0</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Your Confidential Ally for Mental Wellness
              </p>
              <div className="text-xs text-muted-foreground">
                Built with 💜 for youth mental health
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Settings;