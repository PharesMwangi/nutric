import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Crown, Check, CreditCard, Smartphone, X } from 'lucide-react';
import { useAuth } from '../App';
import { toast } from 'sonner';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PaymentModal({ isOpen, onClose }: PaymentModalProps) {
  const { updateUser } = useAuth();
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<'mpesa' | 'card' | null>(null);

  const premiumFeatures = [
    'Unlimited AI chat messages',
    'Personalized meal plans',
    'Recipe recommendations with ingredients',
    'Localized food suggestions',
    'Family meal planning',
    'Nutrition tracking',
    'Priority customer support'
  ];

  const handlePayment = async (method: 'mpesa' | 'card') => {
    setSelectedMethod(method);
    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      // Mock successful payment
      updateUser({ isPremium: true });
      toast.success('Payment successful! Welcome to Premium!');
      setIsProcessing(false);
      onClose();
    }, 2000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2">
              <Crown className="h-5 w-5 text-yellow-600" />
              Upgrade to Premium
            </DialogTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          <DialogDescription>
            Unlock full access to your AI nutrition assistant
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Pricing */}
          <Card className="border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50">
            <CardHeader className="text-center pb-2">
              <CardTitle className="text-2xl">Premium Plan</CardTitle>
              <div className="text-3xl font-bold text-yellow-700">
                $5 <span className="text-lg font-normal text-gray-600">/ 5 days</span>
              </div>
              <CardDescription>Full access to AI nutrition assistant</CardDescription>
            </CardHeader>
          </Card>

          {/* Features */}
          <div>
            <h3 className="font-semibold mb-3">What's included:</h3>
            <div className="space-y-2">
              {premiumFeatures.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Payment Methods */}
          <div>
            <h3 className="font-semibold mb-3">Choose Payment Method:</h3>
            <div className="space-y-3">
              {/* MPesa */}
              <Button
                variant="outline"
                className="w-full justify-start h-auto p-4"
                onClick={() => handlePayment('mpesa')}
                disabled={isProcessing}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Smartphone className="h-5 w-5 text-green-600" />
                  </div>
                  <div className="text-left">
                    <div className="font-medium">MPesa</div>
                    <div className="text-sm text-gray-500">Pay with mobile money</div>
                  </div>
                  <Badge variant="secondary" className="ml-auto">Popular</Badge>
                </div>
              </Button>

              {/* Card */}
              <Button
                variant="outline"
                className="w-full justify-start h-auto p-4"
                onClick={() => handlePayment('card')}
                disabled={isProcessing}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <CreditCard className="h-5 w-5 text-blue-600" />
                  </div>
                  <div className="text-left">
                    <div className="font-medium">Credit/Debit Card</div>
                    <div className="text-sm text-gray-500">Visa, Mastercard accepted</div>
                  </div>
                </div>
              </Button>
            </div>
          </div>

          {/* Processing State */}
          {isProcessing && (
            <div className="text-center py-4">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-600 mx-auto mb-2"></div>
              <p className="text-sm text-gray-600">
                Processing payment via {selectedMethod === 'mpesa' ? 'MPesa' : 'Card'}...
              </p>
            </div>
          )}

          {/* Terms */}
          <div className="text-xs text-gray-500 text-center">
            By upgrading, you agree to our Terms of Service and Privacy Policy. 
            Subscription will auto-renew every 5 days.
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}