import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity, ScrollView, ActivityIndicator, SafeAreaView } from 'react-native';
import { Colors, Spacing, BorderRadius } from '../theme';
import { Check, X, RefreshCw, Share, Music, Type, Video } from 'lucide-react-native';
import { aiService, PostContent } from '../services/aiService';

interface EditorScreenProps {
  imageUri: string;
  campaignParams: any;
  onClose: () => void;
}

export default function EditorScreen({ imageUri, campaignParams, onClose }: EditorScreenProps) {
  const [loading, setLoading] = useState(true);
  const [content, setContent] = useState<PostContent | null>(null);

  const [selectedOption, setSelectedOption] = useState<number>(0);

  useEffect(() => {
    loadAIContent();
  }, []);

  const loadAIContent = async () => {
    setLoading(true);
    try {
      const data = await aiService.analyzeProductImage(imageUri, campaignParams);
      setContent(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>Social Ads AI Gerando Imagens e Estratégia...</Text>
        <Text style={{ color: Colors.textMuted, marginTop: 10, fontSize: 12 }}>Isso pode levar até 15 segundos</Text>
      </View>
    );
  }

  const currentOption = content?.options[selectedOption];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={onClose}>
          <X color={Colors.white} size={28} />
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>Social Ads: Editor</Text>
        <TouchableOpacity onPress={() => {}}>
          <Check color={Colors.success} size={28} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.optionTabs}>
          {content?.options.map((_, index) => (
            <TouchableOpacity 
              key={index} 
              style={[styles.tab, selectedOption === index && styles.activeTab]}
              onPress={() => setSelectedOption(index)}
            >
              <Text style={[styles.tabText, selectedOption === index && styles.activeTabText]}>
                {content?.options[index].type === 'image' ? '📸 Foto' : '🎬 Vídeo'} ({content?.options[index].engine})
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={[styles.previewCard, { aspectRatio: 9/16 }]}>
          <Image source={{ uri: currentOption?.imageUri || imageUri }} style={styles.mainImage} />
          <View style={styles.captionContainer}>
            <Text style={styles.captionText}>{currentOption?.caption}</Text>
            <Text style={styles.hashtagText}>{content?.hashtags.map(h => `#${h}`).join(' ')}</Text>
          </View>
        </View>

        <View style={styles.optionsSection}>
          <Text style={styles.sectionTitle}>Prompt Gerado (IA)</Text>
          <View style={styles.promptBox}>
            <Text style={styles.promptText}>{currentOption?.prompt}</Text>
          </View>

          <Text style={styles.sectionTitle}>Sugestões Estratégicas</Text>
          
          <View style={styles.optionItem}>
            <View style={styles.optionHeader}>
              <Music color={Colors.primary} size={20} />
              <Text style={styles.optionTitle}>Trilha Sonora</Text>
            </View>
            <Text style={styles.optionValue}>{content?.suggestedMusic}</Text>
          </View>

          <View style={styles.optionItem}>
            <View style={styles.optionHeader}>
              <Video color={Colors.accent} size={20} />
              <Text style={styles.optionTitle}>Estilo de Vídeo</Text>
            </View>
            <Text style={styles.optionValue}>{content?.description}</Text>
          </View>
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.secondaryButton} onPress={loadAIContent}>
            <RefreshCw color={Colors.white} size={20} />
            <Text style={styles.buttonText}>Regerar</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.primaryButton}>
            <Share color={Colors.white} size={20} />
            <Text style={styles.buttonText}>Exportar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: Colors.text,
    marginTop: Spacing.md,
    fontSize: 16,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  topBarTitle: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: '700',
  },
  scrollContent: {
    padding: Spacing.lg,
  },
  optionTabs: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  tab: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.round,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.surfaceLight,
  },
  activeTab: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  tabText: {
    color: Colors.textMuted,
    fontSize: 14,
    fontWeight: '600',
  },
  activeTabText: {
    color: Colors.white,
  },
  previewCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    marginBottom: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.surfaceLight,
  },
  mainImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  captionContainer: {
    padding: Spacing.md,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  captionText: {
    color: Colors.text,
    fontSize: 16,
    lineHeight: 24,
  },
  hashtagText: {
    color: Colors.primary,
    marginTop: Spacing.xs,
    fontSize: 14,
    fontWeight: '600',
  },
  optionsSection: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.white,
    marginBottom: Spacing.md,
    marginTop: Spacing.sm,
  },
  promptBox: {
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.3)',
    marginBottom: Spacing.lg,
  },
  promptText: {
    color: Colors.text,
    fontSize: 13,
    lineHeight: 20,
    fontStyle: 'italic',
  },
  optionItem: {
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.surfaceLight,
  },
  optionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  optionTitle: {
    color: Colors.textMuted,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginLeft: Spacing.xs,
  },
  optionValue: {
    color: Colors.white,
    fontSize: 15,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  primaryButton: {
    backgroundColor: Colors.primary,
    flex: 1,
    flexDirection: 'row',
    height: 56,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  secondaryButton: {
    backgroundColor: Colors.surfaceLight,
    flex: 1,
    flexDirection: 'row',
    height: 56,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  buttonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});
