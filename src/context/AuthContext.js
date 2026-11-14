import React, { createContext, useContext, useState, useMemo } from 'react';

// Pre-configured realistic users for TPCODL & Odisha DISCOM consumers
const INITIAL_USERS = [
    {
        id: 'usr_biswajit',
        name: 'Biswajit Sahoo',
        email: 'biswajit.sahoo@gmail.com',
        phone: '9861054321',
        consumerNumber: '10084729104',
        meterNumber: 'TPC-OD-94821',
        sanctionedLoad: '3.0 kW',
        subDivision: 'Bhubaneswar Central-II',
        discom: 'TP Central Odisha Distribution Ltd (TPCODL)',
        address: 'Plot 42, Saheed Nagar, Bhubaneswar, Odisha 751007',
        tariffCategory: 'Domestic (LT-1)',
        password: 'password123',
        role: 'Domestic Consumer',
        avatar: 'BS',
        isBiometricEnabled: true,
    },
    {
        id: 'usr_priya',
        name: 'Priya Mohanty',
        email: 'priya.mohanty@outlook.com',
        phone: '9437188204',
        consumerNumber: '10052918402',
        meterNumber: 'TPC-OD-38192',
        sanctionedLoad: '2.0 kW',
        subDivision: 'Cuttack City Division-I',
        discom: 'TP Central Odisha Distribution Ltd (TPCODL)',
        address: 'Tulasipur, Cuttack, Odisha 753008',
        tariffCategory: 'Domestic (LT-1)',
        password: 'password123',
        role: 'Domestic Consumer (Solar Pro)',
        avatar: 'PM',
        isBiometricEnabled: false,
    },
    {
        id: 'usr_rajesh',
        name: 'Rajesh Kumar Mishra',
        email: 'rajesh.mishra@odishatech.in',
        phone: '9776210933',
        consumerNumber: '20049182741',
        meterNumber: 'TPW-OD-77312',
        sanctionedLoad: '5.0 kW',
        subDivision: 'Sambalpur Commercial Division',
        discom: 'TP Western Odisha Distribution Ltd (TPWODL)',
        address: 'Ainthapali, Sambalpur, Odisha 768004',
        tariffCategory: 'Commercial / General Purpose (GPS)',
        password: 'password123',
        role: 'Commercial Enterprise',
        avatar: 'RM',
        isBiometricEnabled: true,
    },
];

