import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// ─── PROFILE DATA ─────────────────────────────────────────────────────────────
const profile = {
  name: 'Eyu Kai Jun',
  title: 'Software Engineer',
  location: 'Singapore',
  phone: '+65 86077328',
  email: 'kiforuse@gmail.com',
  linkedin: 'https://www.linkedin.com/in/eyu-kai-jun-4a1a4623b/',
  github: 'https://github.com',
  about: `Mobile-focused Software Engineer with hands-on experience building and shipping production apps on Android, iPhone, and iPad. Passionate about AI integration, end-to-end mobile development, and delivering high-performance, scalable solutions. Currently working at DZH International building fintech mobile platforms.`,

  experience: [
    {
      role: 'Software Engineer',
      company: 'DZH International Pte Ltd',
      period: 'Dec 2022 – Present',
      location: 'Singapore',
      points: [
        'Planning, developing, and designing modules for Android, iPhone, and iPad platforms ensuring high performance and scalability.',
        'End-to-end integration from backend systems (databases, APIs, server setup) to frontend mobile platforms.',
        'iOCBC modules: Soft Token, AI WatchList, PayNow, Fund Transfer, Dashboard.',
        'LIMTAN: AI Technical Indicator. UTrade: E2E Encryption, Chart Genie.',
        'Resolved BAU issues reported by clients, focusing on debugging and enhanced solutions.',
        'Collaborated with outsourced teams for smooth integration, timely delivery, and quality alignment.',
      ],
    },
    {
      role: 'Web/Mobile App Developer & Debugging',
      company: 'ITEA Technology (M) SDN BHD',
      period: 'May 2022 – July 2022',
      location: 'Johor, Malaysia',
      points: [
        'Developed and maintained CRM web applications using CodeIgniter and AngularJS.',
        'Explored Flutter and conducted presentations for knowledge transfer and team education.',
      ],
    },
    {
      role: 'Web Engineer',
      company: 'First Online (M) SDN BHD',
      period: 'March 2020 – June 2020',
      location: 'Johor, Malaysia',
      points: [
        'Designed and developed Point of Sale (POS) systems.',
        'Designed over 13 posters for weekly ads and created user guidelines for new users.',
      ],
    },
  ],

  education: [
    {
      degree: 'Bachelor of Artificial Intelligence (Hons.)',
      school: 'Multimedia University, Melaka',
      period: 'July 2020 – August 2022',
      location: 'Melaka, Malaysia',
      details: 'CGPA: 3.62 · Machine Language, AI Fundamentals, NLP, Computer Vision, Pattern Recognition',
    },
    {
      degree: 'Diploma in Information Technology',
      school: 'Multimedia University, Melaka',
      period: 'April 2018 – July 2020',
      location: 'Melaka, Malaysia',
      details: 'CGPA: 3.68',
    },
  ],

  skills: [
    { category: 'Languages', items: ['Swift', 'Kotlin', 'Java', 'Python', 'JavaScript', 'Dart', 'C#', 'Obj-C'] },
    { category: 'Mobile & Web', items: ['React Native', 'Flutter', 'Angular JS', 'CodeIgniter', '.NET', 'REST API'] },
    { category: 'Tools', items: ['Xcode', 'Android Studio', 'Visual Studio', 'Git', 'Linux'] },
    { category: 'AI / Cloud', items: ['Machine Learning', 'NLP', 'Google Cloud', 'AWS'] },
  ],

  certificates: [
    { name: 'Google Cloud Platform Fundamentals: Core Infrastructure', issuer: 'Google · Coursera' },
    { name: 'AWS Fundamentals: Going Cloud-Native', issuer: 'Amazon Web Services · Coursera' },
  ],

  languages: 'English (Fluent) · Malay (Intermediate) · Chinese (Native)',
  softSkills: 'Time Management · Critical Thinking · Multi Tasking',
};
// ──────────────────────────────────────────────────────────────────────────────

