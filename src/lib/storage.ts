export interface JournalEntry {
  id: string;
  content: string;
  title: string;
  date: string;
  timestamp: number;
  tags: string[];
  episode: string;
  mood?: string;
  summary: string;
  highlights: Array<{
    text: string;
    suggestion: string;
    type: string;
  }>;
}

export interface MoodEntry {
  id: string;
  date: string;
  timestamp: number;
  mood: number;
  intensity: number;
  emoji: string;
  dayOfWeek: string;
}

export interface Episode {
  id: string;
  name: string;
  startDate: string;
  endDate?: string;
  theme: string;
  entryCount: number;
}

export interface TherapyExercise {
  id: string;
  exerciseId: string;
  title: string;
  type: string;
  duration: number;
  completedAt: string;
  timestamp: number;
  notes?: string;
}

const JOURNAL_STORAGE_KEY = 'journal-entries';
const MOOD_STORAGE_KEY = 'mood-entries';
const EPISODES_STORAGE_KEY = 'journal-episodes';
const THERAPY_EXERCISES_KEY = 'nova_exercises';

// Journal Entry Management
export const saveJournalEntry = (entry: JournalEntry): void => {
  const entries = getJournalEntries();
  const newEntries = [entry, ...entries];
  localStorage.setItem(JOURNAL_STORAGE_KEY, JSON.stringify(newEntries));
  
  // Update episode count
  updateEpisodeCount(entry.episode);
};

