export interface SubEmotion {
  id: string;
  name: string;
  emoji: string;
  color: string;
}

export interface Emotion {
  id: string;
  name: string;
  emoji: string;
  color: string;
  subEmotions: SubEmotion[];
}

export const EMOTIONS: Emotion[] = [
  {
    id: 'happy',
    name: 'Happy',
    emoji: '😊',
    color: '#FFD700',
    subEmotions: [
      { id: 'joy', name: 'Joy', emoji: '😄', color: '#FFEB3B' },
      { id: 'elation', name: 'Elation', emoji: '🤩', color: '#FFC107' },
      { id: 'contentment', name: 'Contentment', emoji: '😌', color: '#FFD54F' },
      { id: 'pleasure', name: 'Pleasure', emoji: '😋', color: '#FFB300' },
      { id: 'bliss', name: 'Bliss', emoji: '🥳', color: '#FFD700' },
      { id: 'gratitude', name: 'Gratitude', emoji: '🙏', color: '#FBC02D' },
      { id: 'pride', name: 'Pride', emoji: '🦁', color: '#F9A825' },
      { id: 'excitement', name: 'Excitement', emoji: '🎉', color: '#FFAB00' },
    ],
  },
  {
    id: 'sad',
    name: 'Sad',
    emoji: '😢',
    color: '#4A90E2',
    subEmotions: [
      { id: 'sorrow', name: 'Sorrow', emoji: '😭', color: '#2196F3' },
      { id: 'grief', name: 'Grief', emoji: '😰', color: '#1976D2' },
      { id: 'loneliness', name: 'Loneliness', emoji: '😔', color: '#1565C0' },
      { id: 'melancholy', name: 'Melancholy', emoji: '😞', color: '#0D47A1' },
      { id: 'despair', name: 'Despair', emoji: '😟', color: '#0277BD' },
      { id: 'disappointment', name: 'Disappointment', emoji: '😕', color: '#0288D1' },
      { id: 'hopelessness', name: 'Hopelessness', emoji: '😣', color: '#01579B' },
      { id: 'dejection', name: 'Dejection', emoji: '😩', color: '#0277BD' },
    ],
  },
  {
    id: 'surprise',
    name: 'Surprise',
    emoji: '😲',
    color: '#FF9800',
    subEmotions: [
      { id: 'shock', name: 'Shock', emoji: '😱', color: '#FF6F00' },
      { id: 'amazement', name: 'Amazement', emoji: '🤯', color: '#FF8F00' },
      { id: 'astonishment', name: 'Astonishment', emoji: '😮', color: '#FF9800' },
      { id: 'bewilderment', name: 'Bewilderment', emoji: '😵', color: '#F57C00' },
      { id: 'confusion', name: 'Confusion', emoji: '🤔', color: '#E65100' },
      { id: 'wonder', name: 'Wonder', emoji: '🤭', color: '#FFB300' },
      { id: 'perplexity', name: 'Perplexity', emoji: '😳', color: '#FF8C00' },
      { id: 'awe', name: 'Awe', emoji: '😲', color: '#FF7F00' },
    ],
  },
  {
    id: 'anger',
    name: 'Anger',
    emoji: '😠',
    color: '#F44336',
    subEmotions: [
      { id: 'rage', name: 'Rage', emoji: '🤬', color: '#D32F2F' },
      { id: 'frustration', name: 'Frustration', emoji: '😤', color: '#E53935' },
      { id: 'annoyance', name: 'Annoyance', emoji: '😠', color: '#EF5350' },
      { id: 'envy', name: 'Envy', emoji: '😒', color: '#E91E63' },
      { id: 'jealousy', name: 'Jealousy', emoji: '😡', color: '#C62828' },
      { id: 'bitterness', name: 'Bitterness', emoji: '😤', color: '#B71C1C' },
      { id: 'resentment', name: 'Resentment', emoji: '😠', color: '#D32F2F' },
      { id: 'hatred', name: 'Hatred', emoji: '💢', color: '#C2185B' },
    ],
  },
  {
    id: 'disgust',
    name: 'Disgust',
    emoji: '🤢',
    color: '#4CAF50',
    subEmotions: [
      { id: 'revulsion', name: 'Revulsion', emoji: '🤮', color: '#388E3C' },
      { id: 'contempt', name: 'Contempt', emoji: '🙄', color: '#2E7D32' },
      { id: 'aversion', name: 'Aversion', emoji: '😖', color: '#1B5E20' },
      { id: 'loathing', name: 'Loathing', emoji: '🤢', color: '#4CAF50' },
      { id: 'distaste', name: 'Distaste', emoji: '😬', color: '#66BB6A' },
      { id: 'repugnance', name: 'Repugnance', emoji: '🤢', color: '#43A047' },
      { id: 'abhorrence', name: 'Abhorrence', emoji: '😵', color: '#2E7D32' },
      { id: 'detestation', name: 'Detestation', emoji: '😤', color: '#1B5E20' },
    ],
  },
  {
    id: 'trust',
    name: 'Trust',
    emoji: '🤝',
    color: '#9C27B0',
    subEmotions: [
      { id: 'faith', name: 'Faith', emoji: '🙏', color: '#7B1FA2' },
      { id: 'confidence', name: 'Confidence', emoji: '😊', color: '#9C27B0' },
      { id: 'reliance', name: 'Reliance', emoji: '🤝', color: '#8E24AA' },
      { id: 'belief', name: 'Belief', emoji: '💜', color: '#BA68C8' },
      { id: 'acceptance', name: 'Acceptance', emoji: '😌', color: '#AB47BC' },
      { id: 'security', name: 'Security', emoji: '🛡️', color: '#6A1B9A' },
      { id: 'assurance', name: 'Assurance', emoji: '💪', color: '#8E24AA' },
      { id: 'credence', name: 'Credence', emoji: '🤝', color: '#9C27B0' },
    ],
  },
  {
    id: 'fear',
    name: 'Fear',
    emoji: '😨',
    color: '#673AB7',
    subEmotions: [
      { id: 'anxiety', name: 'Anxiety', emoji: '😰', color: '#5E35B1' },
      { id: 'worry', name: 'Worry', emoji: '😟', color: '#512DA8' },
      { id: 'terror', name: 'Terror', emoji: '😱', color: '#4527A0' },
      { id: 'panic', name: 'Panic', emoji: '😨', color: '#673AB7' },
      { id: 'dread', name: 'Dread', emoji: '😰', color: '#5E35B1' },
      { id: 'apprehension', name: 'Apprehension', emoji: '😳', color: '#7E57C2' },
      { id: 'nervousness', name: 'Nervousness', emoji: '😬', color: '#9575CD' },
      { id: 'trepidation', name: 'Trepidation', emoji: '😨', color: '#512DA8' },
    ],
  },
  {
    id: 'anticipation',
    name: 'Anticipation',
    emoji: '🤗',
    color: '#FF5722',
    subEmotions: [
      { id: 'excitement', name: 'Excitement', emoji: '🤩', color: '#FF6F00' },
      { id: 'expectation', name: 'Expectation', emoji: '🤗', color: '#FF5722' },
      { id: 'eagerness', name: 'Eagerness', emoji: '😃', color: '#FF8F00' },
      { id: 'hope', name: 'Hope', emoji: '🙂', color: '#FFB300' },
      { id: 'optimism', name: 'Optimism', emoji: '😊', color: '#FFC107' },
      { id: 'enthusiasm', name: 'Enthusiasm', emoji: '🎯', color: '#FF8F00' },
      { id: 'vigilance', name: 'Vigilance', emoji: '👀', color: '#FF6F00' },
      { id: 'interest', name: 'Interest', emoji: '🤔', color: '#FF9800' },
    ],
  },
];

