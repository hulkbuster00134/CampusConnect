import { Component } from '@angular/core';

@Component({
  selector: 'app-events',
  standalone: true,
  templateUrl: './events.html',
  styleUrl: './events.css'
})
export class Events {
  events = [
    { title: 'Annual Tech Fest', category: 'Technology', date: '15 January 2027', venue: 'Main Auditorium', description: 'Coding, technology demonstrations and student projects.' },
    { title: 'Arts and Culture Day', category: 'Culture', date: '22 January 2027', venue: 'College Open Ground', description: 'Music, dance, art and cultural performances.' },
    { title: 'Sports Meet', category: 'Sports', date: '5 February 2027', venue: 'College Stadium', description: 'A friendly competition across different sports.' },
    { title: 'Photography Walk', category: 'Creative', date: '12 February 2027', venue: 'College Campus', description: 'Explore photography with other students.' },
    { title: 'Career Guidance Session', category: 'Career', date: '20 February 2027', venue: 'Seminar Hall', description: 'Learn about careers, interviews and professional skills.' },
    { title: 'Coding Workshop', category: 'Technology', date: '28 February 2027', venue: 'Computer Lab', description: 'Practise programming fundamentals with fellow learners.' }
  ];
}
