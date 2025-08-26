import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Modal, StyleSheet, TextInput } from 'react-native';

// High-paying careers (25 examples)
const highPayingCareers = [
  { id: 'high-1', title: 'AI Engineer', salary: '₹15–45 LPA', education: 'B.Tech / M.Tech in AI/ML', exams: 'GATE / GRE / IIT-JEE', duration: '4–6 years', subjects: ['Machine Learning', 'Deep Learning', 'Data Structures'], pathway: 'Intern → Junior → Senior → Lead → Manager' },
  { id: 'high-2', title: 'Data Scientist', salary: '₹10–20 LPA', education: 'B.Tech / M.Tech in Data Science', exams: 'GATE / GRE', duration: '4–6 years', subjects: ['Statistics', 'Programming', 'Data Analysis'],  pathway: 'Intern → Analyst → Senior Analyst → Lead Analyst' },
  { id: 'high-3', title: 'Machine Learning Engineer', salary: '₹7–20 LPA', education: 'B.Tech / M.Tech in Computer Science', exams: 'GATE / GRE', duration: '4–6 years', subjects: ['Algorithms', 'Programming', 'Data Structures'], pathway: 'Intern → Junior → Senior → Lead' },
  { id: 'high-4', title: 'Investment Banker', salary: '₹5–19 LPA', education: 'MBA / CFA', exams: 'CAT / GMAT', duration: '5–7 years', subjects: ['Finance', 'Economics', 'Accounting'], pathway: 'Analyst → Associate → Vice President → Director' },
  { id: 'high-5', title: 'Commercial Pilot', salary: '₹24–48 LPA', education: 'Commercial Pilot License (CPL)', exams: 'DGCA Medical & Aptitude Tests', duration: '3–4 years', subjects: ['Aviation', 'Navigation', 'Meteorology'], pathway: 'Trainee → First Officer → Captain' },
  { id: 'high-6', title: 'Blockchain Developer', salary: '₹8–25 LPA', education: 'B.Tech / M.Tech in Computer Science', exams: 'None', duration: '4–6 years', subjects: ['Cryptography', 'Smart Contracts', 'Distributed Systems'], pathway: 'Junior → Senior → Lead → Manager' },
  { id: 'high-7', title: 'Cybersecurity Expert', salary: '₹7–22 LPA', education: 'B.Tech / M.Tech in Cybersecurity', exams: 'CEH / CISSP', duration: '4–6 years', subjects: ['Networking', 'Ethical Hacking', 'Security Protocols'], pathway: 'Junior → Senior → Lead → Manager' },
  { id: 'high-8', title: 'Product Manager', salary: '₹12–30 LPA', education: 'MBA / B.Tech', exams: 'CAT / GMAT', duration: '5–7 years', subjects: ['Marketing', 'Strategy', 'Finance'], pathway: 'Associate → PM → Senior PM → Director' },
  { id: 'high-9', title: 'Consultant', salary: '₹8–25 LPA', education: 'MBA / B.Tech', exams: 'CAT / GMAT', duration: '4–6 years', subjects: ['Business Strategy', 'Data Analysis'], pathway: 'Analyst → Consultant → Senior Consultant → Manager' },
  { id: 'high-10', title: 'UI/UX Designer', salary: '₹6–18 LPA', education: 'B.Des / B.Tech', exams: 'None', duration: '3–5 years', subjects: ['Design Thinking', 'Prototyping', 'User Research'], pathway: 'Junior → Mid → Senior → Lead' },
  { id: 'high-11', title: 'Software Engineer', salary: '₹7–20 LPA', education: 'B.Tech / M.Tech', exams: 'None', duration: '4–6 years', subjects: ['Programming', 'Algorithms', 'Data Structures'], pathway: 'Junior → Senior → Lead → Manager' },
  { id: 'high-12', title: 'Chartered Accountant', salary: '₹6–18 LPA', education: 'CA', exams: 'CA Foundation / IPCC / Final', duration: '4–5 years', subjects: ['Accounting', 'Taxation', 'Auditing'], pathway: 'Associate → Senior → Manager → Partner' },
  { id: 'high-13', title: 'Lawyer', salary: '₹5–15 LPA', education: 'LLB / LLM', exams: 'CLAT / Judiciary Exams', duration: '5–7 years', subjects: ['Law', 'Research', 'Drafting'], pathway: 'Junior → Senior → Partner' },
  { id: 'high-14', title: 'Chartered Financial Analyst', salary: '₹8–20 LPA', education: 'B.Com / MBA', exams: 'CFA Level 1-3', duration: '3–5 years', subjects: ['Finance', 'Investments', 'Economics'], pathway: 'Analyst → Associate → Manager → Director' },
  { id: 'high-15', title: 'Management Consultant', salary: '₹10–30 LPA', education: 'MBA / B.Tech', exams: 'CAT / GMAT', duration: '4–6 years', subjects: ['Strategy', 'Analytics', 'Problem Solving'], pathway: 'Analyst → Consultant → Senior Consultant → Manager' },
  { id: 'high-16', title: 'Investment Analyst', salary: '₹7–18 LPA', education: 'B.Com / MBA', exams: 'CFA / CAT', duration: '3–5 years', subjects: ['Finance', 'Equity Research', 'Economics'], pathway: 'Analyst → Senior Analyst → Manager' },
  { id: 'high-17', title: 'Actuary', salary: '₹8–20 LPA', education: 'B.Sc / B.Tech', exams: 'Actuarial Exams', duration: '4–6 years', subjects: ['Mathematics', 'Statistics', 'Risk Analysis'], pathway: 'Junior → Senior → Manager → Partner' },
  { id: 'high-18', title: 'Investment Manager', salary: '₹12–28 LPA', education: 'MBA / CFA', exams: 'CAT / CFA', duration: '5–7 years', subjects: ['Finance', 'Portfolio Management', 'Economics'], pathway: 'Analyst → Associate → Manager → Director' },
  { id: 'high-19', title: 'Corporate Lawyer', salary: '₹10–25 LPA', education: 'LLB / LLM', exams: 'CLAT / Judiciary', duration: '5–7 years', subjects: ['Corporate Law', 'Contract Drafting'], pathway: 'Junior → Senior → Partner' },
  { id: 'high-20', title: 'Architect', salary: '₹6–18 LPA', education: 'B.Arch / M.Arch', exams: 'NATA / JEE', duration: '5–7 years', subjects: ['Design', 'Planning', 'Construction'], pathway: 'Junior → Senior → Lead → Principal' },
  { id: 'high-21', title: 'Software Architect', salary: '₹12–30 LPA', education: 'B.Tech / M.Tech', exams: 'None', duration: '6–8 years', subjects: ['Design Patterns', 'Architecture', 'Programming'], pathway: 'Engineer → Senior → Architect → CTO' },
  { id: 'high-22', title: 'Cloud Solutions Architect', salary: '₹10–28 LPA', education: 'B.Tech / M.Tech', exams: 'AWS / Azure Certification', duration: '5–7 years', subjects: ['Cloud Computing', 'Networking', 'Security'], pathway: 'Engineer → Senior → Lead → Manager' },
  { id: 'high-23', title: 'Marketing Director', salary: '₹12–30 LPA', education: 'MBA / BBA', exams: 'CAT / GMAT', duration: '5–7 years', subjects: ['Marketing', 'Strategy', 'Leadership'], pathway: 'Executive → Manager → Director → VP' },
  { id: 'high-24', title: 'Research Scientist', salary: '₹8–22 LPA', education: 'PhD / M.Tech', exams: 'GATE / GRE', duration: '5–7 years', subjects: ['Research', 'Data Analysis', 'Algorithms'], pathway: 'Junior → Senior → Lead → Scientist' },
  { id: 'high-25', title: 'Entrepreneur', salary: '₹Varies', education: 'Any / Self-taught', exams: 'None', duration: 'Varies', subjects: ['Business Strategy', 'Finance', 'Marketing'], pathway: 'Founder → CEO → Board Member' },
];

