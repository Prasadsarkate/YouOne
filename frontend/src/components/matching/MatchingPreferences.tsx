import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { X, Plus, Heart, Globe } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface MatchingPreferencesProps {
  onPreferencesSet: (interests: string[], language: string) => void;
  initialInterests?: string[];
  initialLanguage?: string;
}

const LANGUAGES = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Spanish' },
  { value: 'fr', label: 'French' },
  { value: 'de', label: 'German' },
  { value: 'it', label: 'Italian' },
  { value: 'pt', label: 'Portuguese' },
  { value: 'ru', label: 'Russian' },
  { value: 'zh', label: 'Chinese' },
  { value: 'ja', label: 'Japanese' },
  { value: 'ko', label: 'Korean' },
  { value: 'ar', label: 'Arabic' },
  { value: 'hi', label: 'Hindi' },
  { value: 'tr', label: 'Turkish' },
  { value: 'nl', label: 'Dutch' },
  { value: 'pl', label: 'Polish' },
  { value: 'other', label: 'Other' },
];

const POPULAR_INTERESTS = [
  'Gaming', 'Music', 'Movies', 'Sports', 'Travel', 'Food',
  'Art', 'Technology', 'Fitness', 'Reading', 'Photography', 'Cooking'
];

const MatchingPreferences: React.FC<MatchingPreferencesProps> = ({
  onPreferencesSet,
  initialInterests = [],
  initialLanguage = 'en',
}) => {
  const [interests, setInterests] = useState<string[]>(initialInterests);
  const [newInterest, setNewInterest] = useState('');
  const [language, setLanguage] = useState(initialLanguage);
  const { toast } = useToast();

  const handleAddInterest = () => {
    const trimmed = newInterest.trim();
    if (!trimmed) return;

    if (interests.includes(trimmed)) {
      toast({
        title: "Already Added",
        description: "This interest is already in your list",
        variant: "destructive",
      });
      return;
    }

    if (interests.length >= 10) {
      toast({
        title: "Maximum Reached",
        description: "You can add up to 10 interests",
        variant: "destructive",
      });
      return;
    }

    setInterests([...interests, trimmed]);
    setNewInterest('');
  };

  const handleRemoveInterest = (interest: string) => {
    setInterests(interests.filter(i => i !== interest));
  };

  const handleQuickAdd = (interest: string) => {
    if (interests.includes(interest)) {
      handleRemoveInterest(interest);
    } else if (interests.length < 10) {
      setInterests([...interests, interest]);
    }
  };

  const handleSave = () => {
    onPreferencesSet(interests, language);
    toast({
      title: "Preferences Saved! ✓",
      description: "We'll prioritize matching you with similar users",
    });
  };

  return (
    <Card className="glass-dark border-primary/30">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Heart className="w-5 h-5 text-primary" />
          Matching Preferences
        </CardTitle>
        <CardDescription>
          Help us find the perfect match for you
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Language Selection */}
        <div className="space-y-3">
          <Label className="flex items-center gap-2 text-sm font-bold">
            <Globe className="w-4 h-4 text-primary" />
            Preferred Language
          </Label>
          <Select value={language} onValueChange={setLanguage}>
            <SelectTrigger className="h-12 rounded-xl bg-card/50 border-primary/30">
              <SelectValue placeholder="Select your language" />
            </SelectTrigger>
            <SelectContent>
              {LANGUAGES.map((lang) => (
                <SelectItem key={lang.value} value={lang.value}>
                  {lang.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-xs text-muted-foreground">
            We'll prioritize matching you with {LANGUAGES.find(l => l.value === language)?.label} speakers
          </p>
        </div>

        {/* Interests */}
        <div className="space-y-3">
          <Label className="flex items-center gap-2 text-sm font-bold">
            <Heart className="w-4 h-4 text-primary" />
            Your Interests
          </Label>

          {/* Current Interests */}
          {interests.length > 0 && (
            <div className="flex flex-wrap gap-2 p-3 rounded-xl bg-card/30 border border-primary/20">
              {interests.map((interest) => (
                <Badge
                  key={interest}
                  className="px-3 py-2 rounded-xl bg-primary/20 text-primary border border-primary/30 hover:bg-primary/30 transition-colors"
                >
                  {interest}
                  <button
                    onClick={() => handleRemoveInterest(interest)}
                    className="ml-2 hover:text-destructive transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}

          {/* Add Interest Input */}
          <div className="flex gap-2">
            <Input
              value={newInterest}
              onChange={(e) => setNewInterest(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddInterest();
                }
              }}
              placeholder="Type an interest (e.g., Gaming, Music)..."
              className="h-12 rounded-xl bg-card/50 border-primary/30"
              maxLength={20}
              disabled={interests.length >= 10}
            />
            <Button
              onClick={handleAddInterest}
              disabled={!newInterest.trim() || interests.length >= 10}
              className="rounded-xl px-6 h-12"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          {/* Popular Interests */}
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground font-semibold">Popular Interests:</p>
            <div className="flex flex-wrap gap-2">
              {POPULAR_INTERESTS.map((interest) => {
                const isSelected = interests.includes(interest);
                return (
                  <Badge
                    key={interest}
                    onClick={() => handleQuickAdd(interest)}
                    className={`px-3 py-1.5 rounded-xl cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-card/50 text-muted-foreground border-primary/20 hover:bg-primary/10 hover:text-primary'
                    }`}
                  >
                    {interest}
                  </Badge>
                );
              })}
            </div>
          </div>

          <p className="text-xs text-muted-foreground">
            {interests.length}/10 interests • We'll match you with users who share similar interests
          </p>
        </div>

        {/* Save Button */}
        <Button
          onClick={handleSave}
          className="w-full h-12 text-base font-bold rounded-xl shadow-lg"
        >
          Save Preferences & Continue
        </Button>
      </CardContent>
    </Card>
  );
};

export default MatchingPreferences;
