import { Cloud, Code2, Database, Layers3, Workflow } from 'lucide-react';

export const skills = [
  { 
    icon: Code2, 
    title: 'Backend engineering', 
    items: ['PHP', 'Laravel', 'REST APIs', 'Eloquent ORM', 'MVC', 'Authentication & Middleware'] 
  },
  { 
    icon: Database, 
    title: 'Data & performance', 
    items: ['MySQL', 'PostgreSQL', 'Redis', 'Query optimization', 'Database design', 'Caching'] 
  },
  { icon: Workflow, 
    title: 'Architecture', 
    items: ['Jobs & Queues', 'Events & Listeners', 'Service classes', 'SOLID / SRP', 'OOP', 'Modular applications'] 
  },
  { icon: Cloud, 
    title: 'Delivery & integrations', 
    items: ['Docker', 'AWS', 'Git & CI/CD', 'Stripe', 'Authorize.net / PCI Vault', 'Google Calendar API', 'Avalara'] 
  },
  { icon: Layers3, 
    title: 'Frontend', 
    items: ['JavaScript', 'React', 'TypeScript', 'Blade', 'jQuery', 'Tailwind CSS'] 
  },
];
