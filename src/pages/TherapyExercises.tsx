import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Link } from "react-router-dom";
import { ArrowLeft, Brain, Heart, Sparkles, Play, CheckCircle, Timer, History } from "lucide-react";
import heroGalaxy from "@/assets/hero-galaxy.jpg";
import { useToast } from "@/hooks/use-toast";
import { 
  saveTherapyExercise, 
  getRecentTherapyExercises, 
  hasCompletedExerciseToday,
  TherapyExercise 
} from "@/lib/storage";

const TherapyExercises = () => {
  const { toast } = useToast();
  const [selectedExercise, setSelectedExercise] = useState<string | null>(null);
  const [breathingProgress, setBreathingProgress] = useState(0);
  const [isBreathing, setIsBreathing] = useState(false);
  const [recentExercises, setRecentExercises] = useState<TherapyExercise[]>([]);
  const [showHabitStack, setShowHabitStack] = useState(false);
  const [completedExercise, setCompletedExercise] = useState<string | null>(null);

  // Load recent exercises on mount
  useState(() => {
    setRecentExercises(getRecentTherapyExercises());
  });

  const exercises = [
    {
      id: "breathing",
      title: "Cosmic Breathing",
      duration: "2-5 mins",
      method: "Mindfulness",
      description: "Breathe with the rhythm of the universe",
      icon: "🫁",
      color: "primary",
      difficulty: "Beginner"
    },
    {
      id: "reframing", 
      title: "Stellar Reframing",
      duration: "3-7 mins",
      method: "CBT",
      description: "Transform negative thoughts into stardust",
      icon: "💭",
      color: "secondary",
      difficulty: "Intermediate"
    },
    {
      id: "gratitude",
      title: "Galaxy Gratitude",
      duration: "1-3 mins", 
      method: "Positive Psychology",
      description: "Count the stars of appreciation in your life",
      icon: "✨",
      color: "star-gold",
      difficulty: "Beginner"
    },
    {
      id: "grounding",
      title: "Nebula Grounding",
      duration: "5-10 mins",
      method: "DBT",
      description: "Anchor yourself in the cosmic present moment",
      icon: "🌍",
      color: "accent", 
      difficulty: "All Levels"
    }
  ];

  const startBreathing = () => {
    setIsBreathing(true);
    setBreathingProgress(0);
    const interval = setInterval(() => {
      setBreathingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsBreathing(false);
          handleExerciseComplete('breathing', 'Cosmic Breathing', 'mindfulness', 2);
          return 100;
        }
        return prev + 2;
      });
    }, 200);
  };

  const handleExerciseComplete = (exerciseId: string, title: string, type: string, duration: number) => {
    const exercise = saveTherapyExercise(exerciseId, title, type, duration);
    setRecentExercises(getRecentTherapyExercises());
    setCompletedExercise(exerciseId);
    setShowHabitStack(true);
    
    toast({
      title: "Exercise Complete! ✨",
      description: `Well done! You finished ${title} 🌌`,
    });
  };

  const handleGenericExerciseComplete = (exercise: any) => {
    const duration = exercise.id === 'breathing' ? 2 : exercise.id === 'gratitude' ? 1 : 5;
    handleExerciseComplete(exercise.id, exercise.title, exercise.method.toLowerCase(), duration);
  };

  const getColorClasses = (color: string) => {
    switch (color) {
      case "primary": return "border-primary/50 glow-primary hover:border-primary";
      case "secondary": return "border-secondary/50 glow-secondary hover:border-secondary";
      case "star-gold": return "border-star-gold/50 glow-gold hover:border-star-gold";
      case "accent": return "border-accent/50 glow-accent hover:border-accent";
      default: return "border-primary/50 glow-primary hover:border-primary";
    }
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
          <h1 className="text-4xl font-bold gradient-text mb-4">Therapy Exercises</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Micro-therapies to support your growth
          </p>
        </div>

        {/* Exercise Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {exercises.map((exercise) => (
            <Card 
              key={exercise.id} 
              className={`glass-card ${getColorClasses(exercise.color)} hover:scale-105 transition-smooth cursor-pointer`}
            >
              <CardHeader className="text-center">
                <div className="text-4xl mb-2">{exercise.icon}</div>
                <CardTitle className="text-lg">{exercise.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Duration</span>
                  <span className="font-medium">{exercise.duration}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Method</span>
                  <span className="font-medium">{exercise.method}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Level</span>
                  <span className="font-medium">{exercise.difficulty}</span>
                </div>
                <p className="text-sm text-muted-foreground">{exercise.description}</p>
                
                <Dialog>
                  <DialogTrigger asChild>
                    <Button 
                      className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 glow-primary"
                      size="sm"
                      onClick={() => setSelectedExercise(exercise.id)}
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Begin Journey
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="glass-card max-w-md glow-primary">
                    {exercise.id === "breathing" ? (
                      <BreathingExercise 
                        progress={breathingProgress}
                        isActive={isBreathing}
                        onStart={startBreathing}
                      />
                    ) : (
                      <GenericExercise 
                        exercise={exercise} 
                        onComplete={() => handleGenericExerciseComplete(exercise)}
                      />
                    )}
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Habit Stacking Popup */}
        {showHabitStack && completedExercise && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <Card className="glass-card glow-gold animate-scale-in max-w-md w-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Done with {completedExercise === 'breathing' ? 'Breathing' : 'your exercise'}? 
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-4">
                  <div className="text-4xl">🔗</div>
                  <p className="text-sm text-muted-foreground">
                    Stack exercises together for powerful transformation!
                  </p>
                  
                  {completedExercise === 'breathing' && (
                    <div>
                      <h4 className="font-semibold mb-2">Add 1-min Gratitude jot to your chain!</h4>
                      <div className="flex items-center justify-center gap-2 text-sm mb-4">
                        <CheckCircle className="w-4 h-4 text-secondary" />
                        <span>Breathing (2 min)</span>
                        <span className="text-muted-foreground">→</span>
                        <Timer className="w-4 h-4 text-star-gold" />
                        <span className="text-star-gold">Gratitude (1 min)</span>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex gap-3">
                    <Button 
                      className="flex-1 bg-gradient-to-r from-star-gold to-accent hover:opacity-90 glow-gold"
                      onClick={() => {
                        setSelectedExercise('gratitude');
                        setShowHabitStack(false);
                      }}
                    >
                      <Heart className="w-4 h-4 mr-2" />
                      Stack Gratitude
                    </Button>
                    <Button 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => setShowHabitStack(false)}
                    >
                      Maybe Later
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <Card className="glass-card glow-gold animate-float">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Done breathing? Add 1-min gratitude jot!
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold mb-2">Build Your Wellness Chain</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Stack exercises together for powerful transformation
                </p>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-secondary" />
                  <span>Breathing (2 min)</span>
                  <span className="text-muted-foreground">→</span>
                  <Timer className="w-4 h-4 text-star-gold" />
                  <span className="text-star-gold">Gratitude (1 min)</span>
                </div>
              </div>
              <Button className="bg-gradient-to-r from-star-gold to-accent hover:opacity-90 glow-gold" size="lg">
                <Heart className="w-5 h-5 mr-2" />
                Stack Gratitude
              </Button>
            </div>
            </CardContent>
          </Card>
        </div>

        {/* Exercise History Section */}
        <Card className="glass-card glow-accent mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <History className="w-5 h-5" />
              Your Exercise History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentExercises.length > 0 ? (
                recentExercises.map((exercise) => (
                  <div key={exercise.id} className="flex items-center justify-between p-3 rounded-lg bg-background/20">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-secondary" />
                      </div>
                      <div>
                        <div className="font-medium">{exercise.title}</div>
                        <div className="text-sm text-muted-foreground capitalize">{exercise.type} • {exercise.duration} min</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{exercise.completedAt}</div>
                      <div className="text-xs text-muted-foreground">
                        {new Date(exercise.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-6">
                  <div className="text-4xl mb-2">🧘</div>
                  <p className="text-muted-foreground">No exercises completed yet</p>
                  <p className="text-xs text-muted-foreground">Start your therapy journey above</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
  );
};

// Breathing Exercise Component
const BreathingExercise = ({ progress, isActive, onStart }: {
  progress: number;
  isActive: boolean;
  onStart: () => void;
}) => {
  return (
    <>
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          🫁 Cosmic Breathing
        </DialogTitle>
      </DialogHeader>
      <div className="text-center space-y-6">
        <div className={`w-32 h-32 mx-auto rounded-full border-4 border-secondary/50 flex items-center justify-center transition-all duration-1000 ${
          isActive ? 'scale-110 glow-secondary border-secondary' : 'scale-100'
        }`}>
          <div className={`w-20 h-20 rounded-full bg-secondary/20 flex items-center justify-center transition-all duration-2000 ${
            isActive ? 'scale-125' : 'scale-75'
          }`}>
            <span className="text-2xl">🌟</span>
          </div>
        </div>
        
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">
            {!isActive ? "Breathe with the rhythm of the cosmos" : 
             progress < 50 ? "Inhale... filling yourself with starlight" :
             "Exhale... releasing into the universe"}
          </p>
          <Progress value={progress} className="w-full h-2" />
        </div>
        
        {!isActive && (
          <Button 
            onClick={onStart}
            className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 glow-primary"
          >
            <Play className="w-4 h-4 mr-2" />
            Begin Cosmic Breathing
          </Button>
        )}
        
        {progress === 100 && (
          <div className="animate-scale-in">
            <CheckCircle className="w-8 h-8 text-star-gold mx-auto mb-2" />
            <p className="text-sm text-star-gold">Session Complete! ✨</p>
            <p className="text-xs text-muted-foreground">Ready for gratitude practice?</p>
          </div>
        )}
      </div>
    </>
  );
};

// Generic Exercise Component
const GenericExercise = ({ exercise, onComplete }: { exercise: any; onComplete: () => void }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isCompleting, setIsCompleting] = useState(false);

  const getExerciseSteps = (exerciseId: string) => {
    switch (exerciseId) {
      case 'reframing':
        return [
          "🧠 Think of a negative thought that's been bothering you",
          "🌟 Ask: Is this thought completely true?",
          "💭 What evidence supports or contradicts this thought?",
          "✨ Reframe: What would you tell a good friend in this situation?",
          "🌌 Feel the shift as your perspective transforms"
        ];
      case 'gratitude':
        return [
          "🙏 Close your eyes and take a deep breath",
          "🌟 Think of 3 things you're grateful for today",
          "💝 Feel the warmth each gratitude brings to your heart",
          "✨ Send appreciation to these blessings in your life"
        ];
      case 'grounding':
        return [
          "🌍 Notice 5 things you can see around you",
          "👂 Listen for 4 different sounds",
          "🤲 Feel 3 different textures",
          "👃 Identify 2 scents in the air",
          "👅 Notice 1 taste in your mouth",
          "🌌 Feel yourself anchored in this cosmic moment"
        ];
      default:
        return ["🌟 Follow your inner guidance", "✨ Breathe and be present"];
    }
  };

  const steps = getExerciseSteps(exercise.id);

  const handleComplete = () => {
    setIsCompleting(true);
    setTimeout(() => {
      onComplete();
      setIsCompleting(false);
    }, 1000);
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          {exercise.icon} {exercise.title}
        </DialogTitle>
      </DialogHeader>
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">{exercise.description}</p>
        
        {currentStep < steps.length ? (
          <div className="glass-card p-4 space-y-4 glow-secondary">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold">Step {currentStep + 1} of {steps.length}</h4>
              <div className="text-sm text-muted-foreground">{exercise.duration}</div>
            </div>
            
            <Progress value={((currentStep + 1) / steps.length) * 100} className="h-2" />
            
            <div className="text-center py-4">
              <div className="text-lg mb-3">{steps[currentStep]}</div>
              <Button 
                className="bg-secondary/20 text-secondary hover:bg-secondary/30 glow-secondary"
                onClick={() => setCurrentStep(prev => prev + 1)}
              >
                {currentStep === steps.length - 1 ? "Complete ✨" : "Next Step →"}
              </Button>
            </div>
          </div>
        ) : (
          <div className="text-center space-y-4">
            <div className="animate-scale-in">
              <CheckCircle className="w-12 h-12 text-star-gold mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-star-gold mb-2">
                Well done! You finished {exercise.title} 🌌
              </h3>
              <p className="text-sm text-muted-foreground">
                Take a moment to appreciate this cosmic journey
              </p>
            </div>
            
            <Button 
              className="w-full bg-gradient-to-r from-star-gold to-accent hover:opacity-90 glow-gold"
              onClick={handleComplete}
              disabled={isCompleting}
            >
              {isCompleting ? "Saving..." : "Mark Complete ✨"}
            </Button>
          </div>
        )}
      </div>
    </>
  );
};

export default TherapyExercises;