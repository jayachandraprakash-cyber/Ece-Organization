"use client";

import Link from "next/link";
import { Event } from "@/types";

interface EventCardProps {
  event: Event;
}

export default function EventCard({ event }: EventCardProps) {
  return (
    <div className="group relative bg-gradient-to-br from-gray-900 to-black border-2 border-cyber-cyan/30 hover:border-cyber-cyan transition-all duration-300 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cyber-cyan/5 to-cyber-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      <div className="relative p-6 space-y-4">
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-cyan/10 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyber-purple/10 blur-3xl"></div>
        
        <div className="relative aspect-video bg-gradient-to-br from-cyber-cyan/20 to-cyber-purple/20 rounded-lg overflow-hidden border border-cyber-cyan/30">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-6xl opacity-30">🎯</div>
          </div>
          <div className="absolute top-2 right-2 bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full border border-cyber-cyan/50">
            <span className="text-cyber-cyan text-xs font-bold font-rajdhani">{event.category.toUpperCase()}</span>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-xl font-bold font-orbitron text-white group-hover:text-cyber-cyan transition-colors duration-300">
            {event.name}
          </h3>
          
          <p className="text-gray-400 text-sm font-rajdhani line-clamp-2">
            {event.description}
          </p>
        </div>

        <div className="space-y-2 text-sm font-rajdhani">
          <div className="flex items-center space-x-2 text-gray-300">
            <span className="text-cyber-cyan">📍</span>
            <span>{event.venue}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-300">
            <span className="text-cyber-cyan">📅</span>
            <span>{new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-300">
            <span className="text-cyber-cyan">⏰</span>
            <span>{event.time}</span>
          </div>
        </div>

        <div className="pt-4 border-t border-cyber-cyan/20">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs text-gray-500 font-rajdhani">Prize Pool:</p>
              <p className="text-lg font-bold text-cyber-purple font-orbitron">{event.prizePool}</p>
            </div>
          </div>

          <div className="flex space-x-3">
            <Link
              href={`/register/${event.id}`}
              className="flex-1 bg-cyber-purple hover:bg-cyber-purple/80 text-white py-2 px-4 rounded-md font-rajdhani font-bold text-center transition-all duration-300 border border-cyber-purple hover:shadow-lg hover:shadow-cyber-purple/50"
            >
              REGISTER
            </Link>
            <Link
              href={`/events/${event.id}`}
              className="flex-1 bg-transparent hover:bg-cyber-cyan/10 text-cyber-cyan py-2 px-4 rounded-md font-rajdhani font-bold text-center transition-all duration-300 border border-cyber-cyan hover:shadow-lg hover:shadow-cyber-cyan/50"
            >
              EXPLORE
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-pink transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-cyber-pink via-cyber-purple to-cyber-cyan transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
    </div>
  );
}
