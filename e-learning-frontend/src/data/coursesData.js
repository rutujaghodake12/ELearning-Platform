// Shared course catalog used across Student and Teacher dashboards

export const enrolledCourses = [
  {
    id: 1,
    title: 'Web Development Bootcamp',
    instructor: 'Brad Traversy',
    category: 'Technology',
    color: 'primary',
    emoji: '💻',
    progress: 45,
    totalLectures: 12,
    completedLectures: 5,
    status: 'PUBLISHED',
    lectures: [
      { id: 1, title: 'HTML Basics & Structure', duration: '18:32', videoId: 'qz0aGYrrlhU', done: true },
      { id: 2, title: 'CSS Fundamentals & Flexbox', duration: '22:14', videoId: 'yfoY53QXEnI', done: true },
      { id: 3, title: 'JavaScript ES6+ Essentials', duration: '31:05', videoId: 'hdI2bqOjy3c', done: true },
      { id: 4, title: 'Responsive Design & Media Queries', duration: '17:48', videoId: 'srvUrASNj0s', done: true },
      { id: 5, title: 'Bootstrap 5 Complete Guide', duration: '26:20', videoId: 'rQryOSyfXmI', done: true },
      { id: 6, title: 'Introduction to React', duration: '28:50', videoId: 'w7ejDZ8SWv8', done: false },
      { id: 7, title: 'React Hooks Deep Dive', duration: '35:10', videoId: 'dpw9EHDh2bM', done: false },
      { id: 8, title: 'Node.js & Express Basics', duration: '40:00', videoId: 'fBNz5xF-Kx4', done: false },
      { id: 9, title: 'REST APIs with Node', duration: '29:15', videoId: 'pKd0Rpw7O48', done: false },
      { id: 10, title: 'MongoDB & Mongoose', duration: '33:00', videoId: '-56x56UppqQ', done: false },
      { id: 11, title: 'Authentication with JWT', duration: '24:00', videoId: 'mbsmsi7l3r4', done: false },
      { id: 12, title: 'Deploying to the Cloud', duration: '20:00', videoId: '6g8G5tCkOS4', done: false },
    ]
  },
  {
    id: 2,
    title: 'Data Science with Python',
    instructor: 'Sentdex',
    category: 'Data Science',
    color: 'success',
    emoji: '📊',
    progress: 12,
    totalLectures: 10,
    completedLectures: 1,
    status: 'PUBLISHED',
    lectures: [
      { id: 1, title: 'Python for Data Science Intro', duration: '14:22', videoId: 'LHBE0uhFjWk', done: true },
      { id: 2, title: 'NumPy Arrays & Operations', duration: '19:45', videoId: 'QUT1VHiLmmI', done: false },
      { id: 3, title: 'Pandas DataFrames', duration: '23:10', videoId: 'vmEHCJofslg', done: false },
      { id: 4, title: 'Data Visualization with Matplotlib', duration: '21:00', videoId: 'OZOOLe2imFo', done: false },
      { id: 5, title: 'Seaborn for Statistical Plots', duration: '18:30', videoId: 'GcXcSZ0gQps', done: false },
      { id: 6, title: 'Machine Learning Basics', duration: '30:15', videoId: 'gmvvaobm7eQ', done: false },
      { id: 7, title: 'Linear Regression', duration: '27:00', videoId: 'NUXdtN1W1FE', done: false },
      { id: 8, title: 'Decision Trees & Random Forests', duration: '35:00', videoId: 'RmajweUFKvM', done: false },
      { id: 9, title: 'Model Evaluation & Tuning', duration: '25:00', videoId: '85dtiMz9tSo', done: false },
      { id: 10, title: 'Capstone Data Project', duration: '45:00', videoId: 'r-uOLxNrNk8', done: false },
    ]
  },
  {
    id: 3,
    title: 'UI/UX Design Principles',
    instructor: 'Gary Simon',
    category: 'Design',
    color: 'warning',
    emoji: '🎨',
    progress: 78,
    totalLectures: 9,
    completedLectures: 7,
    status: 'PUBLISHED',
    lectures: [
      { id: 1, title: 'What is UI/UX Design?', duration: '12:00', videoId: 'c9Wg6Cb_YlU', done: true },
      { id: 2, title: 'Design Thinking Process', duration: '15:30', videoId: '_r0VX-aU_T8', done: true },
      { id: 3, title: 'Color Theory for Designers', duration: '20:45', videoId: '_2LLXnUdUIc', done: true },
      { id: 4, title: 'Typography Rules & Best Practices', duration: '18:00', videoId: 'hnBmFtS3kBQ', done: true },
      { id: 5, title: 'Wireframing Fundamentals', duration: '22:10', videoId: 'qpH7-KFWZRI', done: true },
      { id: 6, title: 'Prototyping in Figma', duration: '35:00', videoId: 'FTFaQWZBqQ8', done: true },
      { id: 7, title: 'User Testing & Feedback', duration: '19:00', videoId: 'F4s6pjxqMpw', done: true },
      { id: 8, title: 'Responsive Design Patterns', duration: '24:00', videoId: 'BIz02qY5BRA', done: false },
      { id: 9, title: 'Final Portfolio Project', duration: '28:00', videoId: 'oYp5axG3b3k', done: false },
    ]
  }
];

