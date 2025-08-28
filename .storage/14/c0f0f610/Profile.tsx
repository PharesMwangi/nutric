import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { User, MapPin, Weight, Calendar, Heart, Save, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import { toast } from 'sonner';

export default function Profile() {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const [profile, setProfile] = useState({
    age: user?.age || '',
    weight: user?.weight || '',
    height: user?.height || '',
    location: user?.location || '',
    healthConditions: user?.healthConditions || [],
    dietaryRestrictions: '',
    familySize: '',
    budget: '',
    goals: ''
  });

  const healthConditions = [
    'Diabetes Type 1',
    'Diabetes Type 2',
    'Hypertension',
    'Heart Disease',
    'Kidney Disease',
    'High Cholesterol',
    'Obesity',
    'Malnutrition',
    'Food Allergies',
    'Celiac Disease',
    'None - General Wellness'
  ];

  const locations = [
    'Nairobi, Kenya',
    'Lagos, Nigeria',
    'Cairo, Egypt',
    'Johannesburg, South Africa',
    'Accra, Ghana',
    'Dar es Salaam, Tanzania',
    'Kampala, Uganda',
    'Addis Ababa, Ethiopia',
    'Other'
  ];

  useEffect(() => {
    if (!user) {
      navigate('/auth');
    }
  }, [user, navigate]);

  const handleConditionChange = (condition: string, checked: boolean) => {
    if (checked) {
      setProfile(prev => ({
        ...prev,
        healthConditions: [...prev.healthConditions, condition]
      }));
    } else {
      setProfile(prev => ({
        ...prev,
        healthConditions: prev.healthConditions.filter(c => c !== condition)
      }));
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      updateUser({
        age: Number(profile.age),
        weight: Number(profile.weight),
        height: Number(profile.height),
        location: profile.location,
        healthConditions: profile.healthConditions
      });

      toast.success('Profile updated successfully!');
      setIsLoading(false);
      navigate('/dashboard');
    }, 1000);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Health Profile Setup</h1>
          <p className="text-gray-600">Help us personalize your nutrition recommendations</p>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Basic Information
              </CardTitle>
              <CardDescription>
                Tell us about yourself to get personalized recommendations
              </CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="age"
                    type="number"
                    placeholder="Enter your age"
                    className="pl-10"
                    value={profile.age}
                    onChange={(e) => setProfile({ ...profile, age: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <div className="relative">
                  <Weight className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="weight"
                    type="number"
                    placeholder="Enter your weight"
                    className="pl-10"
                    value={profile.weight}
                    onChange={(e) => setProfile({ ...profile, weight: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="height">Height (cm)</Label>
                <Input
                  id="height"
                  type="number"
                  placeholder="Enter your height"
                  value={profile.height}
                  onChange={(e) => setProfile({ ...profile, height: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Select 
                    value={profile.location} 
                    onValueChange={(value) => setProfile({ ...profile, location: value })}
                  >
                    <SelectTrigger className="pl-10">
                      <SelectValue placeholder="Select your location" />
                    </SelectTrigger>
                    <SelectContent>
                      {locations.map((location) => (
                        <SelectItem key={location} value={location}>
                          {location}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Health Conditions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5" />
                Health Conditions
              </CardTitle>
              <CardDescription>
                Select any health conditions that apply to you or your family
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {healthConditions.map((condition) => (
                  <div key={condition} className="flex items-center space-x-2">
                    <Checkbox
                      id={condition}
                      checked={profile.healthConditions.includes(condition)}
                      onCheckedChange={(checked) => 
                        handleConditionChange(condition, checked as boolean)
                      }
                    />
                    <Label htmlFor={condition} className="text-sm font-normal">
                      {condition}
                    </Label>
                  </div>
                ))}
              </div>

              {profile.healthConditions.length > 0 && (
                <div className="mt-4">
                  <Label className="text-sm font-medium">Selected Conditions:</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {profile.healthConditions.map((condition) => (
                      <Badge key={condition} variant="secondary">
                        {condition}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card>
            <CardHeader>
              <CardTitle>Additional Information</CardTitle>
              <CardDescription>
                Help us provide better recommendations (optional)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="familySize">Family Size</Label>
                  <Select 
                    value={profile.familySize} 
                    onValueChange={(value) => setProfile({ ...profile, familySize: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select family size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Just me</SelectItem>
                      <SelectItem value="2">2 people</SelectItem>
                      <SelectItem value="3-4">3-4 people</SelectItem>
                      <SelectItem value="5+">5+ people</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="budget">Weekly Food Budget</Label>
                  <Select 
                    value={profile.budget} 
                    onValueChange={(value) => setProfile({ ...profile, budget: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select budget range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">$20-50</SelectItem>
                      <SelectItem value="medium">$50-100</SelectItem>
                      <SelectItem value="high">$100+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dietary">Dietary Restrictions or Allergies</Label>
                <Textarea
                  id="dietary"
                  placeholder="e.g., Vegetarian, Gluten-free, Nut allergies..."
                  value={profile.dietaryRestrictions}
                  onChange={(e) => setProfile({ ...profile, dietaryRestrictions: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="goals">Health Goals</Label>
                <Textarea
                  id="goals"
                  placeholder="What are your main health and nutrition goals?"
                  value={profile.goals}
                  onChange={(e) => setProfile({ ...profile, goals: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-center">
            <Button 
              type="submit" 
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 px-8"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Save className="mr-2 h-4 w-4 animate-spin" />
                  Saving Profile...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Profile & Continue
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}