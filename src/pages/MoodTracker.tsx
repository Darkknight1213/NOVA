import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import { Link } from "react-router-dom";
import { ArrowLeft, Heart, TrendingUp, Star, Zap } from "lucide-react";
import heroGalaxy from "@/assets/hero-galaxy.jpg";
import { useToast } from "@/hooks/use-toast";
import { 
  saveMoodEntry, 
  getMoodEntries, 
  getWeeklyMoodData, 
  getTodaysMood,
  calculateJournalStreak,
  MoodEntry 
} from "@/lib/storage";

const MoodTracker = () => {
  const { toast } = useToast();
  const [currentMood, setCurrentMood] = useState([7]);
  const [intensity, setIntensity] = useState([6]);
  const [moodHistory, setMoodHistory] = useState<MoodEntry[]>([]);
  const [weeklyMoods, setWeeklyMoods] = useState<MoodEntry[]>([]);
  const [todaysMood, setTodaysMood] = useState<MoodEntry | null>(null);

  // Load mood data on component mount
  useEffect(() => {
    const history = getMoodEntries();
    const weekly = getWeeklyMoodData();
    const today = getTodaysMood();
    
    setMoodHistory(history);
    setWeeklyMoods(weekly);
    setTodaysMood(today);
    
    if (today) {
      setCurrentMood([today.mood]);
      setIntensity([today.intensity]);
    }
  }, []);

  // Generate chart data for the last 7 days
  const getChartData = () => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date();
    const chartData = [];
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dayName = days[date.getDay()];
      const dateStr = date.toISOString().split('T')[0];
      
      // Find mood entry for this date
      const moodEntry = moodHistory.find(entry => entry.date === dateStr);
      
      chartData.push({
        day: dayName,
        mood: moodEntry?.mood || 0,
        emoji: moodEntry?.emoji || "⭕",
        hasData: !!moodEntry
      });
    }
    
    return chartData;
  };

  const chartData = getChartData();

  const getMoodEmoji = (mood: number) => {
    if (mood >= 8) return "✨";
    if (mood >= 7) return "😊";
    if (mood >= 6) return "🙂";
    if (mood >= 5) return "😐";
    if (mood >= 4) return "😔";
    return "😢";
  };

  const getMoodColor = (mood: number) => {
    if (mood >= 8) return "text-star-gold";
    if (mood >= 7) return "text-secondary"; 
    if (mood >= 6) return "text-primary";
    if (mood >= 5) return "text-muted-foreground";
    return "text-accent";
  };

  const getStarBrightness = (mood: number) => {
    if (mood >= 8) return "glow-gold animate-glow-pulse";
    if (mood >= 6) return "glow-secondary";
    return "glow-accent";
  };

  const handleLogMood = () => {
    saveMoodEntry(currentMood[0], intensity[0]);
    
    // Refresh data
    const history = getMoodEntries();
    const weekly = getWeeklyMoodData();
    const today = getTodaysMood();
    
    setMoodHistory(history);
    setWeeklyMoods(weekly);
    setTodaysMood(today);
    
    toast({
      title: "Mood logged!",
      description: `Saved mood: ${currentMood[0].toFixed(1)}/10 with intensity ${intensity[0]}/10`,
    });
  };

  return (
    <div 
      className="min-h-screen bg-cover bg-center relative"
      style={{ backgroundImage: `url(${heroGalaxy})` }}
    >
      <div className="absolute inset-0 bg-background/50 backdrop-blur-sm starfield" />

      <div className="relative z-10 container mx-auto p-6">
        {/* Page Heading */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-4">Mood Tracker</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Log, reflect, and visualize your moods over time
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Mood Log Widget */}
          <Card className="glass-card glow-primary">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="w-5 h-5" />
                How are you feeling right now?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="text-6xl mb-4">{getMoodEmoji(currentMood[0])}</div>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Mood Level</label>
                    <Slider
                      value={currentMood}
                      onValueChange={setCurrentMood}
                      max={10}
                      min={1}
                      step={0.1}
                      className="w-full"
                    />
                    <div className="text-xs text-muted-foreground mt-1 text-center">
                      {currentMood[0]}/10
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-2 block">Intensity</label>
                    <Slider
                      value={intensity}
                      onValueChange={setIntensity}
                      max={10}
                      min={1}
                      step={1}
                      className="w-full"
                    />
                    <div className="text-xs text-muted-foreground mt-1 text-center">
                      {intensity[0]}/10
                    </div>
                  </div>
                </div>
              </div>
              
              <Button 
                className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90"
                onClick={handleLogMood}
              >
                {todaysMood ? "Update Today's Mood" : "Log This Moment"}
              </Button>
            </CardContent>
          </Card>

          {/* Mood History Chart */}
          <Card className="lg:col-span-2 glass-card glow-secondary">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Your Week in Stars - Last 7 Days
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 relative">
                {chartData.some(d => d.hasData) ? (
                  <svg className="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(var(--star-gold))" stopOpacity="0.4" />
                        <stop offset="50%" stopColor="hsl(var(--secondary))" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    
                    {/* Grid Lines */}
                    {[1, 2, 3, 4, 5].map((i) => (
                      <line
                        key={i}
                        x1="0"
                        y1={200 - (i * 40)}
                        x2="400"
                        y2={200 - (i * 40)}
                        stroke="hsl(var(--border))"
                        strokeOpacity="0.3"
                        strokeWidth="1"
                      />
                    ))}
                    
                    {/* Data Line */}
                    {chartData.filter(d => d.hasData).length > 1 && (
                      <>
                        {/* Gradient Fill */}
                        <path
                          d={`M 0,200 ${chartData.map((point, i) => 
                            point.hasData ? `L ${(i * 400) / (chartData.length - 1)},${200 - (point.mood * 20)}` : ''
                          ).join(' ')} L 400,200 Z`}
                          fill="url(#moodGradient)"
                        />
                        
                        {/* Glowing Line */}
                        <path
                          d={chartData
                            .filter(d => d.hasData)
                            .map((point, i, arr) => 
                              i === 0 
                                ? `M ${(chartData.indexOf(point) * 400) / (chartData.length - 1)},${200 - (point.mood * 20)}`
                                : `L ${(chartData.indexOf(point) * 400) / (chartData.length - 1)},${200 - (point.mood * 20)}`
                            ).join(' ')
                          }
                          stroke="hsl(var(--star-gold))"
                          strokeWidth="3"
                          fill="none"
                          className="glow-gold"
                          style={{ filter: 'drop-shadow(0 0 6px hsl(var(--star-gold)))' }}
                        />
                      </>
                    )}
                    
                    {/* Data Points */}
                    {chartData.map((point, i) => (
                      <g key={i}>
                        {point.hasData && (
                          <circle
                            cx={(i * 400) / (chartData.length - 1)}
                            cy={200 - (point.mood * 20)}
                            r="6"
                            fill="hsl(var(--star-gold))"
                            className="glow-gold animate-pulse"
                          />
                        )}
                        <text
                          x={(i * 400) / (chartData.length - 1)}
                          y={220}
                          textAnchor="middle"
                          className="text-xs fill-current text-muted-foreground"
                        >
                          {point.day}
                        </text>
                        {point.hasData && (
                          <text
                            x={(i * 400) / (chartData.length - 1)}
                            y={200 - (point.mood * 20) - 10}
                            textAnchor="middle"
                            className="text-sm"
                          >
                            {point.emoji}
                          </text>
                        )}
                      </g>
                    ))}
                  </svg>
                ) : (
                  <div className="h-full flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl mb-4">📊</div>
                      <h3 className="text-lg font-semibold text-white mb-2">No mood data yet</h3>
                      <p className="text-muted-foreground">Start logging your moods to see trends!</p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Avatar Preview */}
          <Card className="glass-card glow-gold">
            <CardHeader>
              <CardTitle>Your Mood Star Today</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className={`w-20 h-20 mx-auto mb-4 rounded-full ${getStarBrightness(currentMood[0])} transition-all duration-500 flex items-center justify-center animate-float`}>
                {currentMood[0] >= 6 ? (
                  <Star className="w-10 h-10 text-star-gold" fill="currentColor" />
                ) : (
                  <div className="w-10 h-10 text-muted-foreground">🌱</div>
                )}
              </div>
              <p className={`font-semibold mb-2 ${getMoodColor(currentMood[0])}`}>
                {currentMood[0] >= 8 ? "Blazing Bright Star!" :
                 currentMood[0] >= 6 ? "Glowing Steadily" :
                 currentMood[0] >= 4 ? "Growing Plant" :
                 "Wilting but Healing"}
              </p>
              <p className="text-xs text-muted-foreground">
                {currentMood[0] >= 6 ? "Your inner light shines bright" : "Nurture yourself - you're growing"}
              </p>
            </CardContent>
          </Card>

          {/* Gamification Card */}
          <Card className="lg:col-span-2 glass-card glow-accent">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Wellness Progress Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">
                      {currentMood[0] >= 6 ? "🌸" : "🌱"}
                    </div>
                    <div>
                      <h4 className="font-medium">Your Resilience Plant</h4>
                      <p className="text-sm text-muted-foreground">
                        {currentMood[0] >= 6 ? "Blooming beautifully!" : "Needs some care to bloom"}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold gradient-text">
                      {todaysMood ? "1" : "0"}/3
                    </div>
                    <div className="text-xs text-muted-foreground">Actions today</div>
                  </div>
                </div>
                
                <Progress 
                  value={todaysMood ? 33 : 0} 
                  className="w-full h-3 glow-accent" 
                />
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
                  <Button 
                    size="lg" 
                    className={`justify-start rounded-xl ${
                      todaysMood 
                        ? "bg-secondary/20 text-secondary hover:bg-secondary/30 glow-secondary" 
                        : "bg-border/20 text-muted-foreground hover:bg-border/30"
                    }`}
                    disabled={!!todaysMood}
                  >
                    <span className="mr-2">{todaysMood ? "✅" : "🎯"}</span>
                    Mood check-in
                  </Button>
                  <Link to="/journaling" className="w-full">
                    <Button 
                      size="lg" 
                      className="justify-start w-full rounded-xl bg-star-gold/20 text-star-gold hover:bg-star-gold/30 glow-gold"
                    >
                      <span className="mr-2">📝</span>
                      Write journal entry
                    </Button>
                  </Link>
                  <Link to="/therapy-exercises" className="w-full">
                    <Button 
                      size="lg" 
                      className="justify-start w-full rounded-xl bg-accent/20 text-accent hover:bg-accent/30 glow-accent"
                    >
                      <span className="mr-2">🧘</span>
                      Try breathing exercise
                    </Button>
                  </Link>
                </div>
                
                <div className="text-center pt-4 border-t border-border/30">
                  <p className="text-sm text-muted-foreground mb-2">
                    {todaysMood 
                      ? "Great start! Complete 2 more actions to help your plant bloom! 🌸"
                      : "Start your wellness journey by logging your mood! 🌱"
                    }
                  </p>
                  <div className="text-xs text-muted-foreground">
                    {weeklyMoods.length}-day streak • Next reward: Cosmic Bloom Badge ✨
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Mood Entries */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <Card className="glass-card glow-secondary">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5" />
                Recent Mood Entries
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {moodHistory.slice(0, 3).map((mood, index) => (
                  <div key={mood.id} className="flex items-center justify-between p-3 rounded-lg bg-background/20">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">{mood.emoji}</div>
                      <div>
                        <div className="font-medium">{mood.dayOfWeek}</div>
                        <div className="text-sm text-muted-foreground">{mood.date}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">{mood.mood}/10</div>
                      <div className="text-xs text-muted-foreground">Intensity: {mood.intensity}</div>
                    </div>
                  </div>
                ))}
                {moodHistory.length === 0 && (
                  <div className="text-center py-6">
                    <div className="text-4xl mb-2">📊</div>
                    <p className="text-muted-foreground">No mood entries yet</p>
                    <p className="text-xs text-muted-foreground">Start logging to see your history</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card glow-gold">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="w-5 h-5" />
                Streaks & Rewards
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl mb-2">🔥</div>
                  <div className="text-2xl font-bold gradient-text">{calculateJournalStreak()} days</div>
                  <p className="text-sm text-muted-foreground">Current mood streak</p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Next reward at 7 days</span>
                    <span className="text-star-gold">✨</span>
                  </div>
                  <Progress 
                    value={(calculateJournalStreak() / 7) * 100} 
                    className="h-2" 
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <div className="text-center p-2 rounded bg-secondary/20">
                    <div className="text-lg font-semibold text-secondary">{weeklyMoods.length}</div>
                    <div className="text-xs text-muted-foreground">This week</div>
                  </div>
                  <div className="text-center p-2 rounded bg-star-gold/20">
                    <div className="text-lg font-semibold text-star-gold">{moodHistory.length}</div>
                    <div className="text-xs text-muted-foreground">Total entries</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default MoodTracker;