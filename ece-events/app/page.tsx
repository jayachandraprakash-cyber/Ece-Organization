import EventCard from "@/components/EventCard";
import eventsData from "@/data/events.json";
import { Event } from "@/types";

export default function Home() {
  const events: Event[] = eventsData;

  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyber-cyan/10 via-black to-black"></div>
      
      <div className="relative">
        <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-cyber-cyan/5 via-transparent to-black"></div>
          <div className="absolute inset-0">
            <div className="absolute top-20 left-20 w-64 h-64 bg-cyber-cyan/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyber-purple/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          </div>
          
          <div className="relative z-10 text-center px-4">
            <h1 className="text-5xl md:text-7xl font-bold font-orbitron mb-6">
              <span className="text-white">COMPETITIONS</span>
            </h1>
            <div className="h-1 w-64 mx-auto bg-gradient-to-r from-transparent via-cyber-cyan to-transparent"></div>
            <p className="mt-6 text-xl text-gray-400 font-rajdhani max-w-2xl mx-auto">
              Department of Electronics and Communication Engineering
            </p>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
        </section>

        <section className="relative px-4 py-16 max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-orbitron text-center mb-4">
              <span className="text-cyber-cyan">UPCOMING</span> <span className="text-white">EVENTS</span>
            </h2>
            <div className="h-1 w-32 mx-auto bg-gradient-to-r from-cyber-cyan to-cyber-purple"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </section>

        <section className="relative px-4 py-16 bg-gradient-to-b from-transparent to-cyber-cyan/5">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold font-orbitron mb-6 text-white">
              JOIN THE <span className="text-cyber-cyan">INNOVATION</span>
            </h2>
            <p className="text-gray-400 font-rajdhani text-lg mb-8">
              Register now for exciting competitions, workshops, and technical events. 
              Showcase your skills, learn from experts, and win amazing prizes!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-black/50 backdrop-blur-sm border border-cyber-cyan/30 rounded-lg p-6 min-w-[200px]">
                <p className="text-4xl font-bold text-cyber-cyan font-orbitron">{events.length}+</p>
                <p className="text-gray-400 font-rajdhani mt-2">Events</p>
              </div>
              <div className="bg-black/50 backdrop-blur-sm border border-cyber-purple/30 rounded-lg p-6 min-w-[200px]">
                <p className="text-4xl font-bold text-cyber-purple font-orbitron">₹1.5L+</p>
                <p className="text-gray-400 font-rajdhani mt-2">Prize Pool</p>
              </div>
              <div className="bg-black/50 backdrop-blur-sm border border-cyber-pink/30 rounded-lg p-6 min-w-[200px]">
                <p className="text-4xl font-bold text-cyber-pink font-orbitron">500+</p>
                <p className="text-gray-400 font-rajdhani mt-2">Participants</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
