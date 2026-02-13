import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { AlertTriangle, Ban, Flag } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ReportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onReport: (reason: string, details: string) => void;
  onBlock: () => void;
}

const ReportDialog: React.FC<ReportDialogProps> = ({
  open,
  onOpenChange,
  onReport,
  onBlock,
}) => {
  const [selectedReason, setSelectedReason] = useState('');
  const [details, setDetails] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const reasons = [
    { id: 'inappropriate', label: 'Inappropriate Content', icon: AlertTriangle },
    { id: 'harassment', label: 'Harassment or Bullying', icon: Flag },
    { id: 'spam', label: 'Spam or Scam', icon: Flag },
    { id: 'nudity', label: 'Nudity or Sexual Content', icon: AlertTriangle },
    { id: 'violence', label: 'Violence or Threats', icon: AlertTriangle },
    { id: 'hate', label: 'Hate Speech', icon: Flag },
    { id: 'underage', label: 'Underage User', icon: AlertTriangle },
    { id: 'other', label: 'Other', icon: Flag },
  ];

  const handleSubmit = async () => {
    if (!selectedReason) {
      toast({
        title: "Reason Required",
        description: "Please select a reason for reporting",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    onReport(selectedReason, details);
    
    toast({
      title: "Report Submitted",
      description: "Thank you for helping keep our community safe. We'll review this report.",
    });

    // Reset form
    setSelectedReason('');
    setDetails('');
    setIsSubmitting(false);
    onOpenChange(false);
  };

  const handleBlock = () => {
    onBlock();
    toast({
      title: "User Blocked",
      description: "You won't be matched with this user again.",
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg glass-dark border-primary/30 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <Flag className="w-6 h-6 text-destructive" />
            Report User
          </DialogTitle>
          <DialogDescription className="text-base text-muted-foreground">
            Help us maintain a safe community by reporting inappropriate behavior
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Reason Selection */}
          <div className="space-y-3">
            <Label className="text-sm font-bold text-foreground">Select Reason *</Label>
            <RadioGroup value={selectedReason} onValueChange={setSelectedReason}>
              <div className="space-y-2">
                {reasons.map((reason) => {
                  const Icon = reason.icon;
                  return (
                    <div
                      key={reason.id}
                      className="flex items-center space-x-3 p-3 rounded-xl border-2 border-primary/20 hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer"
                    >
                      <RadioGroupItem value={reason.id} id={reason.id} />
                      <Label
                        htmlFor={reason.id}
                        className="flex-1 cursor-pointer font-medium flex items-center gap-2"
                      >
                        <Icon className="w-4 h-4 text-muted-foreground" />
                        {reason.label}
                      </Label>
                    </div>
                  );
                })}
              </div>
            </RadioGroup>
          </div>

          {/* Additional Details */}
          <div className="space-y-3">
            <Label htmlFor="details" className="text-sm font-bold text-foreground">
              Additional Details (Optional)
            </Label>
            <Textarea
              id="details"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Provide any additional information that might help us review this report..."
              className="min-h-[100px] rounded-xl bg-card/50 border-primary/30 focus:ring-2 focus:ring-primary/50"
              maxLength={500}
            />
            <p className="text-xs text-muted-foreground">
              {details.length}/500 characters
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 pt-2">
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting || !selectedReason}
              className="w-full font-bold text-base py-6 rounded-xl shadow-lg bg-destructive hover:bg-destructive/90"
            >
              <Flag className="w-5 h-5 mr-2" />
              {isSubmitting ? "Submitting..." : "Submit Report"}
            </Button>

            <Button
              onClick={handleBlock}
              variant="outline"
              className="w-full font-bold text-base py-6 rounded-xl border-2 border-primary/30 hover:bg-primary/10"
            >
              <Ban className="w-5 h-5 mr-2" />
              Block This User
            </Button>

            <Button
              onClick={() => onOpenChange(false)}
              variant="ghost"
              className="w-full font-medium"
            >
              Cancel
            </Button>
          </div>

          {/* Info Note */}
          <div className="bg-primary/10 border border-primary/30 rounded-xl p-4">
            <p className="text-xs text-muted-foreground leading-relaxed">
              <strong className="text-foreground">Note:</strong> All reports are reviewed by our moderation team. 
              False reports may result in account restrictions. Your report is anonymous and the user won't be notified.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ReportDialog;
