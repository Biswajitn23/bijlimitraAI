
import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    Pressable,
    TextInput,
    Alert,
    Image,
    TouchableOpacity,
    ActivityIndicator,
    Modal,
    Share,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import { useLanguage } from '../context/LanguageContext';

const money = (n) => `₹${n.toLocaleString('en-IN')}`;

function Header({ title, subtitle, icon }) {
    return (
        <View style={s.header}>
            <View style={s.headerIcon}>
                <Ionicons name={icon} size={21} color={colors.primary} />
            </View>
            <View>
                <Text style={s.heading}>{title}</Text>
                {subtitle ? <Text style={s.subheading}>{subtitle}</Text> : null}
            </View>
        </View>
    );
}

function Card({ children, style }) {
    return <View style={[s.card, style]}>{children}</View>;
}

function Tag({ children, color = colors.success, bg = colors.successSoft }) {
    return (
        <View style={[s.tag, { backgroundColor: bg }]}>
            <Text style={{ color, fontSize: 10, fontWeight: '800' }}>
                {children}
            </Text>
        </View>
    );
}

function Action({ title, icon = 'chevron-forward', onPress }) {
    return (
        <Pressable style={s.action} onPress={onPress}>
            <Text style={s.actionText}>{title}</Text>
            <Ionicons name={icon} size={17} color={colors.primary} />
        </Pressable>
    );
}

const sampleBills = [
    {
        id: 'bill-nov-26',
        month: 'November 2026',
        billingPeriod: '01 Oct 2026 – 31 Oct 2026',
        dueDate: '18 Nov 2026',
        date: 'Due in 4 Days · Due on 18 Nov',
        amount: 2480,
        units: 312,
        status: 'Pending',
        tone: 'normal',
        ref: 'TP-992014',
        prevReading: '14,548',
        currReading: '14,860',
        tariffSlab: 'LT Domestic · Slab 3',
        energyCharge: 1934.40,
        fixedCharge: 140.00,
        dutyAndTax: 405.60,
    },
    {
        id: 'bill-sep-26',
        month: 'September 2026',
        billingPeriod: '01 Aug 2026 – 31 Aug 2026',
        dueDate: '20 Sep 2026',
        date: 'Paid on 20 Sep · Ref: TP-884920',
        amount: 2690,
        units: 338,
        status: 'Paid',
        tone: 'normal',
        ref: 'TP-884920',
        prevReading: '14,210',
        currReading: '14,548',
        tariffSlab: 'LT Domestic · Slab 3',
        energyCharge: 2095.60,
        fixedCharge: 140.00,
        dutyAndTax: 454.40,
        paymentDate: '20 Sep 2026, 04:32 PM',
        paymentMode: 'PhonePe UPI',
        txnId: 'TXN99281726019',
    },
    {
        id: 'bill-aug-26',
        month: 'August 2026',
        billingPeriod: '01 Jul 2026 – 31 Jul 2026',
        dueDate: '18 Aug 2026',
        date: 'Paid on 18 Aug · Ref: TP-741029',
        amount: 3140,
        units: 392,
        status: 'Paid',
        tone: 'high',
        ref: 'TP-741029',
        prevReading: '13,818',
        currReading: '14,210',
        tariffSlab: 'LT Domestic · Slab 3',
        energyCharge: 2465.20,
        fixedCharge: 140.00,
        dutyAndTax: 534.80,
        paymentDate: '18 Aug 2026, 11:15 AM',
        paymentMode: 'Google Pay',
        txnId: 'TXN88273619283',
    },
    {
        id: 'bill-jul-26',
        month: 'July 2026',
        billingPeriod: '01 Jun 2026 – 30 Jun 2026',
        dueDate: '22 Jul 2026',
        date: 'Paid on 22 Jul · Ref: TP-612998',
        amount: 2980,
        units: 370,
        status: 'Paid',
        tone: 'normal',
        ref: 'TP-612998',
        prevReading: '13,448',
        currReading: '13,818',
        tariffSlab: 'LT Domestic · Slab 3',
        energyCharge: 2320.00,
        fixedCharge: 140.00,
        dutyAndTax: 520.00,
        paymentDate: '22 Jul 2026, 07:45 PM',
        paymentMode: 'Paytm UPI',
        txnId: 'TXN77362514092',
    },
    {
        id: 'bill-jun-26',
        month: 'June 2026',
        billingPeriod: '01 May 2026 – 31 May 2026',
        dueDate: '19 Jun 2026',
        date: 'Paid on 19 Jun · Ref: TP-550182',
        amount: 3420,
        units: 420,
        status: 'Paid',
        tone: 'high',
        ref: 'TP-550182',
        prevReading: '13,028',
        currReading: '13,448',
        tariffSlab: 'LT Domestic · Slab 3',
        energyCharge: 2685.00,
        fixedCharge: 140.00,
        dutyAndTax: 595.00,
        paymentDate: '19 Jun 2026, 02:10 PM',
        paymentMode: 'PhonePe UPI',
        txnId: 'TXN66251403928',
    },
    {
        id: 'bill-may-26',
        month: 'May 2026',
        billingPeriod: '01 Apr 2026 – 30 Apr 2026',
        dueDate: '17 May 2026',
        date: 'Paid on 17 May · Ref: TP-449182',
        amount: 2980,
        units: 365,
        status: 'Paid',
        tone: 'normal',
        ref: 'TP-449182',
        prevReading: '12,663',
        currReading: '13,028',
        tariffSlab: 'LT Domestic · Slab 3',
        energyCharge: 2320.00,
        fixedCharge: 140.00,
        dutyAndTax: 520.00,
        paymentDate: '17 May 2026, 09:30 AM',
        paymentMode: 'HDFC NetBanking',
        txnId: 'TXN55192837461',
    },
];

// -------------------- BILL UPLOAD --------------------

const MAX_BILL_FILE_SIZE = 10 * 1024 * 1024; // 10 MB
const ALLOWED_IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.heic', '.heif'];
const ALLOWED_IMAGE_MIMES = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/webp',
    'image/heic',
    'image/heif',
];

