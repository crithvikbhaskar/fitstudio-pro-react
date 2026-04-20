import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar, Clock, Users, Dumbbell, Heart, Zap, Sparkles } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { toast } from 'sonner';

export function Classes() {
  const { classes, loading, setClasses, bookings, setBookings, userEmail, userName, setUserEmail, setUserName } = useAppContext();
  const [selectedClass, setSelectedClass] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);

  const formatDateTime = (dateTimeString) => {
    const date = new Date(dateTimeString);
    return {
      date: date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }),
      time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };
  };

  const getClassIcon = (className) => {
    switch (className) {
      case 'Yoga': return <Heart className="w-5 h-5" />;
      case 'Zumba': return <Sparkles className="w-5 h-5" />;
      case 'HIIT': return <Zap className="w-5 h-5" />;
      case 'CrossFit': return <Dumbbell className="w-5 h-5" />;
      default: return <Dumbbell className="w-5 h-5" />;
    }
  };

  const handleBookClass = async (e) => {
    e.preventDefault();
    if (!userName.trim() || !userEmail.trim()) {
      toast.error('Please enter your name and email');
      return;
    }
    if (!userEmail.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }

    setBookingLoading(true);
    
    setTimeout(() => {
      const existingBooking = bookings.find(
        b => b.class_id === selectedClass.id && b.user_email === userEmail
      );
      
      if (existingBooking) {
        toast.error('You have already booked this class');
        setBookingLoading(false);
        return;
      }

      if (selectedClass.available_slots <= 0) {
        toast.error('This class is fully booked');
        setBookingLoading(false);
        return;
      }

      const newBooking = {
        id: Date.now().toString(),
        class_id: selectedClass.id,
        class_name: selectedClass.name,
        date_time: selectedClass.date_time,
        user_name: userName,
        user_email: userEmail,
        booking_time: new Date().toISOString()
      };

      setBookings([...bookings, newBooking]);
      
      setClasses(classes.map(c => 
        c.id === selectedClass.id 
          ? { ...c, available_slots: c.available_slots - 1 }
          : c
      ));

      toast.success('Class booked successfully!');
      setDialogOpen(false);
      setBookingLoading(false);
    }, 1000);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">Book Your Next Session</h1>
        <p className="text-muted-foreground text-lg">
          Choose from our wide variety of classes led by industry experts.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="overflow-hidden animate-pulse">
              <div className="h-48 bg-muted" />
              <CardContent className="p-6">
                <div className="h-6 bg-muted rounded w-1/2 mb-4" />
                <div className="h-4 bg-muted rounded w-3/4 mb-2" />
                <div className="h-4 bg-muted rounded w-full mb-6" />
                <div className="h-10 bg-muted rounded w-full" />
              </CardContent>
            </Card>
          ))
        ) : (
          classes.map((classItem, i) => {
            const { date, time } = formatDateTime(classItem.date_time);
            const isFullyBooked = classItem.available_slots <= 0;
            
            return (
              <motion.div
                key={classItem.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <Card className="overflow-hidden h-full flex flex-col hover:shadow-xl transition-all duration-300 group border-muted-foreground/20">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={classItem.image} 
                      alt={classItem.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <Badge className="absolute top-4 right-4 bg-primary/90 text-primary-foreground backdrop-blur-sm border-none shadow-lg">
                      {classItem.name}
                    </Badge>
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="font-bold flex items-center gap-2 text-lg">
                        {getClassIcon(classItem.name)}
                        {classItem.name}
                      </h3>
                      <p className="text-sm opacity-90">with {classItem.instructor}</p>
                    </div>
                  </div>
                  
                  <CardContent className="p-6 flex-grow">
                    <p className="text-muted-foreground mb-6 line-clamp-2">
                      {classItem.description}
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-sm font-medium">
                        <div className="p-2 rounded-lg bg-primary/10 text-primary"><Calendar className="w-4 h-4" /></div>
                        {date}
                      </div>
                      <div className="flex items-center gap-3 text-sm font-medium">
                        <div className="p-2 rounded-lg bg-primary/10 text-primary"><Clock className="w-4 h-4" /></div>
                        {time}
                      </div>
                      <div className="flex items-center gap-3 text-sm font-medium">
                        <div className="p-2 rounded-lg bg-primary/10 text-primary"><Users className="w-4 h-4" /></div>
                        {classItem.available_slots} / {classItem.capacity} spots left
                      </div>
                    </div>
                  </CardContent>

                  <CardFooter className="p-6 pt-0 mt-auto">
                    <Dialog open={dialogOpen && selectedClass?.id === classItem.id} onOpenChange={(open) => {
                      setDialogOpen(open);
                      if (!open) setSelectedClass(null);
                    }}>
                      <DialogTrigger asChild>
                        <Button 
                          className="w-full rounded-xl h-12 text-md" 
                          variant={isFullyBooked ? "secondary" : "default"}
                          disabled={isFullyBooked}
                          onClick={() => setSelectedClass(classItem)}
                        >
                          {isFullyBooked ? 'Waitlist Full' : 'Reserve Spot'}
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[425px]">
                        <form onSubmit={handleBookClass}>
                          <DialogHeader>
                            <DialogTitle>Complete Your Booking</DialogTitle>
                            <DialogDescription>
                              Secure your spot for {selectedClass?.name} with {selectedClass?.instructor}.
                            </DialogDescription>
                          </DialogHeader>
                          <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                              <Label htmlFor="name" className="text-right">Name</Label>
                              <Input
                                id="name"
                                value={userName}
                                onChange={(e) => setUserName(e.target.value)}
                                className="col-span-3"
                                placeholder="John Doe"
                                required
                              />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                              <Label htmlFor="email" className="text-right">Email</Label>
                              <Input
                                id="email"
                                type="email"
                                value={userEmail}
                                onChange={(e) => setUserEmail(e.target.value)}
                                className="col-span-3"
                                placeholder="john@example.com"
                                required
                              />
                            </div>
                          </div>
                          <DialogFooter>
                            <Button type="submit" disabled={bookingLoading} className="w-full">
                              {bookingLoading ? 'Confirming...' : 'Confirm Reservation'}
                            </Button>
                          </DialogFooter>
                        </form>
                      </DialogContent>
                    </Dialog>
                  </CardFooter>
                </Card>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
}
