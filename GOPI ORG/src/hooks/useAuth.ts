import { useState, useEffect } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { UserProfile } from '../types';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      if (!firebaseUser) {
        setProfile(null);
        setLoading(false);
      } else {
        // Fetch profile
        const profileRef = doc(db, 'users', firebaseUser.uid);
        const unsubscribeProfile = onSnapshot(profileRef, (docSnap) => {
          if (docSnap.exists()) {
            setProfile({ uid: firebaseUser.uid, ...docSnap.data() } as UserProfile);
          } else {
            // Check if it's the default admin
            const defaultAdmins = ['yash2000nd@gmail.com', 'nbdabasiya@gmail.com'];
            if (defaultAdmins.includes(firebaseUser.email || '')) {
              setProfile({
                uid: firebaseUser.uid,
                email: firebaseUser.email || '',
                role: 'admin',
                displayName: firebaseUser.displayName || 'Admin'
              });
            } else {
              setProfile(null);
            }
          }
          setLoading(false);
        }, (error) => {
          console.error("Error fetching profile:", error);
          setLoading(false);
        });
        return () => unsubscribeProfile();
      }
    });

    return () => unsubscribe();
  }, []);

  return { user, profile, loading, isAdmin: profile?.role === 'admin', isManager: profile?.role === 'manager' || profile?.role === 'admin', isEmployee: !!profile };
}
