import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Link } from "react-router-dom";
import { Heart, Phone, MessageCircle, Shield, ArrowLeft } from "lucide-react";
import heroGalaxy from "@/assets/hero-galaxy.jpg";

const CrisisGuardian = () => {
  return (
    <div 
      className="min-h-screen bg-cover bg-center relative"
      style={{ backgroundImage: `url(${heroGalaxy})` }}
    >
      <div className="absolute inset-0 bg-background/70 backdrop-blur-sm" />
      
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
              <Shield className="w-6 h-6" />
              Crisis Guardian
            </h1>
            <p className="text-sm text-muted-foreground">We're here for you, always</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-120px)] p-6">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="hero" size="xl" className="animate-glow-pulse">
              <Heart className="w-6 h-6 mr-3" />
              I Need Support Right Now
            </Button>
          </DialogTrigger>
          
          <DialogContent className="glass-card max-w-md border-accent/50 glow-accent animate-scale-in">
            <div className="text-center space-y-6 p-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-accent/20 flex items-center justify-center animate-pulse-glow">
                <Heart className="w-8 h-8 text-accent" />
              </div>
              
              <div>
                <h2 className="text-xl font-heading font-bold mb-2">
                  We're here for you
                </h2>
                <p className="text-muted-foreground">
                  Are you safe right now?
                </p>
              </div>

              <div className="space-y-3">
                <Button 
                  variant="starlight" 
                  size="lg" 
                  className="w-full justify-start"
                >
                  <Shield className="w-5 h-5 mr-3" />
                  I'm Safe - Start Grounding Tool
                </Button>
                
                <Button 
                  variant="hero" 
                  size="lg" 
                  className="w-full justify-start"
                >
                  <MessageCircle className="w-5 h-5 mr-3" />
                  I Need Help - Connect with Counselor
                </Button>
                
                <Button 
                  variant="destructive" 
                  size="lg" 
                  className="w-full justify-start font-bold"
                  asChild
                >
                  <a href="tel:112">
                    <Phone className="w-5 h-5 mr-3" />
                    Emergency - Call 112
                  </a>
                </Button>
              </div>

              <div className="text-center pt-4 border-t border-border/30">
                <p className="text-xs text-muted-foreground mb-2">
                  🔒 24/7 Confidential Support
                </p>
                <div className="space-y-1 text-xs">
                  <div>
                    <strong>Tele-MANAS:</strong> 14416 (24/7 Mental Health Helpline)
                  </div>
                  <div>
                    <strong>KIRAN:</strong> 1800-599-0019 (Mental Health Rehab)
                  </div>
                  <div>
                    <strong>iCall:</strong> 9152987821 (Psychosocial Support)
                  </div>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Always Available Support */}
      <div className="relative z-10 p-6">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="glass-card glow-secondary text-center">
            <CardContent className="p-4">
              <MessageCircle className="w-8 h-8 text-secondary mx-auto mb-2" />
              <h3 className="font-semibold mb-1">Chat Support</h3>
              <p className="text-xs text-muted-foreground">Available 24/7</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card glow-star-gold text-center">
            <CardContent className="p-4">
              <Heart className="w-8 h-8 text-star-gold mx-auto mb-2" />
              <h3 className="font-semibold mb-1">Peer Support</h3>
              <p className="text-xs text-muted-foreground">Community care</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card glow-primary text-center">
            <CardContent className="p-4">
              <Phone className="w-8 h-8 text-primary mx-auto mb-2" />
              <h3 className="font-semibold mb-1">Crisis Helpline</h3>
              <p className="text-xs text-muted-foreground">Immediate support</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CrisisGuardian;