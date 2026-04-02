import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [classes, setClasses] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [userName, setUserName] = useState('');

  const mockClasses = [
    {
      id: '1',
      name: 'Yoga',
      instructor: 'Sarah Johnson',
      date_time: '2025-07-09T10:00:00+05:30',
      capacity: 20,
      available_slots: 15,
      description: 'Find inner peace and flexibility with our rejuvenating Vinyasa flow.',
      image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: '2',
      name: 'Zumba',
      instructor: 'Maria Rodriguez',
      date_time: '2025-07-09T18:00:00+05:30',
      capacity: 25,
      available_slots: 8,
      description: 'Dance your heart out in this high-energy cardiovascular workout.',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: '3',
      name: 'HIIT',
      instructor: 'Mike Thompson',
      date_time: '2025-07-10T07:00:00+05:30',
      capacity: 15,
      available_slots: 12,
      description: 'Push your limits with high-intensity interval training.',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: '4',
      name: 'Yoga',
      instructor: 'Emma Wilson',
      date_time: '2025-07-10T19:00:00+05:30',
      capacity: 20,
      available_slots: 5,
      description: 'Evening flow to wind down and stretch out the stress.',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: '5',
      name: 'Pilates',
      instructor: 'Carlos Martinez',
      date_time: '2025-07-11T17:30:00+05:30',
      capacity: 30,
      available_slots: 22,
      description: 'Strengthen your core and improve posture.',
      image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: '6',
      name: 'CrossFit',
      instructor: 'Alex Chen',
      date_time: '2025-07-11T06:30:00+05:30',
      capacity: 12,
      available_slots: 3,
      description: 'Functional fitness at its finest. Get ready to sweat.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800'
    }
  ];

  useEffect(() => {
    setLoading(true);
    // Simulate API fetch
    setTimeout(() => {
      setClasses(mockClasses);
      // Load saved bookings or user from localStorage if any
      const savedUser = localStorage.getItem('fitstudio_user');
      if (savedUser) {
        const { name, email } = JSON.parse(savedUser);
        setUserName(name);
        setUserEmail(email);
      }
      const savedBookings = localStorage.getItem('fitstudio_bookings');
      if (savedBookings) {
        setBookings(JSON.parse(savedBookings));
      }
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    if (userName && userEmail) {
      localStorage.setItem('fitstudio_user', JSON.stringify({ name: userName, email: userEmail }));
    }
  }, [userName, userEmail]);

  useEffect(() => {
    localStorage.setItem('fitstudio_bookings', JSON.stringify(bookings));
  }, [bookings]);

  return (
    <AppContext.Provider value={{
      classes, setClasses,
      bookings, setBookings,
      loading, setLoading,
      userEmail, setUserEmail,
      userName, setUserName
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