function BillUpload() {
    const [bill, setBill] = useState(null);
    const [isAnalysing, setIsAnalysing] = useState(false);
    const [extractedData, setExtractedData] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState({
        consumerName: '',
        consumerId: '',
        provider: '',
        billingPeriod: '',
        unitsConsumed: '',
        amount: '',
        dueDate: '',
    });

    const formatSize = (bytes) => {
        if (!bytes || typeof bytes !== 'number') return null;
        if (bytes < 1024) return `${bytes} B`;
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
        return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    };

    const validateAsset = (asset) => {
        if (!asset || !asset.uri) {
            Alert.alert('Invalid Selection', 'No valid image was selected.');
            return false;
        }

        // Validate type
        if (asset.type && asset.type !== 'image') {
            Alert.alert(
                'Invalid File Type',
                'Only image files (JPG, PNG, WEBP, HEIC) are supported. Please select a valid electricity bill image.'
            );
            return false;
        }

        const uriLower = (asset.uri || '').toLowerCase();
        const nameLower = (asset.fileName || '').toLowerCase();
        const mimeLower = (asset.mimeType || '').toLowerCase();

        const hasValidExt = ALLOWED_IMAGE_EXTENSIONS.some(
            (ext) => uriLower.endsWith(ext) || nameLower.endsWith(ext)
        );
        const hasValidMime = mimeLower
            ? ALLOWED_IMAGE_MIMES.some((m) => mimeLower.includes(m))
            : true;

        if (!hasValidExt && mimeLower && !hasValidMime) {
            Alert.alert(
                'Unsupported File Format',
                'Please upload a JPG, PNG, WEBP, or HEIC image of your electricity bill.'
            );
            return false;
        }

        // Validate size
        if (asset.fileSize && asset.fileSize > MAX_BILL_FILE_SIZE) {
            const sizeMb = (asset.fileSize / (1024 * 1024)).toFixed(1);
            Alert.alert(
                'File Too Large',
                `The selected file is ${sizeMb} MB. Please upload an image under 10 MB.`
            );
            return false;
        }

        return true;
    };

    const pickBill = async () => {
        try {
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ['images'],
                allowsEditing: true,
                quality: 0.85,
            });

            if (!result.canceled && result.assets && result.assets.length > 0) {
                const asset = result.assets[0];
                if (validateAsset(asset)) {
                    setBill(asset);
                    setExtractedData(null);
                    setIsEditing(false);
                }
            }
        } catch (error) {
            Alert.alert('Error', 'Unable to pick image. Please try again.');
        }
    };

    const captureBill = async () => {
        try {
            const permission = await ImagePicker.requestCameraPermissionsAsync();

            if (!permission.granted) {
                Alert.alert(
                    'Permission Required',
                    'Please grant camera access to capture a photo of your electricity bill.'
                );
                return;
            }

            const result = await ImagePicker.launchCameraAsync({
                allowsEditing: true,
                quality: 0.85,
            });

            if (!result.canceled && result.assets && result.assets.length > 0) {
                const asset = result.assets[0];
                if (validateAsset(asset)) {
                    setBill(asset);
                    setExtractedData(null);
                    setIsEditing(false);
                }
            }
        } catch (error) {
            Alert.alert('Error', 'Unable to open camera. Please try again.');
        }
    };

    const promptReplace = () => {
        Alert.alert(
            'Replace Bill Image',
            'How would you like to select the replacement bill?',
            [
                { text: 'Take Photo', onPress: captureBill },
                { text: 'Choose from Gallery', onPress: pickBill },
                { text: 'Cancel', style: 'cancel' },
            ]
        );
    };

    const confirmRemove = () => {
        Alert.alert(
            'Remove Bill',
            'Are you sure you want to remove the selected bill image?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Remove',
                    style: 'destructive',
                    onPress: () => {
                        setBill(null);
                        setExtractedData(null);
                        setIsEditing(false);
                    },
                },
            ]
        );
    };

    const analyseBill = () => {
        setIsAnalysing(true);
        setTimeout(() => {
            const sampleExtracted = {
                consumerName: 'Rajesh Mohanty',
                consumerId: '0418 9204 1120',
                provider: 'TP Central Odisha Distribution Ltd (TPCODL)',
                billingPeriod: '01 Oct 2026 – 31 Oct 2026',
                unitsConsumed: '312',
                amount: '2480.00',
                dueDate: '18 Nov 2026',
                isEdited: false,
            };
            setExtractedData(sampleExtracted);
            setEditForm(sampleExtracted);
            setIsAnalysing(false);
        }, 1200);
    };

    const startEditing = () => {
        setEditForm({ ...extractedData });
        setIsEditing(true);
    };

    const cancelEditing = () => {
        setEditForm({ ...extractedData });
        setIsEditing(false);
    };

    const saveEditing = () => {
        if (!editForm.consumerName.trim()) {
            Alert.alert('Required', 'Consumer Name is required.');
            return;
        }
        if (!editForm.consumerId.trim()) {
            Alert.alert('Required', 'Consumer ID is required.');
            return;
        }
        if (!editForm.amount.trim()) {
            Alert.alert('Required', 'Bill amount is required.');
            return;
        }
        setExtractedData({
            ...editForm,
            isEdited: true,
        });
        setIsEditing(false);
        Alert.alert('Details Updated', 'Your corrections have been saved successfully.');
    };

    const confirmBill = () => {
        Alert.alert(
            'Bill Confirmed',
            `Electricity bill for ${extractedData.consumerName} (₹${parseFloat(extractedData.amount || 0).toLocaleString('en-IN')}) has been verified and added to your records.`,
            [{ text: 'OK' }]
        );
    };

    const fileSizeLabel = bill ? formatSize(bill.fileSize) : null;
    const fileNameLabel = bill?.fileName || 'bill-image.jpg';

    return (
        <View style={uploadStyles.card}>
            <View style={uploadStyles.headerRow}>
                <View style={uploadStyles.iconWrap}>
                    <Ionicons
                        name={extractedData ? 'receipt-outline' : 'document-text-outline'}
                        size={20}
                        color={colors.primary}
                    />
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={uploadStyles.title}>
                        {extractedData
                            ? 'Extracted Bill Details'
                            : bill
                                ? 'Electricity Bill Attached'
                                : 'Upload Electricity Bill'}
                    </Text>
                    <Text style={uploadStyles.subtitle}>
                        {extractedData
                            ? 'Review extracted fields and edit any incorrect information'
                            : bill
                                ? 'Review or replace before running AI analysis'
                                : 'Upload a bill or capture a photo (JPG, PNG · Max 10MB)'}
                    </Text>
                </View>
            </View>

            {/* CASE 1: EXTRACTED DATA VIEW / EDIT */}
            {extractedData ? (
                <View style={uploadStyles.previewContainer}>
                    {/* Status Badge */}
                    <View style={uploadStyles.badgeRow}>
                        {extractedData.isEdited ? (
                            <View style={uploadStyles.editedBadge}>
                                <Text style={uploadStyles.editedBadgeText}>
                                    ✓ Verified & Edited by User
                                </Text>
                            </View>
                        ) : (
                            <View style={uploadStyles.aiBadge}>
                                <Text style={uploadStyles.aiBadgeText}>
                                    ✦ AI Extracted · 98% Confidence
                                </Text>
                            </View>
                        )}

                        <TouchableOpacity
                            onPress={promptReplace}
                            style={uploadStyles.thumbnailBadge}
                        >
                            <Ionicons name="image-outline" size={13} color={colors.primary} />
                            <Text style={uploadStyles.thumbnailBadgeText}>View / Replace Image</Text>
                        </TouchableOpacity>
                    </View>

                    {isEditing ? (
                        /* EDIT FORM */
                        <View style={uploadStyles.editSection}>
                            <Text style={uploadStyles.editSectionTitle}>Edit Bill Details</Text>
                            <Text style={uploadStyles.editSectionSubtitle}>
                                Update any fields that were read incorrectly by OCR.
                            </Text>

                            <View style={uploadStyles.fieldGroup}>
                                <Text style={uploadStyles.fieldLabel}>Consumer Name</Text>
                                <TextInput
                                    value={editForm.consumerName}
                                    onChangeText={(txt) => setEditForm({ ...editForm, consumerName: txt })}
                                    style={uploadStyles.textInput}
                                    placeholder="e.g. Rajesh Mohanty"
                                    placeholderTextColor={colors.grey}
                                />
                            </View>

                            <View style={uploadStyles.fieldGroup}>
                                <Text style={uploadStyles.fieldLabel}>Consumer ID / Number</Text>
                                <TextInput
                                    value={editForm.consumerId}
                                    onChangeText={(txt) => setEditForm({ ...editForm, consumerId: txt })}
                                    style={uploadStyles.textInput}
                                    placeholder="e.g. 0418 9204 1120"
                                    placeholderTextColor={colors.grey}
                                />
                            </View>

                            <View style={uploadStyles.fieldGroup}>
                                <Text style={uploadStyles.fieldLabel}>Electricity Provider</Text>
                                <TextInput
                                    value={editForm.provider}
                                    onChangeText={(txt) => setEditForm({ ...editForm, provider: txt })}
                                    style={uploadStyles.textInput}
                                    placeholder="e.g. TPCODL · Odisha"
                                    placeholderTextColor={colors.grey}
                                />
                            </View>

                            <View style={uploadStyles.fieldGroup}>
                                <Text style={uploadStyles.fieldLabel}>Billing Period</Text>
                                <TextInput
                                    value={editForm.billingPeriod}
                                    onChangeText={(txt) => setEditForm({ ...editForm, billingPeriod: txt })}
                                    style={uploadStyles.textInput}
                                    placeholder="e.g. 01 Oct – 31 Oct 2026"
                                    placeholderTextColor={colors.grey}
                                />
                            </View>

                            <View style={uploadStyles.twoColRow}>
                                <View style={[uploadStyles.fieldGroup, { flex: 1 }]}>
                                    <Text style={uploadStyles.fieldLabel}>Units (kWh)</Text>
                                    <TextInput
                                        value={editForm.unitsConsumed}
                                        onChangeText={(txt) => setEditForm({ ...editForm, unitsConsumed: txt })}
                                        style={uploadStyles.textInput}
                                        keyboardType="numeric"
                                        placeholder="e.g. 312"
                                        placeholderTextColor={colors.grey}
                                    />
                                </View>

                                <View style={[uploadStyles.fieldGroup, { flex: 1 }]}>
                                    <Text style={uploadStyles.fieldLabel}>Amount Due (₹)</Text>
                                    <TextInput
                                        value={editForm.amount}
                                        onChangeText={(txt) => setEditForm({ ...editForm, amount: txt })}
                                        style={uploadStyles.textInput}
                                        keyboardType="decimal-pad"
                                        placeholder="e.g. 2480.00"
                                        placeholderTextColor={colors.grey}
                                    />
                                </View>
                            </View>

                            <View style={uploadStyles.fieldGroup}>
                                <Text style={uploadStyles.fieldLabel}>Due Date</Text>
                                <TextInput
                                    value={editForm.dueDate}
                                    onChangeText={(txt) => setEditForm({ ...editForm, dueDate: txt })}
                                    style={uploadStyles.textInput}
                                    placeholder="e.g. 18 Nov 2026"
                                    placeholderTextColor={colors.grey}
                                />
                            </View>

                            <View style={uploadStyles.buttonRow}>
                                <TouchableOpacity
                                    onPress={saveEditing}
                                    style={uploadStyles.saveBtn}
                                >
                                    <Ionicons name="checkmark" size={17} color="#fff" />
                                    <Text style={uploadStyles.saveBtnText}>Save Changes</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    onPress={cancelEditing}
                                    style={uploadStyles.cancelBtn}
                                >
                                    <Text style={uploadStyles.cancelBtnText}>Cancel</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    ) : (
                        /* READ-ONLY EXTRACTED DETAILS */
                        <View>
                            <View style={uploadStyles.extractedCard}>
                                {/* Consumer Info */}
                                <View style={uploadStyles.extractedRow}>
                                    <View style={uploadStyles.extractedIcon}>
                                        <Ionicons name="person-outline" size={16} color={colors.primary} />
                                    </View>
                                    <View style={{ flex: 1 }}>
                                        <Text style={uploadStyles.extractedFieldLabel}>Consumer Name & ID</Text>
                                        <Text style={uploadStyles.extractedFieldValue}>
                                            {extractedData.consumerName}
                                        </Text>
                                        <Text style={uploadStyles.extractedFieldSub}>
                                            ID: {extractedData.consumerId}
                                        </Text>
                                    </View>
                                </View>

                                {/* Provider */}
                                <View style={uploadStyles.extractedRow}>
                                    <View style={uploadStyles.extractedIcon}>
                                        <Ionicons name="business-outline" size={16} color={colors.primary} />
                                    </View>
                                    <View style={{ flex: 1 }}>
                                        <Text style={uploadStyles.extractedFieldLabel}>Electricity Provider</Text>
                                        <Text style={uploadStyles.extractedFieldValue}>
                                            {extractedData.provider}
                                        </Text>
                                    </View>
                                </View>

                                {/* Period & Due Date */}
                                <View style={uploadStyles.extractedRow}>
                                    <View style={uploadStyles.extractedIcon}>
                                        <Ionicons name="calendar-outline" size={16} color={colors.primary} />
                                    </View>
                                    <View style={{ flex: 1 }}>
                                        <Text style={uploadStyles.extractedFieldLabel}>Billing Period & Due Date</Text>
                                        <Text style={uploadStyles.extractedFieldValue}>
                                            {extractedData.billingPeriod}
                                        </Text>
                                        <Text style={uploadStyles.extractedFieldSub}>
                                            Due on: {extractedData.dueDate}
                                        </Text>
                                    </View>
                                </View>

                                {/* Units & Amount Highlight Box */}
                                <View style={uploadStyles.amountHighlightBox}>
                                    <View>
                                        <Text style={uploadStyles.extractedFieldLabel}>Units Consumed</Text>
                                        <Text style={uploadStyles.unitsHighlightValue}>
                                            {extractedData.unitsConsumed} <Text style={{ fontSize: 12, fontWeight: '600' }}>kWh</Text>
                                        </Text>
                                    </View>

                                    <View style={{ alignItems: 'flex-end' }}>
                                        <Text style={uploadStyles.extractedFieldLabel}>Net Bill Amount</Text>
                                        <Text style={uploadStyles.amountHighlightValue}>
                                            ₹{parseFloat(extractedData.amount || 0).toLocaleString('en-IN')}.00
                                        </Text>
                                    </View>
                                </View>
                            </View>

                            {/* Actions for Extracted Data */}
                            <View style={uploadStyles.buttonRow}>
                                <TouchableOpacity
                                    onPress={startEditing}
                                    style={uploadStyles.editBtn}
                                >
                                    <Ionicons name="pencil-outline" size={16} color={colors.primary} />
                                    <Text style={uploadStyles.editBtnText}>Edit Details</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    onPress={confirmBill}
                                    style={uploadStyles.confirmBtn}
                                >
                                    <Ionicons name="checkmark-circle-outline" size={17} color="#fff" />
                                    <Text style={uploadStyles.confirmBtnText}>Confirm Bill</Text>
                                </TouchableOpacity>
                            </View>

                            <TouchableOpacity
                                onPress={() => {
                                    setBill(null);
                                    setExtractedData(null);
                                    setIsEditing(false);
                                }}
                                style={uploadStyles.resetBtn}
                            >
                                <Ionicons name="arrow-undo-outline" size={14} color={colors.muted} />
                                <Text style={uploadStyles.resetBtnText}>Upload Another Bill</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>
            ) : bill ? (
                /* CASE 2: BILL ATTACHED, READY TO ANALYSE */
                <View style={uploadStyles.previewContainer}>
                    <View style={uploadStyles.imageWrap}>
                        <Image
                            source={{ uri: bill.uri }}
                            style={uploadStyles.previewImage}
                            resizeMode="cover"
                        />
                        <TouchableOpacity
                            onPress={confirmRemove}
                            style={uploadStyles.floatingRemoveBtn}
                            accessibilityLabel="Remove image"
                        >
                            <Ionicons name="close" size={18} color="#fff" />
                        </TouchableOpacity>
                    </View>

                    {/* Metadata pill */}
                    <View style={uploadStyles.metaRow}>
                        <Ionicons name="checkmark-circle" size={15} color={colors.success} />
                        <Text style={uploadStyles.metaText} numberOfLines={1}>
                            {fileNameLabel}
                            {fileSizeLabel ? ` · ${fileSizeLabel}` : ''}
                        </Text>
                    </View>

                    {/* Action buttons: Replace & Remove */}
                    <View style={uploadStyles.buttonRow}>
                        <TouchableOpacity
                            onPress={promptReplace}
                            style={uploadStyles.secondaryBtn}
                            disabled={isAnalysing}
                        >
                            <Ionicons name="refresh-outline" size={17} color={colors.primary} />
                            <Text style={uploadStyles.secondaryBtnText}>Replace Image</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={confirmRemove}
                            style={uploadStyles.dangerBtn}
                            disabled={isAnalysing}
                        >
                            <Ionicons name="trash-outline" size={17} color="#D92332" />
                            <Text style={uploadStyles.dangerBtnText}>Remove</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Primary action */}
                    <TouchableOpacity
                        onPress={analyseBill}
                        style={[uploadStyles.primaryActionBtn, isAnalysing && { opacity: 0.8 }]}
                        disabled={isAnalysing}
                    >
                        {isAnalysing ? (
                            <>
                                <ActivityIndicator size="small" color="#fff" />
                                <Text style={uploadStyles.primaryActionBtnText}>
                                    Extracting Bill Details with AI...
                                </Text>
                            </>
                        ) : (
                            <>
                                <Ionicons name="sparkles" size={18} color="#fff" />
                                <Text style={uploadStyles.primaryActionBtnText}>
                                    Analyse My Bill
                                </Text>
                            </>
                        )}
                    </TouchableOpacity>
                </View>
            ) : (
                /* CASE 3: NO BILL SELECTED YET */
                <View style={uploadStyles.uploadActions}>
                    <TouchableOpacity
                        onPress={pickBill}
                        style={uploadStyles.galleryBtn}
                    >
                        <Ionicons name="images-outline" size={19} color="#fff" />
                        <Text style={uploadStyles.galleryBtnText}>Choose from Gallery</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={captureBill}
                        style={uploadStyles.cameraBtn}
                    >
                        <Ionicons name="camera-outline" size={19} color={colors.primary} />
                        <Text style={uploadStyles.cameraBtnText}>Capture with Camera</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
}

const uploadStyles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: '#F0F0F0',
        elevation: 1,
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 12,
    },
    iconWrap: {
        width: 38,
        height: 38,
        borderRadius: 12,
        backgroundColor: colors.primarySoft,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: 16,
        fontWeight: '800',
        color: colors.text,
    },
    subtitle: {
        fontSize: 12,
        color: colors.muted,
        marginTop: 2,
    },
    previewContainer: {
        marginTop: 4,
    },
    imageWrap: {
        position: 'relative',
        borderRadius: 13,
        overflow: 'hidden',
        backgroundColor: '#F5F5F5',
        marginBottom: 10,
    },
    previewImage: {
        width: '100%',
        height: 220,
    },
    floatingRemoveBtn: {
        position: 'absolute',
        top: 10,
        right: 10,
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: 'rgba(0,0,0,0.6)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: colors.surfaceAlt,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        marginBottom: 12,
    },
    metaText: {
        fontSize: 12,
        fontWeight: '600',
        color: colors.text,
        flex: 1,
    },
    buttonRow: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 12,
    },
    secondaryBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        paddingVertical: 12,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: colors.primary,
        backgroundColor: '#fff',
    },
    secondaryBtnText: {
        color: colors.primary,
        fontWeight: '700',
        fontSize: 13,
    },
    dangerBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        paddingVertical: 12,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#FCA5A5',
        backgroundColor: '#FEF2F2',
    },
    dangerBtnText: {
        color: '#D92332',
        fontWeight: '700',
        fontSize: 13,
    },
    primaryActionBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: '#171717',
        paddingVertical: 14,
        borderRadius: 10,
    },
    primaryActionBtnText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 14,
    },
    uploadActions: {
        gap: 10,
        marginTop: 4,
    },
    galleryBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: '#D92332',
        paddingVertical: 14,
        borderRadius: 10,
    },
    galleryBtnText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 14,
    },
    cameraBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        borderWidth: 1,
        borderColor: '#D92332',
        paddingVertical: 14,
        borderRadius: 10,
        backgroundColor: '#fff',
    },
    cameraBtnText: {
        color: '#D92332',
        fontWeight: '700',
        fontSize: 14,
    },
    badgeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 10,
        flexWrap: 'wrap',
        gap: 6,
    },
    aiBadge: {
        paddingHorizontal: 9,
        paddingVertical: 4,
        borderRadius: 14,
        backgroundColor: '#EEF2FF',
    },
    aiBadgeText: {
        fontSize: 11,
        fontWeight: '800',
        color: '#4F46E5',
    },
    editedBadge: {
        paddingHorizontal: 9,
        paddingVertical: 4,
        borderRadius: 14,
        backgroundColor: colors.successSoft,
    },
    editedBadgeText: {
        fontSize: 11,
        fontWeight: '800',
        color: colors.success,
    },
    thumbnailBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 14,
        backgroundColor: colors.primarySoft,
    },
    thumbnailBadgeText: {
        fontSize: 10,
        fontWeight: '700',
        color: colors.primary,
    },
    extractedCard: {
        backgroundColor: '#FAFBFC',
        borderRadius: 14,
        padding: 14,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        marginBottom: 12,
    },
    extractedRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 10,
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F2F5',
    },
    extractedIcon: {
        width: 32,
        height: 32,
        borderRadius: 8,
        backgroundColor: colors.primarySoft,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 2,
    },
    extractedFieldLabel: {
        fontSize: 10,
        fontWeight: '700',
        color: colors.muted,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    extractedFieldValue: {
        fontSize: 14,
        fontWeight: '700',
        color: colors.text,
        marginTop: 1,
    },
    extractedFieldSub: {
        fontSize: 12,
        color: colors.muted,
        marginTop: 2,
    },
    amountHighlightBox: {
        backgroundColor: colors.primarySoft,
        borderRadius: 12,
        padding: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
        borderWidth: 1,
        borderColor: '#FBD0CC',
    },
    amountHighlightValue: {
        fontSize: 19,
        fontWeight: '900',
        color: colors.primary,
    },
    unitsHighlightValue: {
        fontSize: 16,
        fontWeight: '800',
        color: colors.text,
    },
    editBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        paddingVertical: 12,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: colors.primary,
        backgroundColor: '#fff',
    },
    editBtnText: {
        color: colors.primary,
        fontWeight: '700',
        fontSize: 13,
    },
    confirmBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        paddingVertical: 12,
        borderRadius: 10,
        backgroundColor: colors.success,
    },
    confirmBtnText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 13,
    },
    resetBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        paddingVertical: 6,
        marginTop: 4,
    },
    resetBtnText: {
        fontSize: 12,
        color: colors.muted,
        fontWeight: '600',
    },
    editSection: {
        backgroundColor: '#FAFBFC',
        borderRadius: 14,
        padding: 14,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        marginBottom: 12,
    },
    editSectionTitle: {
        fontSize: 15,
        fontWeight: '800',
        color: colors.text,
        marginBottom: 2,
    },
    editSectionSubtitle: {
        fontSize: 12,
        color: colors.muted,
        marginBottom: 14,
    },
    fieldGroup: {
        marginBottom: 10,
    },
    fieldLabel: {
        fontSize: 11,
        fontWeight: '700',
        color: colors.text,
        marginBottom: 5,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    textInput: {
        backgroundColor: '#fff',
        borderRadius: 9,
        borderWidth: 1,
        borderColor: '#D1D5DB',
        paddingHorizontal: 12,
        paddingVertical: 9,
        fontSize: 13,
        color: colors.text,
    },
    twoColRow: {
        flexDirection: 'row',
        gap: 10,
    },
    saveBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        paddingVertical: 12,
        borderRadius: 10,
        backgroundColor: colors.primary,
    },
    saveBtnText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 13,
    },
    cancelBtn: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#D1D5DB',
        backgroundColor: '#fff',
    },
    cancelBtnText: {
        color: colors.text,
        fontWeight: '700',
        fontSize: 13,
    },
});

