// Everything that appears in more than one place lives here.
// Replace each [TODO: ...] with the real value.
export const site = {
  name: 'John Fredrick Lim',
  fullName: 'John Fredrick N. Lim',
  title: 'John Fredrick Lim, developer',
  description:
    'I build the software a state university\'s offices need.',
  email: 'johnfredricklim@gmail.com',
  github: 'https://github.com/yoyodevc',
  linkedin: 'https://www.linkedin.com/in/johnfredricklim/',
  cv: '/cv/john-fredrick-lim-cv.pdf',
  timezone: 'PHT (UTC+8)',
  hours: 'Flexible',
};

export const isTodo = (v: string) => v.trim().startsWith('[TODO');
