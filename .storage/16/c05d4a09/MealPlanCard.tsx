import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, Users, Flame, ChefHat, Heart } from 'lucide-react';

interface MealPlan {
  id: string;
  title: string;
  description: string;
  calories: number;
  prepTime: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  ingredients: string[];
  healthBenefits: string[];
}

interface MealPlanCardProps {
  meal: MealPlan;
}

export default function MealPlanCard({ meal }: MealPlanCardProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow duration-200">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg">{meal.title}</CardTitle>
            <CardDescription className="mt-1">{meal.description}</CardDescription>
          </div>
          <Badge className={getDifficultyColor(meal.difficulty)}>
            {meal.difficulty}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Meal Stats */}
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{meal.prepTime}</span>
          </div>
          <div className="flex items-center gap-1">
            <Flame className="h-4 w-4" />
            <span>{meal.calories} cal</span>
          </div>
          <div className="flex items-center gap-1">
            <ChefHat className="h-4 w-4" />
            <span>{meal.ingredients.length} ingredients</span>
          </div>
        </div>

        {/* Ingredients */}
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">Key Ingredients:</p>
          <div className="flex flex-wrap gap-1">
            {meal.ingredients.slice(0, 4).map((ingredient, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {ingredient}
              </Badge>
            ))}
            {meal.ingredients.length > 4 && (
              <Badge variant="outline" className="text-xs">
                +{meal.ingredients.length - 4} more
              </Badge>
            )}
          </div>
        </div>

        {/* Health Benefits */}
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-1">
            <Heart className="h-4 w-4 text-red-500" />
            Health Benefits:
          </p>
          <div className="flex flex-wrap gap-1">
            {meal.healthBenefits.map((benefit, index) => (
              <Badge key={index} variant="secondary" className="text-xs bg-green-100 text-green-800">
                {benefit}
              </Badge>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Button size="sm" className="flex-1">
            View Recipe
          </Button>
          <Button size="sm" variant="outline" className="flex-1">
            Add to Plan
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}