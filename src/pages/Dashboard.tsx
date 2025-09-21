import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Sparkles, BookOpen, Heart, Brain, Zap, Settings } from "lucide-react";
import heroGalaxy from "@/assets/hero-galaxy.jpg";
import { useEffect, useState } from "react";
import { 
  getRecentJournalEntries, 
  getJournalStats, 
  getTodaysMood, 
  getWeeklyMoodData,
  JournalEntry,
  MoodEntry
} from "@/lib/storage";

const Dashboard = () => {
  const [recentEntries, setRecentEntries] = useState<JournalEntry[]>([]);
  const [journalStats, setJournalStats] = useState({
    totalEntries: 0,
    weeklyEntries: 0,
    currentStreak: 0,
    averageWeeklyMood: 7.0
  });
  const [todaysMood, setTodaysMood] = useState<MoodEntry | null>(null);
  const [weeklyMoods, setWeeklyMoods] = useState<MoodEntry[]>([]);

  useEffect(() => {
    // Load real data
    setRecentEntries(getRecentJournalEntries(2));
    setJournalStats(getJournalStats());
    setTodaysMood(getTodaysMood());
    setWeeklyMoods(getWeeklyMoodData());
  }, []);

  const getSuggestedAction = () => {
    const avgMood = journalStats.averageWeeklyMood;
    const streakLength = journalStats.currentStreak;
    const hasRecentEntry = recentEntries.length > 0;

    if (avgMood < 5) {
      return {
        icon: "🧘‍♀️",
        title: "5-Minute Grounding Exercise",
        description: "Your mood seems lower this week. Try this calming practice.",
        link: "/therapy-exercises"
      };
    }
    
    if (streakLength >= 7) {
      return {
        icon: "🌟",
        title: "Celebrate Your Streak!",
        description: `Amazing! You've journaled for ${streakLength} days straight!`,
        link: "/journaling"
      };
    }
    
    if (!hasRecentEntry) {
      return {
        icon: "📝",
        title: "Time to Check In",
        description: "It's been a while since your last journal entry.",
        link: "/journaling"
      };
    }

    return {
      icon: "💪",
      title: "3-Minute Breathing Practice",
      description: "Based on your week, try this mindfulness exercise.",
      link: "/therapy-exercises"
    };
  };

  const suggestedAction = getSuggestedAction();
  return (
    <div 
      className="min-h-screen bg-cover bg-center relative"
      style={{ backgroundImage: `url(${heroGalaxy})` }}
    >
      <div className="absolute inset-0 bg-background/40 backdrop-blur-sm" />
      

      <div className="relative z-10 container mx-auto px-6 py-8 mt-6">
        {/* Welcome Section */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-heading font-bold mb-2">
            Hi there! 👋 <span className="gradient-text">Ready to check in?</span>
          </h1>
          <p className="text-muted-foreground text-lg">Your cosmic wellness journey awaits</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="glass-card glow-primary hover:scale-105 transition-smooth">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-white font-medium">Mood Today</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <span className="text-4xl">{todaysMood?.emoji || "🌟"}</span>
                <span className="text-2xl font-heading font-bold text-white">
                  {todaysMood?.mood.toFixed(1) || "7.0"}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card glow-secondary hover:scale-105 transition-smooth">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-white font-medium">Journals This Week</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <BookOpen className="w-8 h-8 text-secondary" />
                <span className="text-2xl font-heading font-bold text-white">
                  {journalStats.weeklyEntries}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card glow-accent hover:scale-105 transition-smooth">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-white font-medium">Resilience Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <Zap className="w-8 h-8 text-accent" />
                <span className="text-2xl font-heading font-bold text-accent">
                  {Math.round((journalStats.averageWeeklyMood / 10) * 100)}%
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-4 mb-8">
          <Link to="/journaling">
            <Button variant="cosmic" size="lg" className="glow-primary hover:scale-105 transition-smooth">
              <BookOpen className="w-5 h-5" />
              New Journal Entry
            </Button>
          </Link>
          <Link to="/mood-tracker">
            <Button variant="cosmic" size="lg" className="glow-secondary hover:scale-105 transition-smooth">
              <Heart className="w-5 h-5" />
              Log Mood
            </Button>
          </Link>
          <Link to="/therapy">
            <Button variant="cosmic" size="lg" className="glow-accent hover:scale-105 transition-smooth">
              <Brain className="w-5 h-5" />
              Start Exercise
            </Button>
          </Link>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Recent Journals Preview */}
          <Card className="glass-card glow-secondary hover:scale-105 transition-smooth">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg text-white">
                <BookOpen className="w-5 h-5 text-secondary" />
                Recent Journal Entries
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentEntries.length === 0 ? (
                <div className="p-3 rounded-lg bg-card/50 border border-border/30 text-center">
                  <p className="text-sm text-muted-foreground">No journal entries yet.</p>
                  <Link to="/journaling">
                    <Button variant="ghost" size="sm" className="mt-2">
                      Start Writing →
                    </Button>
                  </Link>
                </div>
              ) : (
                <>
                  {recentEntries.map((entry) => (
                    <div key={entry.id} className="p-3 rounded-lg bg-card/50 border border-border/30">
                      <p className="text-sm text-white mb-1">"{entry.title}"</p>
                      <p className="text-xs text-muted-foreground mb-1">{entry.summary}</p>
                      <p className="text-xs text-muted-foreground">{entry.date}</p>
                    </div>
                  ))}
                  <Link to="/journaling">
                    <Button variant="ghost" size="sm" className="w-full mt-2">
                      View All Entries →
                    </Button>
                  </Link>
                </>
              )}
            </CardContent>
          </Card>

          {/* Combined Weekly Mood & Streaks Card */}
          <Card className="glass-card glow-accent hover:scale-105 transition-smooth">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg text-white">
                <Heart className="w-5 h-5 text-accent" />
                Weekly Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Mood Trend Section */}
                <div>
                  <h4 className="font-semibold text-white mb-3 text-lg">Mood Trend</h4>
                  <div className="space-y-3">
                    {weeklyMoods.length === 0 ? (
                      <p className="text-sm text-muted-foreground">No mood data available. Start tracking!</p>
                    ) : (
                      weeklyMoods.slice(0, 2).map((mood, index) => (
                        <div key={mood.id} className="flex items-center justify-between">
                          <span className="text-sm text-white">{mood.dayOfWeek}</span>
                          <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((i) => (
                              <div 
                                key={i} 
                                className={`w-2 h-6 rounded ${
                                  i <= Math.round(mood.mood / 2) ? 'bg-accent' : 'bg-border'
                                }`} 
                              />
                            ))}
                          </div>
                          <span className="text-sm text-white">{mood.mood.toFixed(1)}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Streaks Section */}
                <div className="pt-4 border-t border-border/30">
                  <h4 className="font-semibold text-white mb-3 text-lg">Streaks & Progress</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="text-lg">🔥</div>
                        <div>
                          <p className="text-sm font-medium text-white">Journal Streak</p>
                          <p className="text-xs text-muted-foreground">
                            {journalStats.currentStreak > 0 ? `${journalStats.currentStreak} days strong!` : "Start today!"}
                          </p>
                        </div>
                      </div>
                      <span className="text-lg font-heading font-bold text-accent">
                        {journalStats.currentStreak}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="text-lg">⭐</div>
                        <div>
                          <p className="text-sm font-medium text-white">Mood Check-ins</p>
                          <p className="text-xs text-muted-foreground">This week</p>
                        </div>
                      </div>
                      <span className="text-lg font-heading font-bold text-star-gold">
                        {weeklyMoods.length}/7
                      </span>
                    </div>
                  </div>
                </div>

                {/* Suggestion */}
                <div className="pt-3 border-t border-border/30">
                  <p className="text-xs text-muted-foreground">
                    📈 Average mood: {journalStats.averageWeeklyMood.toFixed(1)}/10 💪 {suggestedAction.description}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Suggested Action & AEU Snapshot */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="glass-card glow-primary hover:scale-105 transition-smooth">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Brain className="w-5 h-5 text-primary" />
                Suggested Action
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center p-4 rounded-lg bg-primary/10 border border-primary/20">
                  <div className="text-3xl mb-2">{suggestedAction.icon}</div>
                  <h4 className="font-semibold text-primary mb-2">{suggestedAction.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {suggestedAction.description}
                  </p>
                </div>
                <Link to={suggestedAction.link}>
                  <Button variant="cosmic" className="w-full">
                    Start Action
                    <Brain className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card glow-gold hover:scale-105 transition-smooth">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Sparkles className="w-5 h-5 text-star-gold" />
                Your Emotional Universe
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="text-muted-foreground mb-2">3 bright stars illuminating your galaxy today</p>
                  <div className="flex gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-star-gold animate-pulse" />
                    <div className="w-2 h-2 rounded-full bg-secondary animate-pulse delay-75" />
                    <div className="w-4 h-4 rounded-full bg-primary animate-pulse delay-150" />
                  </div>
                </div>
                <div className="pt-3 border-t border-border/30">
                  <p className="text-sm text-white mb-3">
                    <strong>Resilience Twin:</strong> Your AI companion tracking your emotional patterns and growth journey.
                  </p>
                  <div className="flex gap-2">
                    <Link to="/aeu-galaxy" className="flex-1">
                      <Button variant="starlight" size="sm" className="w-full">
                        Explore Galaxy
                        <Sparkles className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Link to="/resilience-twin" className="flex-1">
                      <Button variant="cosmic" size="sm" className="w-full">
                        Meet Twin
                        <Brain className="w-4 h-4" />
                      </Button>
                    </Link>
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

export default Dashboard;