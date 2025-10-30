
import React, { useState, useEffect, useCallback } from 'react';
import { UserRole, View, Driver, Booking } from './types';
import { generateMockDrivers } from './services/geminiService';
import { Button, Input } from './components/common';
import { UserIcon, CarIcon, StarIcon, LocationMarkerIcon, ArrowLeftIcon, SpinnerIcon } from './components/icons';

// Component: RoleSelectionScreen
const RoleSelectionScreen = ({ onSelectRole }: { onSelectRole: (role: UserRole) => void }) => (
  <div className="flex flex-col items-center justify-center h-screen bg-brand-dark p-4">
    <div className="text-center max-w-sm w-full">
      <h1 className="text-5xl font-extrabold text-white mb-2">Drive Mates</h1>
      <p className="text-lg text-gray-400 mb-12">Your next ride, one tap away.</p>
      <div className="space-y-4">
        <button
          onClick={() => onSelectRole(UserRole.USER)}
          className="w-full flex items-center justify-center text-left bg-brand-gray p-6 rounded-xl hover:bg-gray-700 transition-all duration-300 ease-in-out transform hover:-translate-y-1"
        >
          <UserIcon className="w-10 h-10 text-brand-secondary mr-6" />
          <div>
            <h2 className="text-xl font-bold text-white">I'm a User</h2>
            <p className="text-gray-400">Find and book a ride</p>
          </div>
        </button>
        <button
          onClick={() => onSelectRole(UserRole.DRIVER)}
          className="w-full flex items-center justify-center text-left bg-brand-gray p-6 rounded-xl hover:bg-gray-700 transition-all duration-300 ease-in-out transform hover:-translate-y-1"
        >
          <CarIcon className="w-10 h-10 text-brand-secondary mr-6" />
          <div>
            <h2 className="text-xl font-bold text-white">I'm a Driver</h2>
            <p className="text-gray-400">Offer rides and earn</p>
          </div>
        </button>
      </div>
    </div>
  </div>
);

// Component: AuthScreen
const AuthScreen = ({ onLogin, role }: { onLogin: () => void; role: UserRole }) => (
  <div className="flex flex-col items-center justify-center h-screen bg-brand-dark p-4">
    <div className="w-full max-w-sm p-8 space-y-8 bg-brand-gray rounded-2xl shadow-lg">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white">Welcome, {role === UserRole.USER ? 'User' : 'Driver'}!</h2>
        <p className="text-gray-400 mt-2">Sign in to continue</p>
      </div>
      <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
        <Input id="email" label="Email Address" type="email" placeholder="you@example.com" required />
        <Input id="password" label="Password" type="password" placeholder="••••••••" required />
        <Button type="submit">Login / Sign Up</Button>
      </form>
    </div>
  </div>
);

// Component: DriverOnboardingScreen
const DriverOnboardingScreen = ({ onComplete }: { onComplete: () => void }) => (
    <div className="flex flex-col h-screen bg-brand-dark p-4 pt-12">
        <h2 className="text-3xl font-bold text-white text-center mb-6">Driver Registration</h2>
        <div className="w-full max-w-md mx-auto p-6 space-y-6 bg-brand-gray rounded-2xl shadow-lg overflow-y-auto">
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onComplete(); }}>
                <Input id="car-license" label="Car License Number" type="text" placeholder="e.g., ABC-1234" required />
                <Input id="id-number" label="Aadhar / ID Number" type="text" placeholder="e.g., 1234 5678 9012" required />
                <Input id="car-model" label="Car Model" type="text" placeholder="e.g., Toyota Camry 2021" required />
                <Button type="submit">Submit Details</Button>
            </form>
        </div>
    </div>
);


