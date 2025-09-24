/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState, useRef, useMemo } from "react";
import feather from "feather-icons";
import { Outlet } from 'react-router-dom';
import AppContext from '../context/AppContext';
import Header from './Header';
import Footer from './Footer';

// Default export: AyurSutra component
// Usage: import AyurSutra from './AyurSutra.React.jsx' and render <AyurSutra /> inside your React app

export default function AyurSutra() {
  // Theme
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("theme") || "light";
    } catch (e) {
      return "light";
    }
  });

  // Auth & UI state
  const [currentUser, setCurrentUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ayur_user')) || null; } catch { return null; }
  });
  const [userRole, setUserRole] = useState(() => {
    try { return localStorage.getItem('ayur_role') || null; } catch { return null; }
  });
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [isPatientDashboard, setIsPatientDashboard] = useState(false);
  
  // Booking modal state
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedTreatment, setSelectedTreatment] = useState('');
  const [treatmentCharge, setTreatmentCharge] = useState(0);
  const [bookingForm, setBookingForm] = useState({
    date: '',
    time: '',
    reason: '',
    phone: '',
    treatment: ''
  });

  // Treatment options with charges
  const treatmentOptions = [
    { id: 'consultation', name: 'General Consultation', charge: 0 },
    { id: 'panchakarma', name: 'Panchakarma Therapy', charge: 1500 },
    { id: 'abhyanga', name: 'Abhyanga (Oil Massage)', charge: 2000 },
    { id: 'shirodhara', name: 'Shirodhara', charge: 2500 },
    { id: 'nasya', name: 'Nasya Treatment', charge: 1800 },
    { id: 'basti', name: 'Basti (Enema Therapy)', charge: 2200 },
  ];

  // Refs
  const particlesRef = useRef(null);
  const mainContentRef = useRef(null);
  const revealsRef = useRef([]);

  // Doctors state with more details
  const [doctors, setDoctors] = useState([
    { 
      id: 1, 
      name: "Dr. Rajesh Kumar", 
      specialization: "Panchakarma Specialist", 
      experience: "15 years", 
      rating: 4.9, 
      available: true, 
      nextSlot: "Today 2:00 PM",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      specialties: ["Panchakarma", "Detoxification", "Rheumatology"],
      languages: ["Hindi", "English", "Sanskrit"],
      about: "Dr. Rajesh Kumar is a renowned Panchakarma specialist with over 15 years of experience in traditional Ayurvedic treatments.",
      consultationFee: 800
    },
    { 
      id: 2, 
      name: "Dr. Priya Sharma", 
      specialization: "Ayurvedic Medicine", 
      experience: "12 years", 
      rating: 4.8, 
      available: true, 
      nextSlot: "Tomorrow 10:00 AM",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      specialties: ["Women's Health", "Digestive Disorders", "Stress Management"],
      languages: ["Hindi", "English", "Gujarati"],
      about: "Dr. Priya Sharma specializes in women's health and holistic wellness through Ayurveda.",
      consultationFee: 1000
    },
    { 
      id: 3, 
      name: "Dr. Arun Patel", 
      specialization: "Herbal Medicine", 
      experience: "20 years", 
      rating: 4.9, 
      available: false, 
      nextSlot: "Dec 26 3:00 PM",
      image: "https://randomuser.me/api/portraits/men/22.jpg",
      specialties: ["Herbal Formulations", "Skin Diseases", "Respiratory Disorders"],
      languages: ["Hindi", "English", "Marathi"],
      about: "With 20 years of experience, Dr. Arun Patel is an expert in herbal medicine and natural healing.",
      consultationFee: 1200
    }
  ]);

  // Search and filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    specialization: '',
    experience: '',
    availability: 'all',
    sortBy: 'rating'
  });
  const [userLocation, setUserLocation] = useState(null);
  const [nearbyHospitals, setNearbyHospitals] = useState([]);
  const [showHospitals, setShowHospitals] = useState(false);

  // Get user's current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          // In a real app, you would call an API to get nearby hospitals
          // For demo, we'll use mock data
          findNearbyHospitals(position.coords.latitude, position.coords.longitude);
        },
        (error) => {
          console.error("Error getting location:", error);
          // Use default location if geolocation is denied
          setUserLocation({ lat: 28.6139, lng: 77.2090 }); // Default to Delhi
        }
      );
    }
  }, []);

  // Mock function to find nearby hospitals (replace with actual API call)
  const findNearbyHospitals = (lat, lng) => {
    // This is mock data - in a real app, you would use Google Maps API or similar
    const mockHospitals = [
      { 
        id: 1, 
        name: 'AIIMS AYUSH Hospital', 
        address: 'Ansari Nagar, New Delhi',
        distance: '1.2 km',
        contact: '011-26588500',
        lat: 28.6239, 
        lng: 77.2090
      },
      { 
        id: 2, 
        name: 'National Institute of Ayurveda', 
        address: 'Sector 23, Rohini, Delhi',
        distance: '3.5 km',
        contact: '011-27251166',
        lat: 28.6339, 
        lng: 77.2190
      },
      { 
        id: 3, 
        name: 'AyurSutra Wellness Center', 
        address: 'Connaught Place, New Delhi',
        distance: '2.1 km',
        contact: '011-23345678',
        lat: 28.6289, 
        lng: 77.2060
      }
    ];
    
    // Sort by distance (in a real app, you would calculate actual distances)
    const sortedHospitals = [...mockHospitals].sort((a, b) => {
      return parseFloat(a.distance) - parseFloat(b.distance);
    });
    
    setNearbyHospitals(sortedHospitals);
  };

  // Filter doctors based on search and filters
  const filteredDoctors = useMemo(() => {
    return doctors.filter(doctor => {
      const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesSpecialization = !filters.specialization || 
                                  doctor.specialization === filters.specialization;
      
      const matchesExperience = !filters.experience || 
                              parseInt(doctor.experience) >= parseInt(filters.experience);
      
      const matchesAvailability = filters.availability === 'all' || 
                                (filters.availability === 'available' && doctor.available);
      
      return matchesSearch && matchesSpecialization && matchesExperience && matchesAvailability;
    }).sort((a, b) => {
      if (filters.sortBy === 'rating') {
        return b.rating - a.rating;
      } else if (filters.sortBy === 'experience') {
        return parseInt(b.experience) - parseInt(a.experience);
      } else if (filters.sortBy === 'fee') {
        return a.consultationFee - b.consultationFee;
      }
      return 0;
    });
  }, [doctors, searchTerm, filters]);

  // Get unique specializations for filter dropdown
  const specializations = useMemo(() => {
    const unique = new Set(doctors.map(doc => doc.specialization));
    return Array.from(unique);
  }, [doctors]);


  // Appointments state with more details
  const [appointments, setAppointments] = useState([
    { 
      id: 1, 
      patientId: 1, 
      patientName: currentUser?.name || "Priya Sharma", 
      doctorId: 1, 
      doctorName: "Dr. Rajesh Kumar",
      date: "2025-01-15", 
      time: "10:00", 
      type: "Consultation", 
      status: "completed",
      notes: "Initial consultation for chronic back pain",
      prescription: "Recommended Panchakarma therapy and herbal supplements"
    },
    { 
      id: 2, 
      patientId: 1,
      patientName: currentUser?.name || "Amit Singh", 
      doctorId: 2, 
      doctorName: "Dr. Priya Sharma",
      date: "2025-01-16", 
      time: "14:00", 
      type: "Follow-up", 
      status: "upcoming",
      notes: "Follow-up for digestive issues",
      prescription: null
    },
  ]);

  // Medical history state
  const [medicalHistory, setMedicalHistory] = useState(() => {
    try { 
      return JSON.parse(localStorage.getItem('ayur_medical_history')) || [
        {
          id: 1,
          condition: "Chronic Back Pain",
          diagnosisDate: "2024-06-15",
          status: "Ongoing",
          notes: "Lower back pain due to prolonged sitting",
          treatments: ["Panchakarma Therapy", "Herbal Supplements"]
        },
        {
          id: 2,
          condition: "Acid Reflux",
          diagnosisDate: "2024-09-10",
          status: "Under Control",
          notes: "Mild acid reflux, managed with diet and lifestyle changes",
          treatments: ["Diet Modifications", "Herbal Formulations"]
        }
      ];
    } catch { 
      return [];
    }
  });

  // Save medical history to localStorage
  useEffect(() => {
    try { 
      localStorage.setItem('ayur_medical_history', JSON.stringify(medicalHistory)); 
    } catch (e) {}
  }, [medicalHistory]);

  // Get suggested doctors based on medical history
  const getSuggestedDoctors = () => {
    const conditions = medicalHistory.map(h => h.condition.toLowerCase());
    const treatments = medicalHistory.flatMap(h => h.treatments).map(t => t.toLowerCase());
    
    return doctors.filter(doctor => {
      const doctorSpecialties = doctor.specialties.map(s => s.toLowerCase());
      return (
        doctorSpecialties.some(specialty => 
          conditions.some(condition => condition.includes(specialty) || specialty.includes(condition)) ||
          treatments.some(treatment => treatment.includes(specialty) || specialty.includes(treatment))
        )
      );
    });
  };

  const suggestedDoctors = getSuggestedDoctors();
  
  // Get appointments with a specific doctor
  const getAppointmentsWithDoctor = (doctorId) => {
    return appointments.filter(appt => 
      appt.doctorId === doctorId && appt.patientId === currentUser?.id
    );
  };

  // Get doctor by ID
  const getDoctorById = (id) => doctors.find(doc => doc.id === id);

  // Persist to localStorage
  useEffect(() => {
    try {
      const savedDoctors = localStorage.getItem('ayur_doctors');
      const savedAppointments = localStorage.getItem('ayur_appointments');
      if (savedDoctors) setDoctors(JSON.parse(savedDoctors));
      if (savedAppointments) setAppointments(JSON.parse(savedAppointments));
    } catch (e) {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    try { localStorage.setItem('ayur_doctors', JSON.stringify(doctors)); } catch (e) {}
  }, [doctors]);

  useEffect(() => {
    try { localStorage.setItem('ayur_appointments', JSON.stringify(appointments)); } catch (e) {}
  }, [appointments]);

  // Persist auth
  useEffect(() => {
    try { localStorage.setItem('ayur_user', JSON.stringify(currentUser)); } catch {}
  }, [currentUser]);
  useEffect(() => {
    try { if (userRole) localStorage.setItem('ayur_role', userRole); else localStorage.removeItem('ayur_role'); } catch {}
  }, [userRole]);

  // Effect: apply theme to document element
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {}
    updateThemeIcon();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme]);

  // Feather icons helper
  // Call to update feather icons after DOM changes

  function updateThemeIcon() {
    // For accessibility we keep a small data attribute on the body (icon handled in JSX)
    // We'll call feather.replace after updating DOM
    setTimeout(() => {
      try { feather.replace(); } catch (e) {}
    }, 50);
  }

  // Particles creation
  useEffect(() => {
    // Ensure feather icons render once on mount as well
    try { feather.replace(); } catch (e) {}

    let particleIntervals = [];
    let globalInterval = null;

    function createParticles() {
      const container = particlesRef.current;
      if (!container) return;
      const particleCount = 15;

      for (let i = 0; i < particleCount; i++) {
        const timeout = setTimeout(() => {
          const particle = document.createElement("div");
          particle.className = "particle";
          particle.style.left = Math.random() * 100 + "%";
          particle.style.animationDelay = Math.random() * 15 + "s";
          particle.style.animationDuration = (Math.random() * 10 + 10) + "s";
          container.appendChild(particle);

          // remove after 20s
          const removeTimeout = setTimeout(() => {
            if (particle.parentNode) particle.parentNode.removeChild(particle);
          }, 20000);

          particleIntervals.push(removeTimeout);
        }, i * 200);
        particleIntervals.push(timeout);
      }
    }

    createParticles();
    globalInterval = setInterval(createParticles, 15000);

    return () => {
      if (globalInterval) clearInterval(globalInterval);
      particleIntervals.forEach((id) => clearTimeout(id));
    };
  }, []);

  // Modal close on ESC
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") {
        setShowLogin(false);
        setShowRegister(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Smooth scrolling for internal anchors
  useEffect(() => {
    function handler(e) {
      const anchor = e.target.closest("a[href^='#']");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  // Scroll reveal & intersection observer for cards
  useEffect(() => {
    const reveals = document.querySelectorAll(".scroll-reveal");
    const onScroll = () => {
      reveals.forEach((reveal) => {
        const windowHeight = window.innerHeight;
        const revealTop = reveal.getBoundingClientRect().top;
        const revealPoint = 150;
        if (revealTop < windowHeight - revealPoint) {
          reveal.classList.add("revealed");
        }
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll);

    // Intersection observer for cards stagger
    const cards = document.querySelectorAll(".dashboard-card, .feature-card, .stat-card");
    const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -100px 0px" };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0) scale(1)";
          }, index * 100);
        }
      });
    }, observerOptions);

    cards.forEach((card, index) => {
      card.style.opacity = "0";
      card.style.transform = "translateY(30px) scale(0.95)";
      card.style.transition = `opacity 0.8s ease ${index * 0.1}s, transform 0.8s ease ${index * 0.1}s`;
      observer.observe(card);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  // Typing effect for hero title
  useEffect(() => {
    const heroTitle = document.querySelector(".hero h1");
    if (!heroTitle) return;
    const text = "AyurSutra";
    heroTitle.innerHTML = "";
    let i = 0;
    let mounted = true;

    function type() {
      if (!mounted) return;
      if (i < text.length) {
        heroTitle.innerHTML += text.charAt(i);
        i++;
        setTimeout(type, 150);
      }
    }
    type();

    return () => {
      mounted = false;
    };
  }, []);

  // Stats animation
  useEffect(() => {
    function animateStats() {
      const statNumbers = document.querySelectorAll(".stat-number");
      statNumbers.forEach((stat) => {
        const finalNumber = stat.innerText;
        let currentNumber = 0;
        const numeric = parseInt(finalNumber);
        const increment = finalNumber.includes("%") ? numeric / 20 : numeric / 10;
        const counter = setInterval(() => {
          currentNumber += increment;
          if (currentNumber >= numeric) {
            stat.innerText = finalNumber;
            clearInterval(counter);
          } else {
            stat.innerText = Math.floor(currentNumber) + (finalNumber.includes("%") ? "%" : "");
          }
        }, 50);
      });
    }

    // Trigger when patient dashboard shown
    if (isPatientDashboard) animateStats();
  }, [isPatientDashboard]);

  // Login form submit
  function handleLogin(e) {
    e.preventDefault();
    const form = e.target;
    const userType = form.userType.value;
    const email = form.email.value;
    const submitBtn = form.querySelector("button[type=submit]");

    if (userType && email) {
      submitBtn.innerHTML = "Logging in...";
      submitBtn.disabled = true;
      setTimeout(() => {
        setShowLogin(false);
        if (userType === "patient") {
          // hide main content and show patient dashboard
          setIsPatientDashboard(true);
        } else {
          alert(`Welcome to ${userType.charAt(0).toUpperCase() + userType.slice(1)} Dashboard! \n\nFull dashboard interface coming soon with advanced features tailored for your role.`);
        }
        submitBtn.innerHTML = "Login to Dashboard";
        submitBtn.disabled = false;
      }, 1500);
    }
  }

  // Register form submit
  function handleRegister(e) {
    e.preventDefault();
    const form = e.target;
    const fullName = form.fullName.value;
    const userType = form.regUserType.value;
    const submitBtn = form.querySelector("button[type=submit]");

    if (fullName && userType) {
      submitBtn.innerHTML = "Creating Account...";
      submitBtn.disabled = true;
      setTimeout(() => {
        alert(`Welcome to AyurSutra, ${fullName}! \n\nYour ${userType} account has been created successfully. Please login with your credentials.`);
        setShowRegister(false);
        setShowLogin(true);
        submitBtn.innerHTML = "Create Account";
        submitBtn.disabled = false;
      }, 1500);
    }
  }

  // Handle booking form input change
  const handleBookingChange = (e) => {
    const { name, value } = e.target;
    setBookingForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle booking submission
  const handleBookAppointment = (e) => {
    e.preventDefault();
    if (!currentUser) {
      alert('Please login to book an appointment');
      setShowLogin(true);
      return;
    }

    if (!selectedDoctor) return;

    const newAppointment = {
      id: appointments.length + 1,
      patientId: currentUser.id,
      patientName: currentUser.name,
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      date: bookingForm.date,
      time: bookingForm.time,
      type: 'Consultation',
      status: 'upcoming',
      notes: bookingForm.reason,
      phone: bookingForm.phone,
      treatment: bookingForm.treatment,
      treatmentCharge: treatmentCharge,
      totalCharge: selectedDoctor.consultationFee + treatmentCharge
    };

    setAppointments(prev => [...prev, newAppointment]);
    
    // Reset form and close modal
    setBookingForm({
      date: '',
      time: '',
      reason: '',
      phone: '',
      treatment: ''
    });
    setSelectedDoctor(null);
    setSelectedTreatment('');
    setTreatmentCharge(0);
    setShowBookingModal(false);
    
    alert(`Appointment booked successfully with ${selectedDoctor.name} on ${newAppointment.date} at ${newAppointment.time}\n\nTotal Charges: ₹${newAppointment.totalCharge} (Consultation: ₹${selectedDoctor.consultationFee} + Treatment: ₹${treatmentCharge})`);
  };

  // Open booking modal with selected doctor
  const openBookingModal = (doctor) => {
    if (!currentUser) {
      alert('Please login to book an appointment');
      setShowLogin(true);
      return;
    }
    setSelectedDoctor(doctor);
    setShowBookingModal(true);
  };

  function logout() {
    if (window.confirm("Are you sure you want to logout?")) {
      setCurrentUser(null);
      setUserRole(null);
      setIsPatientDashboard(false);
    }
  }

  return (
    <AppContext.Provider value={{
      theme, setTheme,
      currentUser, setCurrentUser,
      userRole, setUserRole,
      doctors, setDoctors,
      appointments, setAppointments,
      medicalHistory, setMedicalHistory,
      showLogin, setShowLogin,
      showRegister, setShowRegister,
      isPatientDashboard, setIsPatientDashboard,
      logout,
      getAppointmentsWithDoctor,
      getDoctorById,
      suggestedDoctors,
      openBookingModal
    }}>
    <div>
      {/* Inline CSS preserved from original file */}
      <style>{`
      * { margin: 0; padding: 0; box-sizing: border-box; }
      :root { --primary-green: #1b4d3e; --secondary-green: #2d7a5f; --accent-gold: #d4af37; --light-green: #e8f5e8; --background: #ffffff; --surface: #f8fffe; --surface-elevated: #ffffff; --text-primary: #1a1a1a; --text-secondary: #4a5568; --text-muted: #718096; --border: #e2e8f0; --border-hover: #cbd5e0; --shadow: 0 4px 12px rgba(0, 0, 0, 0.15); --shadow-lg: 0 20px 25px rgba(0, 0, 0, 0.15); --gradient-primary: linear-gradient(135deg, #1b4d3e 0%, #2d7a5f 100%); --gradient-accent: linear-gradient(135deg, #d4af37 0%, #b8860b 100%); --gradient-bg: linear-gradient(135deg, #e8f5e8 0%, #f0f8ff 100%); }
      [data-theme="dark"] { --primary-green: #4ade80; --secondary-green: #22c55e; --accent-gold: #fbbf24; --light-green: #1f2937; --background: #0f172a; --surface: #1e293b; --surface-elevated: #334155; --text-primary: #f8fafc; --text-secondary: #cbd5e1; --text-muted: #94a3b8; --border: #334155; --border-hover: #475569; --shadow: 0 4px 12px rgba(0, 0, 0, 0.4); --shadow-lg: 0 20px 25px rgba(0, 0, 0, 0.4); --gradient-primary: linear-gradient(135deg, #4ade80 0%, #22c55e 100%); --gradient-accent: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%); --gradient-bg: linear-gradient(135deg, #1e293b 0%, #334155 100%); }
      body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: var(--text-primary); background: var(--background); transition: all 0.3s ease; overflow-x: hidden; }
      .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; position: relative; z-index: 2; }
      .animated-bg { position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 0; overflow: hidden; }
      .floating-shapes { position: absolute; width: 100%; height: 100%; }
      .shape { position: absolute; opacity: 0.1; animation: float 20s infinite ease-in-out; }
      .shape:nth-child(1) { top: 10%; left: 10%; width: 80px; height: 80px; background: var(--gradient-primary); border-radius: 50%; animation-delay: 0s; }
      .shape:nth-child(2) { top: 20%; right: 10%; width: 120px; height: 60px; background: var(--gradient-accent); border-radius: 30px; animation-delay: 3s; }
      .shape:nth-child(3) { bottom: 30%; left: 5%; width: 100px; height: 100px; background: var(--gradient-primary); border-radius: 20px; animation-delay: 6s; transform: rotate(45deg); }
      .shape:nth-child(4) { bottom: 20%; right: 20%; width: 90px; height: 90px; background: var(--gradient-accent); border-radius: 50%; animation-delay: 9s; }
      .shape:nth-child(5) { top: 50%; left: 50%; width: 60px; height: 150px; background: var(--gradient-primary); border-radius: 30px; animation-delay: 12s; }
      @keyframes float { 0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.1; } 33% { transform: translateY(-30px) rotate(120deg); opacity: 0.2; } 66% { transform: translateY(30px) rotate(240deg); opacity: 0.15; } }
      .particles { position: absolute; width: 100%; height: 100%; }
      .particle { position: absolute; width: 4px; height: 4px; background: var(--primary-green); border-radius: 50%; opacity: 0.3; animation: rise 15s infinite linear; }
      @keyframes rise { 0% { bottom: -10px; opacity: 0; transform: translateX(0px); } 10% { opacity: 0.3; } 90% { opacity: 0.3; } 100% { bottom: 100vh; opacity: 0; transform: translateX(100px); } }
      .header { position: sticky; top: 0; background: linear-gradient(135deg, rgba(27,77,62,0.9), rgba(45,122,95,0.85)); color: var(--surface-elevated); padding: 0.75rem 0; box-shadow: var(--shadow); z-index: 20; backdrop-filter: blur(12px); border-bottom: 1px solid rgba(255,255,255,0.08); }
      .nav { display: flex; justify-content: space-between; align-items: center; gap: 1rem; }
      .logo { font-size: 2rem; font-weight: 800; color: var(--accent-gold); letter-spacing: 0.5px; text-shadow: 2px 2px 6px rgba(0,0,0,0.25); }
      .nav-links { display: flex; list-style: none; gap: 1rem; padding: 0.25rem; border-radius: 12px; }
      .nav-links a { color: var(--surface-elevated); text-decoration: none; font-weight: 700; transition: all 0.25s ease; padding: 0.5rem 0.9rem; border-radius: 10px; letter-spacing: 0.2px; }
      .nav-links a:hover { color: var(--background); background: rgba(255, 255, 255, 0.12); transform: translateY(-1px); box-shadow: 0 6px 14px rgba(0,0,0,0.12) inset; }
      .nav-links a.active { color: var(--background); background: rgba(255, 255, 255, 0.22); box-shadow: 0 10px 20px rgba(0,0,0,0.18) inset; }
      .nav-controls { display: flex; align-items: center; gap: 1rem; }
      .theme-toggle { background: rgba(255,255,255,0.08); border: 2px solid rgba(255,255,255,0.25); border-radius: 14px; width: 54px; height: 44px; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.35s ease; color: var(--surface-elevated); box-shadow: 0 4px 16px rgba(0,0,0,0.12); }
      .theme-toggle:hover { background: var(--accent-gold); color: var(--background); transform: rotate(180deg) scale(1.05); }
      .auth-buttons { display: flex; gap: 1rem; }
      .btn { padding: 0.8rem 1.25rem; border: none; border-radius: 12px; cursor: pointer; font-weight: 700; text-decoration: none; display: inline-block; transition: all 0.28s ease; position: relative; overflow: hidden; font-size: 0.95rem; }
      .btn::before { content: ''; position: absolute; top: 0; left: -100%; width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent); transition: left 0.5s; }
      .btn:hover::before { left: 100%; }
      .btn-primary { background: var(--gradient-accent); color: var(--background); box-shadow: var(--shadow); border: 1px solid rgba(0,0,0,0.05); }
      .btn-secondary { background: rgba(255,255,255,0.08); color: var(--surface-elevated); border: 2px solid rgba(255,255,255,0.25); }
      .btn:hover { transform: translateY(-2px); box-shadow: var(--shadow-lg); }
      .hero { background: var(--gradient-bg); padding: 8rem 0; text-align: center; position: relative; z-index: 1; min-height: 80vh; display: flex; align-items: center; }
      .hero-content { position: relative; z-index: 2; }
      .hero h1 { font-size: 4rem; margin-bottom: 1.5rem; color: var(--text-primary); text-shadow: 2px 2px 4px rgba(0,0,0,0.1); animation: fadeInUp 1s ease; }
      .hero p { font-size: 1.4rem; margin-bottom: 3rem; color: var(--text-secondary); max-width: 700px; margin-left: auto; margin-right: auto; animation: fadeInUp 1s ease 0.2s both; }
      .cta-buttons { display: flex; gap: 1.5rem; justify-content: center; flex-wrap: wrap; animation: fadeInUp 1s ease 0.4s both; }
      @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
      .dashboard-preview { padding: 8rem 0; background: var(--surface); position: relative; z-index: 1; }
      .section-title { text-align: center; font-size: 3rem; margin-bottom: 4rem; color: var(--text-primary); font-weight: 700; position: relative; }
      .section-title::after { content: ''; position: absolute; bottom: -10px; left: 50%; transform: translateX(-50%); width: 100px; height: 4px; background: var(--gradient-accent); border-radius: 2px; }
      .dashboard-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 2.5rem; margin-top: 4rem; }
      .dashboard-card { background: var(--surface-elevated); border-radius: 20px; padding: 3rem; box-shadow: var(--shadow); border: 1px solid var(--border); transition: all 0.4s ease; position: relative; overflow: hidden; }
      .dashboard-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 4px; background: var(--gradient-primary); }
      .dashboard-card:hover { transform: translateY(-10px) scale(1.02); box-shadow: var(--shadow-lg); border-color: var(--primary-green); }
      .card-icon { background: var(--gradient-primary); border-radius: 50%; width: 80px; height: 80px; display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem; box-shadow: var(--shadow); }
      .card-icon i { color: var(--surface-elevated); font-size: 2rem; }
      .card-title { font-size: 1.5rem; margin-bottom: 1rem; color: var(--text-primary); font-weight: 600; }
      .dashboard-card p { color: var(--text-secondary); font-size: 1.1rem; line-height: 1.8; }
      .features { padding: 8rem 0; background: var(--background); position: relative; z-index: 1; }
      .features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 3rem; }
      .feature-card { background: var(--surface-elevated); padding: 3rem; border-radius: 20px; text-align: center; box-shadow: var(--shadow); transition: all 0.4s ease; border: 1px solid var(--border); position: relative; }
      .feature-card:hover { transform: translateY(-8px); box-shadow: var(--shadow-lg); border-color: var(--primary-green); }
      .feature-icon { background: var(--gradient-primary); border-radius: 50%; width: 100px; height: 100px; display: flex; align-items: center; justify-content: center; margin: 0 auto 2rem; box-shadow: var(--shadow); transition: all 0.3s ease; }
      .feature-card:hover .feature-icon { transform: scale(1.1) rotate(5deg); }
      .feature-icon i { color: var(--surface-elevated); font-size: 2.5rem; }
      .feature-card h3 { color: var(--text-primary); font-size: 1.4rem; margin-bottom: 1rem; font-weight: 600; }
      .feature-card p { color: var(--text-secondary); font-size: 1.05rem; line-height: 1.7; }
      .modal { 
        display: none; 
        position: fixed; 
        z-index: 1000; 
        left: 0; 
        top: 0; 
        width: 100%; 
        height: 100%; 
        background-color: rgba(0,0,0,0.7); 
        backdrop-filter: blur(5px); 
        animation: fadeIn 0.3s;
        overflow-y: auto; 
        padding: 20px 0;
      }
      .modal.show { 
        display: block; 
      }
      .modal-content { 
        background: var(--surface-elevated); 
        margin: 2% auto; 
        padding: 2.5rem; 
        border-radius: 20px; 
        width: 90%; 
        max-width: 600px; 
        max-height: 90vh;
        overflow-y: auto;
        position: relative; 
        animation: slideIn 0.4s ease; 
        box-shadow: var(--shadow-lg); 
        border: 1px solid var(--border);
      }
      @media (max-height: 700px) {
        .modal-content {
          margin: 10px auto;
          padding: 1.5rem;
        }
      }
      @keyframes fadeIn { from {opacity: 0;} to {opacity: 1;} }
      @keyframes slideIn { from {transform: translateY(-50px) scale(0.9); opacity: 0;} to {transform: translateY(0) scale(1); opacity: 1;} }
      .close { color: var(--text-muted); float: right; font-size: 32px; font-weight: bold; cursor: pointer; position: absolute; top: 1.5rem; right: 2rem; transition: all 0.3s ease; }
      .close:hover { color: var(--primary-green); transform: scale(1.1); }
      .form-group { margin-bottom: 2rem; }
      .form-group label { display: block; margin-bottom: 0.75rem; font-weight: 600; color: var(--text-primary); font-size: 1.05rem; }
      .form-group input, .form-group select { width: 100%; padding: 1rem; border: 2px solid var(--border); border-radius: 12px; font-size: 1.05rem; transition: all 0.3s ease; background: var(--surface); color: var(--text-primary); }
      .form-group input:focus, .form-group select:focus { outline: none; border-color: var(--primary-green); box-shadow: 0 0 0 3px rgba(45, 122, 95, 0.1); transform: translateY(-2px); }
      .patient-dashboard { display: none; padding: 3rem 0; background: var(--surface); min-height: 100vh; }
      .patient-dashboard.show { display: block; }
      .dashboard-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 3rem; padding-bottom: 2rem; border-bottom: 2px solid var(--border); }
      .welcome-text { font-size: 2rem; color: var(--text-primary); font-weight: 600; }
      .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem; margin-bottom: 3rem; }
      .stat-card { background: var(--gradient-primary); color: var(--surface-elevated); padding: 2.5rem; border-radius: 20px; text-align: center; box-shadow: var(--shadow); transition: all 0.3s ease; border: 1px solid var(--border); }
      .stat-card:hover { transform: translateY(-5px) scale(1.02); }
      .stat-number { font-size: 3rem; font-weight: bold; margin-bottom: 1rem; }
      .appointments-section, .treatments-section { background: var(--surface-elevated); border-radius: 20px; padding: 3rem; margin-bottom: 3rem; box-shadow: var(--shadow); border: 1px solid var(--border); }
      .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
      .section-header h3 { color: var(--text-primary); font-size: 1.5rem; font-weight: 600; }
      .appointment-card { border: 2px solid var(--border); border-radius: 16px; padding: 1.5rem; margin-bottom: 1.5rem; display: flex; justify-content: space-between; align-items: center; transition: all 0.3s ease; background: var(--surface); }
      .appointment-card:hover { border-color: var(--primary-green); transform: translateX(5px); box-shadow: var(--shadow); }
      .appointment-info h4 { color: var(--text-primary); margin-bottom: 0.5rem; font-size: 1.2rem; font-weight: 600; }
      .appointment-info p { color: var(--text-secondary); margin-bottom: 0.25rem; }
      .appointment-info small { color: var(--text-muted); }
      .appointment-status { padding: 0.5rem 1.25rem; border-radius: 25px; font-size: 0.9rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; }
      .status-upcoming { background: var(--light-green); color: var(--primary-green); }
      .status-completed { background: #e8f5e8; color: #2e7d32; }
      .footer { background: var(--gradient-primary); color: var(--surface-elevated); padding: 2rem 0 1rem; margin-top: 3rem; position: relative; z-index: 2; border-top: 1px solid rgba(255, 255, 255, 0.1); }
      .footer-content { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 2rem; margin-bottom: 1.5rem; }
      .footer-section h3 { color: var(--accent-gold); margin-bottom: 1rem; font-size: 1.1rem; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; }
      .footer-section a { color: var(--surface-elevated); text-decoration: none; display: block; margin-bottom: 0.5rem; transition: all 0.2s ease; padding: 0.2rem 0; font-size: 0.9rem; opacity: 0.85; }
      .footer-section a:hover { color: var(--accent-gold); transform: translateX(3px); opacity: 1; }
      @media (max-width: 768px) { 
        .nav-links { display: none; } 
        .hero h1 { font-size: 2.8rem; } 
        .hero p { font-size: 1.2rem; } 
        .cta-buttons { flex-direction: column; align-items: center; } 
        .dashboard-header { flex-direction: column; gap: 1.5rem; text-align: center; } 
        .modal-content { padding: 2rem; margin: 10% auto; } 
        .dashboard-grid { grid-template-columns: 1fr; } 
        .footer-content { grid-template-columns: 1fr; gap: 1.5rem; text-align: center; }
        .footer-section p { margin: 0; line-height: 1.5; font-size: 0.9rem; opacity: 0.9; }
        .footer-section a { display: inline-block; margin: 0 0.75rem 0.5rem 0; }
      }
      .scroll-reveal { opacity: 0; transform: translateY(50px); transition: all 0.8s ease; }
      .scroll-reveal.revealed { opacity: 1; transform: translateY(0); }
      `}</style>

      {/* Animated Background */}
      <div className="animated-bg">
        <div className="floating-shapes">
          <div className="shape" />
          <div className="shape" />
          <div className="shape" />
          <div className="shape" />
          <div className="shape" />
        </div>
        <div className="particles" id="particles" ref={particlesRef} />
      </div>

      {/* Header */}
      <div className="header">
        <div className="container">
          <nav className="nav">
            <div className="logo">AyurSutra</div>
            <div className="nav-controls">
              <button 
                className="btn btn-secondary" 
                onClick={() => setShowAboutModal(true)}
                style={{ 
                  marginRight: '1rem',
                  width: '40px',
                  height: '40px',
                  padding: '0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '50%'
                }}
                title="About Us"
              >
                <i data-feather="info" style={{ width: '20px', height: '20px' }}></i>
              </button>
              {currentUser ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span>Welcome, {currentUser.name}</span>
                  <button className="btn btn-primary" onClick={logout}>
                    Logout
                  </button>
                </div>
              ) : (
                <div className="auth-buttons">
                  <button className="btn btn-secondary" onClick={() => setShowLogin(true)}>
                    Login
                  </button>
                  <button className="btn btn-primary" onClick={() => { setShowRegister(true); setShowLogin(false); }}>
                    Register
                  </button>
                </div>
              )}
            </div>
          </nav>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="container" style={{ margin: '2rem auto' }}>
        <div className="search-container" style={{ 
          background: 'var(--surface-elevated)', 
          padding: '1.5rem', 
          borderRadius: '12px', 
          boxShadow: 'var(--shadow)',
          marginBottom: '2rem'
        }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr auto', 
            gap: '1rem',
            marginBottom: '1.5rem'
          }}>
            <div className="search-box" style={{ position: 'relative' }}>
              <input
                type="text"
                placeholder="Search doctors by name or specialization..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.8rem 1rem 0.8rem 3rem',
                  borderRadius: '8px',
                  border: '2px solid var(--border)',
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'all 0.3s ease'
                }}
              />
              <i 
                data-feather="search" 
                style={{
                  position: 'absolute',
                  left: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)'
                }}
              ></i>
            </div>
            <button 
              className="btn btn-primary" 
              onClick={() => setShowHospitals(!showHospitals)}
              style={{ whiteSpace: 'nowrap' }}
            >
              <i data-feather="map-pin" style={{ marginRight: '0.5rem' }}></i>
              {showHospitals ? 'Hide' : 'Show'} Nearby Hospitals
            </button>
          </div>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', 
            gap: '1rem',
            marginBottom: '1rem'
          }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Specialization</label>
              <select
                value={filters.specialization}
                onChange={(e) => setFilters({...filters, specialization: e.target.value})}
                style={{
                  width: '100%',
                  padding: '0.6rem',
                  borderRadius: '8px',
                  border: '2px solid var(--border)',
                  background: 'var(--surface)'
                }}
              >
                <option value="">All Specializations</option>
                {specializations.map((spec, index) => (
                  <option key={index} value={spec}>{spec}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Min. Experience</label>
              <select
                value={filters.experience}
                onChange={(e) => setFilters({...filters, experience: e.target.value})}
                style={{
                  width: '100%',
                  padding: '0.6rem',
                  borderRadius: '8px',
                  border: '2px solid var(--border)',
                  background: 'var(--surface)'
                }}
              >
                <option value="">Any Experience</option>
                <option value="5">5+ years</option>
                <option value="10">10+ years</option>
                <option value="15">15+ years</option>
                <option value="20">20+ years</option>
              </select>
            </div>
            
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Availability</label>
              <select
                value={filters.availability}
                onChange={(e) => setFilters({...filters, availability: e.target.value})}
                style={{
                  width: '100%',
                  padding: '0.6rem',
                  borderRadius: '8px',
                  border: '2px solid var(--border)',
                  background: 'var(--surface)'
                }}
              >
                <option value="all">All Doctors</option>
                <option value="available">Available Now</option>
              </select>
            </div>
            
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Sort By</label>
              <select
                value={filters.sortBy}
                onChange={(e) => setFilters({...filters, sortBy: e.target.value})}
                style={{
                  width: '100%',
                  padding: '0.6rem',
                  borderRadius: '8px',
                  border: '2px solid var(--border)',
                  background: 'var(--surface)'
                }}
              >
                <option value="rating">Highest Rated</option>
                <option value="experience">Most Experienced</option>
                <option value="fee">Lowest Fee</option>
              </select>
            </div>
          </div>
        </div>
        
        {/* Nearby Hospitals Section */}
        {showHospitals && (
          <div className="hospitals-container" style={{ 
            background: 'var(--surface-elevated)', 
            padding: '1.5rem', 
            borderRadius: '12px', 
            boxShadow: 'var(--shadow)',
            marginBottom: '2rem'
          }}>
            <h3 style={{ 
              marginTop: 0, 
              marginBottom: '1.5rem',
              color: 'var(--primary-green)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <i data-feather="map-pin" style={{ width: '20px', height: '20px' }}></i>
              Nearby AYUSH Hospitals
            </h3>
            
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
              gap: '1rem' 
            }}>
              {nearbyHospitals.map(hospital => (
                <div key={hospital.id} style={{
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  padding: '1rem',
                  transition: 'all 0.3s ease'
                }}>
                  <h4 style={{ margin: '0 0 0.5rem', color: 'var(--text-primary)' }}>{hospital.name}</h4>
                  <p style={{ margin: '0.25rem 0', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    <i data-feather="map-pin" style={{ width: '14px', height: '14px', marginRight: '0.5rem' }}></i>
                    {hospital.address}
                  </p>
                  <p style={{ margin: '0.25rem 0', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    <i data-feather="navigation" style={{ width: '14px', height: '14px', marginRight: '0.5rem' }}></i>
                    {hospital.distance} away
                  </p>
                  <p style={{ margin: '0.25rem 0', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    <i data-feather="phone" style={{ width: '14px', height: '14px', marginRight: '0.5rem' }}></i>
                    {hospital.contact}
                  </p>
                  <button 
                    className="btn btn-primary" 
                    style={{
                      marginTop: '1rem',
                      padding: '0.5rem 1rem',
                      fontSize: '0.9rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}
                    onClick={() => {
                      // In a real app, this would open the location in maps
                      window.open(`https://www.google.com/maps?q=${hospital.lat},${hospital.lng}`, '_blank');
                    }}
                  >
                    <i data-feather="map" style={{ width: '16px', height: '16px' }}></i>
                    View on Map
                  </button>
                </div>
              ))}
            </div>
            
            {userLocation && (
              <p style={{ 
                margin: '1rem 0 0', 
                fontSize: '0.85rem',
                color: 'var(--text-muted)',
                fontStyle: 'italic',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <i data-feather="info" style={{ width: '16px', height: '16px' }}></i>
                Showing hospitals near your current location
              </p>
            )}
          </div>
        )}
      </div>
      
      {/* Outlet */}
      <Outlet />

      {/* Modal for Login */}
      <div className={`modal ${showLogin ? 'show' : ''}`}>
        <div className="modal-content">
          <span className="close" onClick={() => setShowLogin(false)}>&times;</span>
          <h2>Login to Dashboard</h2>
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="userType">I am a:</label>
              <select id="userType" name="userType" required>
                <option value="">Select your role</option>
                <option value="patient">Patient</option>
                <option value="doctor">Doctor</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="email">Email:</label>
              <input type="email" id="email" name="email" placeholder="Enter your email" required />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password:</label>
              <input type="password" id="password" name="password" placeholder="Enter your password" required />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Login to Dashboard</button>
          </form>
          <p style={{ marginTop: '1rem', textAlign: 'center' }}>
            Don't have an account?{' '}
            <a href="#" onClick={(e) => { e.preventDefault(); setShowLogin(false); setShowRegister(true); }} style={{ color: 'var(--primary-green)', fontWeight: 600 }}>Register here</a>
          </p>
        </div>
      </div>

      {/* About Modal */}
      <div className={`modal ${showAboutModal ? 'show' : ''}`}>
        <div className="modal-content">
          <span className="close" onClick={() => setShowAboutModal(false)}>&times;</span>
          <h2>About Ayurveda & AYUSH</h2>
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: 'var(--primary-green)' }}>What is Ayurveda?</h3>
            <p>Ayurveda is an ancient holistic healing system that originated in India over 3,000 years ago. It's based on the belief that health and wellness depend on a delicate balance between the mind, body, and spirit.</p>
            
            <h3 style={{ color: 'var(--primary-green)', marginTop: '1.5rem' }}>Key Principles of Ayurveda</h3>
            <ul style={{ paddingLeft: '1.5rem' }}>
              <li>Based on the concept of five elements (space, air, fire, water, earth)</li>
              <li>Three doshas (Vata, Pitta, Kapha) that govern physiological activities</li>
              <li>Focus on prevention and health maintenance</li>
              <li>Personalized treatments based on individual constitution</li>
            </ul>

            <h3 style={{ color: 'var(--primary-green)', marginTop: '1.5rem' }}>About AYUSH</h3>
            <p>AYUSH stands for Ayurveda, Yoga & Naturopathy, Unani, Siddha, and Homeopathy. It's a government initiative to promote traditional medicine systems in India.</p>
            
            <h3 style={{ color: 'var(--primary-green)', marginTop: '1.5rem' }}>Our Mission</h3>
            <p>At AyurSutra, we're committed to bringing authentic Ayurvedic treatments and consultations to your doorstep, combining ancient wisdom with modern convenience.</p>
          </div>
          <button 
            className="btn btn-primary" 
            onClick={() => setShowAboutModal(false)}
            style={{ width: '100%' }}
          >
            Close
          </button>
        </div>
      </div>

      {/* Modal for Booking Appointment */}
      <div className={`modal ${showBookingModal ? 'show' : ''}`}>
        <div className="modal-content">
          <span className="close" onClick={() => setShowBookingModal(false)}>&times;</span>
          <h2>Book an Appointment</h2>
          {selectedDoctor && (
            <div style={{ marginBottom: '2rem', padding: '1.5rem', background: 'var(--light-green)', borderRadius: '12px' }}>
              <h3 style={{ marginTop: 0, color: 'var(--primary-green)' }}>Dr. {selectedDoctor.name}</h3>
              <p style={{ margin: '0.5rem 0', color: 'var(--text-secondary)' }}>{selectedDoctor.specialization}</p>
              <p style={{ margin: '0.5rem 0', color: 'var(--text-secondary)' }}>Experience: {selectedDoctor.experience}</p>
              <div style={{ margin: '1rem 0', padding: '1rem', background: 'rgba(255,255,255,0.5)', borderRadius: '8px' }}>
                <p style={{ margin: '0.5rem 0', color: 'var(--text-primary)', fontWeight: 600 }}>Charges Breakdown:</p>
                <p style={{ margin: '0.5rem 0', color: 'var(--text-secondary)' }}>Consultation Fee: ₹{selectedDoctor.consultationFee}</p>
                <p style={{ margin: '0.5rem 0', color: 'var(--text-secondary)' }}>
                  Treatment Charge: {selectedTreatment ? `₹${treatmentCharge}` : 'Not selected'}
                </p>
                <p style={{ margin: '1rem 0 0', paddingTop: '0.5rem', borderTop: '1px dashed var(--border)', color: 'var(--primary-green)', fontWeight: 600, fontSize: '1.1rem' }}>
                  Total: ₹{selectedDoctor.consultationFee + treatmentCharge}
                </p>
              </div>
            </div>
          )}
          
          <form onSubmit={handleBookAppointment}>
            <div className="form-group">
              <label htmlFor="date">Appointment Date:</label>
              <input 
                type="date" 
                id="date" 
                name="date" 
                value={bookingForm.date}
                onChange={handleBookingChange}
                min={new Date().toISOString().split('T')[0]}
                required 
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="time">Preferred Time:</label>
              <select 
                id="time" 
                name="time" 
                value={bookingForm.time}
                onChange={handleBookingChange}
                required
              >
                <option value="">Select a time slot</option>
                <option value="09:00 AM">09:00 AM - 10:00 AM</option>
                <option value="10:00 AM">10:00 AM - 11:00 AM</option>
                <option value="11:00 AM">11:00 AM - 12:00 PM</option>
                <option value="02:00 PM">02:00 PM - 03:00 PM</option>
                <option value="03:00 PM">03:00 PM - 04:00 PM</option>
                <option value="04:00 PM">04:00 PM - 05:00 PM</option>
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="phone">Phone Number:</label>
              <input 
                type="tel" 
                id="phone" 
                name="phone" 
                placeholder="Enter your phone number" 
                value={bookingForm.phone}
                onChange={handleBookingChange}
                pattern="[0-9]{10}"
                required 
              />
              <small style={{ display: 'block', marginTop: '0.5rem', color: 'var(--text-muted)' }}>We'll send a confirmation to this number</small>
            </div>

            <div className="form-group">
              <label htmlFor="treatment">Select Treatment (Optional):</label>
              <select
                id="treatment"
                name="treatment"
                value={bookingForm.treatment}
                onChange={(e) => {
                  const selected = treatmentOptions.find(t => t.id === e.target.value);
                  setSelectedTreatment(selected?.id || '');
                  setTreatmentCharge(selected?.charge || 0);
                  setBookingForm(prev => ({
                    ...prev,
                    treatment: selected?.id || ''
                  }));
                }}
                style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '2px solid var(--border)' }}
              >
                <option value="">Select a treatment (optional)</option>
                {treatmentOptions.map(treatment => (
                  <option key={treatment.id} value={treatment.id}>
                    {treatment.name} {treatment.charge > 0 ? `(₹${treatment.charge})` : ''}
                  </option>
                ))}
              </select>
              <small style={{ display: 'block', marginTop: '0.5rem', color: 'var(--text-muted)' }}>
                {selectedTreatment && treatmentCharge > 0 
                  ? `Selected: ${treatmentOptions.find(t => t.id === selectedTreatment)?.name} (₹${treatmentCharge})`
                  : 'No treatment selected'}
              </small>
            </div>
            
            <div className="form-group">
              <label htmlFor="reason">Reason for Visit:</label>
              <textarea 
                id="reason" 
                name="reason" 
                placeholder="Briefly describe the reason for your visit" 
                value={bookingForm.reason}
                onChange={handleBookingChange}
                rows="4"
                style={{ 
                  width: '100%', 
                  padding: '0.8rem', 
                  borderRadius: '8px', 
                  border: '2px solid var(--border)', 
                  fontFamily: 'inherit',
                  resize: 'vertical',
                  minHeight: '100px'
                }}
              ></textarea>
            </div>
            
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
              Confirm Booking
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
    </AppContext.Provider>
  );
}