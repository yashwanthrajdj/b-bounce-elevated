import { useForm } from "react-hook-form";
import { MessageCircle } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";
import { SALON, SERVICE_NAMES } from "@/lib/site-data";

type BookingForm = {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  message: string;
};

const field =
  "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-accent";

export function Booking() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
  } = useForm<BookingForm>({
    defaultValues: { service: SERVICE_NAMES[0] ?? "Hair Cut" },
  });

  const onSubmit = (data: BookingForm) => {
    const text = [
      `Hi B Bounce! I'd like to book an appointment.`,
      ``,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Service: ${data.service}`,
      `Preferred date: ${data.date}`,
      `Preferred time: ${data.time}`,
      data.message ? `Note: ${data.message}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(`https://wa.me/${SALON.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section id="book" className="bg-secondary/60 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Book Appointment"
          title="Reserve your"
          highlight="chair"
          subtitle="Fill in the details and we'll confirm your slot on WhatsApp within minutes."
        />

        <Reveal delay={0.1}>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="premium-card mt-12 grid gap-5 p-7 sm:grid-cols-2 sm:p-10"
          >
            <div>
              <label className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted-foreground">
                Name
              </label>
              <input
                className={field}
                placeholder="Your full name"
                {...register("name", { required: true })}
              />
              {errors.name && <p className="mt-1.5 text-xs text-destructive">Name is required</p>}
            </div>

            <div>
              <label className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted-foreground">
                Phone
              </label>
              <input
                className={field}
                inputMode="tel"
                placeholder="10-digit mobile number"
                {...register("phone", { required: true, pattern: /^[0-9+\s-]{10,15}$/ })}
              />
              {errors.phone && (
                <p className="mt-1.5 text-xs text-destructive">Enter a valid phone number</p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted-foreground">
                Service
              </label>
              <select className={field} {...register("service", { required: true })}>
                {SERVICE_NAMES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  Date
                </label>
                <input type="date" className={field} {...register("date", { required: true })} />
              </div>
              <div>
                <label className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  Time
                </label>
                <input type="time" className={field} {...register("time", { required: true })} />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted-foreground">
                Message
              </label>
              <textarea
                rows={4}
                className={`${field} resize-none`}
                placeholder="Anything we should know? (optional)"
                {...register("message")}
              />
            </div>

            <button
              type="submit"
              className="group relative overflow-hidden rounded-full bg-accent py-3.5 text-sm font-medium text-accent-foreground shadow-gold transition-transform duration-300 hover:-translate-y-0.5 sm:col-span-2"
            >
              <span className="relative z-10 inline-flex items-center gap-2">
                <MessageCircle className="h-4 w-4" />
                Book Appointment via WhatsApp
              </span>
              <span className="absolute inset-y-0 -left-1/3 w-1/3 bg-white/40 blur-md transition-transform duration-700 group-hover:translate-x-[420%]" />
            </button>

            {isSubmitSuccessful && (
              <p className="text-center text-xs text-muted-foreground sm:col-span-2">
                WhatsApp opened with your booking details — press send to confirm.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