export const getJournalEntries = (): JournalEntry[] => {
  const stored = localStorage.getItem(JOURNAL_STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const getRecentJournalEntries = (limit: number = 3): JournalEntry[] => {
  return getJournalEntries().slice(0, limit);
};

export const getEntriesForEpisode = (episodeName: string): JournalEntry[] => {
  return getJournalEntries().filter(entry => entry.episode === episodeName);
};

// Mood Entry Management
export const saveMoodEntry = (mood: number, intensity: number): void => {
  const moodEntries = getMoodEntries();
  const now = new Date();
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  const getMoodEmoji = (moodValue: number) => {
    if (moodValue >= 8) return "✨";
    if (moodValue >= 7) return "😊";
    if (moodValue >= 6) return "🙂";
    if (moodValue >= 5) return "😐";
    if (moodValue >= 4) return "😔";
    return "😢";
  };
  
  const newEntry: MoodEntry = {
    id: Date.now().toString(),
    date: now.toISOString().split('T')[0],
    timestamp: Date.now(),
    mood,
    intensity,
    emoji: getMoodEmoji(mood),
    dayOfWeek: dayNames[now.getDay()]
  };
  
  // Remove any entry from today and add new one
  const filteredEntries = moodEntries.filter(entry => entry.date !== newEntry.date);
  const updatedEntries = [newEntry, ...filteredEntries].slice(0, 30); // Keep last 30 days
  
  localStorage.setItem(MOOD_STORAGE_KEY, JSON.stringify(updatedEntries));
};

export const getMoodEntries = (): MoodEntry[] => {
  const stored = localStorage.getItem(MOOD_STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const getWeeklyMoodData = (): MoodEntry[] => {
  const entries = getMoodEntries();
  const oneWeekAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
  return entries.filter(entry => entry.timestamp >= oneWeekAgo).slice(0, 7);
};

export const getTodaysMood = (): MoodEntry | null => {
  const entries = getMoodEntries();
  const today = new Date().toISOString().split('T')[0];
  return entries.find(entry => entry.date === today) || null;
};

// Episode Management
export const getEpisodes = (): Episode[] => {
  const stored = localStorage.getItem(EPISODES_STORAGE_KEY);
  return stored ? JSON.parse(stored) : [
    {
      id: 'default',
      name: 'Daily Reflections',
      startDate: new Date().toISOString().split('T')[0],
      theme: 'general',
      entryCount: 0
    }
  ];
};

export const getCurrentEpisode = (): Episode => {
  const episodes = getEpisodes();
  return episodes.find(ep => !ep.endDate) || episodes[0];
};

export const createNewEpisode = (name: string, theme: string = 'general'): Episode => {
  const episodes = getEpisodes();
  
  // End current episode
  const currentEpisode = getCurrentEpisode();
  if (currentEpisode && !currentEpisode.endDate) {
    currentEpisode.endDate = new Date().toISOString().split('T')[0];
  }
  
  const newEpisode: Episode = {
    id: Date.now().toString(),
    name,
    startDate: new Date().toISOString().split('T')[0],
    theme,
    entryCount: 0
  };
  
  const updatedEpisodes = [newEpisode, ...episodes];
  localStorage.setItem(EPISODES_STORAGE_KEY, JSON.stringify(updatedEpisodes));
  
  return newEpisode;
};

const updateEpisodeCount = (episodeName: string): void => {
  const episodes = getEpisodes();
  const episode = episodes.find(ep => ep.name === episodeName);
  if (episode) {
    episode.entryCount = getEntriesForEpisode(episodeName).length;
    localStorage.setItem(EPISODES_STORAGE_KEY, JSON.stringify(episodes));
  }
};

// Therapy Exercise Management
export const saveTherapyExercise = (exerciseId: string, title: string, type: string, duration: number, notes?: string): TherapyExercise => {
  const exercises = getTherapyExercises();
  const now = new Date();
  
  const newExercise: TherapyExercise = {
    id: Date.now().toString(),
    exerciseId,
    title,
    type,
    duration,
    completedAt: now.toISOString().split('T')[0],
    timestamp: Date.now(),
    notes
  };
  
  const updatedExercises = [newExercise, ...exercises].slice(0, 50); // Keep last 50 exercises
  localStorage.setItem(THERAPY_EXERCISES_KEY, JSON.stringify(updatedExercises));
  
  return newExercise;
};

export const getTherapyExercises = (): TherapyExercise[] => {
  const stored = localStorage.getItem(THERAPY_EXERCISES_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const getRecentTherapyExercises = (limit: number = 3): TherapyExercise[] => {
  return getTherapyExercises().slice(0, limit);
};

export const getTodaysTherapyExercises = (): TherapyExercise[] => {
  const exercises = getTherapyExercises();
  const today = new Date().toISOString().split('T')[0];
  return exercises.filter(exercise => exercise.completedAt === today);
};

export const hasCompletedExerciseToday = (exerciseId: string): boolean => {
  const todaysExercises = getTodaysTherapyExercises();
  return todaysExercises.some(exercise => exercise.exerciseId === exerciseId);
};

export const getTherapyStreak = (): number => {
  const exercises = getTherapyExercises();
  if (exercises.length === 0) return 0;
  
  const today = new Date();
  let streak = 0;
  let currentDate = new Date(today);
  
  for (let i = 0; i < 30; i++) { // Check last 30 days
    const dateStr = currentDate.toISOString().split('T')[0];
    const hasExercise = exercises.some(exercise => exercise.completedAt === dateStr);
    
    if (hasExercise) {
      streak++;
    } else if (streak > 0) {
      break; // Streak is broken
    }
    
    currentDate.setDate(currentDate.getDate() - 1);
  }
  
  return streak;
};

// Analytics and Insights
export const getJournalStats = () => {
  const entries = getJournalEntries();
  const oneWeekAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
  const weeklyEntries = entries.filter(entry => entry.timestamp >= oneWeekAgo);
  
  return {
    totalEntries: entries.length,
    weeklyEntries: weeklyEntries.length,
    currentStreak: calculateJournalStreak(),
    averageWeeklyMood: calculateAverageWeeklyMood()
  };
};

export const calculateJournalStreak = (): number => {
  const entries = getJournalEntries();
  if (entries.length === 0) return 0;
  
  const today = new Date();
  let streak = 0;
  let currentDate = new Date(today);
  
  for (let i = 0; i < 30; i++) { // Check last 30 days
    const dateStr = currentDate.toISOString().split('T')[0];
    const hasEntry = entries.some(entry => entry.date === dateStr);
    
    if (hasEntry) {
      streak++;
    } else if (streak > 0) {
      break; // Streak is broken
    }
    
    currentDate.setDate(currentDate.getDate() - 1);
  }
  
  return streak;
};

export const calculateAverageWeeklyMood = (): number => {
  const weeklyMoods = getWeeklyMoodData();
  if (weeklyMoods.length === 0) return 7.0;
  
  const sum = weeklyMoods.reduce((acc, entry) => acc + entry.mood, 0);
  return Number((sum / weeklyMoods.length).toFixed(1));
};

// Auto-suggestions based on content
export const suggestTags = (text: string): string[] => {
  const tagSuggestions = [
    { keywords: ['work', 'job', 'office', 'meeting', 'boss', 'colleague'], tag: 'work' },
    { keywords: ['anxious', 'anxiety', 'worried', 'stress', 'panic'], tag: 'anxiety' },
    { keywords: ['grateful', 'thankful', 'blessed', 'appreciate'], tag: 'gratitude' },
    { keywords: ['family', 'mom', 'dad', 'sister', 'brother', 'parent'], tag: 'family' },
    { keywords: ['friend', 'friends', 'social', 'party', 'hangout'], tag: 'social' },
    { keywords: ['exercise', 'gym', 'run', 'workout', 'fitness'], tag: 'fitness' },
    { keywords: ['tired', 'exhausted', 'sleep', 'rest', 'fatigue'], tag: 'rest' },
    { keywords: ['love', 'relationship', 'partner', 'dating'], tag: 'relationships' },
    { keywords: ['school', 'study', 'exam', 'homework', 'learning'], tag: 'education' },
    { keywords: ['creative', 'art', 'music', 'writing', 'draw'], tag: 'creativity' }
  ];

  const lowerText = text.toLowerCase();
  return tagSuggestions
    .filter(suggestion => 
      suggestion.keywords.some(keyword => lowerText.includes(keyword))
    )
    .map(suggestion => suggestion.tag)
    .slice(0, 3); // Limit to 3 suggestions
};

export const suggestEpisodeTheme = (tags: string[]): string => {
  const themeMapping: Record<string, string[]> = {
    'work-stress': ['work', 'anxiety', 'stress'],
    'personal-growth': ['gratitude', 'creativity', 'fitness'],
    'relationships': ['family', 'social', 'relationships'],
    'academic': ['education', 'stress', 'rest'],
    'wellness': ['fitness', 'rest', 'gratitude']
  };
  
  for (const [theme, themeTags] of Object.entries(themeMapping)) {
    if (themeTags.some(tag => tags.includes(tag))) {
      return theme;
    }
  }
  
  return 'general';
};