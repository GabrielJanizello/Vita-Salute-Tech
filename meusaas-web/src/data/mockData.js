import { Dumbbell, Apple, Stethoscope } from 'lucide-react';

export const SERVICES = [
  { id: 's1', name: 'Personal Training', icon: Dumbbell, description: 'Treino presencial focado em hipertrofia e performance.' },
  { id: 's2', name: 'Consulta Nutricional', icon: Apple, description: 'Avaliação e plano alimentar personalizado.' },
  { id: 's3', name: 'Fisioterapia', icon: Stethoscope, description: 'Reabilitação, liberação miofascial e prevenção.' }
];

export const PROFESSIONALS = [
  { id: 'p1', name: 'Carlos Silva', role: 'Personal Trainer', rating: 4.9, serviceId: 's1', img: '[https://i.pravatar.cc/150?u=carlos](https://i.pravatar.cc/150?u=carlos)' },
  { id: 'p2', name: 'Marina Costa', role: 'Nutricionista', rating: 5.0, serviceId: 's2', img: '[https://i.pravatar.cc/150?u=marina](https://i.pravatar.cc/150?u=marina)' },
  { id: 'p3', name: 'Dr. Roberto Alves', role: 'Fisioterapeuta', rating: 4.8, serviceId: 's3', img: '[https://i.pravatar.cc/150?u=roberto](https://i.pravatar.cc/150?u=roberto)' }
];

export const TIME_SLOTS = ['08:00', '09:00', '10:00', '14:00', '15:00', '16:00', '18:00'];
