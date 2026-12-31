import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { SERVICE_NAV_ITEMS } from '@/config/navigation.config';
import { useCreateConsultation } from '@/features/consultations/useConsultations';

const consultationSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone number.')
    .max(20, 'Phone number is too long.'),
  topic: z.string().trim().min(2, 'Please select a consultation topic.'),
  date: z.string().trim().min(1, 'Please select a preferred date.'),
  time: z.string().trim().min(1, 'Please select a preferred time.'),
  message: z.string().trim().max(2000, 'Message must be under 2,000 characters.').optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: 'Please confirm privacy consent to proceed.',
  }),
});

const TIME_SLOTS = [
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
  '05:00 PM',
];

export function ConsultationForm({ preselectedServiceSlug = '' }) {
  const mutation = useCreateConsultation();

  const matchedService = SERVICE_NAV_ITEMS.find((s) => s.slug === preselectedServiceSlug);
  const defaultTopic = matchedService ? matchedService.title : 'General Financial Consultation';

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      topic: defaultTopic,
      date: '',
      time: '11:00 AM',
      message: '',
      consent: false,
    },
  });

  useEffect(() => {
    if (matchedService) {
      setValue('topic', matchedService.title);
    }
  }, [matchedService, setValue]);

  const onSubmit = async (values) => {
    // Only send fields accepted by backend CreateConsultationDto
    const payload = {
      name: values.name,
      email: values.email,
      phone: values.phone,
      topic: values.topic,
      date: values.date,
      time: values.time,
      message: values.message || '',
    };

    try {
      await mutation.mutateAsync(payload);
      toast.success('Consultation request submitted successfully.');
      reset({
        name: '',
        email: '',
        phone: '',
        topic: defaultTopic,
        date: '',
        time: '11:00 AM',
        message: '',
        consent: false,
      });
    } catch (err) {
      toast.error(err?.message || 'Unable to submit request. Please try again.');
    }
  };

  if (mutation.isSuccess) {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-[#1B9A3F]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="text-xl font-bold text-[#0E2A5E]">Request Received</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#3D5080]">
          Thank you for reaching out. Your consultation request has been recorded by our server. Our
          team will review your preferred date and time and follow up using the contact details you
          provided.
        </p>
        <Button variant="secondary" size="sm" className="mt-6" onClick={() => mutation.reset()}>
          Submit Another Request
        </Button>
      </div>
    );
  }

  const inputClass =
    'mt-1.5 w-full min-h-[44px] rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#0E2A5E] placeholder:text-[#98A2B3] focus:border-[#0E2A5E] focus:outline-none focus:ring-2 focus:ring-[#0E2A5E]/15';

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="block text-sm font-medium text-[#0E2A5E]">
            Full Name <span className="text-[#DC2626]">*</span>
          </label>
          <input
            id="cf-name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            className={inputClass}
            aria-invalid={Boolean(errors.name)}
            {...register('name')}
          />
          {errors.name ? (
            <p className="mt-1 text-xs text-[#DC2626]" role="alert">{errors.name.message}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="cf-phone" className="block text-sm font-medium text-[#0E2A5E]">
            Phone Number <span className="text-[#DC2626]">*</span>
          </label>
          <input
            id="cf-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 XXXXX XXXXX"
            className={inputClass}
            aria-invalid={Boolean(errors.phone)}
            {...register('phone')}
          />
          {errors.phone ? (
            <p className="mt-1 text-xs text-[#DC2626]" role="alert">{errors.phone.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-email" className="block text-sm font-medium text-[#0E2A5E]">
            Email Address <span className="text-[#DC2626]">*</span>
          </label>
          <input
            id="cf-email"
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            className={inputClass}
            aria-invalid={Boolean(errors.email)}
            {...register('email')}
          />
          {errors.email ? (
            <p className="mt-1 text-xs text-[#DC2626]" role="alert">{errors.email.message}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="cf-topic" className="block text-sm font-medium text-[#0E2A5E]">
            Service / Topic <span className="text-[#DC2626]">*</span>
          </label>
          <select
            id="cf-topic"
            className={inputClass}
            aria-invalid={Boolean(errors.topic)}
            {...register('topic')}
          >
            <option value="General Financial Consultation">General Financial Consultation</option>
            {SERVICE_NAV_ITEMS.map((item) => (
              <option key={item.slug} value={item.title}>
                {item.title}
              </option>
            ))}
          </select>
          {errors.topic ? (
            <p className="mt-1 text-xs text-[#DC2626]" role="alert">{errors.topic.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-date" className="block text-sm font-medium text-[#0E2A5E]">
            Preferred Date <span className="text-[#DC2626]">*</span>
          </label>
          <input
            id="cf-date"
            type="date"
            className={inputClass}
            aria-invalid={Boolean(errors.date)}
            {...register('date')}
          />
          {errors.date ? (
            <p className="mt-1 text-xs text-[#DC2626]" role="alert">{errors.date.message}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="cf-time" className="block text-sm font-medium text-[#0E2A5E]">
            Preferred Time <span className="text-[#DC2626]">*</span>
          </label>
          <select
            id="cf-time"
            className={inputClass}
            aria-invalid={Boolean(errors.time)}
            {...register('time')}
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.time ? (
            <p className="mt-1 text-xs text-[#DC2626]" role="alert">{errors.time.message}</p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor="cf-message" className="block text-sm font-medium text-[#0E2A5E]">
          Brief Description of Requirement
        </label>
        <textarea
          id="cf-message"
          rows={4}
          placeholder="Share a brief overview of your query. Please do not enter PAN, Aadhaar, bank account numbers, or passwords."
          className={inputClass}
          aria-invalid={Boolean(errors.message)}
          {...register('message')}
        />
        {errors.message ? (
          <p className="mt-1 text-xs text-[#DC2626]" role="alert">{errors.message.message}</p>
        ) : null}
      </div>

      <div>
        <label className="flex items-start gap-2.5 text-sm text-[#3D5080] cursor-pointer">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-[#D0D5DD] accent-[#0E2A5E]"
            {...register('consent')}
          />
          <span>
            I acknowledge that submitting this form does not create a formal engagement and consent
            to my contact details being used solely to respond to this inquiry.
          </span>
        </label>
        {errors.consent ? (
          <p className="mt-1 text-xs text-[#DC2626]" role="alert">{errors.consent.message}</p>
        ) : null}
      </div>

      {mutation.isError ? (
        <div
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-[#DC2626]"
          role="alert"
        >
          {mutation.error?.message || 'Submission failed. Please try again.'}
        </div>
      ) : null}

      <Button
        type="submit"
        variant="primary"
        size="lg"
        isLoading={isSubmitting || mutation.isPending}
        className="w-full sm:w-auto"
      >
        Submit Consultation Request
      </Button>
    </form>
  );
}