// Component: DriverCard
const DriverCard = ({ driver, onSelect }: { driver: Driver; onSelect: (driver: Driver) => void }) => (
  <div onClick={() => onSelect(driver)} className="bg-brand-gray rounded-xl p-4 flex items-center space-x-4 cursor-pointer hover:bg-gray-700 transition-colors">
    <img src={driver.photoUrl} alt={driver.name} className="w-16 h-16 rounded-full object-cover" />
    <div className="flex-1">
      <h3 className="text-lg font-bold text-white">{driver.name}</h3>
      <p className="text-sm text-gray-400">{driver.vehicle}</p>
      <div className="flex items-center mt-1">
        <StarIcon className="w-4 h-4 text-yellow-400 mr-1" />
        <span className="text-white font-semibold">{driver.rating}</span>
      </div>
    </div>
    <div className="text-right">
      <div className="flex items-center justify-end text-sm text-gray-300">
        <LocationMarkerIcon className="w-4 h-4 mr-1" />
        <span>{driver.location}</span>
      </div>
       <p className="text-xs text-gray-500 mt-2">Tap to view details</p>
    </div>
  </div>
);

// Component: UserDashboard
const UserDashboard = ({ onSelectDriver }: { onSelectDriver: (driver: Driver) => void }) => {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchDrivers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const mockDrivers = await generateMockDrivers();
      setDrivers(mockDrivers);
    } catch (err) {
      setError('Failed to load drivers. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDrivers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  
  const filteredDrivers = drivers.filter(driver => 
    driver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    driver.vehicle.toLowerCase().includes(searchTerm.toLowerCase()) ||
    driver.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4 pt-12 bg-brand-dark min-h-screen">
      <h1 className="text-4xl font-bold text-white mb-2">Find a Ride</h1>
      <p className="text-gray-400 mb-6">Choose from the best drivers in your area.</p>

      <div className="sticky top-4 z-10 mb-6">
        <input 
          type="text" 
          placeholder="Search by name, car, or location..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-4 bg-brand-gray border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-brand-secondary focus:border-brand-secondary"
        />
      </div>

      {loading && (
        <div className="flex justify-center items-center py-10">
          <SpinnerIcon className="w-10 h-10 text-brand-secondary" />
          <p className="ml-4 text-lg">Finding drivers...</p>
        </div>
      )}
      {error && <p className="text-center text-red-400">{error}</p>}
      
      {!loading && !error && (
        <div className="space-y-4">
          {filteredDrivers.length > 0 ? (
            filteredDrivers.map(driver => (
              <DriverCard key={driver.id} driver={driver} onSelect={onSelectDriver} />
            ))
          ) : (
             <p className="text-center text-gray-400 py-10">No drivers found matching your search.</p>
          )}
        </div>
      )}
    </div>
  );
};


// Component: DriverDetailsScreen
const DriverDetailsScreen = ({ driver, onBack, onBook }: { driver: Driver; onBack: () => void; onBook: (driver: Driver) => void }) => (
    <div className="bg-brand-dark min-h-screen">
      <div className="relative">
        <img src={`https://picsum.photos/seed/${driver.name}/600/400`} alt="Driver background" className="w-full h-48 object-cover opacity-30"/>
        <button onClick={onBack} className="absolute top-4 left-4 bg-black/50 p-2 rounded-full text-white">
          <ArrowLeftIcon className="w-6 h-6" />
        </button>
      </div>

      <div className="p-4 -mt-16">
        <div className="flex items-end space-x-4 mb-4">
            <img src={driver.photoUrl} alt={driver.name} className="w-28 h-28 rounded-full object-cover border-4 border-brand-dark"/>
            <div>
                 <h1 className="text-3xl font-bold text-white">{driver.name}</h1>
                 <div className="flex items-center mt-1">
                    <StarIcon className="w-5 h-5 text-yellow-400 mr-1" />
                    <span className="text-white font-bold text-lg">{driver.rating}</span>
                </div>
            </div>
        </div>

        <div className="bg-brand-gray rounded-xl p-4 space-y-4 mb-6">
            <div className="flex justify-between items-center">
                <span className="text-gray-400">Vehicle</span>
                <span className="text-white font-semibold">{driver.vehicle}</span>
            </div>
             <div className="flex justify-between items-center">
                <span className="text-gray-400">License Plate</span>
                <span className="text-white font-semibold">{driver.licensePlate}</span>
            </div>
             <div className="flex justify-between items-center">
                <span className="text-gray-400">Contact</span>
                <span className="text-white font-semibold">{driver.contactNumber}</span>
            </div>
        </div>

        <div>
            <h2 className="text-xl font-bold mb-2 text-white">Car License</h2>
            <img src={driver.carLicenseUrl} alt="Car License" className="w-full rounded-lg" />
        </div>
      </div>
      
      <div className="sticky bottom-0 p-4 bg-brand-dark border-t border-gray-800">
        <Button onClick={() => onBook(driver)}>Book Ride with {driver.name.split(' ')[0]}</Button>
      </div>
    </div>
);

// Component: BookingFormScreen
const BookingFormScreen = ({ driver, onBack, onConfirmBooking }: { driver: Driver; onBack: () => void; onConfirmBooking: (booking: Booking) => void }) => {
    const [pickup, setPickup] = useState('');
    const [dropoff, setDropoff] = useState('');
    const [tripType, setTripType] = useState<'single'|'round'>('single');

    useEffect(() => {
        // Try to get user's current location
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setPickup(`Current Location (${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)})`);
                },
                () => {
                    setPickup('Could not fetch location');
                }
            );
        }
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const booking: Booking = {
            driver,
            pickupLocation: pickup,
            dropoffLocation: dropoff,
            tripType,
            dateTime: new Date().toISOString(),
            notes: (e.target as any).notes.value
        };
        onConfirmBooking(booking);
    };

    return (
        <div className="bg-brand-dark min-h-screen">
             <div className="p-4 pt-12">
                 <button onClick={onBack} className="flex items-center text-brand-secondary mb-4">
                    <ArrowLeftIcon className="w-5 h-5 mr-2" />
                    Back to Driver Details
                </button>
                <h1 className="text-3xl font-bold text-white mb-2">Book a Ride</h1>
                <p className="text-gray-400 mb-6">You are booking with <span className="font-bold text-white">{driver.name}</span>.</p>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input id="pickup" label="Pickup Location" type="text" value={pickup} onChange={(e) => setPickup(e.target.value)} required />
                    <Input id="dropoff" label="Drop-off Location" type="text" value={dropoff} onChange={(e) => setDropoff(e.target.value)} required />
                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-300">Trip Type</label>
                        <div className="flex space-x-4">
                            <button type="button" onClick={() => setTripType('single')} className={`flex-1 p-3 rounded-lg ${tripType === 'single' ? 'bg-brand-secondary text-white' : 'bg-brand-gray text-gray-300'}`}>Single Trip</button>
                            <button type="button" onClick={() => setTripType('round')} className={`flex-1 p-3 rounded-lg ${tripType === 'round' ? 'bg-brand-secondary text-white' : 'bg-brand-gray text-gray-300'}`}>Round Trip</button>
                        </div>
                    </div>
                     <div className="w-full">
                        <label htmlFor="notes" className="block mb-2 text-sm font-medium text-gray-300">Additional Notes (Optional)</label>
                        <textarea id="notes" rows={3} className="bg-brand-gray border border-gray-600 text-white text-sm rounded-lg focus:ring-brand-secondary focus:border-brand-secondary block w-full p-3"></textarea>
                    </div>
                    <div className="pt-4">
                      <Button type="submit">Confirm Booking</Button>
                    </div>
                </form>
             </div>
        </div>
    );
};


