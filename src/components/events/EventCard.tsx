import { formatDate } from "../../utils/dateUtils";
import { MapPinIcon, CalendarIcon } from "lucide-react";
import type { EventData } from "../../types";

interface EventCardProps {
  event: EventData;
  onClick: (eventId: number) => void;
}

export function EventCard({ event, onClick }: EventCardProps) {
  return (
    <div
      className="flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] shadow-lg backdrop-blur-sm transition-all duration-300 hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-500/10 hover:scale-[1.02] hover:-translate-y-1"
      onClick={() => onClick(event.id)}
    >
      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-2 text-lg font-medium text-white">{event.name}</h3>

        <p className="mb-4 line-clamp-2 text-sm text-slate-400">
          {event.description}
        </p>

        <div className="mb-2 flex items-center text-sm text-slate-500">
          <CalendarIcon className="mr-2 h-4 w-4 text-violet-400" />
          <p>{formatDate(event.date)}</p>
        </div>

        <div className="flex items-center text-sm text-slate-500">
          <MapPinIcon className="mr-2 h-4 w-4 text-violet-400" />
          <p>{event.location}</p>
        </div>
      </div>
    </div>
  );
}