// -------------------- BILLS SCREEN / BILL HISTORY --------------------

export function BillsScreen() {
    const { t } = useLanguage();

    const [filter, setFilter] = useState('All Bills');
    const [selectedBill, setSelectedBill] = useState(null);

    const pendingCount = sampleBills.filter((b) => b.status === 'Pending').length;
    const paidCount = sampleBills.filter((b) => b.status === 'Paid').length;
    const allCount = sampleBills.length;

    const filters = [
        { value: 'All Bills', label: `${t('allBills')} (${allCount})` },
        { value: 'Pending', label: `${t('pending')} (${pendingCount})` },
        { value: 'Paid', label: `${t('paid')} (${paidCount})` },
    ];

    const filteredBills = sampleBills.filter((b) => {
        if (filter === 'Pending') return b.status === 'Pending';
        if (filter === 'Paid') return b.status === 'Paid';
        return true;
    });

    const downloadBill = (billItem) => {
        Alert.alert(
            t('downloadPdf'),
            `Invoice for ${billItem.month} (${billItem.ref}) has been downloaded successfully.\n\nSaved to device as TPCODL_${billItem.month.replace(' ', '_')}.pdf`,
            [{ text: 'OK' }]
        );
    };

    const shareBill = async (billItem) => {
        try {
            await Share.share({
                title: `Electricity Bill - ${billItem.month}`,
                message: `⚡ BijliMitra AI | TPCODL Electricity Bill\nMonth: ${billItem.month}\nConsumer No: 0418 9204 1120\nAmount: ₹${billItem.amount}.00 (${billItem.status})\nUnits: ${billItem.units} kWh\nRef: ${billItem.ref}`,
            });
        } catch (error) {
            Alert.alert(t('shareBill'), `Sharing ${billItem.month} invoice.`);
        }
    };

    const notifyPay = (b) => {
        Alert.alert(
            'Payment Gateway',
            `Proceeding to pay ₹${b.amount}.00 via UPI (Google Pay / PhonePe / Paytm / Cards).`,
            [{ text: 'Cancel', style: 'cancel' }, { text: 'Proceed', onPress: () => Alert.alert('Success', 'Payment simulated successfully!') }]
        );
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top']}>
            <ScrollView style={s.screen} contentContainerStyle={s.container}>
                <Text style={s.overline}>
                    {t('consumerNo')}: 0418 9204 1120
                </Text>

                <Header
                    title={t('billingHistory')}
                    subtitle={t('billingSubtitle')}
                    icon="receipt-outline"
                />

                {/* 1. ALL, PAID, PENDING FILTERS */}
                <View style={s.chips}>
                    {filters.map((item) => (
                        <Pressable
                            key={item.value}
                            onPress={() => setFilter(item.value)}
                            style={[s.filterChip, filter === item.value && s.filterActive]}
                        >
                            <Text style={[s.filterText, filter === item.value && { color: '#fff' }]}>
                                {item.label}
                            </Text>
                        </Pressable>
                    ))}
                </View>

                {/* Bill Upload Section */}
                <BillUpload />

                {/* 2. FILTERED BILL LIST (CURRENT & PAST INVOICES) */}
                <View style={s.sectionHead}>
                    <Text style={s.sectionTitle}>
                        {filter === 'All Bills'
                            ? 'All Invoices'
                            : filter === 'Pending'
                                ? 'Pending Invoices'
                                : 'Paid Invoices'}
                    </Text>
                    <Text style={s.muted}>
                        {filteredBills.length} {filteredBills.length === 1 ? 'bill' : 'bills'}
                    </Text>
                </View>

                {filteredBills.map((b) => {
                    const isPending = b.status === 'Pending';

                    return (
                        <Card key={b.id || b.month}>
                            <Pressable onPress={() => setSelectedBill(b)}>
                                <View style={s.rowBetween}>
                                    <View style={{ flex: 1 }}>
                                        <Text style={s.cardTitle}>{b.month}</Text>
                                        <Text style={s.muted}>{b.date}</Text>
                                    </View>

                                    <View style={{ alignItems: 'flex-end' }}>
                                        <Text style={[s.invoiceAmount, isPending && { color: colors.primary, fontWeight: '900' }]}>
                                            {money(b.amount)}.00
                                        </Text>
                                        <Tag
                                            color={isPending ? colors.primary : colors.success}
                                            bg={isPending ? colors.primarySoft : colors.successSoft}
                                        >
                                            {isPending ? t('pending') : t('paid')}
                                        </Tag>
                                    </View>
                                </View>

                                {/* Middle detail bar */}
                                <View style={historyStyles.cardMetaRow}>
                                    <Tag color={colors.muted} bg={colors.surfaceAlt}>
                                        {b.units} kWh
                                    </Tag>

                                    <Tag
                                        color={b.tone === 'high' ? colors.primary : colors.success}
                                        bg={b.tone === 'high' ? colors.primarySoft : colors.successSoft}
                                    >
                                        ✦ AI: {b.tone === 'high' ? t('peakUsage') : t('normalUsage')}
                                    </Tag>

                                    {/* Action icons: Download & Share */}
                                    <View style={historyStyles.cardActionIcons}>
                                        <TouchableOpacity
                                            onPress={() => shareBill(b)}
                                            style={historyStyles.iconCircleBtn}
                                            accessibilityLabel="Share Bill"
                                        >
                                            <Ionicons name="share-social-outline" size={17} color={colors.text} />
                                        </TouchableOpacity>

                                        <TouchableOpacity
                                            onPress={() => downloadBill(b)}
                                            style={historyStyles.iconCircleBtn}
                                            accessibilityLabel="Download Bill"
                                        >
                                            <Ionicons name="download-outline" size={17} color={colors.primary} />
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            </Pressable>

                            {/* If Pending, prominent Pay button */}
                            {isPending && (
                                <Pressable
                                    style={[s.primaryButton, { marginTop: 12 }]}
                                    onPress={() => notifyPay(b)}
                                >
                                    <Ionicons name="wallet-outline" color="#fff" size={18} />
                                    <Text style={s.primaryButtonText}>
                                        {t('payWith')} (₹{b.amount}.00)
                                    </Text>
                                </Pressable>
                            )}

                            {/* View Full Bill Breakdown Link */}
                            <TouchableOpacity
                                style={historyStyles.detailsLink}
                                onPress={() => setSelectedBill(b)}
                            >
                                <Text style={historyStyles.detailsLinkText}>View Full Bill Details</Text>
                                <Ionicons name="chevron-forward" size={15} color={colors.primary} />
                            </TouchableOpacity>
                        </Card>
                    );
                })}

                {/* 3. MONTHLY PAYMENT HISTORY SECTION */}
                <View style={[s.sectionHead, { marginTop: 14 }]}>
                    <Text style={s.sectionTitle}>{t('monthlyPaymentHistory')}</Text>
                    <Tag color={colors.success} bg={colors.successSoft}>
                        100% On-Time
                    </Tag>
                </View>

                {/* Summary Banner for Payments */}
                <Card style={{ backgroundColor: '#F8FAFC', borderColor: '#E2E8F0' }}>
                    <View style={historyStyles.paymentSummaryRow}>
                        <View style={historyStyles.paymentStatCol}>
                            <Text style={historyStyles.statLabel}>{t('totalPaidThisYear')}</Text>
                            <Text style={historyStyles.statValue}>₹14,520.00</Text>
                        </View>
                        <View style={historyStyles.paymentStatDivider} />
                        <View style={historyStyles.paymentStatCol}>
                            <Text style={historyStyles.statLabel}>Avg Monthly Bill</Text>
                            <Text style={historyStyles.statValue}>₹2,904.00</Text>
                        </View>
                        <View style={historyStyles.paymentStatDivider} />
                        <View style={historyStyles.paymentStatCol}>
                            <Text style={historyStyles.statLabel}>Total Units</Text>
                            <Text style={historyStyles.statValue}>1,880 kWh</Text>
                        </View>
                    </View>
                </Card>

                {/* Completed Payment Rows */}
                <Card>
                    {sampleBills
                        .filter((b) => b.status === 'Paid')
                        .map((p, idx) => (
                            <View
                                key={p.id || p.month}
                                style={[
                                    historyStyles.paymentItemRow,
                                    idx > 0 && { borderTopWidth: 1, borderTopColor: '#F0F2F5' },
                                ]}
                            >
                                <View style={historyStyles.paymentMethodIcon}>
                                    <Ionicons
                                        name={p.paymentMode?.includes('PhonePe') ? 'phone-portrait-outline' : 'card-outline'}
                                        size={18}
                                        color={colors.primary}
                                    />
                                </View>

                                <View style={{ flex: 1 }}>
                                    <Text style={historyStyles.paymentMonthTitle}>{p.month}</Text>
                                    <Text style={historyStyles.paymentMetaText}>
                                        {p.paymentDate || p.date} · {p.paymentMode || 'UPI'}
                                    </Text>
                                    <Text style={historyStyles.paymentTxnText}>Txn: {p.txnId || p.ref}</Text>
                                </View>

                                <View style={{ alignItems: 'flex-end', gap: 4 }}>
                                    <Text style={historyStyles.paymentAmountText}>
                                        ₹{p.amount}.00
                                    </Text>
                                    <TouchableOpacity
                                        onPress={() => downloadBill(p)}
                                        style={historyStyles.receiptBtn}
                                    >
                                        <Ionicons name="receipt-outline" size={13} color={colors.primary} />
                                        <Text style={historyStyles.receiptBtnText}>Receipt</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        ))}
                </Card>

                {/* Annual Tax Statement Card */}
                <Card style={{ backgroundColor: colors.surfaceAlt }}>
                    <Text style={s.cardTitle}>{t('needTaxProofs')}</Text>
                    <Text style={s.muted}>{t('taxProofInfo')}</Text>
                    <Action
                        title={t('annualStatement')}
                        icon="download-outline"
                        onPress={() =>
                            Alert.alert(
                                t('annualStatement'),
                                'Annual electricity consumption & tax deduction statement for FY 2026-27 downloaded as TPCODL_Annual_Statement.pdf'
                            )
                        }
                    />
                </Card>
            </ScrollView>

            {/* 4. BILL DETAILS MODAL / SCREEN */}
            {selectedBill && (
                <Modal
                    visible={!!selectedBill}
                    animationType="slide"
                    transparent={true}
                    onRequestClose={() => setSelectedBill(null)}
                >
                    <View style={historyStyles.modalOverlay}>
                        <View style={historyStyles.modalContainer}>
                            {/* Modal Header */}
                            <View style={historyStyles.modalHeader}>
                                <View style={{ flex: 1 }}>
                                    <Text style={historyStyles.modalTitle}>{t('billDetailsTitle')}</Text>
                                    <Text style={historyStyles.modalSubtitle}>
                                        {selectedBill.month} · {selectedBill.ref}
                                    </Text>
                                </View>
                                <TouchableOpacity
                                    onPress={() => setSelectedBill(null)}
                                    style={historyStyles.modalCloseBtn}
                                >
                                    <Ionicons name="close" size={20} color={colors.text} />
                                </TouchableOpacity>
                            </View>

                            <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16 }}>
                                {/* Big Amount & Status Badge */}
                                <View style={historyStyles.modalHeroCard}>
                                    <View style={s.rowBetween}>
                                        <Text style={historyStyles.modalHeroLabel}>Total Bill Amount</Text>
                                        <Tag
                                            color={selectedBill.status === 'Pending' ? colors.primary : colors.success}
                                            bg={selectedBill.status === 'Pending' ? colors.primarySoft : colors.successSoft}
                                        >
                                            {selectedBill.status === 'Pending' ? t('pending') : t('paid')}
                                        </Tag>
                                    </View>
                                    <Text style={historyStyles.modalHeroAmount}>
                                        ₹{selectedBill.amount}.00
                                    </Text>
                                    <Text style={historyStyles.modalHeroUnits}>
                                        {selectedBill.units} kWh Total Units Consumed
                                    </Text>

                                    {/* Action buttons: Download & Share */}
                                    <View style={historyStyles.modalActionRow}>
                                        <TouchableOpacity
                                            onPress={() => downloadBill(selectedBill)}
                                            style={historyStyles.modalDownloadBtn}
                                        >
                                            <Ionicons name="download-outline" size={16} color="#fff" />
                                            <Text style={historyStyles.modalDownloadBtnText}>{t('downloadPdf')}</Text>
                                        </TouchableOpacity>

                                        <TouchableOpacity
                                            onPress={() => shareBill(selectedBill)}
                                            style={historyStyles.modalShareBtn}
                                        >
                                            <Ionicons name="share-social-outline" size={16} color={colors.primary} />
                                            <Text style={historyStyles.modalShareBtnText}>{t('shareBill')}</Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>

                                {/* Connection & Consumer Details */}
                                <Text style={historyStyles.modalSectionTitle}>Account & Connection</Text>
                                <View style={historyStyles.infoCard}>
                                    <View style={historyStyles.infoRow}>
                                        <Text style={historyStyles.infoLabel}>Consumer Name</Text>
                                        <Text style={historyStyles.infoVal}>Rajesh Mohanty</Text>
                                    </View>
                                    <View style={historyStyles.infoRow}>
                                        <Text style={historyStyles.infoLabel}>Consumer ID</Text>
                                        <Text style={historyStyles.infoVal}>0418 9204 1120</Text>
                                    </View>
                                    <View style={historyStyles.infoRow}>
                                        <Text style={historyStyles.infoLabel}>Provider / DISCOM</Text>
                                        <Text style={historyStyles.infoVal}>TPCODL (Odisha)</Text>
                                    </View>
                                    <View style={historyStyles.infoRow}>
                                        <Text style={historyStyles.infoLabel}>Tariff Slab</Text>
                                        <Text style={historyStyles.infoVal}>{selectedBill.tariffSlab || 'LT Domestic'}</Text>
                                    </View>
                                    <View style={historyStyles.infoRow}>
                                        <Text style={historyStyles.infoLabel}>Billing Period</Text>
                                        <Text style={historyStyles.infoVal}>{selectedBill.billingPeriod}</Text>
                                    </View>
                                    <View style={[historyStyles.infoRow, { borderBottomWidth: 0 }]}>
                                        <Text style={historyStyles.infoLabel}>Meter Reading</Text>
                                        <Text style={historyStyles.infoVal}>
                                            {selectedBill.prevReading} → {selectedBill.currReading}
                                        </Text>
                                    </View>
                                </View>

                                {/* Itemized Bill Breakdown */}
                                <Text style={historyStyles.modalSectionTitle}>Itemized Charges</Text>
                                <View style={historyStyles.infoCard}>
                                    <View style={historyStyles.infoRow}>
                                        <Text style={historyStyles.infoLabel}>Energy Charges</Text>
                                        <Text style={historyStyles.infoVal}>₹{selectedBill.energyCharge?.toFixed(2) || '1,934.40'}</Text>
                                    </View>
                                    <View style={historyStyles.infoRow}>
                                        <Text style={historyStyles.infoLabel}>Fixed Demand Charges</Text>
                                        <Text style={historyStyles.infoVal}>₹{selectedBill.fixedCharge?.toFixed(2) || '140.00'}</Text>
                                    </View>
                                    <View style={historyStyles.infoRow}>
                                        <Text style={historyStyles.infoLabel}>Electricity Duty & Taxes</Text>
                                        <Text style={historyStyles.infoVal}>₹{selectedBill.dutyAndTax?.toFixed(2) || '405.60'}</Text>
                                    </View>
                                    <View style={[historyStyles.infoRow, { borderBottomWidth: 0, paddingTop: 10 }]}>
                                        <Text style={[historyStyles.infoLabel, { fontWeight: '800', color: colors.text }]}>
                                            Net Payable
                                        </Text>
                                        <Text style={[historyStyles.infoVal, { fontWeight: '900', color: colors.primary, fontSize: 16 }]}>
                                            ₹{selectedBill.amount}.00
                                        </Text>
                                    </View>
                                </View>

                                {/* Payment Details (If Paid) or Pay Now Button (If Pending) */}
                                {selectedBill.status === 'Paid' ? (
                                    <>
                                        <Text style={historyStyles.modalSectionTitle}>Payment Receipt</Text>
                                        <View style={historyStyles.infoCard}>
                                            <View style={historyStyles.infoRow}>
                                                <Text style={historyStyles.infoLabel}>Paid On</Text>
                                                <Text style={historyStyles.infoVal}>{selectedBill.paymentDate || selectedBill.date}</Text>
                                            </View>
                                            <View style={historyStyles.infoRow}>
                                                <Text style={historyStyles.infoLabel}>Payment Mode</Text>
                                                <Text style={historyStyles.infoVal}>{selectedBill.paymentMode || 'PhonePe UPI'}</Text>
                                            </View>
                                            <View style={[historyStyles.infoRow, { borderBottomWidth: 0 }]}>
                                                <Text style={historyStyles.infoLabel}>Transaction ID</Text>
                                                <Text style={[historyStyles.infoVal, { fontFamily: 'monospace' }]}>
                                                    {selectedBill.txnId || selectedBill.ref}
                                                </Text>
                                            </View>
                                        </View>
                                    </>
                                ) : (
                                    <TouchableOpacity
                                        onPress={() => {
                                            setSelectedBill(null);
                                            notifyPay(selectedBill);
                                        }}
                                        style={historyStyles.modalPayNowBtn}
                                    >
                                        <Ionicons name="wallet-outline" size={18} color="#fff" />
                                        <Text style={historyStyles.modalPayNowBtnText}>
                                            Pay Now (₹{selectedBill.amount}.00)
                                        </Text>
                                    </TouchableOpacity>
                                )}
                            </ScrollView>
                        </View>
                    </View>
                </Modal>
            )}
        </SafeAreaView>
    );
}