// Low-paying careers (25 examples)
const lowPayingCareers = [
  { id: 'low-1', title: 'Retail Sales Associate', salary: '₹1.5–3 LPA', education: '10th / 12th / Diploma', exams: 'None', duration: '1–2 years', subjects: ['Customer Service', 'Product Knowledge'], pathway: 'Entry → Mid → Senior' },
  { id: 'low-2', title: 'Data Entry Operator', salary: '₹1.8–2.5 LPA', education: '10th / 12th', exams: 'None', duration: '1–2 years', subjects: ['Typing', 'Basic Computer Skills'], pathway: 'Entry → Mid → Senior' },
  { id: 'low-3', title: 'Security Guard', salary: '₹1.5–2.5 LPA', education: '10th / 12th', exams: 'None', duration: '1–2 years', subjects: ['Surveillance', 'Emergency Response'], pathway: 'Entry → Senior' },
  { id: 'low-4', title: 'Housekeeping Staff', salary: '₹1.5–2 LPA', education: '10th / 12th', exams: 'None', duration: '1–2 years', subjects: ['Cleaning', 'Maintenance'], pathway: 'Entry → Senior' },
  { id: 'low-5', title: 'Delivery Executive', salary: '₹2–3 LPA', education: '10th / 12th', exams: 'None', duration: '1–2 years', subjects: ['Navigation', 'Customer Service'], pathway: 'Entry → Senior' },
  { id: 'low-6', title: 'Receptionist', salary: '₹1.8–2.5 LPA', education: '10th / 12th / Diploma', exams: 'None', duration: '1–2 years', subjects: ['Communication', 'Scheduling'], pathway: 'Entry → Mid → Senior' },
  { id: 'low-7', title: 'Delivery Boy', salary: '₹1.5–2.5 LPA', education: '10th / 12th', exams: 'None', duration: '1–2 years', subjects: ['Navigation', 'Customer Service'], pathway: 'Entry → Mid → Senior' },
  { id: 'low-8', title: 'Call Center Executive', salary: '₹1.8–2.8 LPA', education: '10th / 12th', exams: 'None', duration: '1–2 years', subjects: ['Communication', 'CRM'], pathway: 'Entry → Mid → Senior' },
  { id: 'low-9', title: 'Taxi / Auto Driver', salary: '₹2–3 LPA', education: '10th / 12th', exams: 'Driving License', duration: '1–2 years', subjects: ['Driving', 'Navigation'], pathway: 'Entry → Senior' },
  { id: 'low-10', title: 'Waiter / Server', salary: '₹1.5–2.5 LPA', education: '10th / 12th', exams: 'None', duration: '1–2 years', subjects: ['Customer Service', 'Food Handling'], pathway: 'Entry → Mid → Senior' },
  { id: 'low-11', title: 'Cook / Chef', salary: '₹1.5–3 LPA', education: '10th / 12th / Diploma', exams: 'None', duration: '1–3 years', subjects: ['Cooking', 'Hygiene'], pathway: 'Junior → Senior' },
  { id: 'low-12', title: 'Janitor / Cleaner', salary: '₹1.5–2 LPA', education: '10th', exams: 'None', duration: '1–2 years', subjects: ['Cleaning', 'Maintenance'], pathway: 'Entry → Senior' },
  { id: 'low-13', title: 'Grocery Store Clerk', salary: '₹1.5–2.5 LPA', education: '10th / 12th', exams: 'None', duration: '1–2 years', subjects: ['Customer Service', 'Inventory'], pathway: 'Entry → Mid → Senior' },
  { id: 'low-14', title: 'Parking Attendant', salary: '₹1.5–2 LPA', education: '10th / 12th', exams: 'None', duration: '1–2 years', subjects: ['Vehicle Handling', 'Customer Service'], pathway: 'Entry → Senior' },
  { id: 'low-15', title: 'Barber / Hairdresser', salary: '₹1.5–3 LPA', education: '10th / 12th / Diploma', exams: 'None', duration: '1–3 years', subjects: ['Hair Cutting', 'Styling'], pathway: 'Junior → Senior' },
  { id: 'low-16', title: 'Tailor / Seamstress', salary: '₹1.5–2.5 LPA', education: '10th / 12th / Diploma', exams: 'None', duration: '1–3 years', subjects: ['Sewing', 'Design'], pathway: 'Entry → Senior' },
  { id: 'low-17', title: 'Peon / Office Assistant', salary: '₹1.5–2 LPA', education: '10th', exams: 'None', duration: '1–2 years', subjects: ['Mail Handling', 'Office Support'], pathway: 'Entry → Senior' },
  { id: 'low-18', title: 'Street Vendor', salary: '₹1.5–2.5 LPA', education: 'Any', exams: 'None', duration: 'Varies', subjects: ['Sales', 'Customer Service'], pathway: 'Entry → Senior' },
  { id: 'low-19', title: 'Security Watchman', salary: '₹1.5–2.5 LPA', education: '10th / 12th', exams: 'None', duration: '1–2 years', subjects: ['Surveillance', 'Patrolling'], pathway: 'Entry → Senior' },
  { id: 'low-20', title: 'Laundry Staff', salary: '₹1.5–2 LPA', education: '10th / 12th', exams: 'None', duration: '1–2 years', subjects: ['Washing', 'Ironing'], pathway: 'Entry → Senior' },
  { id: 'low-21', title: 'Delivery Helper', salary: '₹1.5–2.5 LPA', education: '10th / 12th', exams: 'None', duration: '1–2 years', subjects: ['Loading', 'Delivery'], pathway: 'Entry → Senior' },
  { id: 'low-22', title: 'Ticket Collector', salary: '₹1.5–2.5 LPA', education: '10th / 12th', exams: 'None', duration: '1–2 years', subjects: ['Customer Service', 'Ticketing'], pathway: 'Entry → Senior' },
  { id: 'low-23', title: 'Bus Conductor', salary: '₹1.5–2.5 LPA', education: '10th / 12th', exams: 'None', duration: '1–2 years', subjects: ['Customer Service', 'Ticketing'], pathway: 'Entry → Senior' },
  { id: 'low-24', title: 'Farm Laborer', salary: '₹1.5–2 LPA', education: 'Any', exams: 'None', duration: 'Varies', subjects: ['Farming', 'Irrigation'], pathway: 'Entry → Senior' },
  { id: 'low-25', title: 'Housemaid', salary: '₹1.5–2 LPA', education: 'Any', exams: 'None', duration: 'Varies', subjects: ['Cleaning', 'Cooking'], pathway: 'Entry → Senior' },
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showStudentForm, setShowStudentForm] = useState(false);

  const careersToShow =
    selectedCategory === 'high'
      ? highPayingCareers
      : selectedCategory === 'low'
      ? lowPayingCareers
      : [];

  // Career modal
  const CareerModal = () => (
    <Modal
      visible={selectedCategory !== null}
      animationType="slide"
      transparent
      onRequestClose={() => setSelectedCategory(null)}
    >
      <View style={styles.modalWrapper}>
        <View style={styles.modalBox}>
          <Text style={styles.modalHeader}>
            {selectedCategory === 'high' ? 'High Paying Careers' : 'Low Paying Careers'}
          </Text>
          <ScrollView style={{ maxHeight: '75%' }}>
            {careersToShow.map((career) => (
              <View key={career.id} style={styles.careerCard}>
                <Text style={styles.careerTitle}>{career.title}</Text>
                <Text style={styles.careerText}>Salary: {career.salary}</Text>
                <Text style={styles.careerText}>Education: {career.education}</Text>
                <Text style={styles.careerText}>Exams: {career.exams}</Text>
                <Text style={styles.careerText}>Duration: {career.duration}</Text>
                <Text style={styles.careerText}>Subjects: {career.subjects.join(', ')}</Text>
                <Text style={styles.careerText}>Pathway: {career.pathway}</Text>
              </View>
            ))}
          </ScrollView>
          <TouchableOpacity
            style={styles.closeBtn}
            onPress={() => setSelectedCategory(null)}
          >
            <Text style={styles.closeBtnText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  // Student Form modal
  const StudentFormModal = () => (
    <Modal
      visible={showStudentForm}
      animationType="slide"
      transparent
      onRequestClose={() => setShowStudentForm(false)}
    >
      <ScrollView style={styles.formWrapper}>
        <Text style={styles.formHeader}>Student Profile</Text>
        <Text style={styles.formQuestion}>Nickname / Initials</Text>
        <TextInput style={styles.formInput} placeholder="Enter nickname" placeholderTextColor="#888" />

        <Text style={styles.formQuestion}>Academic Stream / Interests</Text>
        <TextInput style={styles.formInput} placeholder="Science / Commerce / Arts" placeholderTextColor="#888" />

        <Text style={styles.formQuestion}>Favorite Subjects</Text>
        <TextInput style={styles.formInput} placeholder="Math, Physics..." placeholderTextColor="#888" />

        <Text style={styles.formQuestion}>Approximate Grades / GPA</Text>
        <TextInput style={styles.formInput} placeholder="8.5 / 10 or 85%" placeholderTextColor="#888" />

        <Text style={styles.formQuestion}>Skills / Hobbies</Text>
        <TextInput style={styles.formInput} placeholder="Coding, Painting..." placeholderTextColor="#888" />

        <Text style={styles.formQuestion}>How did you find out about this app?</Text>
        <TextInput style={styles.formInput} placeholder="Social Media / Friend..." placeholderTextColor="#888" />

        <TouchableOpacity
          style={[styles.closeBtn, { marginTop: 20 }]}
          onPress={() => setShowStudentForm(false)}
        >
          <Text style={styles.closeBtnText}>Submit</Text>
        </TouchableOpacity>
      </ScrollView>
    </Modal>
  );

  return (
    <View style={styles.container}>
      {/* Top Row Icons */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 }}>
        <TouchableOpacity onPress={() => setShowStudentForm(true)}>
          <Text style={{ fontSize: 28, color: '#FFFFFF' }}>👨‍🎓</Text>
        </TouchableOpacity>
      </View>

      {/* Hi Student and tagline */}
      <Text style={styles.header}>Hi Student!</Text>
      <Text style={styles.tagline}>Time to choose your career</Text>

      {/* Dialogue boxes */}
      <View style={{ marginTop: 20 }}>
        <TouchableOpacity
          style={[styles.dialogueBox, { backgroundColor: '#FFFFFF' }]}
          onPress={() => setSelectedCategory('high')}
        >
          <Text style={[styles.dialogueText, { color: '#000000' }]}>💼 High Paying Careers</Text>
          <Text style={[styles.countText, { color: '#000000' }]}>25 Opportunities</Text>
          <Text style={[styles.countText, { color: '#000000' }]}>Salary: ₹5–45 LPA</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.dialogueBox, { backgroundColor: '#FFFFFF', marginTop: 20 }]}
          onPress={() => setSelectedCategory('low')}
        >
          <Text style={[styles.dialogueText, { color: '#000000' }]}>🛠️ Normal Paying Careers</Text>
          <Text style={[styles.countText, { color: '#000000' }]}>25 Opportunities</Text>
          <Text style={[styles.countText, { color: '#000000' }]}>Salary: ₹1.5–3 LPA</Text>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <Text style={styles.footer}>CareerNavigator by Vipin</Text>

      {selectedCategory && <CareerModal />}
      {showStudentForm && <StudentFormModal />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 16,
    backgroundColor: '#0072b1', // LinkedIn Blue
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#FFFFFF',
  },
  tagline: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#FFFFFF',
    marginTop: 4,
  },
  dialogueBox: {
    padding: 32,
    borderRadius: 20,
    alignItems: 'center',
    width: '100%',
  },
  dialogueText: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  countText: {
    fontSize: 16,
    marginTop: 4,
  },
  footer: {
    textAlign: 'center',
    marginTop: 40,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  modalWrapper: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  modalBox: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
  },
  modalHeader: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 16,
    textAlign: 'center',
  },
  careerCard: {
    backgroundColor: '#F1F1F1',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  careerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 6,
  },
  careerText: {
    color: '#000000',
    marginBottom: 2,
  },
  closeBtn: {
    marginTop: 16,
    backgroundColor: '#6B46C1',
    paddingVertical: 12,
    borderRadius: 16,
    alignItems: 'center',
  },
  closeBtnText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  formWrapper: {
    flex: 1,
    backgroundColor: '#1A202C',
    padding: 16,
  },
  formHeader: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 20,
    textAlign: 'center',
  },
  formQuestion: {
    fontSize: 16,
    color: '#FFFFFF',
    marginTop: 12,
  },
  formInput: {
    backgroundColor: '#000000',
    color: '#FFFFFF',
    padding: 12,
    borderRadius: 8,
    marginTop: 4,
  },
});