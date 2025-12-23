import {
    collection,
    addDoc,
    getDocs,
    doc,
    updateDoc,
    query,
    where,
    setDoc,
    getDoc,
    orderBy
} from "firebase/firestore";
import { db } from "./config";

// User Profile
export const createUserProfile = async (uid, data) => {
    try {
        await setDoc(doc(db, "users", uid), data);
    } catch (error) {
        console.error("Error creating user profile:", error);
        throw error;
    }
};

export const getUserProfile = async (uid) => {
    try {
        const docRef = doc(db, "users", uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return docSnap.data();
        } else {
            return null;
        }
    } catch (error) {
        console.error("Error getting user profile:", error);
        throw error;
    }
};

// Complaints
export const addComplaint = async (complaintData) => {
    try {
        const docRef = await addDoc(collection(db, "complaints"), {
            ...complaintData,
            status: 'Pending',
            createdAt: new Date().toISOString()
        });
        return docRef.id;
    } catch (error) {
        console.error("Error adding complaint:", error);
        throw error;
    }
};

export const getUserComplaints = async (uid) => {
    try {
        const q = query(
            collection(db, "complaints"),
            where("userId", "==", uid),
            orderBy("createdAt", "desc")
        );
        const querySnapshot = await getDocs(q);
        const complaints = [];
        querySnapshot.forEach((doc) => {
            complaints.push({ id: doc.id, ...doc.data() });
        });
        return complaints;
    } catch (error) {
        console.error("Error getting user complaints:", error);
        // orderBy requires an index - if failed, try without orderBy locally (optional, but better to catch)
        throw error;
    }
};

export const getAllComplaints = async () => {
    try {
        const q = query(collection(db, "complaints"), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);

        const complaintsPromises = querySnapshot.docs.map(async (docSnapshot) => {
            const complaintData = docSnapshot.data();
            let userData = {};

            // Join user data
            if (complaintData.userId) {
                const userProfile = await getUserProfile(complaintData.userId);
                if (userProfile) {
                    userData = {
                        userName: userProfile.fullName || 'Unknown',
                        userPhone: userProfile.phone || 'N/A',
                        // email is usually already in complaintData, but fallback:
                        userEmail: complaintData.userEmail || userProfile.email
                    };
                }
            }

            return {
                id: docSnapshot.id,
                ...complaintData,
                ...userData
            };
        });

        const complaints = await Promise.all(complaintsPromises);
        return complaints;
    } catch (error) {
        console.error("Error getting all complaints:", error);
        throw error;
    }
};

export const updateComplaintStatus = async (id, status) => {
    try {
        const complaintRef = doc(db, "complaints", id);
        await updateDoc(complaintRef, { status: status });
    } catch (error) {
        console.error("Error updating complaint status:", error);
        throw error;
    }
};

export const updateComplaintRemarks = async (id, remarks) => {
    try {
        const complaintRef = doc(db, "complaints", id);
        await updateDoc(complaintRef, { adminRemarks: remarks });
    } catch (error) {
        console.error("Error updating complaint remarks:", error);
        throw error;
    }
};

// Contact Messages
export const saveContactMessage = async (messageData) => {
    try {
        await addDoc(collection(db, "contact_messages"), {
            ...messageData,
            createdAt: new Date().toISOString(),
            status: 'New'
        });
    } catch (error) {
        console.error("Error saving contact message:", error);
        throw error;
    }
};

export const getAllMessages = async () => {
    try {
        const q = query(collection(db, "contact_messages"), orderBy("createdAt", "desc"));
        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.error("Error getting messages:", error);
        throw error;
    }
};