const historyStyles = StyleSheet.create({
    cardMetaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 10,
    },
    cardActionIcons: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    iconCircleBtn: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: colors.surfaceAlt,
        alignItems: 'center',
        justifyContent: 'center',
    },
    detailsLink: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: 4,
        marginTop: 10,
        paddingTop: 8,
        borderTopWidth: 1,
        borderTopColor: '#F5F5F5',
    },
    detailsLinkText: {
        fontSize: 12,
        fontWeight: '700',
        color: colors.primary,
    },
    paymentSummaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingVertical: 4,
    },
    paymentStatCol: {
        alignItems: 'center',
    },
    paymentStatDivider: {
        width: 1,
        height: 32,
        backgroundColor: '#CBD5E1',
    },
    statLabel: {
        fontSize: 10,
        color: colors.muted,
        fontWeight: '600',
        marginBottom: 2,
    },
    statValue: {
        fontSize: 14,
        fontWeight: '800',
        color: colors.text,
    },
    paymentItemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 12,
    },
    paymentMethodIcon: {
        width: 36,
        height: 36,
        borderRadius: 10,
        backgroundColor: colors.primarySoft,
        alignItems: 'center',
        justifyContent: 'center',
    },
    paymentMonthTitle: {
        fontSize: 14,
        fontWeight: '800',
        color: colors.text,
    },
    paymentMetaText: {
        fontSize: 11,
        color: colors.muted,
        marginTop: 1,
    },
    paymentTxnText: {
        fontSize: 10,
        color: colors.muted,
        marginTop: 1,
        fontFamily: 'monospace',
    },
    paymentAmountText: {
        fontSize: 14,
        fontWeight: '800',
        color: colors.text,
    },
    receiptBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 3,
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 6,
        backgroundColor: colors.primarySoft,
    },
    receiptBtnText: {
        fontSize: 10,
        fontWeight: '700',
        color: colors.primary,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContainer: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        maxHeight: '90%',
        minHeight: '70%',
        paddingBottom: 24,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 18,
        paddingBottom: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: colors.text,
    },
    modalSubtitle: {
        fontSize: 12,
        color: colors.muted,
        marginTop: 1,
    },
    modalCloseBtn: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: colors.surfaceAlt,
        alignItems: 'center',
        justifyContent: 'center',
    },
    modalHeroCard: {
        backgroundColor: colors.surfaceAlt,
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    modalHeroLabel: {
        fontSize: 11,
        fontWeight: '700',
        color: colors.muted,
        textTransform: 'uppercase',
    },
    modalHeroAmount: {
        fontSize: 32,
        fontWeight: '900',
        color: colors.primary,
        marginVertical: 4,
    },
    modalHeroUnits: {
        fontSize: 12,
        fontWeight: '600',
        color: colors.text,
        marginBottom: 12,
    },
    modalActionRow: {
        flexDirection: 'row',
        gap: 10,
    },
    modalDownloadBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        backgroundColor: colors.primary,
        paddingVertical: 11,
        borderRadius: 10,
    },
    modalDownloadBtnText: {
        color: '#fff',
        fontSize: 13,
        fontWeight: '700',
    },
    modalShareBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        backgroundColor: '#fff',
        paddingVertical: 11,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: colors.primary,
    },
    modalShareBtnText: {
        color: colors.primary,
        fontSize: 13,
        fontWeight: '700',
    },
    modalSectionTitle: {
        fontSize: 13,
        fontWeight: '800',
        color: colors.text,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 8,
        marginTop: 4,
    },
    infoCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 4,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    infoLabel: {
        fontSize: 12,
        color: colors.muted,
        fontWeight: '600',
    },
    infoVal: {
        fontSize: 12,
        fontWeight: '700',
        color: colors.text,
    },
    modalPayNowBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: colors.primary,
        paddingVertical: 14,
        borderRadius: 12,
        marginTop: 6,
        marginBottom: 20,
    },
    modalPayNowBtnText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '800',
    },
});

