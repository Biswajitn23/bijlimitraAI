import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Dimensions,
    Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import colors from '../../theme/colors';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { FloatingElectricSpark } from '../../components/EnergyGraphics';

const { width } = Dimensions.get('window');

const SLIDES = [
    {
        id: 'ocr',
        icon: 'scan-circle-outline',
        accentColor: '#C62828',
        tag: 'AI OCR ENGINE',
        en: {
            title: 'Instant Bill Scanning & OCR Extraction',
            description: 'Snap a photo of your paper electricity bill or upload a PDF. Our OCR instantly reads consumer IDs, meter readings, units consumed, and charges in seconds.',
            bullets: ['1-Tap Gallery & Camera capture', 'Validates TPCODL & DISCOM bills', 'Edit or verify extracted fields'],
        },
        hi: {
            title: 'AI OCR से तुरंत बिजली बिल स्कैन करें',
            description: 'अपने कागजी बिजली बिल की फोटो लें या PDF अपलोड करें। हमारा AI उपभोक्ता संख्या, मीटर रीडिंग और शुल्कों को तुरंत डिजिटल कर देता है।',
            bullets: ['गैलरी और कैमरा से आसान स्कैन', 'TPCODL और ओडिशा डिस्कॉम प्रमाणित', 'निकाले गए विवरण को आसानी से बदलें'],
        },
        od: {
            title: 'AI OCR ସହିତ ତୁରନ୍ତ ବିଲ୍ ସ୍କାନ୍ କରନ୍ତୁ',
            description: 'କାଗଜ ବିଦ୍ୟୁତ୍ ବିଲ୍‌ର ଫଟୋ ନିଅନ୍ତୁ କିମ୍ବା PDF ଅପଲୋଡ୍ କରନ୍ତୁ। ଆମର AI ଗ୍ରାହକ ନମ୍ବର, ମିଟର ରିଡିଂ ଓ ସମସ୍ତ ଚାର୍ଜ୍ ସେକେଣ୍ଡରେ ପଢ଼ିନିଏ।',
            bullets: ['କ୍ୟାମେରା ଓ ଗ୍ୟାଲେରୀରୁ ସହଜ ସ୍କାନ୍', 'TPCODL ଏବଂ ଡିସକମ୍ ବିଲ୍ ଯାଞ୍ଚ', 'ଭୁଲ୍ ତଥ୍ୟକୁ ସହଜରେ ସଂଶୋଧନ କରନ୍ତୁ'],
        },
    },
    {
        id: 'tariff',
        icon: 'speedometer-outline',
        accentColor: '#D97706',
        tag: 'OERC TARIFF SHIELD',
        en: {
            title: 'Avoid Slab Surges & Unplanned Bills',
            description: 'Track daily electricity usage against official OERC tariff slabs. Get warned before crossing 200 or 400 units into expensive higher slabs.',
            bullets: ['Live Slab 1, 2, 3 & 4 Tracker', 'Prompt rebate 2% deadline reminders', 'Detect AC and vampire load surges'],
        },
        hi: {
            title: 'टैरिफ स्लैब बढ़ोतरी और भारी बिल से बचें',
            description: 'OERC टैरिफ स्लैब के अनुसार अपनी दैनिक बिजली खपत को ट्रैक करें। महंगे स्लैब में जाने से पहले चेतावनी प्राप्त करें।',
            bullets: ['लाइव स्लैब 1, 2, 3 और 4 ट्रैकर', '2% त्वरित छूट की समय-सीमा अलर्ट', 'असामान्य बिजली वृद्धि की पहचान'],
        },
        od: {
            title: 'ଟାରିଫ୍ ସ୍ଲାବ୍ ବୃଦ୍ଧି ଓ ଅଧିକ ବିଲ୍‌ରୁ ରକ୍ଷା ପାଆନ୍ତୁ',
            description: 'OERC ସରକାରୀ ନିୟମ ଅନୁସାରେ ନିଜ ଦୈନିକ ବିଦ୍ୟୁତ୍ ଖର୍ଚ୍ଚ ଟ୍ରାକ୍ କରନ୍ତୁ। ୨୦୦ ୟୁନିଟ୍ ଟପିବା ପୂର୍ବରୁ ସତର୍କତା ପାଆନ୍ତୁ।',
            bullets: ['ଲାଇଭ୍ ସ୍ଲାବ୍ ୧, ୨, ୩ ଓ ୪ ଟ୍ରାକର୍', '୨% ପ୍ରମ୍ପ୍ଟ ରିବେଟ୍ ପେମେଣ୍ଟ ରିମାଇଣ୍ଡର', 'ଅସ୍ୱାଭାବିକ ବିଦ୍ୟୁତ୍ ବ୍ୟବହାର ଚିହ୍ନଟ'],
        },
    },
    {
        id: 'ai',
        icon: 'chatbubbles-outline',
        accentColor: '#0284C7',
        tag: 'MULTILINGUAL AI COMPANION',
        en: {
            title: 'Your 24/7 Power Expert in Your Language',
            description: 'Understand fixed charges, fuel surcharges, and solar subsidies under PM Surya Ghar in English, Hindi, or Odia whenever you need.',
            bullets: ['Supported in English, हिन्दी, ଓଡ଼ିଆ', 'Rooftop solar savings calculator', 'Smart tips to cut monthly bills by 20%'],
        },
        hi: {
            title: 'आपकी अपनी भाषा में 24/7 बिजली सहायक',
            description: 'फिक्स्ड चार्ज, फ्यूल सरचार्ज और पीएम सूर्य घर योजना के तहत सोलर सब्सिडी को अपनी भाषा में सरलता से समझें।',
            bullets: ['अंग्रेजी, हिन्दी और ओଡ଼ିଆ में उपलब्ध', 'रूफटॉप सोलर बचत कैलकुलेटर', 'मासिक बिल 20% तक घटाने के उपाय'],
        },
        od: {
            title: 'ଆପଣଙ୍କ ନିଜ ଭାଷାରେ ୨୪/୭ ବିଜୁଳି ସହାୟକ',
            description: 'ସ୍ଥିର ଚାର୍ଜ୍, ଇନ୍ଧନ ସରଚାର୍ଜ ଏବଂ ପିଏମ୍ ସୂର୍ଯ୍ୟ ଘର ସୌର ସବସିଡି ବିଷୟରେ ଓଡ଼ିଆରେ ସହଜରେ ବୁଝନ୍ତୁ।',
            bullets: ['ଇଂରାଜୀ, ହିନ୍ଦୀ ଏବଂ ଓଡ଼ିଆରେ ଉତ୍ତର', 'ସୌର ଶକ୍ତି ସଞ୍ଚୟ କାଲକୁଲେଟର୍', 'ବିଲ୍ ୨୦% କମ୍ କରିବାକୁ ସ୍ମାର୍ଟ ଉପାୟ'],
        },
    },
];

