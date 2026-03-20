import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, SafeAreaView, TextInput } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Plus, Image as ImageIcon, FileText, Send, Share2, Play, RefreshCw } from 'lucide-react-native';
import { Colors, Spacing, BorderRadius } from '../theme';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';

import EditorScreen from './EditorScreen';

export default function HomeScreen() {
  const [selectedImage, setSelectedImage] = React.useState<string | null>(null);
  const [campaign, setCampaign] = React.useState({
    produto: '',
    beneficio: '',
    objecao: '',
    publico: '',
    contexto: '',
    tom: 'urgente e direto'
  });

  const handlePickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  const handlePickDocument = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: 'image/*',
      copyToCacheDirectory: true,
    });

    if (result.assets) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  if (selectedImage) {
    return (
      <EditorScreen 
        imageUri={selectedImage} 
        campaignParams={campaign}
        onClose={() => setSelectedImage(null)} 
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Estratégia Social Ads</Text>
          <Text style={styles.subtitle}>Defina seu nicho para a IA criar o anúncio perfeito</Text>
          <View style={{ height: Spacing.md }} />
          
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Produto ou Serviço</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Ex: Pet Shop, Imobiliária..." 
              placeholderTextColor={Colors.textMuted}
              value={campaign.produto}
              onChangeText={(txt) => setCampaign({...campaign, produto: txt})}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Benefício Principal</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Ex: Entrega em 1h, Desconto vitalício..." 
              placeholderTextColor={Colors.textMuted}
              value={campaign.beneficio}
              onChangeText={(txt) => setCampaign({...campaign, beneficio: txt})}
            />
          </View>

          <View style={[styles.row, { gap: Spacing.sm }]}>
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.inputLabel}>Maior Objeção</Text>
              <TextInput 
                style={styles.input} 
                placeholder="Ex: 'É muito caro'" 
                placeholderTextColor={Colors.textMuted}
                value={campaign.objecao}
                onChangeText={(txt) => setCampaign({...campaign, objecao: txt})}
              />
            </View>
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.inputLabel}>Público-alvo</Text>
              <TextInput 
                style={styles.input} 
                placeholder="Ex: Mães, Atletas..." 
                placeholderTextColor={Colors.textMuted}
                value={campaign.publico}
                onChangeText={(txt) => setCampaign({...campaign, publico: txt})}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Contexto Visual</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Ex: Escritório moderno, Praia ao pôr do sol..." 
              placeholderTextColor={Colors.textMuted}
              value={campaign.contexto}
              onChangeText={(txt) => setCampaign({...campaign, contexto: txt})}
            />
          </View>
        </View>

        <View style={styles.actionSection}>
          <Text style={styles.sectionTitle}>Começar nova postagem</Text>
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.actionButton} onPress={handlePickImage}>
              <View style={[styles.iconCircle, { backgroundColor: Colors.primary }]}>
                <ImageIcon size={24} color={Colors.white} />
              </View>
              <Text style={styles.actionLabel}>Galeria</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.actionButton} 
              onPress={() => {
                setCampaign({
                  produto: 'Pet Shop Delivery',
                  beneficio: 'Ganhe um brinde na 10ª lavagem',
                  objecao: 'Não tenho tempo de levar',
                  publico: 'Donos de Pet',
                  contexto: 'Ambiente residencial feliz',
                  tom: 'urgente e direto'
                });
                setSelectedImage('https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?w=800');
              }}
            >
              <View style={[styles.iconCircle, { backgroundColor: Colors.textMuted }]}>
                <RefreshCw size={24} color={Colors.white} />
              </View>
              <Text style={styles.actionLabel}>Exemplo IA</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.recentSection}>
          <Text style={styles.sectionTitle}>Recentes</Text>
          <View style={styles.emptyRecent}>
            <Text style={styles.emptyText}>Suas criações aparecerão aqui</Text>
          </View>
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.fab}>
        <Plus size={32} color={Colors.white} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    padding: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  header: {
    marginTop: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  greeting: {
    fontSize: 32,
    fontWeight: '800',
    color: Colors.white,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  heroSection: {
    marginBottom: Spacing.xl,
  },
  heroCard: {
    backgroundColor: Colors.surface,
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.surfaceLight,
  },
  heroIconContainer: {
    width: 64,
    height: 64,
    borderRadius: BorderRadius.round,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 10,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: Spacing.sm,
  },
  heroDescription: {
    fontSize: 14,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },
  actionSection: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.white,
    marginBottom: Spacing.md,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    backgroundColor: Colors.surface,
    width: '48%',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.surfaceLight,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.round,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  actionLabel: {
    color: Colors.text,
    fontWeight: '500',
  },
  formSection: {
    marginBottom: Spacing.xl,
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.surfaceLight,
  },
  inputGroup: {
    marginBottom: Spacing.md,
  },
  inputLabel: {
    color: Colors.textMuted,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: Spacing.xs,
  },
  input: {
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.sm,
    padding: Spacing.sm,
    color: Colors.white,
    borderWidth: 1,
    borderColor: Colors.surfaceLight,
    fontSize: 14,
  },
  row: {
    flexDirection: 'row',
  },
  recentSection: {
    flex: 1,
  },
  emptyRecent: {
    padding: Spacing.xxl,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: Colors.textMuted,
  },
  emptyText: {
    color: Colors.textMuted,
    fontSize: 14,
  },
  fab: {
    position: 'absolute',
    right: Spacing.lg,
    bottom: Spacing.xl,
    width: 64,
    height: 64,
    borderRadius: BorderRadius.round,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
});