// -------------------- INSIGHTS / ENERGY INSIGHTS & BILL ANALYSIS --------------------

export function InsightsScreen() {
    const { t } = useLanguage();

    // Timeframe: 'daily' | 'weekly' | 'monthly'
    const [timeframe, setTimeframe] = useState('monthly');
    const [chartMetric, setChartMetric] = useState('units'); // 'units' | 'cost'
    const [selectedItemKey, setSelectedItemKey] = useState('Oct');
    const [comparePair, setComparePair] = useState('Sep_Oct'); // 'Aug_Sep' | 'Sep_Oct' | 'Jul_Aug'
    const [showComparisonDetails, setShowComparisonDetails] = useState(false);

    // 1. Daily Data (7 Days of the current week)
    const dailyData = [
        { key: 'Mon', label: 'Mon', units: 9.8, cost: 78, tone: 'normal' },
        { key: 'Tue', label: 'Tue', units: 10.4, cost: 83, tone: 'normal' },
        { key: 'Wed', label: 'Wed', units: 12.1, cost: 97, tone: 'high' },
        { key: 'Thu', label: 'Thu', units: 10.8, cost: 86, tone: 'normal' },
        { key: 'Fri', label: 'Fri', units: 11.5, cost: 92, tone: 'normal' },
        { key: 'Sat', label: 'Sat', units: 13.4, cost: 107, tone: 'high' },
        { key: 'Sun', label: 'Sun', units: 12.8, cost: 102, tone: 'high' },
    ];

    // 2. Weekly Data (4 Weeks of the billing month)
    const weeklyData = [
        { key: 'W1', label: 'Week 1', units: 72, cost: 576, tone: 'normal' },
        { key: 'W2', label: 'Week 2', units: 78, cost: 624, tone: 'normal' },
        { key: 'W3', label: 'Week 3', units: 84, cost: 672, tone: 'high' },
        { key: 'W4', label: 'Week 4', units: 78, cost: 608, tone: 'normal' },
    ];

    // 3. Monthly Data (Past 6 months)
    const monthlyData = [
        { key: 'Jun', label: 'Jun', units: 420, cost: 3420, tone: 'high' },
        { key: 'Jul', label: 'Jul', units: 370, cost: 2980, tone: 'normal' },
        { key: 'Aug', label: 'Aug', units: 392, cost: 3140, tone: 'high' },
        { key: 'Sep', label: 'Sep', units: 338, cost: 2690, tone: 'normal' },
        { key: 'Oct', label: 'Oct', units: 312, cost: 2480, tone: 'normal' },
        { key: 'Nov', label: 'Nov', units: 240, cost: 1890, tone: 'projected' },
    ];

    // Active dataset based on timeframe
    const activeDataset =
        timeframe === 'daily'
            ? dailyData
            : timeframe === 'weekly'
                ? weeklyData
                : monthlyData;

    // Appliance-wise breakdown
    const appliances = [
        {
            key: 'airConditioner',
            name: t('airConditioner'),
            share: '42%',
            units: '131 kWh',
            cost: '₹1,041.60',
            width: '42%',
            tag: 'High Load',
            color: colors.primary,
            bg: colors.primarySoft,
            icon: 'snow-outline',
        },
        {
            key: 'refrigerator',
            name: t('refrigerator'),
            share: '22%',
            units: '68 kWh',
            cost: '₹545.60',
            width: '22%',
            tag: '5-Star Inverter',
            color: colors.success,
            bg: colors.successSoft,
            icon: 'cube-outline',
        },
        {
            key: 'geyserPump',
            name: t('geyserPump'),
            share: '14%',
            units: '43 kWh',
            cost: '₹347.20',
            width: '14%',
            tag: 'Morning Peak',
            color: '#B45309',
            bg: '#FEF3C7',
            icon: 'water-outline',
        },
        {
            key: 'fansLighting',
            name: t('fansLighting'),
            share: '12%',
            units: '37 kWh',
            cost: '₹296.00',
            width: '12%',
            tag: 'LED Fixtures',
            color: colors.muted,
            bg: colors.surfaceAlt,
            icon: 'sunny-outline',
        },
        {
            key: 'otherAppliances',
            name: t('otherAppliances'),
            share: '10%',
            units: '31 kWh',
            cost: '₹249.60',
            width: '10%',
            tag: 'Standby Load',
            color: colors.muted,
            bg: colors.surfaceAlt,
            icon: 'tv-outline',
        },
    ];

    // Cross-Month Comparison Pairs
    const comparisonPresets = {
        Sep_Oct: {
            title: 'Sep 2026 vs Oct 2026',
            prevName: 'September 2026',
            currName: 'October 2026',
            prevAmount: 2690,
            currAmount: 2480,
            diffAmount: -210,
            prevUnits: 338,
            currUnits: 312,
            diffUnits: -26,
            percentLower: '7.8%',
            prevDaily: '11.3',
            currDaily: '10.4',
            prevEnergy: 2095.60,
            currEnergy: 1934.40,
            prevFixed: 140.00,
            currFixed: 140.00,
            prevDuty: 454.40,
            currDuty: 405.60,
        },
        Aug_Sep: {
            title: 'Aug 2026 vs Sep 2026',
            prevName: 'August 2026',
            currName: 'September 2026',
            prevAmount: 3140,
            currAmount: 2690,
            diffAmount: -450,
            prevUnits: 392,
            currUnits: 338,
            diffUnits: -54,
            percentLower: '14.3%',
            prevDaily: '12.6',
            currDaily: '11.3',
            prevEnergy: 2465.20,
            currEnergy: 2095.60,
            prevFixed: 140.00,
            currFixed: 140.00,
            prevDuty: 534.80,
            currDuty: 454.40,
        },
        Jul_Aug: {
            title: 'Jul 2026 vs Aug 2026',
            prevName: 'July 2026',
            currName: 'August 2026',
            prevAmount: 2980,
            currAmount: 3140,
            diffAmount: 160,
            prevUnits: 370,
            currUnits: 392,
            diffUnits: 22,
            percentLower: '+5.4%',
            prevDaily: '11.9',
            currDaily: '12.6',
            prevEnergy: 2320.00,
            currEnergy: 2465.20,
            prevFixed: 140.00,
            currFixed: 140.00,
            prevDuty: 520.00,
            currDuty: 534.80,
        },
    };

    const comp = comparisonPresets[comparePair] || comparisonPresets.Sep_Oct;
    const isCompPositive = comp.diffAmount <= 0;

    // Active selected item in chart
    const activeChartItem =
        activeDataset.find((d) => d.key === selectedItemKey) || activeDataset[activeDataset.length - 1];

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top']}>
            <ScrollView style={s.screen} contentContainerStyle={s.container}>
                <Header
                    title={t('energyInsights')}
                    subtitle={t('insightsSubtitle')}
                    icon="analytics-outline"
                />

                {/* 1. DAILY, WEEKLY AND MONTHLY USAGE TIMEFRAME SELECTOR */}
                <View style={dashStyles.timeframeSelectorRow}>
                    <TouchableOpacity
                        onPress={() => {
                            setTimeframe('daily');
                            setSelectedItemKey('Sat');
                        }}
                        style={[
                            dashStyles.timeframeTab,
                            timeframe === 'daily' && dashStyles.timeframeTabActive,
                        ]}
                    >
                        <Text
                            style={[
                                dashStyles.timeframeTabText,
                                timeframe === 'daily' && dashStyles.timeframeTabTextActive,
                            ]}
                        >
                            {t('dailyUsage')} (7d)
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => {
                            setTimeframe('weekly');
                            setSelectedItemKey('W3');
                        }}
                        style={[
                            dashStyles.timeframeTab,
                            timeframe === 'weekly' && dashStyles.timeframeTabActive,
                        ]}
                    >
                        <Text
                            style={[
                                dashStyles.timeframeTabText,
                                timeframe === 'weekly' && dashStyles.timeframeTabTextActive,
                            ]}
                        >
                            {t('weeklyUsage')} (4w)
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => {
                            setTimeframe('monthly');
                            setSelectedItemKey('Oct');
                        }}
                        style={[
                            dashStyles.timeframeTab,
                            timeframe === 'monthly' && dashStyles.timeframeTabActive,
                        ]}
                    >
                        <Text
                            style={[
                                dashStyles.timeframeTabText,
                                timeframe === 'monthly' && dashStyles.timeframeTabTextActive,
                            ]}
                        >
                            {t('monthlyUsageTab')} (6m)
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* 2. CONSUMPTION CHARTS CARD */}
                <Card>
                    <View style={s.rowBetween}>
                        <View>
                            <Text style={s.cardTitle}>
                                {timeframe === 'daily'
                                    ? 'Daily Consumption (This Week)'
                                    : timeframe === 'weekly'
                                        ? 'Weekly Consumption (This Month)'
                                        : t('monthlyConsumption')}
                            </Text>
                            <Text style={s.muted}>
                                {timeframe === 'daily'
                                    ? 'Avg: 11.5 kWh/day · Peak on Saturday'
                                    : timeframe === 'weekly'
                                        ? 'Avg: 78 kWh/week'
                                        : 'Avg: 345 kWh/month · Nov projected'}
                            </Text>
                        </View>

                        {/* Units vs Cost Toggle */}
                        <View style={dashStyles.togglePill}>
                            <Pressable
                                onPress={() => setChartMetric('units')}
                                style={[
                                    dashStyles.toggleBtn,
                                    chartMetric === 'units' && dashStyles.toggleBtnActive,
                                ]}
                            >
                                <Text
                                    style={[
                                        dashStyles.toggleText,
                                        chartMetric === 'units' && dashStyles.toggleTextActive,
                                    ]}
                                >
                                    Units
                                </Text>
                            </Pressable>
                            <Pressable
                                onPress={() => setChartMetric('cost')}
                                style={[
                                    dashStyles.toggleBtn,
                                    chartMetric === 'cost' && dashStyles.toggleBtnActive,
                                ]}
                            >
                                <Text
                                    style={[
                                        dashStyles.toggleText,
                                        chartMetric === 'cost' && dashStyles.toggleTextActive,
                                    ]}
                                >
                                    Cost
                                </Text>
                            </Pressable>
                        </View>
                    </View>

                    {/* Threshold Guideline */}
                    <View style={dashStyles.thresholdGuide}>
                        <View style={dashStyles.thresholdDash} />
                        <Text style={dashStyles.thresholdGuideText}>
                            {timeframe === 'daily'
                                ? 'Daily Target Limit (12.0 kWh)'
                                : timeframe === 'weekly'
                                    ? 'Weekly Target (80.0 kWh)'
                                    : `${t('tariffThresholdInfo')} (300 kWh)`}
                        </Text>
                    </View>

                    {/* Interactive Bar Chart */}
                    <View style={s.chart}>
                        {activeDataset.map((item) => {
                            const val = chartMetric === 'units' ? item.units : item.cost;
                            const isSelected = selectedItemKey === item.key;
                            const isProjected = item.tone === 'projected';

                            // Height normalization
                            let barHeight = 40;
                            if (timeframe === 'daily') {
                                barHeight = chartMetric === 'units' ? val * 9.5 : val * 1.1;
                            } else if (timeframe === 'weekly') {
                                barHeight = chartMetric === 'units' ? val * 1.5 : val * 0.18;
                            } else {
                                barHeight = chartMetric === 'units' ? val / 3.0 : val / 25;
                            }

                            return (
                                <Pressable
                                    key={item.key}
                                    style={s.barCol}
                                    onPress={() => setSelectedItemKey(item.key)}
                                >
                                    <Text
                                        style={[
                                            s.barValue,
                                            isSelected && {
                                                fontWeight: '900',
                                                color: colors.primary,
                                            },
                                        ]}
                                    >
                                        {chartMetric === 'units' ? val : `₹${val}`}
                                    </Text>

                                    <View
                                        style={[
                                            s.bar,
                                            {
                                                height: Math.min(145, Math.max(22, barHeight)),
                                                backgroundColor: isProjected
                                                    ? colors.primarySoft
                                                    : isSelected
                                                        ? colors.primary
                                                        : item.tone === 'high'
                                                            ? '#FB7185'
                                                            : colors.secondary,
                                                borderWidth: isProjected || isSelected ? 1.5 : 0,
                                                borderColor: colors.primary,
                                            },
                                        ]}
                                    />

                                    <Text
                                        style={[
                                            s.barLabel,
                                            isSelected && {
                                                fontWeight: '900',
                                                color: colors.primary,
                                            },
                                        ]}
                                    >
                                        {item.label}
                                    </Text>
                                </Pressable>
                            );
                        })}
                    </View>

                    {/* Selected Interval Callout */}
                    <View style={dashStyles.activeMonthCallout}>
                        <View style={s.rowBetween}>
                            <Text style={dashStyles.activeMonthTitle}>
                                {activeChartItem.label}: <Text style={{ fontWeight: '800' }}>{activeChartItem.units} kWh</Text> (₹{activeChartItem.cost})
                            </Text>
                            <Tag
                                color={activeChartItem.tone === 'high' ? colors.primary : colors.success}
                                bg={activeChartItem.tone === 'high' ? colors.primarySoft : colors.successSoft}
                            >
                                {activeChartItem.tone === 'high'
                                    ? 'Peak Usage'
                                    : activeChartItem.tone === 'projected'
                                        ? 'Projected'
                                        : 'Optimal'}
                            </Tag>
                        </View>
                        <Text style={[s.muted, { marginTop: 4 }]}>
                            {timeframe === 'daily'
                                ? activeChartItem.key === 'Sat'
                                    ? 'High weekend cooling load between 1 PM – 4 PM.'
                                    : 'Within expected daily domestic consumption slab.'
                                : timeframe === 'weekly'
                                    ? 'Week-over-week consistency remains steady.'
                                    : 'Monthly billing usage based on TPCODL tariff slab.'}
                        </Text>
                    </View>
                </Card>

                {/* 3. APPLIANCE-WISE BREAKDOWN */}
                <Card>
                    <View style={s.rowBetween}>
                        <Text style={s.cardTitle}>{t('applianceWiseBreakdown')}</Text>
                        <Tag color={colors.primary} bg={colors.primarySoft}>
                            5 Monitored
                        </Tag>
                    </View>
                    <Text style={s.muted}>
                        Estimated power share calculated from AI load analysis
                    </Text>

                    {appliances.map((item) => (
                        <View key={item.key} style={dashStyles.applianceCard}>
                            <View style={dashStyles.applianceHeader}>
                                <View style={dashStyles.applianceTitleRow}>
                                    <View style={dashStyles.applianceIconWrap}>
                                        <Ionicons name={item.icon} size={16} color={colors.primary} />
                                    </View>
                                    <View>
                                        <Text style={s.bodyStrong}>{item.name}</Text>
                                        <Text style={s.muted}>{item.units} · {item.cost}/mo</Text>
                                    </View>
                                </View>

                                <View style={{ alignItems: 'flex-end' }}>
                                    <Text style={dashStyles.appliancePercent}>{item.share}</Text>
                                    <Tag color={item.color} bg={item.bg}>
                                        {item.tag}
                                    </Tag>
                                </View>
                            </View>

                            <View style={dashStyles.applianceProgressBg}>
                                <View
                                    style={[
                                        dashStyles.applianceProgressFill,
                                        { width: item.width, backgroundColor: item.color },
                                    ]}
                                />
                            </View>
                        </View>
                    ))}
                </Card>

                {/* 4. COMPARE USAGE ACROSS MONTHS */}
                <Card>
                    <View style={s.rowBetween}>
                        <Text style={s.cardTitle}>{t('compareAcrossMonths')}</Text>
                        <Tag
                            color={isCompPositive ? colors.success : colors.primary}
                            bg={isCompPositive ? colors.successSoft : colors.primarySoft}
                        >
                            {comp.percentLower} {isCompPositive ? t('lower') : 'Higher'}
                        </Tag>
                    </View>
                    <Text style={s.muted}>Compare power consumption between billing cycles</Text>

                    {/* Comparison Period Selector Chips */}
                    <View style={dashStyles.compareChipsRow}>
                        {[
                            { key: 'Sep_Oct', label: 'Sep vs Oct' },
                            { key: 'Aug_Sep', label: 'Aug vs Sep' },
                            { key: 'Jul_Aug', label: 'Jul vs Aug' },
                        ].map((p) => (
                            <Pressable
                                key={p.key}
                                onPress={() => setComparePair(p.key)}
                                style={[
                                    dashStyles.compareChip,
                                    comparePair === p.key && dashStyles.compareChipActive,
                                ]}
                            >
                                <Text
                                    style={[
                                        dashStyles.compareChipText,
                                        comparePair === p.key && { color: '#fff', fontWeight: '800' },
                                    ]}
                                >
                                    {p.label}
                                </Text>
                            </Pressable>
                        ))}
                    </View>

                    {/* Side-by-Side Comparison Box */}
                    <View style={dashStyles.comparisonCols}>
                        <View style={dashStyles.comparisonCol}>
                            <Text style={dashStyles.comparisonColTitle}>{comp.prevName}</Text>
                            <Text style={dashStyles.comparisonBigAmount}>₹{comp.prevAmount}.00</Text>
                            <Text style={dashStyles.comparisonUnits}>{comp.prevUnits} kWh consumed</Text>
                            <Text style={dashStyles.comparisonDaily}>{comp.prevDaily} units/day</Text>
                        </View>

                        <View style={dashStyles.vsDivider}>
                            <Text style={dashStyles.vsText}>VS</Text>
                        </View>

                        <View style={[dashStyles.comparisonCol, dashStyles.comparisonColActive]}>
                            <Text style={[dashStyles.comparisonColTitle, { color: colors.primary }]}>
                                {comp.currName}
                            </Text>
                            <Text style={[dashStyles.comparisonBigAmount, { color: colors.primary }]}>
                                ₹{comp.currAmount}.00
                            </Text>
                            <Text style={dashStyles.comparisonUnits}>{comp.currUnits} kWh consumed</Text>
                            <Text style={dashStyles.comparisonDaily}>{comp.currDaily} units/day</Text>
                        </View>
                    </View>

                    {/* Net Savings Callout Banner */}
                    <View
                        style={[
                            dashStyles.diffBanner,
                            !isCompPositive && { backgroundColor: '#FEE2E2' },
                        ]}
                    >
                        <Ionicons
                            name={isCompPositive ? 'trending-down' : 'trending-up'}
                            size={18}
                            color={isCompPositive ? colors.success : colors.primary}
                        />
                        <Text
                            style={[
                                dashStyles.diffBannerText,
                                !isCompPositive && { color: colors.primary },
                            ]}
                        >
                            {isCompPositive ? (
                                <>
                                    {t('savingsAchieved')}: <Text style={{ fontWeight: '800' }}>₹{Math.abs(comp.diffAmount)}.00</Text> and <Text style={{ fontWeight: '800' }}>{Math.abs(comp.diffUnits)} kWh</Text> saved!
                                </>
                            ) : (
                                <>
                                    Usage increased by <Text style={{ fontWeight: '800' }}>+{Math.abs(comp.diffUnits)} kWh</Text> (+₹{Math.abs(comp.diffAmount)}.00) due to higher summer cooling.
                                </>
                            )}
                        </Text>
                    </View>

                    <Action
                        title={showComparisonDetails ? 'Hide Detailed Breakdown' : t('viewComparisonDetails')}
                        icon={showComparisonDetails ? 'chevron-up' : 'chevron-down'}
                        onPress={() => setShowComparisonDetails(!showComparisonDetails)}
                    />

                    {showComparisonDetails && (
                        <View style={dashStyles.detailedComparison}>
                            <View style={dashStyles.compRow}>
                                <Text style={dashStyles.compRowLabel}>Energy Charges</Text>
                                <Text style={dashStyles.compRowPrev}>₹{comp.prevEnergy.toFixed(2)}</Text>
                                <Text style={dashStyles.compRowCurr}>₹{comp.currEnergy.toFixed(2)}</Text>
                                <Text style={dashStyles.compRowDiff}>
                                    {comp.currEnergy - comp.prevEnergy <= 0 ? '-' : '+'}₹{Math.abs(comp.currEnergy - comp.prevEnergy).toFixed(2)}
                                </Text>
                            </View>
                            <View style={dashStyles.compRow}>
                                <Text style={dashStyles.compRowLabel}>Units (kWh)</Text>
                                <Text style={dashStyles.compRowPrev}>{comp.prevUnits} kWh</Text>
                                <Text style={dashStyles.compRowCurr}>{comp.currUnits} kWh</Text>
                                <Text style={dashStyles.compRowDiff}>
                                    {comp.diffUnits <= 0 ? '' : '+'}{comp.diffUnits} kWh
                                </Text>
                            </View>
                            <View style={dashStyles.compRow}>
                                <Text style={dashStyles.compRowLabel}>Daily Avg Cost</Text>
                                <Text style={dashStyles.compRowPrev}>₹{(comp.prevAmount / 30).toFixed(1)}</Text>
                                <Text style={dashStyles.compRowCurr}>₹{(comp.currAmount / 30).toFixed(1)}</Text>
                                <Text style={dashStyles.compRowDiff}>
                                    {(comp.currAmount - comp.prevAmount) / 30 <= 0 ? '-' : '+'}₹{Math.abs((comp.currAmount - comp.prevAmount) / 30).toFixed(1)}
                                </Text>
                            </View>
                            <View style={dashStyles.compRow}>
                                <Text style={dashStyles.compRowLabel}>Fixed Charges</Text>
                                <Text style={dashStyles.compRowPrev}>₹{comp.prevFixed.toFixed(2)}</Text>
                                <Text style={dashStyles.compRowCurr}>₹{comp.currFixed.toFixed(2)}</Text>
                                <Text style={dashStyles.compRowDiff}>₹0.00</Text>
                            </View>
                        </View>
                    )}
                </Card>

                {/* 5. ELECTRICITY-SAVING SUGGESTIONS */}
                <Card style={{ backgroundColor: '#FFFBF9', borderColor: '#FBD0CC' }}>
                    <View style={s.rowBetween}>
                        <Text style={s.cardTitle}>✦ {t('energySavingSuggestions')}</Text>
                        <Tag color={colors.primary} bg={colors.primarySoft}>
                            AI Smart Tips
                        </Tag>
                    </View>
                    <Text style={s.muted}>
                        Personalized ways to lower consumption and stay in lower tariff slabs
                    </Text>

                    {/* Tip 1: AC Optimization */}
                    <View style={dashStyles.suggestionCard}>
                        <View style={dashStyles.suggestionHeader}>
                            <View style={dashStyles.suggestionIconBox}>
                                <Ionicons name="snow" size={17} color={colors.primary} />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={s.bodyStrong}>{t('optimizeAC')}</Text>
                                <Text style={dashStyles.suggestionSaving}>Save up to ₹420/month</Text>
                            </View>
                        </View>
                        <Text style={dashStyles.suggestionBody}>{t('acAdvice')}</Text>
                    </View>

                    {/* Tip 2: Geyser Timer */}
                    <View style={dashStyles.suggestionCard}>
                        <View style={dashStyles.suggestionHeader}>
                            <View style={dashStyles.suggestionIconBox}>
                                <Ionicons name="water" size={17} color="#0D9488" />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={s.bodyStrong}>Geyser Timer Control</Text>
                                <Text style={[dashStyles.suggestionSaving, { color: '#0D9488' }]}>
                                    Save up to ₹180/month
                                </Text>
                            </View>
                        </View>
                        <Text style={dashStyles.suggestionBody}>{t('geyserAdvice')}</Text>
                    </View>

                    {/* Tip 3: Phantom / Standby Load */}
                    <View style={dashStyles.suggestionCard}>
                        <View style={dashStyles.suggestionIconBox}>
                            <Ionicons name="power" size={17} color="#4F46E5" />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={s.bodyStrong}>Cut Standby Power Draw</Text>
                            <Text style={[dashStyles.suggestionSaving, { color: '#4F46E5' }]}>
                                Save up to ₹95/month
                            </Text>
                        </View>
                    </View>
                    <Text style={dashStyles.suggestionBody}>{t('standbyAdvice')}</Text>

                    {/* Tip 4: Rooftop Solar */}
                    <View style={dashStyles.suggestionCard}>
                        <View style={dashStyles.suggestionHeader}>
                            <View style={dashStyles.suggestionIconBox}>
                                <Ionicons name="sunny" size={17} color="#D97706" />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={s.bodyStrong}>PM Surya Ghar Rooftop Solar</Text>
                                <Text style={[dashStyles.suggestionSaving, { color: '#D97706' }]}>
                                    Save up to ₹1,800/month (75%)
                                </Text>
                            </View>
                        </View>
                        <Text style={dashStyles.suggestionBody}>{t('solarAdvice')}</Text>
                    </View>

                    {/* Total Savings Opportunity Highlight Banner */}
                    <View style={dashStyles.totalOpportunityBanner}>
                        <View style={{ flex: 1 }}>
                            <Text style={dashStyles.opportunityTitle}>{t('totalSavingsOpportunity')}</Text>
                            <Text style={dashStyles.opportunitySubtitle}>
                                Implementing these tips can drop your bill into Slab 2!
                            </Text>
                        </View>
                        <Text style={dashStyles.opportunityAmount}>₹695 – ₹1,800/mo</Text>
                    </View>
                </Card>
            </ScrollView>
        </SafeAreaView>
    );
}

