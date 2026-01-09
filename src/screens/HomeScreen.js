import React from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { Search } from 'lucide-react-native'; 


const INGREDIENTS = [
  { id: '1', name: 'Cake Flour', color: '#FFF8E1', dot: 'red', icon: '🎂' },
  { id: '2', name: 'Chocolate Chips', color: '#D7CCC8', dot: 'green', icon: '🍫' },
  { id: '3', name: 'Cinnamon', color: '#D7CCC8', dot: 'green', icon: '🍘' },
  { id: '4', name: 'Cocoa Powder', color: '#D7CCC8', dot: 'red', icon: '🟫' },
];

const CATEGORIES = ["All", "Flour", "Protein", "Fat", "Sweetener", "Leavener", "Liquid", "Flavoring"];

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTopRow}>
          <Text style={styles.headerEmoji}>🧁</Text>
          <Text style={styles.headerTitle}>Intelligent Baking{"\n"}Assistant</Text>
        </View>
        <Text style={styles.headerSubtitle}>
          Understand ingredient interactions • Convert{"\n"}measurements • Get smart recipes
        </Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Action Buttons */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.selectBtn}>
            <Text style={styles.selectBtnText}>🥄 Select Ingredients</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.visualizerBtn}>
            <Text style={styles.visualizerBtnText}>🔬 Interaction Visualizer</Text>
          </TouchableOpacity>
        </View>

        {/* Section Title */}
        <Text style={styles.sectionTitle}>Choose Your Ingredients</Text>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Search color="#8D6E63" size={20} />
          <TextInput placeholder="Search ingredients..." placeholderTextColor="#8D6E63" style={styles.searchInput} />
        </View>

        {/* Filter Pills */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pillsContainer}>
          {CATEGORIES.map((cat, index) => (
            <TouchableOpacity key={index} style={[styles.pill, index === 0 ? styles.activePill : null]}>
              <Text style={[styles.pillText, index === 0 ? styles.activePillText : null]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Ingredients Grid */}
        <View style={styles.grid}>
          {INGREDIENTS.map((item) => (
            <TouchableOpacity key={item.id} style={[styles.card, { backgroundColor: item.color }]}>
              <Text style={{ fontSize: 30, marginBottom: 10 }}>{item.icon}</Text>
              <Text style={styles.cardText}>{item.name}</Text>
              <View style={[styles.dot, { backgroundColor: item.dot }]} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFBF5' },
  header: {
    backgroundColor: '#3E2C29',
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTopRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  headerEmoji: { fontSize: 24, marginRight: 10 },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold', fontFamily: 'serif', textAlign: 'center' },
  headerSubtitle: { color: '#BCAAA4', fontSize: 12, textAlign: 'center' },
  
  content: { flex: 1, padding: 20 },
  
  actionRow: { 
    flexDirection: 'row', 
    backgroundColor: '#fff', 
    borderRadius: 15, 
    padding: 5, 
    marginBottom: 25,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5
  },
  selectBtn: { backgroundColor: '#5D4037', flex: 1, padding: 12, borderRadius: 10, alignItems: 'center' },
  selectBtnText: { color: '#fff', fontWeight: 'bold' },
  visualizerBtn: { flex: 1, padding: 12, alignItems: 'center' },
  visualizerBtnText: { color: '#5D4037', fontWeight: '600' },

  sectionTitle: { fontSize: 22, fontWeight: 'bold', color: '#3E2C29', fontFamily: 'serif', marginBottom: 15 },
  
  searchContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#fff', 
    borderWidth: 1, 
    borderColor: '#EFEBE9', 
    padding: 12, 
    borderRadius: 12, 
    marginBottom: 15 
  },
  searchInput: { marginLeft: 10, flex: 1, fontSize: 16 },

  pillsContainer: { marginBottom: 20, flexDirection: 'row' },
  pill: { backgroundColor: '#EFEBE9', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, marginRight: 8 },
  activePill: { backgroundColor: '#4E342E' },
  pillText: { color: '#5D4037', fontWeight: '500' },
  activePillText: { color: '#fff' },

  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: { 
    width: '48%', 
    aspectRatio: 1, 
    borderRadius: 16, 
    alignItems: 'center', 
    justifyContent: 'center', 
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#00000010'
  },
  cardText: { fontWeight: 'bold', color: '#fff', textShadowColor: 'rgba(0,0,0,0.3)', textShadowRadius: 5 },
  dot: { width: 8, height: 8, borderRadius: 4, marginTop: 8 }
});