
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Train, Screen, User, Booking, TrainClass, Passenger, TrainClassInfo 
} from './types';
import { MOCK_TRAINS, STATIONS } from './constants';
import { 
  Search, TrainFront, User as UserIcon, Calendar, ArrowLeftRight, Clock, MapPin, 
  ChevronRight, Users, CreditCard, History, LogOut, CheckCircle2, XCircle
} from 'lucide-react';

// --- State Management Context (simplified for demo) ---

const App: React.FC = () => {
  // Navigation State
  const [currentScreen, setCurrentScreen] = useState<Screen>('HOME');
  const [history, setHistory] = useState<Screen[]>(['HOME']);
  
  // User State
  const [user, setUser] = useState<User | null>(null);
  
  // Search & Booking Flow State
  const [searchParams, setSearchParams] = useState({
    from: STATIONS[0],
    to: STATIONS[1],
    date: new Date().toISOString().split('T')[0],
    class: 'General' as TrainClass
  });
  const [selectedTrain, setSelectedTrain] = useState<Train | null>(null);
  const [selectedClass, setSelectedClass] = useState<TrainClassInfo | null>(null);
  const [passengers, setPassengers] = useState<Passenger[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [lastBooking, setLastBooking] = useState<Booking | null>(null);

  // Helper: Navigate with history
  const navigateTo = (screen: Screen) => {
    setHistory(prev => [...prev, screen]);
    setCurrentScreen(screen);
  };

  const goBack = () => {
    if (history.length > 1) {
      const newHistory = [...history];
      newHistory.pop();
      setHistory(newHistory);
      setCurrentScreen(newHistory[newHistory.length - 1]);
    }
  };

  // Auth Guard
  useEffect(() => {
    if (!user && (currentScreen !== 'LOGIN' && currentScreen !== 'SIGNUP')) {
      // Allow initial home view but prompt login for booking
    }
  }, [user, currentScreen]);

  // Handle Booking Confirmation
  const confirmBooking = () => {
    const newBooking: Booking = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      trainId: selectedTrain!.id,
      trainName: selectedTrain!.name,
      trainNumber: selectedTrain!.number,
      date: searchParams.date,
      from: selectedTrain!.from,
      to: selectedTrain!.to,
      class: selectedClass!.type,
      passengers: [...passengers],
      totalFare: selectedClass!.fare * passengers.length,
      status: 'Confirmed',
      pnr: (Math.floor(Math.random() * 9000000000) + 1000000000).toString()
    };
    setBookings([newBooking, ...bookings]);
    setLastBooking(newBooking);
    navigateTo('CONFIRMATION');
  };

  const cancelBooking = (bookingId: string) => {
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: 'Cancelled' } : b));
  };

  // --- Render Components ---

  const LoginScreen = () => (
    <div className="flex flex-col min-h-screen bg-white p-6">
      <div className="mt-20 flex justify-center">
        <div className="p-4 bg-blue-100 rounded-full">
          <TrainFront className="w-12 h-12 text-blue-600" />
        </div>
      </div>
      <h1 className="text-3xl font-bold text-center mt-6 text-gray-900">RailJet</h1>
      <p className="text-center text-gray-500 mb-10">Sign in to your account</p>
      
      <div className="space-y-4">
        <input 
          className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:border-blue-500 transition-all"
          placeholder="Email Address"
        />
        <input 
          type="password"
          className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:border-blue-500 transition-all"
          placeholder="Password"
        />
      </div>
      
      <button 
        onClick={() => {
          setUser({ id: 'u1', name: 'John Doe', email: 'john@example.com' });
          navigateTo('HOME');
        }}
        className="w-full mt-8 py-4 bg-blue-600 text-white font-semibold rounded-2xl shadow-lg active:scale-95 transition-transform"
      >
        Sign In
      </button>
      
      <div className="mt-auto text-center">
        <p className="text-gray-500">Don't have an account? <span className="text-blue-600 font-medium">Sign Up</span></p>
      </div>
    </div>
  );

  const HomeScreen = () => (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 p-6 pt-12 rounded-b-[40px] shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <div className="text-white">
            <h2 className="text-xl font-medium opacity-80">Hello, {user?.name || 'Guest'}!</h2>
            <h1 className="text-2xl font-bold">Where to today?</h1>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center border border-white/30 backdrop-blur-sm overflow-hidden" onClick={() => navigateTo('PROFILE')}>
            {user ? <UserIcon className="text-white" /> : <div className="text-xs text-white">Login</div>}
          </div>
        </div>
        
        {/* Search Card */}
        <div className="bg-white rounded-3xl p-6 shadow-xl -mb-20">
          <div className="space-y-4 relative">
            <div className="flex items-center space-x-4 p-3 bg-blue-50/50 rounded-2xl">
              <MapPin className="text-blue-600 w-5 h-5" />
              <div className="flex-1">
                <p className="text-xs text-blue-600/70 font-medium">From</p>
                <select 
                  className="w-full bg-transparent font-medium focus:outline-none"
                  value={searchParams.from}
                  onChange={e => setSearchParams({...searchParams, from: e.target.value})}
                >
                  {STATIONS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <div className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-blue-600 rounded-full text-white shadow-md active:rotate-180 transition-transform cursor-pointer"
                 onClick={() => setSearchParams({...searchParams, from: searchParams.to, to: searchParams.from})}>
              <ArrowLeftRight className="w-4 h-4" />
            </div>

            <div className="flex items-center space-x-4 p-3 bg-blue-50/50 rounded-2xl">
              <MapPin className="text-blue-600 w-5 h-5" />
              <div className="flex-1">
                <p className="text-xs text-blue-600/70 font-medium">To</p>
                <select 
                  className="w-full bg-transparent font-medium focus:outline-none"
                  value={searchParams.to}
                  onChange={e => setSearchParams({...searchParams, to: e.target.value})}
                >
                  {STATIONS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <div className="flex items-center space-x-4 p-3 bg-blue-50/50 rounded-2xl">
              <Calendar className="text-blue-600 w-5 h-5" />
              <div className="flex-1">
                <p className="text-xs text-blue-600/70 font-medium">Date</p>
                <input 
                  type="date"
                  className="w-full bg-transparent font-medium focus:outline-none"
                  value={searchParams.date}
                  onChange={e => setSearchParams({...searchParams, date: e.target.value})}
                />
              </div>
            </div>
          </div>
          
          <button 
            onClick={() => navigateTo('RESULTS')}
            className="w-full mt-6 py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-lg flex items-center justify-center space-x-2 active:scale-95 transition-transform"
          >
            <Search className="w-5 h-5" />
            <span>Search Trains</span>
          </button>
        </div>
      </div>

      {/* Featured Routes */}
      <div className="mt-28 px-6 pb-24">
        <h3 className="text-lg font-bold mb-4 text-gray-800">Recent Bookings</h3>
        {bookings.length > 0 ? (
          <div className="space-y-4">
            {bookings.slice(0, 2).map(b => (
              <div key={b.id} className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-blue-50 rounded-2xl">
                    <TrainFront className="text-blue-600 w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{b.trainName}</h4>
                    <p className="text-sm text-gray-500">{b.from.split('(')[0]} to {b.to.split('(')[0]}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-blue-600">₹{b.totalFare}</p>
                  <p className={`text-xs ${b.status === 'Cancelled' ? 'text-red-500' : 'text-green-500'}`}>{b.status}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-blue-50/50 p-6 rounded-3xl border border-dashed border-blue-200 text-center">
            <p className="text-blue-600/60 italic">No bookings yet. Start your journey!</p>
          </div>
        )}
      </div>

      {/* Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-gray-100 p-4 flex justify-around items-center safe-area-bottom z-50">
        <button onClick={() => navigateTo('HOME')} className="flex flex-col items-center text-blue-600">
          <Search className="w-6 h-6" />
          <span className="text-[10px] mt-1 font-medium">Search</span>
        </button>
        <button onClick={() => navigateTo('BOOKINGS')} className="flex flex-col items-center text-gray-400">
          <History className="w-6 h-6" />
          <span className="text-[10px] mt-1 font-medium">Bookings</span>
        </button>
        <button onClick={() => navigateTo('PROFILE')} className="flex flex-col items-center text-gray-400">
          <UserIcon className="w-6 h-6" />
          <span className="text-[10px] mt-1 font-medium">Profile</span>
        </button>
      </div>
    </div>
  );

  const ResultsScreen = () => (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <div className="bg-blue-600 p-6 pt-12 flex items-center sticky top-0 z-10 shadow-md">
        <button onClick={goBack} className="p-2 -ml-2 text-white">
          <ChevronRight className="w-6 h-6 rotate-180" />
        </button>
        <div className="ml-4">
          <h2 className="text-white font-bold">{searchParams.from.split('(')[0]} to {searchParams.to.split('(')[0]}</h2>
          <p className="text-white/70 text-sm">{searchParams.date}</p>
        </div>
      </div>

      <div className="p-6 space-y-4 pb-20">
        {MOCK_TRAINS.map(train => (
          <div key={train.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-5">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{train.name}</h3>
                  <p className="text-xs text-gray-500 font-medium">#{train.number}</p>
                </div>
                <div className="bg-blue-50 px-3 py-1 rounded-full">
                  <span className="text-xs text-blue-600 font-bold uppercase">Superfast</span>
                </div>
              </div>

              <div className="flex justify-between items-center px-2">
                <div className="text-center">
                  <p className="text-xl font-bold text-gray-900">{train.departureTime}</p>
                  <p className="text-xs text-gray-500 font-medium">{train.from.split('(')[1].replace(')', '')}</p>
                </div>
                <div className="flex-1 mx-4 relative">
                  <div className="h-[2px] bg-gray-100 w-full relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-1 bg-white border border-gray-100 rounded-full">
                      <Clock className="w-3 h-3 text-gray-400" />
                    </div>
                  </div>
                  <p className="text-[10px] text-gray-400 text-center mt-3 font-medium">{train.duration}</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-gray-900">{train.arrivalTime}</p>
                  <p className="text-xs text-gray-500 font-medium">{train.to.split('(')[1].replace(')', '')}</p>
                </div>
              </div>
            </div>

            <div className="flex overflow-x-auto p-4 space-x-3 bg-gray-50/50 border-t border-gray-100 scrollbar-hide">
              {train.classes.map(cls => (
                <button 
                  key={cls.type}
                  onClick={() => {
                    setSelectedTrain(train);
                    setSelectedClass(cls);
                    navigateTo('SEAT_SELECTION');
                  }}
                  className="flex-shrink-0 min-w-[100px] bg-white p-3 rounded-2xl border border-gray-200 shadow-sm active:border-blue-500 active:bg-blue-50 transition-all text-left"
                >
                  <p className="text-xs font-bold text-gray-900">{cls.type}</p>
                  <p className="text-sm font-bold text-blue-600">₹{cls.fare}</p>
                  <p className={`text-[10px] font-medium ${cls.availableSeats > 10 ? 'text-green-500' : 'text-orange-500'}`}>
                    AVL: {cls.availableSeats}
                  </p>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const SeatSelectionScreen = () => (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <div className="bg-blue-600 p-6 pt-12 flex items-center sticky top-0 z-10 shadow-md">
        <button onClick={goBack} className="p-2 -ml-2 text-white">
          <ChevronRight className="w-6 h-6 rotate-180" />
        </button>
        <div className="ml-4">
          <h2 className="text-white font-bold">Select Preference</h2>
          <p className="text-white/70 text-sm">{selectedTrain?.name} • {selectedClass?.type}</p>
        </div>
      </div>

      <div className="p-6">
        <div className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100 mb-6 text-center">
           <h3 className="font-bold text-gray-800 mb-6">Train Interior Concept</h3>
           {/* Mock seat visualization */}
           <div className="grid grid-cols-4 gap-4 mb-8">
              {Array.from({length: 12}).map((_, i) => (
                <div 
                  key={i} 
                  className={`aspect-square rounded-xl border-2 flex items-center justify-center text-xs font-bold
                    ${i === 2 || i === 5 ? 'border-gray-200 text-gray-300' : 'border-blue-100 text-blue-600 bg-blue-50/30'}`}
                >
                  {i + 1}
                </div>
              ))}
           </div>
           <p className="text-sm text-gray-500">Seat selection is currently auto-assigned to ensure social distancing or group placement.</p>
        </div>

        <button 
          onClick={() => {
            if (!user) {
              navigateTo('LOGIN');
            } else {
              setPassengers([{ name: '', age: 0, gender: 'Male' }]);
              navigateTo('PASSENGER_DETAILS');
            }
          }}
          className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-lg active:scale-95 transition-transform"
        >
          Confirm Class Selection
        </button>
      </div>
    </div>
  );

  const PassengerDetailsScreen = () => {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');

    const handleAdd = () => {
      if (!name || !age) return;
      setPassengers([{ name, age: parseInt(age), gender }]);
      navigateTo('CONFIRMATION'); // In a real app, this would lead to a summary then confirmation
    };

    return (
      <div className="flex flex-col min-h-screen bg-gray-50">
        <div className="bg-blue-600 p-6 pt-12 flex items-center sticky top-0 z-10 shadow-md">
          <button onClick={goBack} className="p-2 -ml-2 text-white">
            <ChevronRight className="w-6 h-6 rotate-180" />
          </button>
          <div className="ml-4">
            <h2 className="text-white font-bold">Passenger Details</h2>
            <p className="text-white/70 text-sm">{selectedTrain?.name}</p>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100 space-y-4">
            <div className="space-y-1">
              <p className="text-xs text-blue-600 font-bold ml-1">NAME</p>
              <input 
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:border-blue-500"
                placeholder="Full Name"
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </div>
            
            <div className="flex space-x-4">
              <div className="flex-1 space-y-1">
                <p className="text-xs text-blue-600 font-bold ml-1">AGE</p>
                <input 
                  type="number"
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:border-blue-500"
                  placeholder="Age"
                  value={age}
                  onChange={e => setAge(e.target.value)}
                />
              </div>
              <div className="flex-[1.5] space-y-1">
                <p className="text-xs text-blue-600 font-bold ml-1">GENDER</p>
                <select 
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:border-blue-500 font-medium"
                  value={gender}
                  onChange={e => setGender(e.target.value as any)}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 p-6 rounded-[32px] border border-blue-100">
            <div className="flex justify-between items-center mb-4">
              <p className="text-gray-600 font-medium">Ticket Fare</p>
              <p className="font-bold text-gray-900">₹{selectedClass?.fare}</p>
            </div>
            <div className="flex justify-between items-center mb-4">
              <p className="text-gray-600 font-medium">Convenience Fee</p>
              <p className="font-bold text-gray-900">₹32</p>
            </div>
            <div className="h-[1px] bg-blue-200 mb-4"></div>
            <div className="flex justify-between items-center">
              <p className="text-blue-900 font-bold text-lg">Total Amount</p>
              <p className="font-bold text-blue-600 text-2xl">₹{(selectedClass?.fare || 0) + 32}</p>
            </div>
          </div>

          <button 
            onClick={confirmBooking}
            className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-lg active:scale-95 transition-transform flex items-center justify-center space-x-2"
          >
            <CreditCard className="w-5 h-5" />
            <span>Pay & Book Ticket</span>
          </button>
        </div>
      </div>
    );
  };

  const ConfirmationScreen = () => (
    <div className="flex flex-col min-h-screen bg-blue-600 items-center justify-center p-6">
      <div className="w-full max-w-sm bg-white rounded-[40px] shadow-2xl overflow-hidden">
        <div className="p-8 text-center bg-green-50">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="text-white w-12 h-12" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Booking Success!</h2>
          <p className="text-green-600 font-medium">Your PNR: {lastBooking?.pnr}</p>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex justify-between">
             <div className="text-left">
               <p className="text-xs text-gray-400 font-bold uppercase">Train</p>
               <p className="font-bold text-gray-900">{lastBooking?.trainName}</p>
             </div>
             <div className="text-right">
               <p className="text-xs text-gray-400 font-bold uppercase">Date</p>
               <p className="font-bold text-gray-900">{lastBooking?.date}</p>
             </div>
          </div>
          
          <div className="flex justify-between py-4 border-y border-dashed border-gray-200">
             <div className="text-left">
               <p className="text-lg font-bold text-gray-900">{lastBooking?.from.split('(')[1].replace(')', '')}</p>
               <p className="text-[10px] text-gray-400 font-medium">{lastBooking?.from.split('(')[0]}</p>
             </div>
             <div className="flex flex-col items-center">
               <TrainFront className="text-blue-600 w-5 h-5 mb-1" />
               <div className="h-[2px] w-12 bg-blue-100"></div>
             </div>
             <div className="text-right">
               <p className="text-lg font-bold text-gray-900">{lastBooking?.to.split('(')[1].replace(')', '')}</p>
               <p className="text-[10px] text-gray-400 font-medium">{lastBooking?.to.split('(')[0]}</p>
             </div>
          </div>

          <div className="flex justify-between items-center">
             <div className="flex items-center space-x-2">
                <Users className="text-gray-400 w-4 h-4" />
                <p className="text-sm font-medium text-gray-600">{lastBooking?.passengers.length} Passenger(s)</p>
             </div>
             <p className="font-bold text-blue-600 text-lg">₹{lastBooking?.totalFare}</p>
          </div>
        </div>

        <div className="p-6 pt-0">
          <button 
            onClick={() => navigateTo('HOME')}
            className="w-full py-4 bg-gray-100 text-gray-900 font-bold rounded-2xl active:bg-gray-200 transition-colors"
          >
            Go Home
          </button>
        </div>
      </div>
    </div>
  );

  const BookingsHistoryScreen = () => (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-20">
      <div className="bg-white p-6 pt-12 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900">My Bookings</h2>
        <div className="p-2 bg-blue-50 rounded-full">
          <History className="text-blue-600 w-5 h-5" />
        </div>
      </div>

      <div className="p-6 space-y-4">
        {bookings.length > 0 ? bookings.map(b => (
          <div key={b.id} className="bg-white rounded-[32px] p-5 shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="font-bold text-gray-900">{b.trainName}</h3>
                <p className="text-xs text-gray-400">#{b.trainNumber} • {b.date}</p>
              </div>
              <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase
                ${b.status === 'Confirmed' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                {b.status}
              </div>
            </div>

            <div className="flex items-center justify-between px-2 mb-6">
              <div className="text-left">
                <p className="text-sm font-bold text-gray-900">{b.from.split('(')[1].replace(')', '')}</p>
                <p className="text-[10px] text-gray-400">{b.from.split('(')[0]}</p>
              </div>
              <ArrowLeftRight className="text-gray-200 w-4 h-4" />
              <div className="text-right">
                <p className="text-sm font-bold text-gray-900">{b.to.split('(')[1].replace(')', '')}</p>
                <p className="text-[10px] text-gray-400">{b.to.split('(')[0]}</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="text-xs font-bold text-gray-400">PNR: <span className="text-gray-900">{b.pnr}</span></div>
              {b.status === 'Confirmed' && (
                <button 
                  onClick={() => {
                    if (confirm('Are you sure you want to cancel this booking?')) {
                      cancelBooking(b.id);
                    }
                  }}
                  className="text-xs font-bold text-red-500 hover:underline"
                >
                  Cancel Ticket
                </button>
              )}
            </div>
          </div>
        )) : (
          <div className="flex flex-col items-center justify-center pt-20 text-gray-400">
            <History className="w-16 h-16 mb-4 opacity-20" />
            <p className="italic">No bookings found</p>
          </div>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-gray-100 p-4 flex justify-around items-center safe-area-bottom z-50">
        <button onClick={() => navigateTo('HOME')} className="flex flex-col items-center text-gray-400">
          <Search className="w-6 h-6" />
          <span className="text-[10px] mt-1 font-medium">Search</span>
        </button>
        <button onClick={() => navigateTo('BOOKINGS')} className="flex flex-col items-center text-blue-600">
          <History className="w-6 h-6" />
          <span className="text-[10px] mt-1 font-medium">Bookings</span>
        </button>
        <button onClick={() => navigateTo('PROFILE')} className="flex flex-col items-center text-gray-400">
          <UserIcon className="w-6 h-6" />
          <span className="text-[10px] mt-1 font-medium">Profile</span>
        </button>
      </div>
    </div>
  );

  const ProfileScreen = () => (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <div className="bg-blue-600 p-10 pt-16 flex flex-col items-center rounded-b-[48px] shadow-lg">
        <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mb-4 border border-white/30 backdrop-blur-md">
          <UserIcon className="text-white w-12 h-12" />
        </div>
        <h2 className="text-white text-2xl font-bold">{user?.name || 'Guest User'}</h2>
        <p className="text-white/70">{user?.email || 'Sign in for more features'}</p>
      </div>

      <div className="p-6 mt-4 space-y-4">
        <div className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-gray-100">
          <button className="w-full p-5 flex items-center justify-between hover:bg-gray-50 border-b border-gray-100">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-blue-50 rounded-xl text-blue-600"><Users className="w-5 h-5" /></div>
              <span className="font-bold text-gray-700">Passenger Master List</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-300" />
          </button>
          <button className="w-full p-5 flex items-center justify-between hover:bg-gray-50 border-b border-gray-100">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-blue-50 rounded-xl text-blue-600"><CreditCard className="w-5 h-5" /></div>
              <span className="font-bold text-gray-700">Payment Methods</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-300" />
          </button>
          <button onClick={() => {
            setUser(null);
            navigateTo('LOGIN');
          }} className="w-full p-5 flex items-center justify-between hover:bg-red-50">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-red-50 rounded-xl text-red-500"><LogOut className="w-5 h-5" /></div>
              <span className="font-bold text-red-600">Log Out</span>
            </div>
          </button>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-gray-100 p-4 flex justify-around items-center safe-area-bottom z-50">
        <button onClick={() => navigateTo('HOME')} className="flex flex-col items-center text-gray-400">
          <Search className="w-6 h-6" />
          <span className="text-[10px] mt-1 font-medium">Search</span>
        </button>
        <button onClick={() => navigateTo('BOOKINGS')} className="flex flex-col items-center text-gray-400">
          <History className="w-6 h-6" />
          <span className="text-[10px] mt-1 font-medium">Bookings</span>
        </button>
        <button onClick={() => navigateTo('PROFILE')} className="flex flex-col items-center text-blue-600">
          <UserIcon className="w-6 h-6" />
          <span className="text-[10px] mt-1 font-medium">Profile</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-[480px] mx-auto min-h-screen relative shadow-2xl overflow-hidden bg-gray-50">
      {currentScreen === 'LOGIN' && <LoginScreen />}
      {currentScreen === 'HOME' && <HomeScreen />}
      {currentScreen === 'RESULTS' && <ResultsScreen />}
      {currentScreen === 'SEAT_SELECTION' && <SeatSelectionScreen />}
      {currentScreen === 'PASSENGER_DETAILS' && <PassengerDetailsScreen />}
      {currentScreen === 'CONFIRMATION' && <ConfirmationScreen />}
      {currentScreen === 'BOOKINGS' && <BookingsHistoryScreen />}
      {currentScreen === 'PROFILE' && <ProfileScreen />}
    </div>
  );
};

export default App;