const dashStyles = StyleSheet.create({
    timeframeSelectorRow: {
        flexDirection: 'row',
        backgroundColor: '#E2E8F0',
        borderRadius: 14,
        padding: 4,
        marginBottom: 14,
        gap: 4,
    },
    timeframeTab: {
        flex: 1,
        paddingVertical: 9,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10,
    },
    timeframeTabActive: {
        backgroundColor: '#fff',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    timeframeTabText: {
        fontSize: 12,
        fontWeight: '700',
        color: colors.muted,
    },
    timeframeTabTextActive: {
        color: colors.primary,
        fontWeight: '900',
    },
    togglePill: {
        flexDirection: 'row',
        backgroundColor: colors.surfaceAlt,
        borderRadius: 16,
        padding: 2,
    },
    toggleBtn: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 14,
    },
    toggleBtnActive: {
        backgroundColor: colors.primary,
    },
    toggleText: {
        fontSize: 11,
        fontWeight: '700',
        color: colors.muted,
    },
    toggleTextActive: {
        color: '#fff',
    },
    thresholdGuide: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginTop: 8,
        marginBottom: 2,
    },
    thresholdDash: {
        width: 16,
        height: 2,
        backgroundColor: '#D97706',
        borderRadius: 1,
    },
    thresholdGuideText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#B45309',
    },
    activeMonthCallout: {
        backgroundColor: colors.surfaceAlt,
        borderRadius: 10,
        padding: 10,
        marginTop: 10,
    },
    activeMonthTitle: {
        fontSize: 12,
        color: colors.text,
        marginBottom: 2,
    },
    applianceCard: {
        backgroundColor: colors.surfaceAlt,
        borderRadius: 12,
        padding: 11,
        marginTop: 10,
        borderWidth: 1,
        borderColor: '#F0F0F0',
    },
    applianceHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    applianceTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    applianceIconWrap: {
        width: 32,
        height: 32,
        borderRadius: 8,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    appliancePercent: {
        fontSize: 14,
        fontWeight: '900',
        color: colors.text,
        marginBottom: 2,
    },
    applianceProgressBg: {
        height: 6,
        backgroundColor: '#E2E8F0',
        borderRadius: 3,
        overflow: 'hidden',
    },
    applianceProgressFill: {
        height: '100%',
        borderRadius: 3,
    },
    compareChipsRow: {
        flexDirection: 'row',
        gap: 8,
        marginTop: 10,
        marginBottom: 6,
    },
    compareChip: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        backgroundColor: colors.surfaceAlt,
    },
    compareChipActive: {
        backgroundColor: colors.primary,
    },
    compareChipText: {
        fontSize: 11,
        fontWeight: '700',
        color: colors.muted,
    },
    comparisonCols: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginVertical: 12,
    },
    comparisonCol: {
        flex: 1,
        backgroundColor: colors.surfaceAlt,
        borderRadius: 12,
        padding: 12,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    comparisonColActive: {
        backgroundColor: colors.primarySoft,
        borderColor: '#FBD0CC',
    },
    comparisonColTitle: {
        fontSize: 11,
        fontWeight: '700',
        color: colors.muted,
        marginBottom: 4,
    },
    comparisonBigAmount: {
        fontSize: 18,
        fontWeight: '900',
        color: colors.text,
        marginBottom: 2,
    },
    comparisonUnits: {
        fontSize: 11,
        color: colors.muted,
        fontWeight: '600',
    },
    comparisonDaily: {
        fontSize: 10,
        color: colors.muted,
        marginTop: 2,
    },
    vsDivider: {
        paddingHorizontal: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    vsText: {
        fontSize: 11,
        fontWeight: '900',
        color: colors.muted,
    },
    diffBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: colors.successSoft,
        paddingHorizontal: 12,
        paddingVertical: 9,
        borderRadius: 10,
        marginBottom: 6,
    },
    diffBannerText: {
        fontSize: 12,
        color: colors.success,
        flex: 1,
    },
    detailedComparison: {
        marginTop: 8,
        paddingTop: 8,
        borderTopWidth: 1,
        borderTopColor: '#F0F0F0',
        gap: 6,
    },
    compRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 4,
    },
    compRowLabel: {
        flex: 2,
        fontSize: 11,
        fontWeight: '600',
        color: colors.text,
    },
    compRowPrev: {
        flex: 1.2,
        fontSize: 11,
        color: colors.muted,
        textAlign: 'right',
    },
    compRowCurr: {
        flex: 1.2,
        fontSize: 11,
        fontWeight: '700',
        color: colors.text,
        textAlign: 'right',
    },
    compRowDiff: {
        flex: 1.2,
        fontSize: 11,
        fontWeight: '700',
        color: colors.success,
        textAlign: 'right',
    },
    suggestionCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 12,
        marginTop: 10,
        borderWidth: 1,
        borderColor: '#F3F4F6',
    },
    suggestionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: 5,
    },
    suggestionIconBox: {
        width: 32,
        height: 32,
        borderRadius: 8,
        backgroundColor: colors.surfaceAlt,
        alignItems: 'center',
        justifyContent: 'center',
    },
    suggestionSaving: {
        fontSize: 11,
        fontWeight: '800',
        color: colors.primary,
        marginTop: 1,
    },
    suggestionBody: {
        fontSize: 12,
        lineHeight: 18,
        color: colors.text,
        marginTop: 2,
    },
    totalOpportunityBanner: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: colors.primarySoft,
        borderRadius: 12,
        padding: 14,
        marginTop: 14,
        borderWidth: 1,
        borderColor: '#FBD0CC',
    },
    opportunityTitle: {
        fontSize: 13,
        fontWeight: '800',
        color: colors.primary,
    },
    opportunitySubtitle: {
        fontSize: 10,
        color: colors.muted,
        marginTop: 1,
    },
    opportunityAmount: {
        fontSize: 15,
        fontWeight: '900',
        color: colors.primary,
    },
});

