import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Sparkles, BookOpen, Heart, Brain, Shield, Zap, Star, ArrowRight } from "lucide-react";
import heroGalaxy from "@/assets/hero-galaxy.jpg";
import aeuGalaxy from "@/assets/aeu-galaxy.jpg";
import resilienceTwin from "@/assets/resilience-twin.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="relative z-10 p-6 glass-card border-b border-border/30">
        <div className="container mx-auto flex items-center justify-between">
          <h1 className="text-3xl font-heading font-bold text-white">NOVA</h1>
          <div className="flex items-center gap-4">
            <Link to="/auth">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link to="/auth">
              <Button variant="cosmic">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        className="relative min-h-screen w-full flex items-center justify-center bg-cover bg-center bg-fixed starfield"
        style={{ backgroundImage: `url(${heroGalaxy})`, backgroundSize: 'cover', backgroundAttachment: 'fixed' }}
      >
        <div className="absolute inset-0 bg-background/30 backdrop-blur-sm" />
        
        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="animate-fade-in">
            <div className="mb-6">
              <div className="text-6xl mb-4 animate-float">🌟</div>
              <h2 className="text-5xl md:text-7xl font-heading font-bold mb-6">
                <span className="gradient-text">NOVA</span>
              </h2>
              <h3 className="text-2xl md:text-4xl font-heading mb-6">
                Your Confidential Ally for Mental Wellness
              </h3>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Heal, grow, and simulate resilience in your personal cosmic space — without stigma.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link to="/auth">
                <Button variant="cosmic" size="xl" className="animate-glow-pulse">
                  <Sparkles className="w-6 h-6 mr-3" />
                  Start Your Journey
                </Button>
              </Link>
              <Link to="/auth">
                <Button variant="hero" size="xl">
                  Login to Your Universe
                  <ArrowRight className="w-5 h-5 ml-3" />
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Stars */}
        <div className="absolute inset-0 overflow-hidden">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-star-gold rounded-full animate-pulse opacity-60"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
        <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h3 className="text-5xl font-heading font-bold mb-6 text-white">
            Four Pillars of Support
          </h3>
          <div className="w-32 h-1 bg-gradient-to-r from-primary via-secondary to-accent mx-auto mb-4 rounded-full"></div>
          <p className="text-muted-foreground text-lg">
            Your comprehensive mental health support system
          </p>
        </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="glass-card bg-card/20 backdrop-blur-md glow-primary hover:scale-110 hover:glow-secondary hover:shadow-2xl transition-all duration-300 animate-fade-in cursor-pointer">
              <CardHeader className="text-center">
                <div className="text-4xl mb-3">📝</div>
                <CardTitle className="flex items-center justify-center gap-2 text-white">
                  <BookOpen className="w-5 h-5" />
                  AI Journaling
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-sm text-muted-foreground">
                  Smart insights and reframing suggestions as you write your thoughts
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card bg-card/20 backdrop-blur-md glow-secondary hover:scale-110 hover:glow-primary hover:shadow-2xl transition-all duration-300 animate-fade-in cursor-pointer">
              <CardHeader className="text-center">
                <div className="text-4xl mb-3">💝</div>
                <CardTitle className="flex items-center justify-center gap-2 text-white">
                  <Heart className="w-5 h-5" />
                  Mood Tracker
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-sm text-muted-foreground">
                  Visualize your emotional patterns and celebrate growth
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card bg-card/20 backdrop-blur-md glow-accent hover:scale-110 hover:glow-gold hover:shadow-2xl transition-all duration-300 animate-fade-in cursor-pointer">
              <CardHeader className="text-center">
                <div className="text-4xl mb-3">🧘</div>
                <CardTitle className="flex items-center justify-center gap-2 text-white">
                  <Brain className="w-5 h-5" />
                  Therapy Tools
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-sm text-muted-foreground">
                  Evidence-based exercises for anxiety, stress, and emotional regulation
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card bg-card/20 backdrop-blur-md glow-gold hover:scale-110 hover:glow-accent hover:shadow-2xl transition-all duration-300 animate-fade-in cursor-pointer">
              <CardHeader className="text-center">
                <div className="text-4xl mb-3">🛡️</div>
                <CardTitle className="flex items-center justify-center gap-2 text-white">
                  <Shield className="w-5 h-5" />
                  Crisis Guardian
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-sm text-muted-foreground">
                  24/7 support and immediate crisis intervention resources
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* WOW Features Split */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 starfield opacity-30" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-heading font-bold mb-4 gradient-text">
              Revolutionary AI Features
            </h3>
            <p className="text-muted-foreground text-lg">
              The future of personalized mental wellness
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* AEU Galaxy */}
            <div className="space-y-6">
              <div className="text-center lg:text-left mb-6">
                <h4 className="text-4xl font-heading font-bold mb-4 text-white">
                  AI Emotional Universe (AEU)
                </h4>
                <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary rounded-full lg:mx-0 mx-auto"></div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-5xl mb-4">🌌</div>
                <h4 className="text-3xl font-heading font-bold mb-4">
                  <span className="gradient-text">AI Emotional Universe</span>
                </h4>
                <p className="text-muted-foreground text-lg mb-6">
                  See your emotions as a living galaxy. Each journal entry becomes a star, 
                  connected by constellations of your life experiences.
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-star-gold" />
                    Interactive 3D emotion mapping
                  </li>
                  <li className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-secondary" />
                    Pattern recognition across time
                  </li>
                  <li className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-primary" />
                    Beautiful cosmic visualizations
                  </li>
                </ul>
                <Link to="/auth" className="inline-block mt-6">
                  <Button variant="cosmic" size="lg">
                    <Sparkles className="w-5 h-5 mr-2" />
                    Explore Your Galaxy
                  </Button>
                </Link>
              </div>
            </div>

            <Card className="glass-card glow-gold relative overflow-hidden animate-float">
              <div 
                className="h-64 bg-cover bg-center relative"
                style={{ backgroundImage: `url(${aeuGalaxy})` }}
              >
                <div className="absolute inset-0 bg-background/20 backdrop-blur-sm" />
                <div className="absolute inset-4 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="flex justify-center gap-4">
                      <div className="w-4 h-4 bg-star-gold rounded-full animate-pulse glow-gold" />
                      <div className="w-3 h-3 bg-secondary rounded-full animate-pulse glow-secondary" />
                      <div className="w-5 h-5 bg-primary rounded-full animate-pulse glow-primary" />
                    </div>
                    <p className="text-sm text-foreground/80 font-medium">
                      "Anxiety constellation detected. Suggesting breathing exercise."
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Resilience Twin */}
            <Card className="glass-card glow-secondary relative overflow-hidden animate-float lg:order-1">
              <div 
                className="h-64 bg-cover bg-center relative"
                style={{ backgroundImage: `url(${resilienceTwin})` }}
              >
                <div className="absolute inset-0 bg-background/20 backdrop-blur-sm" />
                <div className="absolute inset-4">
                  <div className="space-y-3">
                    <div className="text-sm text-foreground/80 font-medium mb-4">
                      Resilience Simulation Active ✨
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span>Sleep: 8h</span>
                        <div className="w-20 h-1 bg-star-gold rounded-full glow-gold" />
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span>Exercise: 4 days</span>
                        <div className="w-16 h-1 bg-secondary rounded-full glow-secondary" />
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span>Predicted: +23% resilience</span>
                        <span className="text-star-gold font-bold">⬆️</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <div className="space-y-6 lg:order-2">
              <div className="text-center lg:text-left">
                <div className="text-center lg:text-left mb-6">
                  <h4 className="text-4xl font-heading font-bold mb-4 text-white">
                    Resilience Twin
                  </h4>
                  <div className="w-24 h-1 bg-gradient-to-r from-secondary to-accent rounded-full lg:mx-0 mx-auto"></div>
                </div>
                <div className="text-5xl mb-4">🔮</div>
                <h5 className="text-3xl font-heading font-bold mb-4">
                  <span className="gradient-text">AI-Powered Resilience Simulator</span>
                </h5>
                <p className="text-muted-foreground text-lg mb-6">
                  Your AI twin predicts how lifestyle changes affect your mental resilience. 
                  See the future and optimize your well-being.
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-star-gold" />
                    Predictive mood modeling
                  </li>
                  <li className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-secondary" />
                    Personalized optimization
                  </li>
                  <li className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-primary" />
                    Real-time what-if scenarios
                  </li>
                </ul>
                <Link to="/auth" className="inline-block mt-6">
                  <Button variant="starlight" size="lg">
                    <Zap className="w-5 h-5 mr-2" />
                    Meet Your Twin
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 glass-card border-t border-border/30">
        <div className="container mx-auto px-6 text-center">
          <div className="mb-6">
            <h3 className="text-2xl font-heading font-bold gradient-text mb-2">NOVA</h3>
            <p className="text-sm text-muted-foreground">
              Your confidential ally for mental wellness
            </p>
          </div>
          
          <div className="flex justify-center gap-8 text-sm text-muted-foreground mb-6">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-foreground transition-colors">Hackathon Team</a>
            <a href="#" className="hover:text-foreground transition-colors">Contact</a>
          </div>
          
          <div className="text-xs text-muted-foreground">
            <p className="mb-2">🔒 Your data is encrypted and never shared</p>
            <p>Built with 💜 for youth mental health • © 2024 NOVA Team</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
