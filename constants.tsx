
import { Course, Leadership, Company } from './types';

export const COURSES: Course[] = [
  {
    id: 'civil',
    name: 'Civil Engineering',
    description: 'Learn the art of building infrastructures, from bridges to skyscrapers with modern structural techniques.',
    duration: '3 Years (6 Semesters)',
    icon: '🏗️'
  },
  {
    id: 'mech',
    name: 'Mechanical Engineering',
    description: 'Explore the world of thermodynamics, mechanics, and design. Master the machines that move the world.',
    duration: '3 Years (6 Semesters)',
    icon: '⚙️'
  },
  {
    id: 'elec',
    name: 'Electrical Engineering',
    description: 'Power the future. Study power systems, electronics, and sustainable energy solutions.',
    duration: '3 Years (6 Semesters)',
    icon: '⚡'
  }
];

export const LEADERSHIP: Leadership[] = [
  {
    name: 'Dr. Devendra Shukla',
    role: 'Principal',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
    message: 'Welcome to Rajiv Gandhi Polytechnic. Our mission is to transform students into skilled professionals ready for the global industry.'
  },
  {
    name: 'Mr. Ajay Gupta',
    role: 'Head of Department (HOD)',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400',
    message: 'We focus on practical exposure and academic excellence to ensure every student reaches their maximum potential.'
  }
];

export const COMPANIES: Company[] = [
  { name: 'HCL', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/HCL_Technologies_logo.svg/1200px-HCL_Technologies_logo.svg.png' },
  { name: 'Tata Motors', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Tata_logo.svg/1024px-Tata_logo.svg.png' },
  { name: 'Infosys', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Infosys_logo.svg/1200px-Infosys_logo.svg.png' },
  { name: 'L&T', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Larsen_%26_Toubro_logo.svg/1200px-Larsen_%26_Toubro_logo.svg.png' },
  { name: 'Reliance', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Reliance_Industries_Logo.svg/1200px-Reliance_Industries_Logo.svg.png' }
];

export const GALLERY_IMAGES = [
  { url: 'https://images.unsplash.com/photo-1541339907198-e08759df93f3?auto=format&fit=crop&q=80', title: 'Campus Building' },
  { url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80', title: 'Library Session' },
  { url: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80', title: 'Engineering Workshop' },
  { url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80', title: 'Classroom Lecture' },
  { url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80', title: 'Seminar Hall' },
  { url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80', title: 'Practical Lab' }
];

export const CONTACT_INFO = {
  email: 'Rgpmkhana@outlook.com',
  phone: '5361-222358',
  address: 'Musafirkhana, Amethi, Uttar Pradesh, India',
  catchphrase: 'इंजीनियर बनने का सुंदर मौका'
};
