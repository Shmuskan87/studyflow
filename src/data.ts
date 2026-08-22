export type Subject = { name: string; subtitle: string; progress: number; topics: number; accent: string }
export type Task = { subject: string; title: string; duration: number; completed?: boolean; day: string }

export const subjects: Subject[] = [
  { name: 'Machine Learning', subtitle: 'Classification', progress: 68, topics: 6, accent: 'coral' },
  { name: 'Advanced Java', subtitle: 'JDBC & APIs', progress: 72, topics: 3, accent: 'blue' },
  { name: 'Cloud Computing', subtitle: 'Virtualization', progress: 43, topics: 8, accent: 'sand' },
]

export const tasks: Task[] = [
  { subject: 'Machine Learning', title: 'Logistic Regression', duration: 45, day: 'TODAY' },
  { subject: 'Advanced Java', title: 'JDBC connection pools', duration: 60, day: 'TOMORROW' },
  { subject: 'Cloud Computing', title: 'Virtual machines', duration: 35, day: 'FRI 28' },
]

export const plan: Task[] = [
  { subject: 'Machine Learning', title: 'Classification', duration: 45, day: 'DAY 01' },
  { subject: 'Advanced Java', title: 'JDBC', duration: 60, day: 'DAY 02' },
  { subject: 'Cloud Computing', title: 'Virtualization', duration: 45, day: 'DAY 03' },
  { subject: 'Machine Learning', title: 'Model evaluation', duration: 35, day: 'DAY 04' },
]
