import { Disease } from '../components/DiseaseCard';

export const cropDiseases: Disease[] = [
  {
    name: 'Late Blight',
    confidence: 87,
    severity: 'high',
    symptoms: [
      'Dark brown to black lesions on leaves',
      'White fuzzy growth on leaf undersides',
      'Rapid spreading of infected areas',
      'Potato tuber rot with brown granular flesh'
    ],
    treatment: 'Apply fungicides containing chlorothalonil or copper-based compounds. Remove and destroy infected plants immediately to prevent spread.',
    prevention: 'Use resistant varieties, ensure proper spacing for air circulation, avoid overhead irrigation, and practice crop rotation.'
  },
  {
    name: 'Powdery Mildew',
    confidence: 92,
    severity: 'medium',
    symptoms: [
      'White powdery spots on leaves and stems',
      'Yellowing and curling of leaves',
      'Stunted plant growth',
      'Premature leaf drop'
    ],
    treatment: 'Apply sulfur-based fungicides or neem oil. Prune affected areas and improve air circulation around plants.',
    prevention: 'Plant in sunny locations with good air flow, avoid overhead watering, and use resistant cultivars.'
  },
  {
    name: 'Leaf Spot Disease',
    confidence: 78,
    severity: 'medium',
    symptoms: [
      'Circular brown or black spots on leaves',
      'Yellow halos around spots',
      'Premature defoliation',
      'Reduced photosynthesis capacity'
    ],
    treatment: 'Remove infected leaves, apply copper-based fungicides, and maintain plant hygiene by clearing fallen debris.',
    prevention: 'Ensure proper plant spacing, water at soil level, and avoid working with plants when wet.'
  },
  {
    name: 'Root Rot',
    confidence: 65,
    severity: 'high',
    symptoms: [
      'Wilting despite adequate moisture',
      'Yellowing and dropping leaves',
      'Dark, mushy roots',
      'Stunted growth and poor vigor'
    ],
    treatment: 'Improve drainage, reduce watering frequency, apply fungicides to soil, and consider replanting in fresh soil.',
    prevention: 'Ensure well-draining soil, avoid overwatering, use raised beds in heavy soils, and practice crop rotation.'
  }
];

export const animalDiseases: Disease[] = [
  {
    name: 'Mange (Scabies)',
    confidence: 85,
    severity: 'high',
    symptoms: [
      'Intense itching and scratching',
      'Hair loss in patches',
      'Crusty, scaly skin lesions',
      'Thickened skin in chronic cases'
    ],
    treatment: 'Administer ivermectin or other antiparasitic medications as prescribed by a veterinarian. Treat all animals in contact and disinfect housing.',
    prevention: 'Maintain good hygiene, quarantine new animals, regular health checks, and avoid overcrowding.'
  },
  {
    name: 'Mastitis',
    confidence: 79,
    severity: 'high',
    symptoms: [
      'Swollen, hot, and painful udder',
      'Abnormal milk (watery, bloody, or chunky)',
      'Reduced milk production',
      'Fever and loss of appetite'
    ],
    treatment: 'Consult veterinarian immediately for antibiotic treatment. Milk out affected quarters frequently and apply hot/cold compresses.',
    prevention: 'Maintain clean milking equipment and environment, practice proper milking technique, and perform regular udder health monitoring.'
  },
  {
    name: 'Foot Rot',
    confidence: 88,
    severity: 'medium',
    symptoms: [
      'Lameness and limping',
      'Swelling between hooves',
      'Foul odor from affected foot',
      'Reluctance to walk or stand'
    ],
    treatment: 'Clean and trim affected hooves, apply topical antibiotics, and use foot baths with zinc sulfate or copper sulfate solution.',
    prevention: 'Keep areas clean and dry, regular hoof trimming, use footbaths routinely, and ensure proper drainage in housing.'
  },
  {
    name: 'Pink Eye (Infectious Keratoconjunctivitis)',
    confidence: 72,
    severity: 'medium',
    symptoms: [
      'Red, watery eyes with discharge',
      'Cloudy or white appearance in cornea',
      'Squinting and sensitivity to light',
      'Temporary or permanent blindness if untreated'
    ],
    treatment: 'Apply antibiotic eye ointment or spray. Isolate affected animals to prevent spread. Consult veterinarian for severe cases.',
    prevention: 'Control face flies, reduce dust and irritants, maintain good nutrition, and consider vaccination in endemic areas.'
  }
];

export function getRandomDiseases(type: 'crop' | 'animal', count: number = 2): Disease[] {
  const diseases = type === 'crop' ? cropDiseases : animalDiseases;
  const shuffled = [...diseases].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function simulateAnalysis(type: 'crop' | 'animal'): Promise<{ diseases: Disease[]; isHealthy: boolean }> {
  return new Promise((resolve) => {
    // Simulate AI processing time (2-3 seconds)
    setTimeout(() => {
      const isHealthy = Math.random() > 0.6; // 40% chance of being healthy
      
      if (isHealthy) {
        resolve({ diseases: [], isHealthy: true });
      } else {
        const diseaseCount = Math.random() > 0.5 ? 2 : 1; // 1 or 2 diseases
        const diseases = getRandomDiseases(type, diseaseCount);
        resolve({ diseases, isHealthy: false });
      }
    }, 2500);
  });
}
