export interface Event {
  id: string;
  name: string;
  description: string;
  category: string;
  venue: string;
  date: string;
  time: string;
  prizePool: string;
  image: string;
  registrationOpen: boolean;
}

export interface Registration {
  id: string;
  eventId: string;
  eventName: string;
  studentName: string;
  email: string;
  phone: string;
  rollNumber: string;
  department: string;
  year: string;
  teamName?: string;
  teamMembers?: string;
  timestamp: string;
}
