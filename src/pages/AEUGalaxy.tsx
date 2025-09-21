import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles, Heart, Zap, BookOpen, Moon, Sun, Dumbbell, Eye, Map } from "lucide-react";
import aeuGalaxy from "@/assets/aeu-galaxy.jpg";
import { useToast } from "@/hooks/use-toast";
import { 
  getJournalEntries, 
  getMoodEntries, 
  getEpisodes,
  JournalEntry, 
  MoodEntry,
  Episode 
} from "@/lib/storage";

interface StarData {
  id: string;
  x: number;
  y: number;
  size: 'small' | 'medium' | 'large';
  color: string;
  title: string;
  mood: string;
  summary: string;
  entry?: JournalEntry;
  intensity: number;
}

interface Constellation {
  id: string;
  name: string;
  stars: string[];
  theme: string;
}

const AEUGalaxy = () => {
  const { toast } = useToast();
  const [sleepHours, setSleepHours] = useState([7]);
  const [exerciseDays, setExerciseDays] = useState([3]);
  const [journalingFreq, setJournalingFreq] = useState([4]);
  const [selectedStar, setSelectedStar] = useState<StarData | null>(null);
  const [galaxyBrightness, setGalaxyBrightness] = useState(1);
  const [stars, setStars] = useState<StarData[]>([]);
  const [constellations, setConstellations] = useState<Constellation[]>([]);
  const [journals, setJournals] = useState<JournalEntry[]>([]);
  const [moods, setMoods] = useState<MoodEntry[]>([]);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [selectedConstellation, setSelectedConstellation] = useState<Constellation | null>(null);

  // Load data on mount
  useEffect(() => {
    const journalData = getJournalEntries();
    const moodData = getMoodEntries();
    const episodeData = getEpisodes();
    
    setJournals(journalData);
    setMoods(moodData);
    setEpisodes(episodeData);
    
    // Load saved what-if values
    const savedWhatIf = localStorage.getItem('nova_whatif');
    if (savedWhatIf) {
      const { sleep, exercise, journaling } = JSON.parse(savedWhatIf);
      setSleepHours([sleep || 7]);
      setExerciseDays([exercise || 3]);
      setJournalingFreq([journaling || 4]);
    }
    
    // Generate stars from journal entries
    generateStarsFromJournals(journalData, moodData);
    
    // Load saved constellations
    const savedConstellations = localStorage.getItem('nova_constellations');
    if (savedConstellations) {
      setConstellations(JSON.parse(savedConstellations));
    } else {
      // Create default constellations from episodes
      const defaultConstellations = generateConstellationsFromEpisodes(episodeData, journalData);
      setConstellations(defaultConstellations);
      localStorage.setItem('nova_constellations', JSON.stringify(defaultConstellations));
    }
  }, []);

  // Update galaxy brightness based on what-if sliders
  useEffect(() => {
    const brightness = calculateGalaxyBrightness(sleepHours[0], exerciseDays[0], journalingFreq[0]);
    setGalaxyBrightness(brightness);
    
    // Save what-if values
    localStorage.setItem('nova_whatif', JSON.stringify({
      sleep: sleepHours[0],
      exercise: exerciseDays[0],
      journaling: journalingFreq[0]
    }));
  }, [sleepHours, exerciseDays, journalingFreq]);

  const generateStarsFromJournals = (journalData: JournalEntry[], moodData: MoodEntry[]) => {
    const generatedStars: StarData[] = journalData.slice(0, 20).map((entry, index) => {
      const mood = moodData.find(m => m.date === entry.date);
      const moodValue = mood?.mood || 5;
      
      return {
        id: entry.id,
        x: 15 + (index * 4) % 70,
        y: 20 + (index * 3) % 60,
        size: entry.content.length > 500 ? 'large' : entry.content.length > 200 ? 'medium' : 'small',
        color: getMoodColor(moodValue),
        title: entry.title,
        mood: entry.mood || getMoodName(moodValue),
        summary: entry.summary || entry.content.slice(0, 100) + '...',
        entry,
        intensity: moodValue
      };
    });
    
    setStars(generatedStars);
  };

  const generateConstellationsFromEpisodes = (episodeData: Episode[], journalData: JournalEntry[]): Constellation[] => {
    return episodeData.slice(0, 3).map(episode => ({
      id: episode.id,
      name: episode.name,
      stars: journalData.filter(j => j.episode === episode.name).slice(0, 5).map(j => j.id),
      theme: episode.theme
    }));
  };

  const getMoodColor = (moodValue: number): string => {
    if (moodValue >= 8) return 'star-gold';
    if (moodValue >= 6) return 'secondary';
    if (moodValue >= 4) return 'primary';
    return 'accent';
  };

  const getMoodName = (moodValue: number): string => {
    if (moodValue >= 8) return 'joyful';
    if (moodValue >= 6) return 'content';
    if (moodValue >= 4) return 'neutral';
    return 'anxious';
  };

  const calculateGalaxyBrightness = (sleep: number, exercise: number, journaling: number): number => {
    const sleepScore = Math.min(sleep / 8, 1);
    const exerciseScore = Math.min(exercise / 5, 1);
    const journalingScore = Math.min(journaling / 7, 1);
    return (sleepScore + exerciseScore + journalingScore) / 3;
  };

  const getSizeClass = (size: string): string => {
    switch (size) {
      case 'large': return 'w-6 h-6';
      case 'medium': return 'w-4 h-4';
      case 'small': return 'w-3 h-3';
      default: return 'w-4 h-4';
    }
  };

  const getColorClass = (color: string): string => {
    switch (color) {
      case 'star-gold': return 'bg-star-gold glow-gold';
      case 'secondary': return 'bg-secondary glow-secondary';
      case 'accent': return 'bg-accent glow-accent';
      case 'primary': return 'bg-primary glow-primary';
      default: return 'bg-primary glow-primary';
    }
  };

  const handleStarClick = (star: StarData) => {
    setSelectedStar(star);
  };

  const getAISuggestion = (mood: string): string => {
    switch (mood) {
      case 'joyful': return 'Celebrate with a gratitude practice';
      case 'content': return 'Try a mindful breathing exercise';
      case 'neutral': return 'Explore a creative journaling prompt';
      case 'anxious': return 'Practice grounding with 5-4-3-2-1 technique';
      default: return 'Take a moment for self-reflection';
    }
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Galaxy */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-60"
        style={{ backgroundImage: `url(${aeuGalaxy})` }}
      />
      <div className="absolute inset-0 starfield" />

      {/* Header */}
      <div className="relative z-10 p-6 glass-card border-b border-border/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-4xl font-bold gradient-text mb-4">AI Emotional Universe</h1>
              <p className="text-muted-foreground text-lg max-w-2xl">
                Explore your moods as stars, constellations, and galaxies of growth
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex h-[calc(100vh-100px)]">
        {/* Galaxy Canvas */}
        <div className="flex-1 relative overflow-hidden">
          <div className="absolute inset-4 rounded-xl glass-card border border-secondary/30 overflow-hidden">
            <div className="relative w-full h-full">
              {/* Stars */}
              {stars.map((star) => (
                <div
                  key={star.id}
              className={`absolute ${getSizeClass(star.size)} ${getColorClass(star.color)} rounded-full cursor-pointer animate-pulse transition-all duration-300 hover:scale-150`}
              style={{ 
                left: `${star.x}%`, 
                top: `${star.y}%`,
                opacity: 0.3 + (galaxyBrightness * 0.7),
                boxShadow: `0 0 ${Math.round(galaxyBrightness * 20)}px currentColor`
              }}
                  onClick={() => handleStarClick(star)}
                />
              ))}

              {/* Constellation Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <defs>
                  <linearGradient id="constellation" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="hsl(var(--secondary))" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.6" />
                  </linearGradient>
                </defs>
                <path
                  d={`M ${25}% ${30}% L ${60}% ${20}% L ${40}% ${60}% L ${75}% ${50}%`}
                  stroke="url(#constellation)"
                  strokeWidth="1"
                  fill="none"
                  className="animate-pulse"
                />
              </svg>

              {/* Floating Particles */}
              <div className="absolute inset-0">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-foreground/30 rounded-full animate-float"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 3}s`,
                      animationDuration: `${3 + Math.random() * 2}s`
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Star Popup */}
          {selectedStar && (
            <div className="absolute top-4 left-4 right-4 z-20">
              <Card className="glass-card glow-gold animate-scale-in max-w-md">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center justify-between">
                    {selectedStar.title}
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => setSelectedStar(null)}
                    >
                      ×
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    {selectedStar.summary}
                  </p>
                  <div className="flex items-center gap-2 mb-3">
                    <Heart className="w-4 h-4 text-accent" />
                    <span className="text-sm capitalize">
                      Mood: {selectedStar.mood}
                    </span>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg bg-background/20 border border-secondary/30">
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-4 h-4 text-star-gold" />
                        <span className="text-sm font-medium">AI Suggestion</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {getAISuggestion(selectedStar.mood)}
                      </p>
                    </div>
                    
                    <div className="flex gap-2">
                      <Link to="/therapy-exercises" className="flex-1">
                        <Button variant="nebula" size="sm" className="w-full">
                          <BookOpen className="w-4 h-4 mr-2" />
                          Try Exercise
                        </Button>
                      </Link>
                      {selectedStar.entry && (
                        <Link to="/journaling" className="flex-1">
                          <Button variant="outline" size="sm" className="w-full">
                            <Eye className="w-4 h-4 mr-2" />
                            View Entry
                          </Button>
                        </Link>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* What-If Panel */}
        <div className="w-80 p-6 glass-card border-l border-border/30 space-y-6">
          <div>
            <h3 className="text-lg font-heading font-semibold mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-star-gold" />
              What-If Simulator
            </h3>
            
            <div className="space-y-6">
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
                <label className="text-sm font-medium mb-2 block flex items-center gap-2">
                  <Dumbbell className="w-4 h-4" />
                  Exercise Days
                </label>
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
                <label className="text-sm font-medium mb-2 block flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  Journaling Frequency
                </label>
                <Slider
                  value={journalingFreq}
                  onValueChange={setJournalingFreq}
                  max={7}
                  min={0}
                  step={1}
                  className="w-full"
                />
                <div className="text-xs text-muted-foreground mt-1">
                  {journalingFreq[0]} times per week
                </div>
              </div>
            </div>

            <Card className="glass-card mt-6 border-star-gold/30">
              <CardContent className="pt-4">
                <div className="text-center">
                  <div className="text-2xl mb-2">✨</div>
                  <p className="text-sm text-muted-foreground mb-2">Prediction</p>
                  <p className="text-sm">
                    {galaxyBrightness >= 0.8 
                      ? `Stars shine ${Math.round(galaxyBrightness * 100)}% brighter! Your galaxy pulses with energy and growth.`
                      : galaxyBrightness >= 0.6
                      ? `Moderate brightening at ${Math.round(galaxyBrightness * 100)}%. Some constellations glow stronger.`
                      : galaxyBrightness >= 0.4
                      ? `Gentle improvements at ${Math.round(galaxyBrightness * 100)}%. Consider small consistent steps.`
                      : `Galaxy at ${Math.round(galaxyBrightness * 100)}% brightness. Small changes create cosmic transformations.`
                    }
                  </p>
                  
                  <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-1">
                        <Moon className="w-3 h-3 mr-1" />
                        Sleep
                      </div>
                      <div className={`h-1 rounded ${sleepHours[0] >= 8 ? 'bg-star-gold' : sleepHours[0] >= 6 ? 'bg-secondary' : 'bg-accent'}`} />
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-1">
                        <Dumbbell className="w-3 h-3 mr-1" />
                        Exercise
                      </div>
                      <div className={`h-1 rounded ${exerciseDays[0] >= 5 ? 'bg-star-gold' : exerciseDays[0] >= 3 ? 'bg-secondary' : 'bg-accent'}`} />
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-1">
                        <BookOpen className="w-3 h-3 mr-1" />
                        Journal
                      </div>
                      <div className={`h-1 rounded ${journalingFreq[0] >= 5 ? 'bg-star-gold' : journalingFreq[0] >= 3 ? 'bg-secondary' : 'bg-accent'}`} />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Link to="/resilience-twin" className="block mt-4">
              <Button variant="cosmic" className="w-full">
                <Zap className="w-4 h-4 mr-2" />
                Open Resilience Twin
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Saved Constellations Section */}
      <div className="relative z-10 p-6 border-t border-border/30">
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold gradient-text mb-2 flex items-center justify-center gap-2">
              <Map className="w-6 h-6" />
              My Constellations
            </h2>
            <p className="text-muted-foreground">
              Grouped episodes and patterns in your emotional journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {constellations.map((constellation) => (
              <Card 
                key={constellation.id} 
                className="glass-card glow-secondary hover:scale-105 transition-smooth cursor-pointer"
                onClick={() => setSelectedConstellation(constellation)}
              >
                <CardHeader className="text-center">
                  <CardTitle className="flex items-center justify-center gap-2 text-lg">
                    ✨ {constellation.name}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground capitalize">
                    {constellation.theme} theme
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="text-center">
                      <div className="text-2xl mb-2">🌌</div>
                      <div className="text-sm font-medium">
                        {constellation.stars.length} connected experiences
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-1 justify-center">
                      {constellation.stars.slice(0, 5).map((starId, index) => {
                        const star = stars.find(s => s.id === starId);
                        return star ? (
                          <div
                            key={starId}
                            className={`w-2 h-2 rounded-full ${getColorClass(star.color)} opacity-60`}
                          />
                        ) : null;
                      })}
                      {constellation.stars.length > 5 && (
                        <span className="text-xs text-muted-foreground">+{constellation.stars.length - 5}</span>
                      )}
                    </div>
                    
                    <Button variant="outline" size="sm" className="w-full">
                      <Eye className="w-4 h-4 mr-2" />
                      Explore Constellation
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            {constellations.length === 0 && (
              <div className="md:col-span-3 text-center py-12">
                <div className="text-4xl mb-4">🌟</div>
                <h3 className="text-lg font-semibold mb-2">No constellations yet</h3>
                <p className="text-muted-foreground mb-4">
                  Continue journaling to create meaningful patterns and constellations
                </p>
                <Link to="/journaling">
                  <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Start Journaling
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Constellation Detail Dialog */}
      {selectedConstellation && (
        <Dialog open={!!selectedConstellation} onOpenChange={() => setSelectedConstellation(null)}>
          <DialogContent className="glass-card glow-secondary max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Map className="w-5 h-5" />
                {selectedConstellation.name} Constellation
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-background/20">
                <h4 className="font-semibold mb-2">Connected Experiences</h4>
                <div className="grid grid-cols-1 gap-2">
                  {selectedConstellation.stars.map((starId) => {
                    const star = stars.find(s => s.id === starId);
                    return star ? (
                      <div key={starId} className="flex items-center gap-3 p-2 rounded bg-background/10">
                        <div className={`w-3 h-3 rounded-full ${getColorClass(star.color)}`} />
                        <div className="flex-1">
                          <div className="text-sm font-medium">{star.title}</div>
                          <div className="text-xs text-muted-foreground">{star.mood}</div>
                        </div>
                      </div>
                    ) : null;
                  })}
                </div>
              </div>
              
              <div className="flex gap-3">
                <Link to="/journaling" className="flex-1">
                  <Button className="w-full bg-gradient-to-r from-secondary to-primary">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Add to This Story
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setSelectedConstellation(null)}
                >
                  Close
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default AEUGalaxy;