// Component: BookingStatusScreen
const BookingStatusScreen = ({ booking, onFinish }: { booking: Booking; onFinish: () => void }) => (
    <div className="flex flex-col items-center justify-center text-center h-screen bg-brand-dark p-4">
        <div className="max-w-sm">
            <div className="w-24 h-24 bg-brand-secondary rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Booking Successful!</h1>
            <p className="text-gray-300 mb-6">
                Your request has been sent to <span className="font-bold text-white">{booking.driver.name}</span>. Waiting for the driver to accept.
            </p>
            <div className="bg-brand-gray rounded-xl p-4 text-left space-y-2 mb-8">
                <p><span className="text-gray-400">From:</span> <span className="text-white">{booking.pickupLocation}</span></p>
                <p><span className="text-gray-400">To:</span> <span className="text-white">{booking.dropoffLocation}</span></p>
            </div>
            <Button onClick={onFinish} variant="secondary">Back to Dashboard</Button>
        </div>
    </div>
);


export default function App() {
  const [currentView, setCurrentView] = useState<View>(View.ROLE_SELECTION);
  const [userRole, setUserRole] = useState<UserRole>(UserRole.NONE);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
  const [currentBooking, setCurrentBooking] = useState<Booking | null>(null);

  const handleSelectRole = (role: UserRole) => {
    setUserRole(role);
    setCurrentView(View.AUTH);
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
    if (userRole === UserRole.DRIVER) {
        setCurrentView(View.DRIVER_ONBOARDING);
    } else {
        setCurrentView(View.USER_DASHBOARD);
    }
  };
  
  const handleOnboardingComplete = () => {
    // In a real app, you'd show a driver dashboard
    alert("Onboarding complete! You can now receive ride requests.");
    // For this demo, we reset to the role selection
    setCurrentView(View.ROLE_SELECTION);
    setUserRole(UserRole.NONE);
    setIsAuthenticated(false);
  };

  const handleSelectDriver = (driver: Driver) => {
    setSelectedDriver(driver);
    setCurrentView(View.DRIVER_DETAILS);
  };

  const handleBookNow = (driver: Driver) => {
    setSelectedDriver(driver);
    setCurrentView(View.BOOKING_FORM);
  };
  
  const handleConfirmBooking = (booking: Booking) => {
      setCurrentBooking(booking);
      setCurrentView(View.BOOKING_STATUS);
  };

  const handleBack = () => {
    if (currentView === View.DRIVER_DETAILS) {
        setCurrentView(View.USER_DASHBOARD);
        setSelectedDriver(null);
    } else if (currentView === View.BOOKING_FORM) {
        setCurrentView(View.DRIVER_DETAILS);
    }
  };

  const handleFinishBooking = () => {
      setCurrentView(View.USER_DASHBOARD);
      setSelectedDriver(null);
      setCurrentBooking(null);
  }

  const renderContent = () => {
    if (!isAuthenticated) {
      switch (currentView) {
        case View.ROLE_SELECTION:
          return <RoleSelectionScreen onSelectRole={handleSelectRole} />;
        case View.AUTH:
          return <AuthScreen onLogin={handleLogin} role={userRole} />;
        default:
          return <RoleSelectionScreen onSelectRole={handleSelectRole} />;
      }
    }

    switch (currentView) {
        case View.DRIVER_ONBOARDING:
            return <DriverOnboardingScreen onComplete={handleOnboardingComplete} />;
        case View.USER_DASHBOARD:
            return <UserDashboard onSelectDriver={handleSelectDriver} />;
        case View.DRIVER_DETAILS:
            return selectedDriver && <DriverDetailsScreen driver={selectedDriver} onBack={handleBack} onBook={handleBookNow} />;
        case View.BOOKING_FORM:
            return selectedDriver && <BookingFormScreen driver={selectedDriver} onBack={handleBack} onConfirmBooking={handleConfirmBooking} />;
        case View.BOOKING_STATUS:
            return currentBooking && <BookingStatusScreen booking={currentBooking} onFinish={handleFinishBooking} />;
        default:
            // Fallback for any unhandled authenticated state
            setCurrentView(View.USER_DASHBOARD);
            return <UserDashboard onSelectDriver={handleSelectDriver} />;
    }
  };

  return <div className="antialiased">{renderContent()}</div>;
}
