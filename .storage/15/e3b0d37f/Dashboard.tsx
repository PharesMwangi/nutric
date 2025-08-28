import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Heart, 
  MessageCircle, 
  Crown, 
  TrendingUp, 
  Calendar,
  Clock,
  Users,
  Target,
  ChefHat,
  AlertCircle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import MealPlanCard from '../components/MealPlanCard';
import PaymentModal from '../components/PaymentModal';

export default function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [dailyMessages, setDailyMessages] = useState(3); // Simulate remaining free messages

  useEffect(() => {
    if (!user) {
      navigate('/auth');
    }
  }, [user, navigate]);

  if (!user) return null;

  const hasHealthProfile = user.age && user.healthConditions && user.healthConditions.length > 0;

  const mockMealPlans = [
    {
      id: '1',
      title: 'Diabetic-Friendly Breakfast',
      description: 'Low-carb oatmeal with berries and nuts',
      calories: 320,
      prepTime: '15 min',
      difficulty: 'Easy',
      ingredients: ['Oats', 'Blueberries', 'Almonds', 'Cinnamon'],
      healthBenefits: ['Blood sugar control', 'High fiber', 'Heart healthy']
    },
    {
      id: '2',
      title: 'Heart-Healthy Lunch',
      description: 'Grilled salmon with quinoa and vegetables',
      calories: 450,
      prepTime: '25 min',
      difficulty: 'Medium',
      ingredients: ['Salmon', 'Quinoa', 'Broccoli', 'Olive oil'],
      healthBenefits: ['Omega-3 fatty acids', 'Lean protein', 'Anti-inflammatory']
    },
    {
      id: '3',
      title: 'Low-Sodium Dinner',
      description: 'Herb-crusted chicken with roasted vegetables',
      calories: 380,
      prepTime: '30 min',
      difficulty: 'Medium',
      ingredients: ['Chicken breast', 'Sweet potato', 'Herbs', 'Carrots'],
      healthBenefits: ['Low sodium', 'High protein', 'Rich in vitamins']
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Welcome back, {user.name}! 👋
              </h1>
              <p className="text-gray-600 mt-1">
                Here's your personalized nutrition dashboard
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              {user.isPremium ? (
                <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white">
                  <Crown className="h-4 w-4 mr-1" />
                  Premium Member
                </Badge>
              ) : (
                <Button 
                  onClick={() => setShowPaymentModal(true)}
                  className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700"
                >
                  <Crown className="h-4 w-4 mr-2" />
                  Upgrade to Premium
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Profile Setup Alert */}
        {!hasHealthProfile && (
          <Card className="mb-6 border-orange-200 bg-orange-50">
            <CardContent className="flex items-center gap-4 p-4">
              <AlertCircle className="h-8 w-8 text-orange-600 flex-shrink-0" />
              <div className="flex-1">
                <h3 className="font-semibold text-orange-900">Complete Your Health Profile</h3>
                <p className="text-orange-700 text-sm">
                  Set up your health profile to get personalized meal recommendations
                </p>
              </div>
              <Button 
                onClick={() => navigate('/profile')}
                variant="outline"
                className="border-orange-300 text-orange-700 hover:bg-orange-100"
              >
                Complete Profile
              </Button>
            </CardContent>
          </Card>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats Cards */}
            <div className="grid md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">AI Messages Today</p>
                      <p className="text-2xl font-bold">
                        {user.isPremium ? '∞' : `${dailyMessages}/5`}
                      </p>
                    </div>
                    <MessageCircle className="h-8 w-8 text-blue-600" />
                  </div>
                  {!user.isPremium && (
                    <Progress value={(dailyMessages / 5) * 100} className="mt-2" />
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Meal Plans</p>
                      <p className="text-2xl font-bold">12</p>
                    </div>
                    <ChefHat className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Health Score</p>
                      <p className="text-2xl font-bold">85%</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recommended Meal Plans */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ChefHat className="h-5 w-5" />
                  Recommended Meal Plans
                </CardTitle>
                <CardDescription>
                  Personalized meals based on your health profile
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {mockMealPlans.map((meal) => (
                    <MealPlanCard key={meal.id} meal={meal} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  onClick={() => navigate('/chat')}
                  className="w-full justify-start"
                  variant="outline"
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Chat with AI Nutritionist
                </Button>
                
                <Button 
                  onClick={() => navigate('/profile')}
                  className="w-full justify-start"
                  variant="outline"
                >
                  <Heart className="h-4 w-4 mr-2" />
                  Update Health Profile
                </Button>
                
                <Button 
                  className="w-full justify-start"
                  variant="outline"
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  View Meal Calendar
                </Button>
              </CardContent>
            </Card>

            {/* Health Summary */}
            {hasHealthProfile && (
              <Card>
                <CardHeader>
                  <CardTitle>Health Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Age</span>
                      <span className="font-medium">{user.age} years</span>
                    </div>
                    
                    {user.weight && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Weight</span>
                        <span className="font-medium">{user.weight} kg</span>
                      </div>
                    )}
                    
                    {user.location && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Location</span>
                        <span className="font-medium">{user.location}</span>
                      </div>
                    )}
                  </div>

                  {user.healthConditions && user.healthConditions.length > 0 && (
                    <div>
                      <p className="text-sm text-gray-600 mb-2">Health Conditions</p>
                      <div className="flex flex-wrap gap-1">
                        {user.healthConditions.slice(0, 3).map((condition) => (
                          <Badge key={condition} variant="secondary" className="text-xs">
                            {condition}
                          </Badge>
                        ))}
                        {user.healthConditions.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{user.healthConditions.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Today's Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Today's Health Tip
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-900 font-medium">
                      💧 Stay Hydrated
                    </p>
                    <p className="text-xs text-blue-700 mt-1">
                      Drink at least 8 glasses of water today to support your kidney health.
                    </p>
                  </div>
                  
                  <div className="p-3 bg-green-50 rounded-lg">
                    <p className="text-sm text-green-900 font-medium">
                      🥬 Eat Your Greens
                    </p>
                    <p className="text-xs text-green-700 mt-1">
                      Include leafy vegetables in your meals for better blood pressure control.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal 
        isOpen={showPaymentModal} 
        onClose={() => setShowPaymentModal(false)} 
      />
    </div>
  );
}