export default function OnboardingScreen({ navigation }) {
    const { colors, isDark } = useTheme();
    const { language, setLanguage } = useLanguage();

    const [currentIndex, setCurrentIndex] = useState(0);
    const scrollRef = useRef(null);

    const toggleLanguage = () => {
        if (language === 'English') setLanguage('Hindi');
        else if (language === 'Hindi') setLanguage('Odia');
        else setLanguage('English');
    };

    const handleNext = () => {
        if (currentIndex < SLIDES.length - 1) {
            scrollRef.current?.scrollTo({
                x: (currentIndex + 1) * width,
                animated: true,
            });
            setCurrentIndex(currentIndex + 1);
        } else {
            handleFinish();
        }
    };

    const handleFinish = () => {
        navigation.replace('Landing');
    };

    const handleScroll = (event) => {
        const x = event.nativeEvent.contentOffset.x;
        const newIndex = Math.round(x / width);
        if (newIndex !== currentIndex && newIndex >= 0 && newIndex < SLIDES.length) {
            setCurrentIndex(newIndex);
        }
    };

    return (
        <SafeAreaView
            style={[
                styles.safeArea,
                { backgroundColor: isDark ? '#0B0F19' : '#F8FAFC' },
            ]}
        >
            {/* Top Bar with Language Selector and Skip */}
            <View style={styles.topBar}>
                <TouchableOpacity
                    style={[
                        styles.langPill,
                        {
                            backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
                            borderColor: isDark ? '#334155' : '#E2E8F0',
                        },
                    ]}
                    onPress={toggleLanguage}
                >
                    <Ionicons name="globe-outline" size={15} color={colors.primary} />
                    <Text style={[styles.langText, { color: colors.primary }]}>
                        {language === 'English' ? 'EN' : language === 'Hindi' ? 'हिन्दी' : 'ଓଡ଼ିଆ'}
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={handleFinish} style={styles.skipBtn}>
                    <Text style={[styles.skipText, { color: colors.textSecondary }]}>
                        {language === 'Odia' ? 'ବାଦ୍ ଦିଅନ୍ତୁ' : language === 'Hindi' ? 'छोड़ें' : 'Skip'}
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Slides Carousel */}
            <ScrollView
                ref={scrollRef}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={handleScroll}
                scrollEventThrottle={16}
                style={{ flex: 1 }}
            >
                {SLIDES.map((slide) => {
                    const content =
                        language === 'Hindi'
                            ? slide.hi
                            : language === 'Odia'
                            ? slide.od
                            : slide.en;

                    return (
                        <View key={slide.id} style={[styles.slide, { width }]}>
                            {/* Graphic Card */}
                            <View
                                style={[
                                    styles.graphicCard,
                                    {
                                        backgroundColor: isDark ? '#111827' : '#FFFFFF',
                                        borderColor: isDark ? '#1E293B' : '#E2E8F0',
                                    },
                                ]}
                            >
                                <View
                                    style={[
                                        styles.iconOuterCircle,
                                        { backgroundColor: `${slide.accentColor}18` },
                                    ]}
                                >
                                    <Ionicons
                                        name={slide.icon}
                                        size={54}
                                        color={slide.accentColor}
                                    />
                                    <View style={styles.sparkBadge}>
                                        <FloatingElectricSpark size={16} color="#F59E0B" />
                                    </View>
                                </View>

                                <View
                                    style={[
                                        styles.tagPill,
                                        { backgroundColor: `${slide.accentColor}15` },
                                    ]}
                                >
                                    <Text
                                        style={[
                                            styles.tagPillText,
                                            { color: slide.accentColor },
                                        ]}
                                    >
                                        {slide.tag}
                                    </Text>
                                </View>
                            </View>

                            {/* Content */}
                            <View style={styles.textContainer}>
                                <Text
                                    style={[
                                        styles.title,
                                        { color: isDark ? '#F8FAFC' : '#0F172A' },
                                    ]}
                                >
                                    {content.title}
                                </Text>
                                <Text
                                    style={[
                                        styles.description,
                                        { color: colors.textSecondary },
                                    ]}
                                >
                                    {content.description}
                                </Text>

                                {/* Feature Bullets */}
                                <View style={styles.bulletsList}>
                                    {content.bullets.map((b, i) => (
                                        <View key={i} style={styles.bulletRow}>
                                            <Ionicons
                                                name="checkmark-circle"
                                                size={16}
                                                color={slide.accentColor}
                                            />
                                            <Text
                                                style={[
                                                    styles.bulletText,
                                                    { color: isDark ? '#CBD5E1' : '#334155' },
                                                ]}
                                            >
                                                {b}
                                            </Text>
                                        </View>
                                    ))}
                                </View>
                            </View>
                        </View>
                    );
                })}
            </ScrollView>

            {/* Bottom Navigation Row */}
            <View style={styles.bottomBar}>
                {/* Pagination Dots */}
                <View style={styles.dotsRow}>
                    {SLIDES.map((_, i) => (
                        <View
                            key={i}
                            style={[
                                styles.dot,
                                {
                                    backgroundColor:
                                        currentIndex === i
                                            ? colors.primary
                                            : isDark
                                            ? '#334155'
                                            : '#CBD5E1',
                                    width: currentIndex === i ? 24 : 8,
                                },
                            ]}
                        />
                    ))}
                </View>

                {/* Next / Get Started Action */}
                <TouchableOpacity
                    style={[styles.nextBtn, { backgroundColor: colors.primary }]}
                    onPress={handleNext}
                    activeOpacity={0.8}
                >
                    <Text style={styles.nextBtnText}>
                        {currentIndex === SLIDES.length - 1
                            ? language === 'Odia'
                                ? 'ଆରମ୍ଭ କରନ୍ତୁ'
                                : language === 'Hindi'
                                ? 'शुरू करें'
                                : 'Get Started'
                            : language === 'Odia'
                            ? 'ଆଗକୁ'
                            : language === 'Hindi'
                            ? 'आगे'
                            : 'Next'}
                    </Text>
                    <Ionicons
                        name={currentIndex === SLIDES.length - 1 ? 'rocket-outline' : 'arrow-forward'}
                        size={17}
                        color="#FFFFFF"
                    />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 12,
    },
    langPill: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        borderWidth: 1,
        gap: 6,
    },
    langText: {
        fontSize: 12,
        fontWeight: '800',
    },
    skipBtn: {
        paddingVertical: 6,
        paddingHorizontal: 8,
    },
    skipText: {
        fontSize: 13,
        fontWeight: '700',
    },
    slide: {
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingTop: 10,
    },
    graphicCard: {
        width: '100%',
        height: 220,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        marginBottom: 24,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 10,
    },
    iconOuterCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        marginBottom: 14,
    },
    sparkBadge: {
        position: 'absolute',
        top: 0,
        right: 0,
    },
    tagPill: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
    },
    tagPillText: {
        fontSize: 10,
        fontWeight: '800',
        letterSpacing: 0.8,
    },
    textContainer: {
        width: '100%',
    },
    title: {
        fontSize: 22,
        fontWeight: '800',
        lineHeight: 28,
        marginBottom: 8,
    },
    description: {
        fontSize: 13,
        lineHeight: 19,
        marginBottom: 16,
    },
    bulletsList: {
        gap: 8,
    },
    bulletRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    bulletText: {
        fontSize: 12,
        fontWeight: '600',
    },
    bottomBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingBottom: 24,
        paddingTop: 12,
    },
    dotsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    dot: {
        height: 8,
        borderRadius: 4,
    },
    nextBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 14,
        gap: 8,
        shadowColor: '#C62828',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.25,
        shadowRadius: 6,
        elevation: 4,
    },
    nextBtnText: {
        fontSize: 14,
        fontWeight: '800',
        color: '#FFFFFF',
    },
});