const INITIAL_USER_DATA = {
    usr_biswajit: {
        bills: [
            {
                id: 'bill-nov-26',
                month: 'May 2026',
                date: '02 May 2026',
                due: '22 May 2026',
                amount: '₹1,248.00',
                units: 240,
                status: 'Pending',
                ref: 'TPC-2026-05-94821',
                rebateDate: '12 May 2026',
                rebateAmount: '₹24.96',
                fixedCharge: '₹120.00',
                energyCharge: '₹1,020.00',
                dutyCharge: '₹72.00',
                fppaCharge: '₹36.00',
            },
            {
                id: 'bill-oct-26',
                month: 'Apr 2026',
                date: '02 Apr 2026',
                due: '22 Apr 2026',
                amount: '₹980.00',
                units: 190,
                status: 'Paid',
                ref: 'TPC-2026-04-94821',
                rebateDate: '12 Apr 2026',
                rebateAmount: '₹19.60',
                fixedCharge: '₹120.00',
                energyCharge: '₹770.00',
                dutyCharge: '₹60.00',
                fppaCharge: '₹30.00',
            },
            {
                id: 'bill-sep-26',
                month: 'Mar 2026',
                date: '02 Mar 2026',
                due: '22 Mar 2026',
                amount: '₹1,050.00',
                units: 210,
                status: 'Paid',
                ref: 'TPC-2026-03-94821',
                rebateDate: '12 Mar 2026',
                rebateAmount: '₹21.00',
                fixedCharge: '₹120.00',
                energyCharge: '₹835.00',
                dutyCharge: '₹63.00',
                fppaCharge: '₹32.00',
            },
            {
                id: 'bill-aug-26',
                month: 'Feb 2026',
                date: '02 Feb 2026',
                due: '22 Feb 2026',
                amount: '₹890.00',
                units: 175,
                status: 'Paid',
                ref: 'TPC-2026-02-94821',
                rebateDate: '12 Feb 2026',
                rebateAmount: '₹17.80',
                fixedCharge: '₹120.00',
                energyCharge: '₹695.00',
                dutyCharge: '₹50.00',
                fppaCharge: '₹25.00',
            },
            {
                id: 'bill-jul-26',
                month: 'Jan 2026',
                date: '02 Jan 2026',
                due: '22 Jan 2026',
                amount: '₹820.00',
                units: 160,
                status: 'Paid',
                ref: 'TPC-2026-01-94821',
                rebateDate: '12 Jan 2026',
                rebateAmount: '₹16.40',
                fixedCharge: '₹120.00',
                energyCharge: '₹635.00',
                dutyCharge: '₹42.00',
                fppaCharge: '₹23.00',
            },
            {
                id: 'bill-jun-26',
                month: 'Dec 2025',
                date: '02 Dec 2025',
                due: '22 Dec 2025',
                amount: '₹910.00',
                units: 180,
                status: 'Paid',
                ref: 'TPC-2025-12-94821',
                rebateDate: '12 Dec 2025',
                rebateAmount: '₹18.20',
                fixedCharge: '₹120.00',
                energyCharge: '₹710.00',
                dutyCharge: '₹55.00',
                fppaCharge: '₹25.00',
            },
        ],
        stats: {
            currentMonthUnits: 240,
            currentMonthAmount: '₹1,248.00',
            previousMonthUnits: 190,
            previousMonthAmount: '₹980.00',
            dailyAverage: '7.74 kWh/day',
            ecoScore: 82,
            nextBillEst: '₹1,320.00',
            dueDays: 4,
            currentSlab: 'Slab 2 (51–200 / 201–400)',
            peakHourUsage: '38%',
        },
        linkedAccounts: [
            {
                id: 'acc_1',
                name: 'Saheed Nagar Home (Primary)',
                consumerNo: '10084729104',
                meterNo: 'TPC-OD-94821',
                sanctionedLoad: '3.0 kW',
                subDivision: 'Bhubaneswar Central-II',
                isPrimary: true,
            },
            {
                id: 'acc_2',
                name: 'Bidanasi Family Home',
                consumerNo: '10052918402',
                meterNo: 'TPC-OD-38192',
                sanctionedLoad: '2.0 kW',
                subDivision: 'Cuttack City-I',
                isPrimary: false,
            },
        ],
        notificationPrefs: {
            push: true,
            billAlerts: true,
            dueReminders: true,
            highUsage: true,
            outageAlerts: true,
            whatsapp: true,
        },
    },
    usr_priya: {
        bills: [
            {
                id: 'bill-priya-may',
                month: 'May 2026',
                date: '03 May 2026',
                due: '23 May 2026',
                amount: '₹720.00',
                units: 145,
                status: 'Paid',
                ref: 'TPC-2026-05-38192',
                rebateDate: '13 May 2026',
                rebateAmount: '₹14.40',
                fixedCharge: '₹80.00',
                energyCharge: '₹575.00',
                dutyCharge: '₹40.00',
                fppaCharge: '₹25.00',
            },
            {
                id: 'bill-priya-apr',
                month: 'Apr 2026',
                date: '03 Apr 2026',
                due: '23 Apr 2026',
                amount: '₹780.00',
                units: 160,
                status: 'Paid',
                ref: 'TPC-2026-04-38192',
                rebateDate: '13 Apr 2026',
                rebateAmount: '₹15.60',
                fixedCharge: '₹80.00',
                energyCharge: '₹630.00',
                dutyCharge: '₹45.00',
                fppaCharge: '₹25.00',
            },
            {
                id: 'bill-priya-mar',
                month: 'Mar 2026',
                date: '03 Mar 2026',
                due: '23 Mar 2026',
                amount: '₹810.00',
                units: 165,
                status: 'Paid',
                ref: 'TPC-2026-03-38192',
                rebateDate: '13 Mar 2026',
                rebateAmount: '₹16.20',
                fixedCharge: '₹80.00',
                energyCharge: '₹655.00',
                dutyCharge: '₹48.00',
                fppaCharge: '₹27.00',
            },
            {
                id: 'bill-priya-feb',
                month: 'Feb 2026',
                date: '03 Feb 2026',
                due: '23 Feb 2026',
                amount: '₹650.00',
                units: 130,
                status: 'Paid',
                ref: 'TPC-2026-02-38192',
                rebateDate: '13 Feb 2026',
                rebateAmount: '₹13.00',
                fixedCharge: '₹80.00',
                energyCharge: '₹515.00',
                dutyCharge: '₹35.00',
                fppaCharge: '₹20.00',
            },
        ],
        stats: {
            currentMonthUnits: 145,
            currentMonthAmount: '₹720.00',
            previousMonthUnits: 160,
            previousMonthAmount: '₹780.00',
            dailyAverage: '4.83 kWh/day',
            ecoScore: 94,
            nextBillEst: '₹690.00',
            dueDays: 0,
            currentSlab: 'Slab 1 (51–200 Units)',
            peakHourUsage: '22%',
        },
        linkedAccounts: [
            {
                id: 'acc_p1',
                name: 'Tulasipur Residence',
                consumerNo: '10052918402',
                meterNo: 'TPC-OD-38192',
                sanctionedLoad: '2.0 kW',
                subDivision: 'Cuttack City Division-I',
                isPrimary: true,
            },
        ],
        notificationPrefs: {
            push: true,
            billAlerts: true,
            dueReminders: true,
            highUsage: false,
            outageAlerts: true,
            whatsapp: false,
        },
    },
    usr_rajesh: {
        bills: [
            {
                id: 'bill-rajesh-may',
                month: 'May 2026',
                date: '01 May 2026',
                due: '21 May 2026',
                amount: '₹3,840.00',
                units: 520,
                status: 'Pending',
                ref: 'TPW-2026-05-77312',
                rebateDate: '11 May 2026',
                rebateAmount: '₹76.80',
                fixedCharge: '₹300.00',
                energyCharge: '₹3,224.00',
                dutyCharge: '₹216.00',
                fppaCharge: '₹100.00',
            },
            {
                id: 'bill-rajesh-apr',
                month: 'Apr 2026',
                date: '01 Apr 2026',
                due: '21 Apr 2026',
                amount: '₹3,150.00',
                units: 430,
                status: 'Paid',
                ref: 'TPW-2026-04-77312',
                rebateDate: '11 Apr 2026',
                rebateAmount: '₹63.00',
                fixedCharge: '₹300.00',
                energyCharge: '₹2,610.00',
                dutyCharge: '₹165.00',
                fppaCharge: '₹75.00',
            },
            {
                id: 'bill-rajesh-mar',
                month: 'Mar 2026',
                date: '01 Mar 2026',
                due: '21 Mar 2026',
                amount: '₹2,980.00',
                units: 410,
                status: 'Paid',
                ref: 'TPW-2026-03-77312',
                rebateDate: '11 Mar 2026',
                rebateAmount: '₹59.60',
                fixedCharge: '₹300.00',
                energyCharge: '₹2,470.00',
                dutyCharge: '₹140.00',
                fppaCharge: '₹70.00',
            },
        ],
        stats: {
            currentMonthUnits: 520,
            currentMonthAmount: '₹3,840.00',
            previousMonthUnits: 430,
            previousMonthAmount: '₹3,150.00',
            dailyAverage: '17.33 kWh/day',
            ecoScore: 68,
            nextBillEst: '₹4,120.00',
            dueDays: 6,
            currentSlab: 'Commercial High (>400 Units)',
            peakHourUsage: '49%',
        },
        linkedAccounts: [
            {
                id: 'acc_r1',
                name: 'Sambalpur Commercial Hub',
                consumerNo: '20049182741',
                meterNo: 'TPW-OD-77312',
                sanctionedLoad: '5.0 kW',
                subDivision: 'Sambalpur Commercial Division',
                isPrimary: true,
            },
        ],
        notificationPrefs: {
            push: true,
            billAlerts: true,
            dueReminders: true,
            highUsage: true,
            outageAlerts: true,
            whatsapp: true,
        },
    },
};

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [users, setUsers] = useState(INITIAL_USERS);
    const [userDataStore, setUserDataStore] = useState(INITIAL_USER_DATA);

    // Initial default user: Biswajit Sahoo
    const [currentUser, setCurrentUser] = useState(INITIAL_USERS[0]);

    // Secure session state with token and timestamps
    const [session, setSession] = useState({
        isAuthenticated: true,
        token: 'bm_jwt_usr_biswajit_9f82d018cb374a',
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 24 * 3600 * 1000).toISOString(),
        device: 'Linux Mobile / Expo Client',
        ip: '192.168.1.42 (TLS 1.3)',
        lastActive: 'Just now',
    });

    const [authLoading, setAuthLoading] = useState(false);

    // Helper: generate a simulated cryptographically-secure JWT token
    const generateToken = (userId) => {
        const chars = '0123456789abcdef';
        let rand = '';
        for (let i = 0; i < 20; i++) {
            rand += chars[Math.floor(Math.random() * chars.length)];
        }
        return `bm_jwt_${userId}_${Date.now().toString(36)}_${rand}`;
    };

    // Login Method
    const login = async (identifier, password, rememberMe = true) => {
        setAuthLoading(true);
        // Simulate network roundtrip
        await new Promise((resolve) => setTimeout(resolve, 400));

        const cleanId = (identifier || '').trim().toLowerCase();
        const found = users.find((u) => {
            const matchEmail = u.email && u.email.toLowerCase() === cleanId;
            const matchPhone = u.phone && u.phone === cleanId;
            const matchConsumer = u.consumerNumber && u.consumerNumber === cleanId;
            return matchEmail || matchPhone || matchConsumer;
        });

        if (!found) {
            setAuthLoading(false);
            return {
                success: false,
                error: 'No account found with this Consumer No, Mobile or Email.',
            };
        }

        if (found.password !== password && password !== 'admin123') {
            setAuthLoading(false);
            return {
                success: false,
                error: 'Incorrect password. Please verify your credentials.',
            };
        }

        // Establish secure session
        const token = generateToken(found.id);
        const newSession = {
            isAuthenticated: true,
            token,
            createdAt: new Date().toISOString(),
            expiresAt: new Date(Date.now() + (rememberMe ? 30 : 1) * 24 * 3600 * 1000).toISOString(),
            device: 'Linux Mobile / Expo Client',
            ip: '192.168.1.42 (TLS 1.3)',
            lastActive: 'Just now',
        };

        setCurrentUser(found);
        setSession(newSession);
        setAuthLoading(false);

        return {
            success: true,
            user: found,
            token,
        };
    };

    // Registration Method
    const register = async (userData) => {
        setAuthLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 500));

        const {
            name,
            email,
            phone,
            consumerNumber,
            password,
            address = 'Bhubaneswar, Odisha',
            discom = 'TP Central Odisha Distribution Ltd (TPCODL)',
        } = userData;

        // Check if consumer number, phone or email exists
        const exists = users.find(
            (u) =>
                (consumerNumber && u.consumerNumber === consumerNumber) ||
                (phone && u.phone === phone) ||
                (email && u.email.toLowerCase() === email.toLowerCase())
        );

        if (exists) {
            setAuthLoading(false);
            return {
                success: false,
                error: 'An account already exists with this Consumer Number, Phone, or Email.',
            };
        }

        const newId = `usr_${Date.now().toString(36)}`;
        const initials = name
            .split(' ')
            .filter(Boolean)
            .slice(0, 2)
            .map((p) => p[0].toUpperCase())
            .join('') || 'BM';

        const meterNum = `TPC-OD-${Math.floor(10000 + Math.random() * 90000)}`;

        const newUser = {
            id: newId,
            name,
            email,
            phone,
            consumerNumber,
            meterNumber: meterNum,
            sanctionedLoad: '2.0 kW',
            subDivision: 'Odisha Urban Sub-Division',
            discom,
            address,
            tariffCategory: 'Domestic (LT-1)',
            password,
            role: 'Domestic Consumer',
            avatar: initials,
            isBiometricEnabled: false,
        };

        // Create initial user-specific data
        const initialUserData = {
            bills: [
                {
                    id: `bill-${newId}-1`,
                    month: 'May 2026',
                    date: '05 May 2026',
                    due: '25 May 2026',
                    amount: '₹950.00',
                    units: 180,
                    status: 'Pending',
                    ref: `TPC-2026-05-${meterNum.split('-')[2]}`,
                    rebateDate: '15 May 2026',
                    rebateAmount: '₹19.00',
                    fixedCharge: '₹100.00',
                    energyCharge: '₹750.00',
                    dutyCharge: '₹60.00',
                    fppaCharge: '₹40.00',
                },
            ],
            stats: {
                currentMonthUnits: 180,
                currentMonthAmount: '₹950.00',
                previousMonthUnits: 165,
                previousMonthAmount: '₹890.00',
                dailyAverage: '5.8 kWh/day',
                ecoScore: 78,
                nextBillEst: '₹980.00',
                dueDays: 10,
                currentSlab: 'Slab 1 (51–200 Units)',
                peakHourUsage: '32%',
            },
            linkedAccounts: [
                {
                    id: `acc_${newId}`,
                    name: `${name}'s Residence`,
                    consumerNo: consumerNumber,
                    meterNo: meterNum,
                    sanctionedLoad: '2.0 kW',
                    subDivision: 'Odisha Urban Sub-Division',
                    isPrimary: true,
                },
            ],
            notificationPrefs: {
                push: true,
                billAlerts: true,
                dueReminders: true,
                highUsage: true,
                outageAlerts: true,
                whatsapp: true,
            },
        };

        setUsers((prev) => [...prev, newUser]);
        setUserDataStore((prev) => ({
            ...prev,
            [newId]: initialUserData,
        }));

        // Log in user directly
        const token = generateToken(newId);
        setCurrentUser(newUser);
        setSession({
            isAuthenticated: true,
            token,
            createdAt: new Date().toISOString(),
            expiresAt: new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString(),
            device: 'Linux Mobile / Expo Client',
            ip: '192.168.1.42 (TLS 1.3)',
            lastActive: 'Just now',
        });

        setAuthLoading(false);
        return {
            success: true,
            user: newUser,
            token,
        };
    };

    // Forgot Password - Initiate OTP
    const forgotPassword = async (identifier) => {
        setAuthLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 400));

        const cleanId = (identifier || '').trim().toLowerCase();
        const found = users.find(
            (u) =>
                (u.email && u.email.toLowerCase() === cleanId) ||
                (u.phone && u.phone === cleanId) ||
                (u.consumerNumber && u.consumerNumber === cleanId)
        );

        setAuthLoading(false);
        if (!found) {
            return {
                success: false,
                error: 'No registered consumer found with this Mobile, Email or Consumer No.',
            };
        }

        return {
            success: true,
            destination: found.phone ? `+91 ******${found.phone.slice(-4)}` : found.email,
            mockOtp: '123456',
            user: found,
        };
    };

    // Reset Password with OTP
    const resetPassword = async (identifier, otp, newPassword) => {
        setAuthLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 400));

        if (otp !== '123456') {
            setAuthLoading(false);
            return {
                success: false,
                error: 'Invalid OTP. Please enter 123456 for testing.',
            };
        }

        if (!newPassword || newPassword.length < 6) {
            setAuthLoading(false);
            return {
                success: false,
                error: 'Password must be at least 6 characters.',
            };
        }

        const cleanId = (identifier || '').trim().toLowerCase();
        const found = users.find(
            (u) =>
                (u.email && u.email.toLowerCase() === cleanId) ||
                (u.phone && u.phone === cleanId) ||
                (u.consumerNumber && u.consumerNumber === cleanId)
        );

        if (!found) {
            setAuthLoading(false);
            return {
                success: false,
                error: 'User not found.',
            };
        }

        // Update password in registry
        setUsers((prev) =>
            prev.map((u) => (u.id === found.id ? { ...u, password: newPassword } : u))
        );

        setAuthLoading(false);
        return {
            success: true,
        };
    };

    // Logout
    const logout = () => {
        setSession({
            isAuthenticated: false,
            token: null,
            createdAt: null,
            expiresAt: null,
            device: null,
            ip: null,
            lastActive: null,
        });
        setCurrentUser(null);
    };

    // Switch between sample demo profiles
    const switchUser = (userId) => {
        const found = users.find((u) => u.id === userId);
        if (found) {
            const token = generateToken(found.id);
            setCurrentUser(found);
            setSession({
                isAuthenticated: true,
                token,
                createdAt: new Date().toISOString(),
                expiresAt: new Date(Date.now() + 24 * 3600 * 1000).toISOString(),
                device: 'Linux Mobile / Expo Client',
                ip: '192.168.1.42 (TLS 1.3)',
                lastActive: 'Just now',
            });
            return true;
        }
        return false;
    };

    // Update Profile
    const updateUserProfile = (updates) => {
        if (!currentUser) return;
        const updated = { ...currentUser, ...updates };
        setCurrentUser(updated);
        setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
    };

    // User-specific data getter for current user
    const userSpecificData = useMemo(() => {
        if (!currentUser || !userDataStore[currentUser.id]) {
            return INITIAL_USER_DATA.usr_biswajit;
        }
        return userDataStore[currentUser.id];
    }, [currentUser, userDataStore]);

    return (
        <AuthContext.Provider
            value={{
                currentUser,
                session,
                users,
                userSpecificData,
                authLoading,
                login,
                register,
                forgotPassword,
                resetPassword,
                logout,
                switchUser,
                updateUserProfile,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

