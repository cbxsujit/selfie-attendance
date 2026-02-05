export interface AttendanceRecord {
  id: string;
  name: string;
  date: string;
  time: string;
  photoData: string;
  latitude?: number;
  longitude?: number;
  locationError?: string;
}
