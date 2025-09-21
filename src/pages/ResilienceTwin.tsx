import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "react-router-dom";
import { ArrowLeft, Zap, TrendingUp, Brain, Sparkles } from "lucide-react";
import resilienceTwin from "@/assets/resilience-twin.jpg";

const ResilienceTwin = () => {
  const [sleepHours, setSleepHours] = useState([7]);
  const [exerciseDays, setExerciseDays] = useState([3]);
  const [journaling, setJournaling] = useState([4]);

  const calculateResilience = () => {
    const sleep = sleepHours[0];
    const exercise = exerciseDays[0];
    const journal = journaling[0];
    
    const sleepScore = Math.min(100, (sleep / 8) * 40);
    const exerciseScore = Math.min(100, (exercise / 5) * 30);
    const journalScore = Math.min(100, (journal / 7) * 30);
    
    return Math.round(sleepScore + exerciseScore + journalScore);
  };

  const currentScore = calculateResilience();
  
  const getAvatarGlow = (score: number) => {
    if (score >= 80) return 'glow-gold animate-glow-pulse';
    if (score >= 60) return 'glow-secondary';
    return 'glow-accent';
  };

  const generateMoodPath = () => {
    const baseData = [65, 70, 68, 75, 72, 78, 80];
    return baseData.map((base, i) => {
      const sleepBonus = (sleepHours[0] - 6) * 2;
      const exerciseBonus = exerciseDays[0] * 1.5;
      const journalBonus = journaling[0] * 1;
      return Math.max(40, Math.min(100, base + sleepBonus + exerciseBonus + journalBonus + (Math.random() * 10 - 5)));
    });
  };

  const currentPath = generateMoodPath();
  const futurePath = generateMoodPath();

  return (
    <div className="min-h-screen bg-background relative">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: `url(${resilienceTwin})` }}
      />
      <div className="absolute inset-0 starfield" />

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
              <Zap className="w-6 h-6" />
              Resilience Twin
            </h1>
            <p className="text-sm text-muted-foreground">Simulate and optimize your mental wellness journey</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 container mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Controls */}
          <Card className="glass-card glow-primary">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5" />
                Simulation Controls
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="text-sm font-medium mb-2 block">Sleep Hours</label>
                <Slider
                  value={sleepHours}
                  onValueChange={setSleepHours}
                  max={12}
                  min={4}
                  step={0.5}
                  className="w-full"
                />
                <div className="text-xs text-muted-foreground mt-1">
                  {sleepHours[0]} hours per night
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Exercise Days</label>
                <Slider
                  value={exerciseDays}
                  onValueChange={setExerciseDays}
                  max={7}
                  min={0}
                  step={1}
                  className="w-full"
                />
                <div className="text-xs text-muted-foreground mt-1">
                  {exerciseDays[0]} days per week
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Journaling Frequency</label>
                <Slider
                  value={journaling}
                  onValueChange={setJournaling}
                  max={7}
                  min={0}
                  step={1}
                  className="w-full"
                />
                <div className="text-xs text-muted-foreground mt-1">
                  {journaling[0]} times per week
                </div>
              </div>

              <Card className="glass-card border-star-gold/50">
                <CardContent className="pt-4">
                  <div className="text-center">
                    <div className="text-3xl font-heading font-bold gradient-text mb-1">
                      {currentScore}%
                    </div>
                    <p className="text-xs text-muted-foreground">Current Resilience Score</p>
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>

          {/* Graph Visualization */}
          <Card className="lg:col-span-2 glass-card glow-secondary">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Mood Trajectory Simulation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 relative">
                <svg className="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="currentGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--secondary))" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="futureGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--star-gold))" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="hsl(var(--star-gold))" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  
                  {/* Current Path */}
                  <path
                    d={`M 0,${200 - currentPath[0] * 2} ${currentPath.map((point, i) => 
                      `L ${(i * 400) / (currentPath.length - 1)},${200 - point * 2}`
                    ).join(' ')}`}
                    stroke="hsl(var(--secondary))"
                    strokeWidth="3"
                    fill="none"
                    className="animate-pulse"
                  />
                  
                  {/* Future Path */}
                  <path
                    d={`M 0,${200 - futurePath[0] * 2} ${futurePath.map((point, i) => 
                      `L ${(i * 400) / (futurePath.length - 1)},${200 - point * 2}`
                    ).join(' ')}`}
                    stroke="hsl(var(--star-gold))"
                    strokeWidth="3"
                    fill="none"
                    strokeDasharray="10,5"
                    className="animate-pulse"
                  />
                  
                  {/* Data Points */}
                  {currentPath.map((point, i) => (
                    <circle
                      key={i}
                      cx={(i * 400) / (currentPath.length - 1)}
                      cy={200 - point * 2}
                      r="4"
                      fill="hsl(var(--secondary))"
                      className="animate-pulse"
                    />
                  ))}
                  
                  {futurePath.map((point, i) => (
                    <circle
                      key={i}
                      cx={(i * 400) / (futurePath.length - 1)}
                      cy={200 - point * 2}
                      r="4"
                      fill="hsl(var(--star-gold))"
                      className="animate-pulse"
                    />
                  ))}
                </svg>
                
                <div className="absolute bottom-4 left-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-secondary rounded-full"></div>
                    <span className="text-xs">Current Trajectory</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-star-gold rounded-full"></div>
                    <span className="text-xs">Simulated Future</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Avatar Preview */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-center">Future Star Self</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className={`w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary via-secondary to-star-gold ${getAvatarGlow(currentScore)} transition-all duration-500 flex items-center justify-center`}>
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <p className="text-sm text-muted-foreground">
                {currentScore >= 80 ? "Radiant and resilient! Your star blazes bright." :
                 currentScore >= 60 ? "Glowing steadily. Good progress ahead." :
                 "Gentle light emerging. Small steps matter."}
              </p>
            </CardContent>
          </Card>

          {/* Tabs Section */}
          <Card className="lg:col-span-2 glass-card glow-accent">
            <CardContent className="p-6">
              <Tabs defaultValue="optimizer" className="w-full">
                <TabsList className="grid w-full grid-cols-3 glass-card">
                  <TabsTrigger value="optimizer">Optimizer</TabsTrigger>
                  <TabsTrigger value="progress">Progress</TabsTrigger>
                  <TabsTrigger value="insights">Insights</TabsTrigger>
                </TabsList>
                
                <TabsContent value="optimizer" className="mt-4 space-y-4">
                  <h3 className="font-heading font-semibold">AI Recommendations</h3>
                  <div className="space-y-3">
                    {sleepHours[0] < 7 && (
                      <div className="glass-card p-3 border-accent/30">
                        <p className="text-sm">💤 <strong>Sleep boost:</strong> Adding 30min sleep could improve mood by 8%</p>
                      </div>
                    )}
                    {exerciseDays[0] < 3 && (
                      <div className="glass-card p-3 border-secondary/30">
                        <p className="text-sm">🏃 <strong>Movement magic:</strong> 2 more exercise days = 15% resilience gain</p>
                      </div>
                    )}
                    {journaling[0] < 5 && (
                      <div className="glass-card p-3 border-star-gold/30">
                        <p className="text-sm">📝 <strong>Journal power:</strong> Daily writing could prevent tomorrow's dip</p>
                      </div>
                    )}
                  </div>
                </TabsContent>
                
                <TabsContent value="progress" className="mt-4">
                  <h3 className="font-heading font-semibold mb-4">Long-term Trajectory</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">This Week</span>
                      <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-secondary" style={{width: `${Math.min(100, currentScore)}%`}}></div>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Next Month</span>
                      <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-star-gold" style={{width: `${Math.min(100, currentScore + 15)}%`}}></div>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">3 Months</span>
                      <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary" style={{width: `${Math.min(100, currentScore + 25)}%`}}></div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="insights" className="mt-4">
                  <h3 className="font-heading font-semibold mb-4">Simulation Insights</h3>
                  <div className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      Your digital twin shows that <strong>consistency beats intensity</strong>. Small daily actions compound into significant resilience gains.
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Sleep appears to be your <strong>highest-leverage activity</strong> - even 30 minutes more creates cascading positive effects.
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        <div className="mt-6 text-center">
          <Link to="/aeu-galaxy">
            <Button variant="cosmic" size="lg">
              <Sparkles className="w-5 h-5 mr-2" />
              Explore Your Galaxy
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ResilienceTwin;