function SectionHeader({ icon, title }: { icon: any; title: string }) {
  return (
    <View style={styles.sectionHeader}>
      <Ionicons name={icon} size={18} color="#38bdf8" />
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  );
}

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* ── Hero ── */}
      <View style={styles.hero}>
        <View style={styles.avatar}>
          <Text style={styles.avatarInitials}>EKJ</Text>
        </View>
        <Text style={styles.name}>{profile.name}</Text>
        <Text style={styles.title}>{profile.title}</Text>
        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={14} color="#64748b" />
          <Text style={styles.location}>{profile.location}</Text>
        </View>

        {/* Contact row */}
        <View style={styles.contactRow}>
          <TouchableOpacity style={styles.contactChip} onPress={() => Linking.openURL('tel:' + profile.phone)}>
            <Ionicons name="call-outline" size={13} color="#94a3b8" />
            <Text style={styles.contactText}>{profile.phone}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.contactChip} onPress={() => Linking.openURL('mailto:' + profile.email)}>
            <Ionicons name="mail-outline" size={13} color="#94a3b8" />
            <Text style={styles.contactText}>{profile.email}</Text>
          </TouchableOpacity>
        </View>

        {/* Social Links */}
        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialBtn} onPress={() => Linking.openURL(profile.linkedin)}>
            <Ionicons name="logo-linkedin" size={16} color="#0ea5e9" />
            <Text style={styles.socialText}>LinkedIn</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn} onPress={() => Linking.openURL(profile.github)}>
            <Ionicons name="logo-github" size={16} color="#e2e8f0" />
            <Text style={[styles.socialText, { color: '#e2e8f0' }]}>GitHub</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.body}>
        {/* ── About ── */}
        <SectionHeader icon="person-outline" title="About" />
        <View style={styles.card}>
          <Text style={styles.aboutText}>{profile.about}</Text>
        </View>

        {/* ── Experience ── */}
        <SectionHeader icon="briefcase-outline" title="Experience" />
        {profile.experience.map((exp, i) => (
          <View key={i} style={styles.card}>
            <View style={styles.expHeader}>
              <View style={styles.expDot} />
              <View style={styles.expHeaderText}>
                <Text style={styles.expRole}>{exp.role}</Text>
                <Text style={styles.expCompany}>{exp.company}</Text>
                <View style={styles.expMeta}>
                  <Ionicons name="calendar-outline" size={11} color="#64748b" />
                  <Text style={styles.expPeriod}>{exp.period}</Text>
                  <Text style={styles.expPeriodDot}>·</Text>
                  <Ionicons name="location-outline" size={11} color="#64748b" />
                  <Text style={styles.expPeriod}>{exp.location}</Text>
                </View>
              </View>
            </View>
            <View style={styles.expPoints}>
              {exp.points.map((p, j) => (
                <View key={j} style={styles.bulletRow}>
                  <Text style={styles.bullet}>›</Text>
                  <Text style={styles.bulletText}>{p}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}

        {/* ── Education ── */}
        <SectionHeader icon="school-outline" title="Education" />
        {profile.education.map((edu, i) => (
          <View key={i} style={styles.card}>
            <Text style={styles.expRole}>{edu.degree}</Text>
            <Text style={styles.expCompany}>{edu.school}</Text>
            <View style={[styles.expMeta, { marginTop: 4, marginBottom: 6 }]}>
              <Ionicons name="calendar-outline" size={11} color="#64748b" />
              <Text style={styles.expPeriod}>{edu.period}</Text>
              <Text style={styles.expPeriodDot}>·</Text>
              <Ionicons name="location-outline" size={11} color="#64748b" />
              <Text style={styles.expPeriod}>{edu.location}</Text>
            </View>
            <Text style={styles.eduDetails}>{edu.details}</Text>
          </View>
        ))}

        {/* ── Skills ── */}
        <SectionHeader icon="code-slash-outline" title="Technical Skills" />
        {profile.skills.map((group, i) => (
          <View key={i} style={styles.skillGroup}>
            <Text style={styles.skillCategory}>{group.category}</Text>
            <View style={styles.skillPills}>
              {group.items.map((skill, j) => (
                <View key={j} style={styles.pill}>
                  <Text style={styles.pillText}>{skill}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}

        {/* ── Certificates ── */}
        <SectionHeader icon="ribbon-outline" title="Certificates" />
        {profile.certificates.map((cert, i) => (
          <View key={i} style={[styles.card, styles.certCard]}>
            <Ionicons name="checkmark-circle" size={18} color="#22c55e" style={{ marginRight: 10, marginTop: 1 }} />
            <View style={{ flex: 1 }}>
              <Text style={styles.certName}>{cert.name}</Text>
              <Text style={styles.certIssuer}>{cert.issuer}</Text>
            </View>
          </View>
        ))}

        {/* ── Languages & Soft Skills ── */}
        <SectionHeader icon="globe-outline" title="Languages & Soft Skills" />
        <View style={styles.card}>
          <View style={styles.otherRow}>
            <Ionicons name="chatbubble-outline" size={14} color="#38bdf8" />
            <Text style={styles.otherText}>{profile.languages}</Text>
          </View>
          <View style={styles.otherRow}>
            <Ionicons name="star-outline" size={14} color="#38bdf8" />
            <Text style={styles.otherText}>{profile.softSkills}</Text>
          </View>
        </View>

        {/* ── LinkedIn CTA ── */}
        <TouchableOpacity style={styles.linkedinCta} onPress={() => Linking.openURL(profile.linkedin)}>
          <Ionicons name="logo-linkedin" size={20} color="#fff" />
          <Text style={styles.linkedinCtaText}>View Full Profile on LinkedIn</Text>
          <Ionicons name="arrow-forward" size={16} color="#fff" />
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },

  // Hero
  hero: { backgroundColor: '#1e293b', alignItems: 'center', paddingTop: 64, paddingBottom: 28, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: '#334155' },
  avatar: { width: 88, height: 88, borderRadius: 44, backgroundColor: '#38bdf8', alignItems: 'center', justifyContent: 'center', marginBottom: 14, borderWidth: 3, borderColor: '#0f172a' },
  avatarInitials: { fontSize: 28, fontWeight: '800', color: '#0f172a' },
  name: { fontSize: 26, fontWeight: '800', color: '#f8fafc', marginBottom: 4 },
  title: { fontSize: 15, color: '#38bdf8', fontWeight: '600', marginBottom: 6 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 12 },
  location: { fontSize: 13, color: '#64748b' },
  contactRow: { gap: 6, marginBottom: 14, alignItems: 'center' },
  contactChip: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  contactText: { color: '#94a3b8', fontSize: 12 },
  socialRow: { flexDirection: 'row', gap: 12 },
  socialBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#0f172a', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: '#334155' },
  socialText: { color: '#0ea5e9', fontSize: 13, fontWeight: '600' },

  // Body
  body: { padding: 16 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 20, marginBottom: 10 },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: '#f8fafc', textTransform: 'uppercase', letterSpacing: 1 },

  // Cards
  card: { backgroundColor: '#1e293b', borderRadius: 10, padding: 14, marginBottom: 10 },
  aboutText: { color: '#94a3b8', fontSize: 14, lineHeight: 22 },

  // Experience
  expHeader: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  expDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#38bdf8', marginTop: 5, marginRight: 12 },
  expHeaderText: { flex: 1 },
  expRole: { fontSize: 15, fontWeight: '700', color: '#f1f5f9', marginBottom: 2 },
  expCompany: { fontSize: 13, color: '#38bdf8', fontWeight: '600', marginBottom: 4 },
  expMeta: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  expPeriodDot: { color: '#475569', marginHorizontal: 2 },
  expPeriod: { fontSize: 11, color: '#64748b' },
  expPoints: { paddingLeft: 22 },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 5 },
  bullet: { color: '#38bdf8', fontSize: 16, marginRight: 6, lineHeight: 20 },
  bulletText: { color: '#94a3b8', fontSize: 13, flex: 1, lineHeight: 20 },

  // Education
  eduDetails: { color: '#64748b', fontSize: 12 },

  // Skills
  skillGroup: { marginBottom: 12 },
  skillCategory: { color: '#e2e8f0', fontWeight: '700', fontSize: 13, marginBottom: 8 },
  skillPills: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  pill: { backgroundColor: '#0f2d3d', borderWidth: 1, borderColor: '#0ea5e9', paddingHorizontal: 11, paddingVertical: 5, borderRadius: 20 },
  pillText: { color: '#38bdf8', fontSize: 12, fontWeight: '600' },

  // Certificates
  certCard: { flexDirection: 'row', alignItems: 'flex-start' },
  certName: { color: '#f1f5f9', fontSize: 13, fontWeight: '600', marginBottom: 2 },
  certIssuer: { color: '#64748b', fontSize: 12 },

  // Others
  otherRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  otherText: { color: '#94a3b8', fontSize: 13, flex: 1 },

  // LinkedIn CTA
  linkedinCta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: '#0077b5', paddingVertical: 14, borderRadius: 10, marginTop: 20 },
  linkedinCtaText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
