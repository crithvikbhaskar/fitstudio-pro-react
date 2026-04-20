import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dumbbell, Calendar, Clock, CheckCircle } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';

export function Dashboard() {
  const { bookings, userEmail, userName, setUserEmail, setUserName } = useAppContext();

  const getUserBookings = () => {
    if (!userEmail) return [];
    return bookings.filter(b => b.user_email === userEmail);
  };

  const userBookings = getUserBookings();

  const formatDateTime = (dateTimeString) => {
    const date = new Date(dateTimeString);
    return {
      date: date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }),
      time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Your Dashboard</h1>
        <p className="text-muted-foreground text-lg">
          Manage your profile and view your upcoming class schedule.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Profile Details</CardTitle>
              <CardDescription>Enter your details to view your bookings.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="dashboard-name">Full Name</Label>
                <Input
                  id="dashboard-name"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Enter your name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dashboard-email">Email Address</Label>
                <Input
                  id="dashboard-email"
                  type="email"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  placeholder="Enter your email"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Upcoming Classes
              </CardTitle>
              <CardDescription>
                {userEmail ? `Showing schedule for ${userEmail}` : 'Please enter your email to view your schedule.'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!userEmail ? (
                <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
                  <div className="p-4 rounded-full bg-muted mb-4">
                    <Calendar className="w-8 h-8 opacity-50" />
                  </div>
                  <p>Enter your email address in your profile to load your schedule.</p>
                </div>
              ) : userBookings.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
                  <div className="p-4 rounded-full bg-muted mb-4">
                    <Dumbbell className="w-8 h-8 opacity-50" />
                  </div>
                  <p>You haven't booked any classes yet.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {userBookings.map((booking, i) => {
                    const { date, time } = formatDateTime(booking.date_time);
                    return (
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.1 }}
                        key={booking.id}
                        className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-xl border bg-card hover:shadow-md transition-shadow gap-4"
                      >
                        <div className="flex items-center gap-4">
                          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                            <CheckCircle className="w-6 h-6" />
                          </div>
                          <div>
                            <h4 className="font-bold text-lg">{booking.class_name}</h4>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                              <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {date}</span>
                              <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {time}</span>
                            </div>
                          </div>
                        </div>
                        <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border-none">
                          Confirmed
                        </Badge>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
