
'use client';

import type { ChangeEvent} from 'react';
import { useState, useEffect } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { cn } from "@/lib/utils";
import { format, parseISO } from "date-fns";
import { CalendarIcon, AlertTriangle } from 'lucide-react';
import Image from 'next/image';
import type { DiaryEntry } from '@/lib/plantData';

const activityTypes = ['Watering', 'Fertilizing', 'Pruning', 'Repotting', 'Pest Control', 'Observation', 'New Plant'] as const;

const diaryEntrySchema = z.object({
  plantName: z.string().min(1, 'Plant name is required'),
  date: z.date({ required_error: "Date is required." }),
  activity: z.enum(activityTypes, { required_error: "Activity type is required." }),
  notes: z.string().min(1, 'Notes are required'),
  imageUrl: z.string().optional(),
  dataAiHint: z.string().optional(),
  nextWateringDate: z.date().optional(),
});

type DiaryEntryFormData = z.infer<typeof diaryEntrySchema>;

interface PlantDiaryFormProps {
  onSubmit: (data: Omit<DiaryEntry, 'id'>) => void;
  initialData?: Partial<Omit<DiaryEntry, 'date' | 'nextWateringDate'> & { date?: string | Date, nextWateringDate?: string | Date }>;
}

export default function PlantDiaryForm({ onSubmit, initialData }: PlantDiaryFormProps) {
  const [photoPreview, setPhotoPreview] = useState<string | null>(initialData?.imageUrl || null);
  const [photoDataUri, setPhotoDataUri] = useState<string | null>(initialData?.imageUrl || null);
  const [formError, setFormError] = useState<string | null>(null);

  const form = useForm<DiaryEntryFormData>({
    resolver: zodResolver(diaryEntrySchema),
    defaultValues: {
      plantName: initialData?.plantName || '',
      date: initialData?.date ? (typeof initialData.date === 'string' ? parseISO(initialData.date) : initialData.date) : new Date(),
      activity: initialData?.activity || 'Observation',
      notes: initialData?.notes || '',
      imageUrl: initialData?.imageUrl,
      dataAiHint: initialData?.dataAiHint,
      nextWateringDate: initialData?.nextWateringDate ? (typeof initialData.nextWateringDate === 'string' ? parseISO(initialData.nextWateringDate) : initialData.nextWateringDate) : undefined,
    },
  });

  const { watch, setValue } = form;
  const activityWatched = watch("activity");

  useEffect(() => {
    if (activityWatched !== 'Watering') {
      setValue('nextWateringDate', undefined, { shouldValidate: false }); // No need to validate if clearing
    }
  }, [activityWatched, setValue]);

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result as string;
        setPhotoPreview(dataUrl);
        setPhotoDataUri(dataUrl);
        form.setValue('imageUrl', dataUrl); 
      };
      reader.readAsDataURL(file);
    } else {
      setPhotoPreview(null);
      setPhotoDataUri(null);
      form.setValue('imageUrl', undefined);
    }
  };

  const processSubmit: SubmitHandler<DiaryEntryFormData> = (data) => {
     setFormError(null);
    try {
        const submissionData: Omit<DiaryEntry, 'id'> = {
        ...data,
        date: format(data.date, "yyyy-MM-dd"),
        imageUrl: photoDataUri || undefined,
        nextWateringDate: data.nextWateringDate ? format(data.nextWateringDate, "yyyy-MM-dd") : undefined,
      };
      onSubmit(submissionData);
      form.reset({
        plantName: '',
        date: new Date(),
        activity: 'Observation',
        notes: '',
        imageUrl: undefined,
        dataAiHint: undefined,
        nextWateringDate: undefined,
      });
      setPhotoPreview(null);
      setPhotoDataUri(null);
    } catch (error) {
      console.error("Submission error:", error);
      setFormError("Failed to save entry. Please try again.");
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(processSubmit)} className="space-y-4 py-4">
        {formError && (
            <div className="p-3 rounded-md bg-destructive/10 text-destructive border border-destructive/30 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5"/>
                <p className="text-sm">{formError}</p>
            </div>
        )}
        <FormField
          control={form.control}
          name="plantName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Plant Name</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Monstera Deliciosa" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="date"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Date of Activity</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full pl-3 text-left font-normal",
                        !field.value && "text-muted-foreground"
                      )}
                    >
                      {field.value ? (
                        format(field.value, "PPP")
                      ) : (
                        <span>Pick a date</span>
                      )}
                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={field.onChange}
                    disabled={(date) =>
                      date > new Date() || date < new Date("1900-01-01")
                    }
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="activity"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Activity</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select an activity" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {activityTypes.map(type => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        
        {activityWatched === 'Watering' && (
          <FormField
            control={form.control}
            name="nextWateringDate"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Next Watering Reminder (Optional)</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-full pl-3 text-left font-normal",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        {field.value ? (
                          format(field.value, "PPP")
                        ) : (
                          <span>Pick a date for next watering</span>
                        )}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                      disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() -1))} // Can't select past dates
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Notes</FormLabel>
              <FormControl>
                <Textarea placeholder="e.g., Watered thoroughly, noticed new leaf growth." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormItem>
          <FormLabel>Photo (Optional)</FormLabel>
          <FormControl>
            <Input type="file" accept="image/*" onChange={handlePhotoChange} className="file:text-primary file:font-semibold"/>
          </FormControl>
          {photoPreview && (
              <div className="mt-2 relative w-full h-40 border rounded-md overflow-hidden">
                <Image src={photoPreview} alt="Plant preview" layout="fill" objectFit="contain" data-ai-hint={form.getValues('dataAiHint') || 'diary plant'} />
              </div>
            )}
          <FormMessage />
        </FormItem>

        <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? 'Saving...' : (initialData?.plantName ? 'Update Entry' : 'Add Entry')}
        </Button>
      </form>
    </Form>
  );
}