// -------------------- ASSISTANT SCREEN --------------------

export function AssistantScreen() {
    const { language, t } = useLanguage();
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([]);

    const questions = [
        t('questionHigherBill'),
        t('questionTariff'),
        t('questionSave'),
        t('questionFixedCharge'),
    ];

    const send = () => {
        if (!message.trim()) return;

        const userMessage = message.trim();

        setMessages((previous) => [
            ...previous,
            { from: 'user', text: userMessage },
            { from: 'ai', text: t('assistantPreview') },
        ]);

        setMessage('');
    };

    const displayLanguage =
        language === 'Hindi' ? 'हिन्दी' :
            language === 'Odia' ? 'ଓଡ଼ିଆ' : 'English';

    return (
        <SafeAreaView style={s.chatScreen} edges={['top']}>
            <Header
                title={t('assistant')}
                subtitle={t('assistantSubtitle')}
                icon="sparkles-outline"
            />

            <View style={s.languageBanner}>
                <Text style={s.bodyStrong}>{t('responseLanguage')}</Text>
                <Text style={s.languageChoice}>{displayLanguage}</Text>
            </View>

            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{
                    gap: 12,
                    paddingVertical: 14,
                    flexGrow: 1,
                    justifyContent: 'center',
                }}
            >
                <View style={[s.chatBubble, s.aiBubble]}>
                    <Text style={s.chatText}>{t('assistantGreeting')}</Text>
                </View>

                {messages.map((m, i) => (
                    <View
                        key={i}
                        style={[
                            s.chatBubble,
                            m.from === 'user' ? s.userBubble : s.aiBubble,
                        ]}
                    >
                        <Text style={[s.chatText, m.from === 'user' && { color: '#fff' }]}>
                            {m.text}
                        </Text>
                    </View>
                ))}

                <Text style={s.sectionTitle}>{t('suggestedQuestions')}</Text>

                {questions.map((q) => (
                    <Pressable
                        key={q}
                        style={s.question}
                        onPress={() => setMessage(q)}
                    >
                        <Text style={s.questionText}>{q}</Text>
                        <Ionicons name="arrow-up" size={16} color={colors.primary} />
                    </Pressable>
                ))}
            </ScrollView>

            <View style={s.composer}>
                <TextInput
                    value={message}
                    onChangeText={setMessage}
                    placeholder={t('askPlaceholder')}
                    placeholderTextColor={colors.grey}
                    style={s.input}
                />
                <Pressable onPress={send} style={s.sendButton}>
                    <Ionicons name="send" color="#fff" size={18} />
                </Pressable>
            </View>
        </SafeAreaView>
    );
}

