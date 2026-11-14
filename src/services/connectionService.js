/**
 * BijliMitra-AI Multiple Connections Service
 * Manages multiple consumer IDs, linked electricity connections, and meter portfolios.
 */

const INITIAL_CONNECTIONS = {
    usr_biswajit: [
        {
            id: 'conn_1',
            name: 'Saheed Nagar Home',
            consumerNumber: '10084729104',
            meterNumber: 'TPC-OD-94821',
            sanctionedLoad: '3.0 kW',
            subDivision: 'Bhubaneswar Central-II',
            discom: 'TP Central Odisha Distribution Ltd (TPCODL)',
            address: 'Plot 42, Saheed Nagar, Bhubaneswar, Odisha',
            tariffCategory: 'Domestic (LT-1)',
            currentBillAmount: '₹1,248.00',
            currentUnits: 240,
            status: 'Active',
            isPrimary: true,
        },
        {
            id: 'conn_2',
            name: 'Bidanasi Family Home',
            consumerNumber: '10052918402',
            meterNumber: 'TPC-OD-38192',
            sanctionedLoad: '2.0 kW',
            subDivision: 'Cuttack City Division-I',
            discom: 'TP Central Odisha Distribution Ltd (TPCODL)',
            address: 'Tulasipur / Bidanasi, Cuttack, Odisha',
            tariffCategory: 'Domestic (LT-1)',
            currentBillAmount: '₹720.00',
            currentUnits: 145,
            status: 'Active',
            isPrimary: false,
        },
        {
            id: 'conn_3',
            name: 'Puri Beachside Cottage',
            consumerNumber: '10038472910',
            meterNumber: 'TPC-OD-11928',
            sanctionedLoad: '2.0 kW',
            subDivision: 'Puri Coastal Sub-Division',
            discom: 'TP Central Odisha Distribution Ltd (TPCODL)',
            address: 'Chakratirtha Road, Puri, Odisha',
            tariffCategory: 'Domestic (LT-1)',
            currentBillAmount: '₹480.00',
            currentUnits: 95,
            status: 'Active',
            isPrimary: false,
        },
    ],
    usr_priya: [
        {
            id: 'conn_p1',
            name: 'Tulasipur Residence',
            consumerNumber: '10052918402',
            meterNumber: 'TPC-OD-38192',
            sanctionedLoad: '2.0 kW',
            subDivision: 'Cuttack City Division-I',
            discom: 'TP Central Odisha Distribution Ltd (TPCODL)',
            address: 'Tulasipur, Cuttack, Odisha 753008',
            tariffCategory: 'Domestic (LT-1)',
            currentBillAmount: '₹720.00',
            currentUnits: 145,
            status: 'Active',
            isPrimary: true,
        },
    ],
    usr_rajesh: [
        {
            id: 'conn_r1',
            name: 'Sambalpur Commercial Hub',
            consumerNumber: '20049182741',
            meterNumber: 'TPW-OD-77312',
            sanctionedLoad: '5.0 kW',
            subDivision: 'Sambalpur Commercial Division',
            discom: 'TP Western Odisha Distribution Ltd (TPWODL)',
            address: 'Ainthapali, Sambalpur, Odisha 768004',
            tariffCategory: 'Commercial / GPS',
            currentBillAmount: '₹3,840.00',
            currentUnits: 520,
            status: 'Active',
            isPrimary: true,
        },
    ],
};

class ConnectionService {
    constructor() {
        this.connectionsMap = { ...INITIAL_CONNECTIONS };
        this.activeConnectionIdMap = {
            usr_biswajit: 'conn_1',
            usr_priya: 'conn_p1',
            usr_rajesh: 'conn_r1',
        };
        this.listeners = new Set();
    }

    subscribe(listener) {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    }

    notify() {
        this.listeners.forEach((fn) => fn());
    }

    getConnections(userId = 'usr_biswajit') {
        return this.connectionsMap[userId] || this.connectionsMap.usr_biswajit;
    }

    getActiveConnection(userId = 'usr_biswajit') {
        const list = this.getConnections(userId);
        const activeId = this.activeConnectionIdMap[userId];
        return list.find((c) => c.id === activeId) || list[0];
    }

    switchActiveConnection(userId, connectionId) {
        this.activeConnectionIdMap[userId] = connectionId;
        const list = this.getConnections(userId);
        this.connectionsMap[userId] = list.map((c) => ({
            ...c,
            isPrimary: c.id === connectionId,
        }));
        this.notify();
        return this.getActiveConnection(userId);
    }

    addConnection(userId, connectionData) {
        const id = `conn_${Date.now().toString(36)}`;
        const newConnection = {
            id,
            name: connectionData.name || `Connection (${connectionData.consumerNumber.slice(-4)})`,
            consumerNumber: connectionData.consumerNumber,
            meterNumber: connectionData.meterNumber || `TPC-OD-${Math.floor(10000 + Math.random() * 90000)}`,
            sanctionedLoad: connectionData.sanctionedLoad || '2.0 kW',
            subDivision: connectionData.subDivision || 'Odisha Urban Sub-Division',
            discom: connectionData.discom || 'TP Central Odisha Distribution Ltd (TPCODL)',
            address: connectionData.address || 'Odisha Consumer Address',
            tariffCategory: connectionData.tariffCategory || 'Domestic (LT-1)',
            currentBillAmount: '₹850.00',
            currentUnits: 160,
            status: 'Active',
            isPrimary: false,
        };

        if (!this.connectionsMap[userId]) {
            this.connectionsMap[userId] = [];
        }

        this.connectionsMap[userId].push(newConnection);
        this.notify();
        return newConnection;
    }

    deleteConnection(userId, connectionId) {
        if (!this.connectionsMap[userId]) return false;
        this.connectionsMap[userId] = this.connectionsMap[userId].filter(
            (c) => c.id !== connectionId
        );
        this.notify();
        return true;
    }

    getPortfolioSummary(userId = 'usr_biswajit') {
        const list = this.getConnections(userId);
        const totalUnits = list.reduce((sum, c) => sum + (c.currentUnits || 0), 0);
        const totalAmount = list.reduce((sum, c) => {
            const val = parseFloat(String(c.currentBillAmount).replace(/[^0-9.]/g, '')) || 0;
            return sum + val;
        }, 0);

        return {
            totalConnections: list.length,
            totalUnits,
            totalAmount: `₹${totalAmount.toLocaleString('en-IN')}.00`,
            connections: list,
        };
    }
}

export const connectionService = new ConnectionService();
export default connectionService;

