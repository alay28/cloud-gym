export interface Session {
  id: string;
  title: string;
  trainerName?: string;
  startTime: string;
  endTime: string;
  capacity: number;
  availableSlots: number;
}