// -------------------- PROFILE SCREEN --------------------

export function ProfileScreen() {
    const { language, setLanguage, t } = useLanguage();
    const [notifications, setNotifications] = useState(true);

    const chooseLanguage = () => {
        Alert.alert(
            t('chooseLanguage'),
            t('selectLanguage'),
            [
                { text: 'English', onPress: () => setLanguage('English') },
                { text: 'हिन्दी', onPress: () => setLanguage('Hindi') },
                { text: 'ଓଡ଼ିଆ', onPress: () => setLanguage('Odia') },
                { text: t('cancel'), style: 'cancel' },
            ]
        );
    };

    const displayLanguage =
        language === 'Hindi' ? 'हिन्दी' :
            language === 'Odia' ? 'ଓଡ଼ିଆ' : 'English';

    const Row = ({ icon, title, value, onPress }) => (
        <Pressable style={s.profileRow} onPress={onPress}>
            <View style={s.profileIcon}>
                <Ionicons
                    name={icon}
                    size={19}
                    color={colors.primary}
                />
            </View>

            <View style={{ flex: 1 }}>
                <Text style={s.bodyStrong}>{title}</Text>
                {value ? <Text style={s.muted}>{value}</Text> : null}
            </View>

            <Ionicons
                name="chevron-forward"
                size={18}
                color={colors.grey}
            />
        </Pressable>
    );

    return (
        <SafeAreaView
            style={{ flex: 1, backgroundColor: colors.background }}
            edges={['top']}
        >
            <ScrollView
                style={s.screen}
                contentContainerStyle={s.container}
            >
                <Header
                    title={t('profile')}
                    subtitle={t('profileSubtitle')}
                    icon="person-circle-outline"
                />

                <Card
                    style={{
                        alignItems: 'center',
                        paddingVertical: 23,
                    }}
                >
                    <View style={s.largeAvatar}>
                        <Ionicons
                            name="person"
                            size={34}
                            color={colors.primary}
                        />
                    </View>

                    <Text style={s.profileName}>Rajesh Mohanty</Text>
                    <Text style={s.muted}>
                        rajesh.mohanty@example.com
                    </Text>

                    <Tag color={colors.success}>{t('consumerAccount')}</Tag>
                </Card>

                <Text style={s.sectionTitle}>
                    {t('electricityConnection')}
                </Text>

                <Card>
                    <Row
                        icon="card-outline"
                        title={t('consumerNumber')}
                        value="0418 9204 1120"
                        onPress={() =>
                            Alert.alert(
                                t('consumerNumber'),
                                t('sampleProfile')
                            )
                        }
                    />

                    <View style={s.separator} />

                    <Row
                        icon="business-outline"
                        title={t('provider')}
                        value="TPCODL · Odisha"
                        onPress={() =>
                            Alert.alert(
                                t('provider'),
                                t('providerPreview')
                            )
                        }
                    />

                    <View style={s.separator} />

                    <Row
                        icon="home-outline"
                        title={t('connectionType')}
                        value="Domestic LT"
                        onPress={() =>
                            Alert.alert(
                                t('connectionType'),
                                t('connectionPreview')
                            )
                        }
                    />
                </Card>

                <Text style={s.sectionTitle}>
                    {t('preferences')}
                </Text>

                <Card>
                    <Row
                        icon="language-outline"
                        title={t('appLanguage')}
                        value={displayLanguage}
                        onPress={chooseLanguage}
                    />

                    <View style={s.separator} />

                    <Row
                        icon="notifications-outline"
                        title={t('notifications')}
                        value={
                            notifications ? t('enabled') : t('disabled')
                        }
                        onPress={() =>
                            setNotifications(!notifications)
                        }
                    />

                    <View style={s.separator} />

                    <Row
                        icon="shield-checkmark-outline"
                        title={t('privacySecurity')}
                        onPress={() =>
                            Alert.alert(
                                t('privacySecurity'),
                                t('privacyPreview')
                            )
                        }
                    />
                </Card>

                <Card style={{ backgroundColor: colors.surfaceAlt }}>
                    <Text style={s.cardTitle}>BijliMitra AI</Text>
                    <Text style={s.muted}>
                        {t('versionInfo')}
                    </Text>
                    <Text style={s.muted}>
                        {t('privacyNote')}
                    </Text>
                </Card>
            </ScrollView>
        </SafeAreaView>
    );
}

// -------------------- STYLES --------------------

const s = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.background,
    },
    container: {
        padding: 16,
        paddingBottom: 30,
    },
    chatScreen: {
        flex: 1,
        backgroundColor: colors.background,
        padding: 16,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 18,
    },
    headerIcon: {
        width: 43,
        height: 43,
        borderRadius: 13,
        backgroundColor: colors.primarySoft,
        alignItems: 'center',
        justifyContent: 'center',
    },
    heading: {
        fontSize: 22,
        fontWeight: '800',
        color: colors.text,
    },
    subheading: {
        fontSize: 11,
        color: colors.muted,
        marginTop: 3,
    },
    overline: {
        fontSize: 10,
        fontWeight: '800',
        letterSpacing: 1,
        color: colors.muted,
        marginBottom: 7,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 17,
        padding: 16,
        marginBottom: 13,
        borderWidth: 1,
        borderColor: '#F0F0F0',
        elevation: 1,
    },
    rowBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 10,
    },
    cardTitle: {
        fontSize: 15,
        fontWeight: '800',
        color: colors.text,
    },
    muted: {
        fontSize: 11,
        color: colors.muted,
        marginTop: 4,
    },
    body: {
        fontSize: 12,
        lineHeight: 18,
        color: colors.muted,
        marginTop: 7,
    },
    bodyStrong: {
        fontSize: 13,
        fontWeight: '700',
        color: colors.text,
    },
    chips: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 14,
        flexWrap: 'wrap',
    },
    filterChip: {
        paddingHorizontal: 16,
        paddingVertical: 9,
        borderRadius: 22,
        backgroundColor: '#ECEEF0',
    },
    filterActive: {
        backgroundColor: colors.primary,
    },
    filterText: {
        fontSize: 12,
        fontWeight: '700',
        color: colors.text,
    },
    tag: {
        paddingHorizontal: 9,
        paddingVertical: 5,
        borderRadius: 18,
        alignSelf: 'flex-start',
    },
    amountPanel: {
        backgroundColor: colors.surfaceAlt,
        padding: 13,
        borderRadius: 12,
        marginVertical: 13,
    },
    billAmount: {
        fontSize: 29,
        fontWeight: '900',
        color: colors.primary,
        marginVertical: 3,
    },
    primaryButton: {
        height: 48,
        backgroundColor: colors.primary,
        borderRadius: 11,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        gap: 8,
    },
    primaryButtonText: {
        fontSize: 13,
        fontWeight: '800',
        color: '#fff',
    },
    action: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 14,
    },
    actionText: {
        fontSize: 12,
        fontWeight: '700',
        color: colors.text,
    },
    sectionHead: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 9,
        marginVertical: 7,
    },
    sectionTitle: {
        fontSize: 17,
        fontWeight: '800',
        color: colors.text,
    },
    invoiceAmount: {
        fontSize: 19,
        fontWeight: '900',
        color: colors.text,
        marginBottom: 5,
    },
    download: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: colors.surfaceAlt,
        alignItems: 'center',
        justifyContent: 'center',
    },
    separator: {
        height: 1,
        backgroundColor: colors.border,
        marginVertical: 12,
    },
    bigMetric: {
        fontSize: 29,
        fontWeight: '900',
        color: colors.text,
    },
    unit: {
        fontSize: 12,
        fontWeight: '500',
    },
    forecast: {
        backgroundColor: '#FFF4F1',
        padding: 13,
        borderRadius: 12,
        marginTop: 14,
    },
    forecastAmount: {
        fontSize: 23,
        fontWeight: '900',
        color: colors.primary,
        marginTop: 4,
    },
    progress: {
        height: 6,
        backgroundColor: '#E7E8EB',
        borderRadius: 8,
        overflow: 'hidden',
        marginTop: 8,
    },
    progressFill: {
        height: 6,
        backgroundColor: colors.primary,
        borderRadius: 8,
    },
    chart: {
        height: 205,
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-around',
        paddingTop: 24,
        paddingBottom: 8,
    },
    barCol: {
        alignItems: 'center',
        justifyContent: 'flex-end',
        flex: 1,
    },
    bar: {
        width: 22,
        borderTopLeftRadius: 5,
        borderTopRightRadius: 5,
    },
    barValue: {
        fontSize: 9,
        color: colors.muted,
        marginBottom: 4,
    },
    barLabel: {
        fontSize: 10,
        color: colors.muted,
        marginTop: 6,
    },
    languageBanner: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 12,
        backgroundColor: '#fff',
        borderRadius: 12,
    },
    languageChoice: {
        color: colors.primary,
        fontWeight: '800',
        fontSize: 12,
    },
    chatBubble: {
        maxWidth: '88%',
        padding: 13,
        borderRadius: 16,
    },
    aiBubble: {
        alignSelf: 'flex-start',
        backgroundColor: '#fff',
        borderTopLeftRadius: 4,
    },
    userBubble: {
        alignSelf: 'flex-end',
        backgroundColor: colors.primary,
        borderTopRightRadius: 4,
    },
    chatText: {
        fontSize: 13,
        lineHeight: 19,
        color: colors.text,
    },
    question: {
        backgroundColor: '#fff',
        padding: 13,
        borderRadius: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    questionText: {
        fontSize: 12,
        color: colors.text,
        fontWeight: '600',
        flex: 1,
        marginRight: 8,
    },
    composer: {
        flexDirection: 'row',
        gap: 9,
        alignItems: 'center',
        paddingTop: 10,
    },
    input: {
        flex: 1,
        height: 48,
        backgroundColor: '#fff',
        borderRadius: 13,
        paddingHorizontal: 14,
        fontSize: 13,
        color: colors.text,
    },
    sendButton: {
        width: 46,
        height: 46,
        borderRadius: 14,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    largeAvatar: {
        width: 76,
        height: 76,
        borderRadius: 38,
        backgroundColor: colors.primarySoft,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 10,
    },
    profileName: {
        fontSize: 19,
        fontWeight: '900',
        color: colors.text,
        marginBottom: 3,
    },
    profileRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        minHeight: 48,
    },
    profileIcon: {
        width: 34,
        height: 34,
        borderRadius: 10,
        backgroundColor: colors.primarySoft,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
