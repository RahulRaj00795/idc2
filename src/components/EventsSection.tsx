import React from 'react';
import { DiasporaEvent } from '../types';
import { Calendar, MapPin, Plus, Users } from 'lucide-react';

interface EventsSectionProps {
  events: DiasporaEvent[];
  onSelectEvent?: (event: DiasporaEvent) => void;
  onOpenAdminToAdd?: () => void;
}

const FALLBACK_CONFERENCE_IMAGE =
  'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80';

export const EventsSection: React.FC<EventsSectionProps> = ({
  events,
  onSelectEvent,
  onOpenAdminToAdd
}) => {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-gray-200">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
            <Calendar className="w-3.5 h-3.5 text-orange-600" />
            <span>Global Gatherings</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Scheduled Diaspora Conferences &amp; Summits
          </h1>
          <p className="text-sm text-gray-600 mt-1 max-w-2xl">
            Upcoming community conclaves, hackathons, and networking gatherings worldwide.
          </p>
        </div>

        {onOpenAdminToAdd && (
          <div className="flex items-center">
            <button
              onClick={onOpenAdminToAdd}
              className="inline-flex items-center space-x-1.5 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-bold shadow-xs transition cursor-pointer whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Add Event via Admin</span>
            </button>
          </div>
        )}
      </div>

      {/* Scheduled Diaspora Global Conferences & Summits */}
      <section className="space-y-6">
        {events.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
            <Calendar className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <h2 className="text-base font-bold text-gray-900">No Upcoming Events Listed</h2>
            <p className="text-xs text-gray-500 mt-1">
              Check back soon for upcoming diaspora conferences and summits.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {events.map((event) => (
              <div
                key={event.id}
                onClick={() => onSelectEvent?.(event)}
                className={`group bg-white rounded-2xl border border-gray-200 hover:border-orange-400/80 shadow-xs hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300 overflow-hidden flex flex-col justify-between ${
                  onSelectEvent ? 'cursor-pointer' : ''
                }`}
              >
                <div className="relative h-52 w-full bg-slate-900 overflow-hidden">
                  <img
                    src={event.imageUrl}
                    alt={event.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = FALLBACK_CONFERENCE_IMAGE;
                    }}
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 bg-black/60 backdrop-blur-md text-white text-xs font-bold rounded-lg border border-white/20">
                      {event.category || 'Event'}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-500 mb-3">
                      <span className="flex items-center space-x-1 text-orange-600">
                        <Calendar className="w-4 h-4" />
                        <span>{event.date}</span>
                      </span>
                      <span className="flex items-center space-x-1 text-gray-600">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span>{event.location}</span>
                      </span>
                    </div>

                    <h2 className="text-xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
                      {event.title}
                    </h2>

                    <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                      {event.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-xs font-semibold text-gray-500 flex items-center space-x-1">
                      <Users className="w-3.5 h-3.5 text-gray-400" />
                      <span>Public Diaspora Gathering</span>
                    </span>

                    <span className="text-xs font-bold text-orange-600 group-hover:underline">
                      View Event Details
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
