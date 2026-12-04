import { RegistrationForm } from "@/components/events/registration-form";
import { Section } from "@/components/site/section";
import type { EventDetail } from "@/lib/data/events";

export function EventDetailBody({ event }: { event: EventDetail }) {
  const canRegister =
    event.tickets.length > 0 &&
    event.status === "registration_open" &&
    !event.isPast &&
    event.spotsRemaining !== 0;

  return (
    <Section tone="ivory" spacing="tight">
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <article className="max-w-3xl">
              <h2 className="font-display text-display-sm text-purple-deep">About this gathering</h2>
              <div className="mt-6 space-y-4 whitespace-pre-line text-[0.9375rem] leading-relaxed text-stone-strong">{event.description}</div>

              {event.program.length > 0 && (
                <section className="mt-12" aria-labelledby="program-heading">
                  <h2 id="program-heading" className="font-display text-2xl text-purple-deep">
                    Program
                  </h2>
                  <ol className="mt-6 space-y-0 border-t border-line">
                    {event.program.map((item) => (
                      <li key={`${item.time}-${item.title}`} className="grid gap-2 border-b border-line py-5 sm:grid-cols-[7.5rem_1fr]">
                        <p className="font-caps text-xs tracking-[0.14em] text-gold-deep uppercase">{item.time}</p>
                        <div>
                          <p className="font-medium text-ink">{item.title}</p>
                          {item.detail && <p className="mt-1 text-sm text-stone-strong">{item.detail}</p>}
                          {item.location && <p className="mt-1 text-sm text-stone">{item.location}</p>}
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>
              )}
            </article>
          </div>

          <aside id="register" className="lg:col-span-5">
            <div className="sticky top-28 space-y-6">
              {canRegister ? (
                <div className="border border-line bg-white p-6 sm:p-8">
                  <h2 className="font-display text-xl text-purple-deep">Register</h2>
                  <p className="mt-2 text-sm text-stone-strong">Select tickets and complete your registration on this site.</p>
                  <div className="mt-8">
                    <RegistrationForm event={event} />
                  </div>
                </div>
              ) : (
                <div className="border border-line bg-parchment p-6 text-sm text-stone-strong">
                  {event.isPast || event.status === "completed" ? (
                    <p>This event has concluded. Browse upcoming gatherings on the events page.</p>
                  ) : event.status === "sold_out" || event.spotsRemaining === 0 ? (
                    <p>Registration is at capacity for this event.</p>
                  ) : event.status !== "registration_open" ? (
                    <p>Registration is not currently open for this event.</p>
                  ) : (
                    <p>Registration details will be posted when available.</p>
                  )}
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </Section>
  );
}