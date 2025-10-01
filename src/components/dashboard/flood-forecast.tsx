'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { getFloodForecastAction } from '@/app/actions';
import { BrainCircuit, AlertTriangle, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';

const initialState = undefined;

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Generate Forecast
    </Button>
  );
}

export default function FloodForecast() {
  const [state, formAction] = useActionState(getFloodForecastAction, initialState);
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);


  useEffect(() => {
    if (state?.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error,
      });
    }
    if (state?.data) {
      toast({
        title: 'Forecast Generated',
        description: 'The 24-hour flood forecast is ready.',
      });
    }
  }, [state, toast]);

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      formRef.current?.reset();
    }
    setOpen(isOpen);
  };
  
  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button className="w-full justify-start">
          <BrainCircuit className="mr-2" /> AI Flood Forecast
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>AI-Powered Flood Forecast (Prototype)</DialogTitle>
          <DialogDescription>
            Enter a location to generate a 24-hour flood risk map using AI. This is an experimental feature.
          </DialogDescription>
        </DialogHeader>
        
        <form ref={formRef} action={formAction} className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="location" className="text-right">
              Location
            </Label>
            <Input id="location" name="location" placeholder="e.g., New Orleans, LA" className="col-span-3" required />
          </div>
          <DialogFooter>
            <SubmitButton />
          </DialogFooter>
        </form>

        {state?.data?.floodForecastMap && (
          <div className="mt-4">
            <h3 className="mb-2 font-semibold">Forecast Map</h3>
            <div className="rounded-lg border bg-muted p-2">
                <Image
                  src={state.data.floodForecastMap}
                  alt="AI Generated Flood Forecast Map"
                  width={800}
                  height={600}
                  className="w-full h-auto rounded-md"
                />
            </div>
            {state.data.warningMessage && (
                <Alert variant="destructive" className="mt-4">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>High Risk Warning</AlertTitle>
                    <AlertDescription>
                        {state.data.warningMessage}
                    </AlertDescription>
                </Alert>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
