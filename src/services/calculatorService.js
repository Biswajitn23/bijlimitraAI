/**
 * BijliMitra-AI Electricity Cost Calculator Service
 * Implements Odisha Electricity Regulatory Commission (OERC) retail tariff schedules.
 */

export const TARIFF_CATEGORIES = {
    DOMESTIC: {
        id: 'DOMESTIC',
        name: 'Domestic (LT-1)',
        fixedChargePerKw: 40.00,
        slabs: [
            { id: 'slab1', label: '0 – 50 Units', min: 0, max: 50, rate: 3.00 },
            { id: 'slab2', label: '51 – 200 Units', min: 50, max: 200, rate: 4.80 },
            { id: 'slab3', label: '201 – 400 Units', min: 200, max: 400, rate: 5.80 },
            { id: 'slab4', label: 'Above 400 Units', min: 400, max: Infinity, rate: 6.20 },
        ],
        dutyPercent: 5.0,
        fppaPerUnit: 0.15,
        rebatePercent: 2.0,
    },
    COMMERCIAL: {
        id: 'COMMERCIAL',
        name: 'Commercial / General Purpose (GPS)',
        fixedChargePerKw: 250.00,
        slabs: [
            { id: 'comm_flat', label: 'All Units', min: 0, max: Infinity, rate: 7.10 },
        ],
        dutyPercent: 6.0,
        fppaPerUnit: 0.20,
        rebatePercent: 2.0,
    },
    AGRICULTURAL: {
        id: 'AGRICULTURAL',
        name: 'Agricultural / Irrigation (Allied)',
        fixedChargePerKw: 20.00,
        slabs: [
            { id: 'agri_flat', label: 'All Units', min: 0, max: Infinity, rate: 1.50 },
        ],
        dutyPercent: 0.0,
        fppaPerUnit: 0.05,
        rebatePercent: 1.0,
    },
};

export class CalculatorService {
    /**
     * Compute comprehensive bill breakdown from consumed units and configuration
     * @param {number} unitsConsumed - Total units consumed in billing cycle
     * @param {Object} options - { categoryId, sanctionedLoadKw, solarExportUnits, customDutyPercent }
     */
    calculateBill(unitsConsumed, options = {}) {
        const {
            categoryId = 'DOMESTIC',
            sanctionedLoadKw = 3.0,
            solarExportUnits = 0,
            customDutyPercent = null,
        } = options;

        const category = TARIFF_CATEGORIES[categoryId] || TARIFF_CATEGORIES.DOMESTIC;
        const netUnits = Math.max(0, unitsConsumed - solarExportUnits);

        // 1. Telescopic Energy Charges Calculation
        let remainingUnits = netUnits;
        let totalEnergyCharge = 0;
        const slabBreakdown = [];

        for (const slab of category.slabs) {
            if (remainingUnits <= 0) {
                slabBreakdown.push({
                    ...slab,
                    allocatedUnits: 0,
                    cost: 0,
                });
                continue;
            }

            const slabCapacity = slab.max - slab.min;
            const unitsInThisSlab = Math.min(remainingUnits, slabCapacity);
            const cost = unitsInThisSlab * slab.rate;

            slabBreakdown.push({
                ...slab,
                allocatedUnits: unitsInThisSlab,
                cost: parseFloat(cost.toFixed(2)),
            });

            totalEnergyCharge += cost;
            remainingUnits -= unitsInThisSlab;
        }

        // 2. Fixed Charges based on Sanctioned Load
        const fixedCharge = parseFloat((sanctionedLoadKw * category.fixedChargePerKw).toFixed(2));

        // 3. Electricity Duty (ED)
        const dutyRate = customDutyPercent !== null ? customDutyPercent : category.dutyPercent;
        const electricityDuty = parseFloat(((totalEnergyCharge * dutyRate) / 100).toFixed(2));

        // 4. Fuel & Power Purchase Price Adjustment (FPPA)
        const fppaCharge = parseFloat((netUnits * category.fppaPerUnit).toFixed(2));

        // 5. Gross Bill Amount
        const grossAmount = parseFloat(
            (totalEnergyCharge + fixedCharge + electricityDuty + fppaCharge).toFixed(2)
        );

        // 6. Prompt Payment Rebate (2% if paid on or before rebate deadline)
        const promptRebate = parseFloat(((grossAmount * category.rebatePercent) / 100).toFixed(2));
        const netAfterRebate = parseFloat((grossAmount - promptRebate).toFixed(2));

        // 7. Effective Rate per Unit
        const effectiveRatePerUnit = netUnits > 0
            ? parseFloat((grossAmount / netUnits).toFixed(2))
            : 0;

        return {
            unitsConsumed,
            solarExportUnits,
            netUnits,
            sanctionedLoadKw,
            categoryName: category.name,
            totalEnergyCharge: parseFloat(totalEnergyCharge.toFixed(2)),
            fixedCharge,
            electricityDuty,
            fppaCharge,
            grossAmount,
            promptRebate,
            netAfterRebate,
            effectiveRatePerUnit,
            slabBreakdown,
            isSlabSurgeRisk: netUnits >= 200 && netUnits <= 230,
        };
    }

    /**
     * What-If Simulator: compare saving N units
     */
    simulateSavings(currentUnits, targetUnits, options = {}) {
        const curr = this.calculateBill(currentUnits, options);
        const targ = this.calculateBill(targetUnits, options);

        const unitsSaved = Math.max(0, currentUnits - targetUnits);
        const amountSaved = Math.max(0, curr.grossAmount - targ.grossAmount);
        const percentSavings = curr.grossAmount > 0
            ? Math.round((amountSaved / curr.grossAmount) * 100)
            : 0;

        return {
            currentUnits,
            targetUnits,
            unitsSaved,
            currentAmount: curr.grossAmount,
            targetAmount: targ.grossAmount,
            amountSaved: parseFloat(amountSaved.toFixed(2)),
            percentSavings,
            droppedSlab: curr.slabBreakdown.some((s, idx) => s.allocatedUnits > 0 && targ.slabBreakdown[idx].allocatedUnits === 0),
        };
    }
}

export const calculatorService = new CalculatorService();
export default calculatorService;