export const exploreCourses = [
  {
    id: 10, title: 'Java Programming for Beginners', instructor: 'Tim Buchalka',
    category: 'Programming', color: 'danger', emoji: '☕', rating: '4.8', status: 'PUBLISHED',
    lectures: [
      { id: 1, title: 'Introduction to Java & JDK Setup', duration: '15:00', videoId: 'eIrMbAQSU34' },
      { id: 2, title: 'Variables, Types & Operators', duration: '20:00', videoId: 'RRubcjpTkks' },
      { id: 3, title: 'Control Flow: If, Switch, Loops', duration: '25:00', videoId: 'ldYLYRXaucM' },
      { id: 4, title: 'Methods & Functions', duration: '22:00', videoId: '1HTsLK_m2ao' },
      { id: 5, title: 'OOP – Classes & Objects', duration: '30:00', videoId: 'pTB0EiLXUC8' },
      { id: 6, title: 'Inheritance & Polymorphism', duration: '28:00', videoId: 'Zs342ePFvRI' },
      { id: 7, title: 'Collections & Generics', duration: '32:00', videoId: 'GdAon80-0KA' },
      { id: 8, title: 'Exception Handling', duration: '18:00', videoId: 'W-N2ltgU-X4' },
    ]
  },
  {
    id: 11, title: 'Full Stack Spring Boot + React', instructor: 'Amigoscode',
    category: 'Full Stack', color: 'primary', emoji: '🔗', rating: '4.9', status: 'PUBLISHED',
    lectures: [
      { id: 1, title: 'Project Setup & Overview', duration: '12:00', videoId: 'VsUzmlZfYNg' },
      { id: 2, title: 'Spring Boot REST API', duration: '28:00', videoId: '9SGDpanrc8U' },
      { id: 3, title: 'React Frontend Setup', duration: '18:00', videoId: 'w7ejDZ8SWv8' },
      { id: 4, title: 'Connecting Frontend to Backend', duration: '22:00', videoId: 'x7niwo72R4g' },
      { id: 5, title: 'Spring Security & JWT', duration: '35:00', videoId: 'b9O9NI-RJ3o' },
      { id: 6, title: 'Database with JPA & Hibernate', duration: '30:00', videoId: '-ay_EhKx77o' },
      { id: 7, title: 'Handling Errors & Exceptions', duration: '20:00', videoId: 'XKSMgXGSNUM' },
      { id: 8, title: 'Deploying the Full-Stack App', duration: '25:00', videoId: 'i1HfF8bpNkM' },
    ]
  },
  {
    id: 12, title: 'Machine Learning A–Z', instructor: 'Kirill Eremenko',
    category: 'AI / ML', color: 'success', emoji: '🤖', rating: '4.7', status: 'PUBLISHED',
    lectures: [
      { id: 1, title: 'What is Machine Learning?', duration: '10:00', videoId: 'Gv9_4yMHFhI' },
      { id: 2, title: 'Data Preprocessing', duration: '22:00', videoId: '0xVqLJe9FTc' },
      { id: 3, title: 'Linear Regression', duration: '26:00', videoId: 'NUXdtN1W1FE' },
      { id: 4, title: 'Logistic Regression', duration: '24:00', videoId: 'yIYKR4sgzI8' },
      { id: 5, title: 'K-Nearest Neighbors', duration: '20:00', videoId: 'HVxAVoly96k' },
      { id: 6, title: 'Support Vector Machines', duration: '28:00', videoId: '_YPScrckx28' },
      { id: 7, title: 'Neural Networks Basics', duration: '35:00', videoId: 'aircAruvnKk' },
      { id: 8, title: 'Deep Learning Introduction', duration: '40:00', videoId: 'VyWAvY2CF9c' },
    ]
  },
  {
    id: 13, title: 'DevOps & Docker Masterclass', instructor: 'TechWorld with Nana',
    category: 'DevOps', color: 'info', emoji: '🐳', rating: '4.8', status: 'PUBLISHED',
    lectures: [
      { id: 1, title: 'What is DevOps?', duration: '14:00', videoId: 'Wvf0mBNGjXY' },
      { id: 2, title: 'Introduction to Docker', duration: '20:00', videoId: '3c-iBn73dDE' },
      { id: 3, title: 'Docker Containers & Images', duration: '22:00', videoId: 'pTFZFxd5V7E' },
      { id: 4, title: 'Docker Compose', duration: '18:00', videoId: 'SXwC9fSwct8' },
      { id: 5, title: 'Kubernetes Basics', duration: '30:00', videoId: 'X48VuDVv0do' },
      { id: 6, title: 'CI/CD with GitHub Actions', duration: '25:00', videoId: 'R8_veQiYBjI' },
      { id: 7, title: 'Terraform Infrastructure as Code', duration: '28:00', videoId: 'SLB_c_ayRMo' },
      { id: 8, title: 'Monitoring with Prometheus', duration: '20:00', videoId: 'h4Sl21AKiDg' },
    ]
  },
  {
    id: 14, title: 'Android App Development', instructor: 'Coding with Mosh',
    category: 'Mobile', color: 'warning', emoji: '📱', rating: '4.6', status: 'PUBLISHED',
    lectures: [
      { id: 1, title: 'Getting Started with Android Studio', duration: '16:00', videoId: 'VpqQdqsQdlQ' },
      { id: 2, title: 'Activities & Layouts', duration: '22:00', videoId: 'EknEIzBkLNg' },
      { id: 3, title: 'Intents & Navigation', duration: '18:00', videoId: 'syFNRjMbfNc' },
      { id: 4, title: 'RecyclerView & Lists', duration: '24:00', videoId: 'Mc0XT58A1Z4' },
      { id: 5, title: 'SQLite & Room Database', duration: '28:00', videoId: 'n9RPCAyW3ik' },
      { id: 6, title: 'Retrofit & API Calls', duration: '25:00', videoId: '4JGvDUlfk7Y' },
      { id: 7, title: 'Firebase Integration', duration: '30:00', videoId: 'Vwqo3iLEB4E' },
      { id: 8, title: 'Publishing to Play Store', duration: '15:00', videoId: 'W7gH0p_rXNk' },
    ]
  },
  {
    id: 15, title: 'Cybersecurity Fundamentals', instructor: 'NetworkChuck',
    category: 'Security', color: 'danger', emoji: '🔐', rating: '4.7', status: 'PUBLISHED',
    lectures: [
      { id: 1, title: 'What is Cybersecurity?', duration: '12:00', videoId: 'hqKafI7Amd8' },
      { id: 2, title: 'Networking Basics for Hackers', duration: '20:00', videoId: 'qiQR5rTSshw' },
      { id: 3, title: 'Linux Command Line Essentials', duration: '22:00', videoId: 'ZtqBQ68cfJc' },
      { id: 4, title: 'Ethical Hacking Intro', duration: '18:00', videoId: '3Kq1MIfTWCE' },
      { id: 5, title: 'Penetration Testing Basics', duration: '25:00', videoId: 'R9rEuFeBVOE' },
      { id: 6, title: 'Web Application Security', duration: '30:00', videoId: 'aCExqB9qi70' },
      { id: 7, title: 'Cryptography Explained', duration: '26:00', videoId: 'AQDCe585Lnc' },
      { id: 8, title: 'Career in Cybersecurity', duration: '15:00', videoId: 'bVXFmqUR5uo' },
    ]
  }
];

export const allCatalogCourses = [...enrolledCourses, ...exploreCourses];
