import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen, Sparkles, Save, Tag, Lightbulb, Clock, Heart, Brain, Plus } from "lucide-react";
import heroGalaxy from "@/assets/hero-galaxy.jpg";
import { useToast } from "@/hooks/use-toast";
import { 
  JournalEntry, 
  Episode, 
  saveJournalEntry, 
  getJournalEntries, 
  getEntriesForEpisode,
  getCurrentEpisode,
  createNewEpisode,
  suggestTags,
  suggestEpisodeTheme
} from "@/lib/storage";

const Journaling = () => {
  const { toast } = useToast();
  const [journalText, setJournalText] = useState("");
  const [entryTitle, setEntryTitle] = useState("");
  const [currentTags, setCurrentTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState("");
  const [savedEntries, setSavedEntries] = useState<JournalEntry[]>([]);
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);
  const [currentEpisode, setCurrentEpisode] = useState<Episode | null>(null);
  const [showNewEpisodeInput, setShowNewEpisodeInput] = useState(false);
  const [newEpisodeName, setNewEpisodeName] = useState("");

  // Load entries and current episode on mount
  useEffect(() => {
    const entries = getJournalEntries();
    setSavedEntries(entries);
    const episode = getCurrentEpisode();
    setCurrentEpisode(episode);
  }, []);

  // Enhanced negative pattern detection
  const analyzeText = (text: string) => {
    const negativePatterns = [
      { 
        pattern: /\b(always fail|never succeed|can't do anything right|I'm terrible at)\b/gi, 
        suggestion: "Try reframing: 'I'm learning and growing through challenges. Each attempt teaches me something new.'" 
      },
      { 
        pattern: /\b(everyone hates me|nobody likes me|I have no friends)\b/gi, 
        suggestion: "Consider: 'Some people may not understand me, but I have value and deserve meaningful connections.'" 
      },
      { 
        pattern: /\b(I'm worthless|I'm useless|I don't matter)\b/gi, 
        suggestion: "Reframe: 'I'm having a difficult moment, but I have inherent worth and unique strengths.'" 
      },
      { 
        pattern: /\b(everything is terrible|nothing goes right|my life sucks)\b/gi, 
        suggestion: "Try: 'I'm facing challenges right now, but there are also positive aspects in my life I can acknowledge.'" 
      },
      { 
        pattern: /\b(I always mess up|I can't do anything|I'm a failure)\b/gi, 
        suggestion: "Reframe: 'I make mistakes like everyone else, and each mistake is an opportunity to learn and improve.'" 
      }
    ];

    return negativePatterns
      .filter(p => p.pattern.test(text))
      .map(p => ({
        text: text.match(p.pattern)?.[0] || "",
        suggestion: p.suggestion,
        type: "reframe"
      }));
  };

  // Enhanced AI summary generation
  const generateSummary = (text: string): string => {
    if (text.length < 50) return "Brief reflection";
    
    const wordCount = text.split(' ').length;
    const themes = [];
    const emotions = [];
    
    // Detect themes
    const lowerText = text.toLowerCase();
    if (lowerText.includes('work') || lowerText.includes('job')) themes.push('work');
    if (lowerText.includes('family') || lowerText.includes('parent')) themes.push('family');
    if (lowerText.includes('friend') || lowerText.includes('social')) themes.push('relationships');
    if (lowerText.includes('anxious') || lowerText.includes('worried')) emotions.push('anxiety');
    if (lowerText.includes('grateful') || lowerText.includes('thankful')) emotions.push('gratitude');
    if (lowerText.includes('tired') || lowerText.includes('exhausted')) emotions.push('fatigue');
    if (lowerText.includes('excited') || lowerText.includes('happy')) emotions.push('joy');
    if (lowerText.includes('sad') || lowerText.includes('depressed')) emotions.push('sadness');
    
    let summary = `Personal reflection (${wordCount} words)`;
    
    if (themes.length > 0 && emotions.length > 0) {
      summary = `Reflection on ${themes.join(', ')} with feelings of ${emotions.join(', ')}`;
    } else if (themes.length > 0) {
      summary = `Thoughts about ${themes.join(', ')} and personal experiences`;
    } else if (emotions.length > 0) {
      summary = `Emotional processing around ${emotions.join(', ')} and self-awareness`;
    }
    
    return summary;
  };

  const handleSaveEntry = () => {
    if (!journalText.trim()) {
      toast({
        title: "Entry is empty",
        description: "Please write something before saving.",
        variant: "destructive"
      });
      return;
    }

    if (!currentEpisode) {
      toast({
        title: "No episode selected",
        description: "Please wait while we load your episode.",
        variant: "destructive"
      });
      return;
    }

    const highlights = analyzeText(journalText);
    const summary = generateSummary(journalText);
    const suggestedTagsList = suggestTags(journalText);
    
    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      content: journalText,
      title: entryTitle || `Entry ${new Date().toLocaleDateString()}`,
      date: new Date().toLocaleDateString(),
      timestamp: Date.now(),
      tags: [...new Set([...currentTags, ...suggestedTagsList])],
      episode: currentEpisode.name,
      summary,
      highlights
    };

    // Save to local storage and update state
    saveJournalEntry(newEntry);
    setSavedEntries(prev => [newEntry, ...prev]);
    
    // Clear form
    setJournalText("");
    setEntryTitle("");
    setCurrentTags([]);
    
    toast({
      title: "Entry saved!",
      description: `Saved to "${currentEpisode.name}" episode with ${newEntry.tags.length} tags.`,
    });
  };

  const handleCreateNewEpisode = () => {
    if (!newEpisodeName.trim()) return;
    
    const suggestedTheme = suggestEpisodeTheme(currentTags);
    const newEpisode = createNewEpisode(newEpisodeName, suggestedTheme);
    setCurrentEpisode(newEpisode);
    setNewEpisodeName("");
    setShowNewEpisodeInput(false);
    
    toast({
      title: "New episode created!",
      description: `"${newEpisodeName}" is now your active episode.`,
    });
  };

  const addTag = () => {
    if (newTag.trim() && !currentTags.includes(newTag.trim())) {
      setCurrentTags(prev => [...prev, newTag.trim()]);
      setNewTag("");
    }
  };

  const removeTag = (tag: string) => {
    setCurrentTags(prev => prev.filter(t => t !== tag));
  };

  const currentHighlights = analyzeText(journalText);
  const suggestedActions = [
    { icon: "🫁", text: "2-min breathing exercise", variant: "nebula" as const },
    { icon: "🚶", text: "5-min mindful walk", variant: "hero" as const },
    { icon: "💙", text: "Text a friend", variant: "outline" as const },
    { icon: "📝", text: "Log your mood", variant: "cosmic" as const }
  ];

  return (
    <div 
      className="min-h-screen bg-cover bg-center relative"
      style={{ backgroundImage: `url(${heroGalaxy})` }}
    >
      <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
      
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
              <BookOpen className="w-6 h-6" />
              AI Journaling Assistant
            </h1>
            <p className="text-sm text-muted-foreground">Your private space for reflection and growth</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 container mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Journal Editor */}
          <Card className="lg:col-span-2 glass-card glow-primary">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Sparkles className="w-5 h-5" />
                What's on your mind today?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                value={entryTitle}
                onChange={(e) => setEntryTitle(e.target.value)}
                placeholder="Entry title (optional)"
                className="glass-card border-border/50 focus:border-secondary bg-card/30 text-foreground"
              />
              
              <Textarea
                value={journalText}
                onChange={(e) => setJournalText(e.target.value)}
                placeholder="Start writing... Your thoughts are safe here."
                className="min-h-32 max-h-48 glass-card border-border/50 focus:border-secondary focus:glow-secondary bg-card/30 text-foreground resize-none relative"
                rows={6}
                style={{
                  backgroundImage: currentHighlights.length > 0 ? 
                    'linear-gradient(transparent 0%, rgba(239, 68, 68, 0.1) 0%, transparent 100%)' : 'none'
                }}
              />

              {/* Tag Input */}
              <div className="space-y-2">
                <div className="flex gap-2">
                  <Input
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    placeholder="Add a tag..."
                    className="flex-1 glass-card border-border/50 bg-card/30 text-foreground"
                    onKeyPress={(e) => e.key === 'Enter' && addTag()}
                  />
                  <Button onClick={addTag} variant="outline" size="sm">
                    <Tag className="w-4 h-4" />
                  </Button>
                </div>
                {currentTags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {currentTags.map((tag) => (
                      <Badge 
                        key={tag} 
                        variant="secondary" 
                        className="cursor-pointer"
                        onClick={() => removeTag(tag)}
                      >
                        {tag} ×
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
              
              {/* AI Highlights */}
              {currentHighlights.length > 0 && (
                <Card className="glass-card border-accent/50 glow-accent animate-scale-in">
                  <CardContent className="pt-4">
                    {currentHighlights.map((highlight, index) => (
                      <div key={index} className="flex items-start gap-3 mb-3 last:mb-0">
                        <Lightbulb className="w-5 h-5 text-star-gold mt-1 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium mb-1 text-white">Reframing Suggestion</p>
                          <p className="text-sm text-muted-foreground mb-2">
                            I noticed you wrote: "<span className="text-destructive">{highlight.text}</span>"
                          </p>
                          <div className="glass-card p-3 border-secondary/30">
                            <p className="text-sm text-secondary">
                              {highlight.suggestion}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}

              <div className="flex gap-2">
                <Button onClick={handleSaveEntry} variant="cosmic" className="flex-1">
                  <Save className="w-4 h-4 mr-2" />
                  Save Entry
                </Button>
              </div>

              {/* Suggested Actions - Always Visible */}
              <Card className="glass-card border-accent/30">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-white">Suggested Actions</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="grid grid-cols-2 gap-2">
                    {suggestedActions.map((action, index) => (
                      <Button key={index} variant={action.variant} size="sm" className="justify-start text-xs">
                        {action.icon} {action.text}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>

          {/* Sidebar */}
          <div className="space-y-6">
          {/* Episode Tagging */}
          <Card className="glass-card glow-secondary">
            <CardHeader>
              <CardTitle className="text-lg text-white flex items-center justify-between">
                Current Episode
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setShowNewEpisodeInput(!showNewEpisodeInput)}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {showNewEpisodeInput ? (
                <div className="space-y-2">
                  <Input
                    value={newEpisodeName}
                    onChange={(e) => setNewEpisodeName(e.target.value)}
                    placeholder="New episode name..."
                    className="glass-card border-border/50 bg-card/30 text-foreground"
                    onKeyPress={(e) => e.key === 'Enter' && handleCreateNewEpisode()}
                  />
                  <div className="flex gap-2">
                    <Button onClick={handleCreateNewEpisode} variant="cosmic" size="sm">
                      Create Episode
                    </Button>
                    <Button 
                      onClick={() => setShowNewEpisodeInput(false)} 
                      variant="ghost" 
                      size="sm"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="glass-card p-4 border-star-gold/30">
                  <h4 className="font-semibold mb-2 text-white">
                    {currentEpisode?.name || "Loading..."}
                  </h4>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <Badge variant="secondary">reflection</Badge>
                    <Badge variant="outline">growth</Badge>
                    <Badge variant="outline">self-care</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {getEntriesForEpisode(currentEpisode?.name || "").length} entries in this episode
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

            {/* Recent Entries */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-lg text-white">
                  Recent Entries ({savedEntries.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 max-h-96 overflow-y-auto">
                {savedEntries.length === 0 ? (
                  <p className="text-muted-foreground text-sm">No entries yet. Start writing!</p>
                ) : (
                  savedEntries.map((entry) => (
                    <Card 
                      key={entry.id} 
                      className={`glass-card hover:scale-105 transition-smooth cursor-pointer ${
                        selectedEntry?.id === entry.id ? 'ring-2 ring-secondary' : ''
                      }`}
                      onClick={() => setSelectedEntry(selectedEntry?.id === entry.id ? null : entry)}
                    >
                      <CardContent className="p-3">
                        <h4 className="font-medium mb-1 text-white">{entry.title}</h4>
                        <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                          {selectedEntry?.id === entry.id ? entry.content : entry.summary}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Clock className="w-3 h-3 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">{entry.date}</span>
                          </div>
                          <div className="flex gap-1">
                            {entry.tags.slice(0, 2).map((tag) => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                            {entry.tags.length > 2 && (
                              <Badge variant="outline" className="text-xs">
                                +{entry.tags.length - 2}
                              </Badge>
                            )}
                          </div>
                        </div>
                        {entry.highlights.length > 0 && (
                          <div className="mt-2 flex items-center gap-1">
                            <Lightbulb className="w-3 h-3 text-star-gold" />
                            <span className="text-xs text-star-gold">
                              {entry.highlights.length} insight{entry.highlights.length > 1 ? 's' : ''}
                            </span>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Journaling;