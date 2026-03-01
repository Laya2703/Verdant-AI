export interface CareGuide {
  slug: string;
  title: string;
  summary: string;
  content: string;
  imageUrl: string;
  dataAiHint?: string;
  category: string;
}

export interface DiaryEntry {
  id: string;
  plantName: string;
  date: string; // Should be yyyy-MM-dd
  activity: 'Watering' | 'Fertilizing' | 'Pruning' | 'Repotting' | 'Pest Control' | 'Observation' | 'New Plant';
  notes: string;
  imageUrl?: string;
  dataAiHint?: string;
  nextWateringDate?: string; // Optional: yyyy-MM-dd
}

export const careGuides: CareGuide[] = [
  {
    slug: 'basic-houseplant-care',
    title: 'Basic Houseplant Care 101',
    summary: 'Learn the fundamentals of keeping your indoor plants happy and healthy.',
    content: `
      <h2 class="text-xl font-semibold mb-2">Watering Wisely</h2>
      <p class="mb-4">Most houseplants prefer their soil to dry out slightly between waterings. Overwatering is a common mistake. Check the top inch of soil; if it's dry, it's likely time to water. Ensure your pots have drainage holes.</p>
      <h2 class="text-xl font-semibold mb-2">Light Requirements</h2>
      <p class="mb-4">Understand your plant's light needs. Some prefer bright, indirect light, while others tolerate low light. Position them accordingly in your home.</p>
      <h2 class="text-xl font-semibold mb-2">Fertilizing</h2>
      <p class="mb-4">Feed your plants during their growing season (spring and summer) with a balanced houseplant fertilizer. Reduce or stop fertilizing in fall and winter.</p>
      <h2 class="text-xl font-semibold mb-2">Humidity</h2>
      <p>Many common houseplants are native to humid environments. Consider misting them, using a humidifier, or placing them in naturally humid rooms like bathrooms.</p>
    `,
    imageUrl: '/images/guides/basic-houseplant-care.jpg', // Corrected path
    dataAiHint: 'indoor plants',
    category: 'General Care',
  },
  {
    slug: 'understanding-light',
    title: 'Understanding Plant Light Needs',
    summary: 'A deep dive into different light conditions and how they affect plant growth.',
    content: `
      <h2 class="text-xl font-semibold mb-2">Bright, Indirect Light</h2>
      <p class="mb-4">This is the sweet spot for many houseplants. It means a spot near a window that gets plenty of light, but the sun's rays don't directly hit the plant for extended periods. An east-facing window is often ideal, or a spot a few feet back from a south or west-facing window.</p>
      <h2 class="text-xl font-semibold mb-2">Direct Sunlight</h2>
      <p class="mb-4">Some plants, like succulents and cacti, thrive in direct sunlight. This means several hours of direct sun exposure, typically from a south or west-facing window.</p>
      <h2 class="text-xl font-semibold mb-2">Medium Light</h2>
      <p class="mb-4">These plants can tolerate less light than those needing bright, indirect light. They might do well a bit further from a window or in rooms with less intense natural light.</p>
      <h2 class="text-xl font-semibold mb-2">Low Light</h2>
      <p>Low-light tolerant plants can survive in shadier spots, but "low light" doesn't mean "no light." They still need some natural or artificial light to photosynthesize. Examples include snake plants and ZZ plants.</p>
    `,
    imageUrl: '/images/guides/understanding-light-needs.jpg', // Corrected path
    dataAiHint: 'sunlight window',
    category: 'Environment',
  },
  {
    slug: 'common-pests',
    title: 'Identifying Common Houseplant Pests',
    summary: 'Learn to spot and identify common pests like spider mites, aphids, and mealybugs.',
    content: `
      <h2 class="text-xl font-semibold mb-2">Spider Mites</h2>
      <p class="mb-4">Tiny, spider-like pests that create fine webbing on leaves. They thrive in dry conditions. Look for stippling (tiny yellow or white dots) on leaves.</p>
      <h2 class="text-xl font-semibold mb-2">Aphids</h2>
      <p class="mb-4">Small, pear-shaped insects that often cluster on new growth and the undersides of leaves. They can be green, black, brown, or yellow.</p>
      <h2 class="text-xl font-semibold mb-2">Mealybugs</h2>
      <p class="mb-4">Look like small, white, cottony masses, often found in leaf axils or along stems. They suck sap from plants and excrete honeydew.</p>
      <h2 class="text-xl font-semibold mb-2">Scale</h2>
      <p>These insects look like small bumps adhered to stems and leaves. They also suck sap and can weaken the plant.</p>
    `,
    imageUrl:'/images/guides/common-pests.jpg', // Corrected path
    dataAiHint: 'plant pest',
    category: 'Problems',
  },
  {
    slug: 'repotting-plants',
    title: 'Repotting Your Plants: When and How',
    summary: 'Guide to knowing when your plant needs a new pot and how to repot it successfully.',
    content: `
      <h2 class="text-xl font-semibold mb-2">Signs Your Plant Needs Repotting</h2>
      <ul class="list-disc list-inside mb-4">
        <li>Roots are growing out of the drainage holes.</li>
        <li>Water runs straight through the pot very quickly.</li>
        <li>The plant is top-heavy and easily tips over.</li>
        <li>Soil is drying out much faster than usual.</li>
        <li>Visible salt and mineral buildup on the soil surface.</li>
      </ul>
      <h2 class="text-xl font-semibold mb-2">How to Repot</h2>
      <p class="mb-4">Choose a pot that is 1-2 inches larger in diameter than the current one. Gently remove the plant, inspect the roots, and place it in the new pot with fresh potting mix, ensuring the top of the root ball is at the same level as before. Water thoroughly after repotting.</p>
      <h2 class="text-xl font-semibold mb-2">Best Time to Repot</h2>
      <p>Spring or early summer is generally the best time to repot, as plants are in their active growing phase.</p>
    `,
    imageUrl: '/images/guides/repotting-plants.jpg', // Corrected path (removed extra .png)
    dataAiHint: 'repotting plant',
    category: 'General Care',
  },
  {
    slug: 'common-watering-mistakes',
    title: 'Common Watering Mistakes to Avoid',
    summary: 'Learn about frequent watering errors and how to correct them for healthier plants.',
    content: `
      <h2 class="text-xl font-semibold mb-2">Overwatering</h2>
      <p class="mb-4">This is the most common mistake. It leads to root rot and suffocates the plant. Always check soil moisture before watering. Ensure good drainage.</p>
      <h2 class="text-xl font-semibold mb-2">Underwatering</h2>
      <p class="mb-4">Allowing soil to become bone dry for too long can stress the plant, leading to wilting, dry, and crispy leaves. Establish a consistent checking routine.</p>
      <h2 class="text-xl font-semibold mb-2">Watering on a Schedule, Not by Need</h2>
      <p class="mb-4">Plants' water needs change with seasons, light, and growth. Instead of watering every Saturday, check the soil moisture and water when the plant actually needs it.</p>
      <h2 class="text-xl font-semibold mb-2">Using Water That's Too Cold or Too Hot</h2>
      <p>Use room temperature water. Extreme temperatures can shock the plant's roots.</p>
    `,
    imageUrl: '/images/guides/watering-mistakes.jpg', // Corrected path (removed extra .jpeg)
    dataAiHint: 'watering can',
    category: 'Watering',
  },
  {
    slug: 'choosing-right-soil',
    title: 'Choosing the Right Soil for Your Plants',
    summary: 'Understand the importance of soil and how to pick the best mix for different types of plants.',
    content: `
      <h2 class="text-xl font-semibold mb-2">Why Soil Matters</h2>
      <p class="mb-4">Good soil provides anchorage, water, nutrients, and aeration for plant roots. The right soil mix is crucial for plant health.</p>
      <h2 class="text-xl font-semibold mb-2">Components of Potting Mix</h2>
      <p class="mb-4">Common ingredients include peat moss or coco coir (for moisture retention), perlite or pumice (for aeration and drainage), and compost or worm castings (for nutrients).</p>
      <h2 class="text-xl font-semibold mb-2">Tailoring Soil to Plant Types</h2>
      <ul class="list-disc list-inside mb-4">
        <li><strong>Cacti & Succulents:</strong> Need fast-draining soil, often with more sand or perlite.</li>
        <li><strong>Orchids:</strong> Require very airy mixes, often bark-based.</li>
        <li><strong>African Violets:</strong> Prefer light, porous soil that stays evenly moist.</li>
        <li><strong>Most Tropical Foliage Plants:</strong> Do well with general-purpose houseplant potting mix.</li>
      </ul>
      <p>When in doubt, research the specific needs of your plant or choose a high-quality all-purpose potting mix.</p>
    `,
    imageUrl: '/images/guides/choosing-soil.jpg', // Corrected path
    dataAiHint: 'potting soil',
    category: 'Environment',
  },
];

export const initialDiaryEntries: DiaryEntry[] = [
  {
    id: '1',
    plantName: 'Monstera Deliciosa',
    date: '2024-07-15',
    activity: 'Watering',
    notes: 'Watered thoroughly until water drained from the bottom. Soil was dry about 2 inches down.',
    imageUrl: 'https://placehold.co/300x300.png',
    dataAiHint: 'monstera plant',
    nextWateringDate: '2024-07-22',
  },
  {
    id: '2',
    plantName: 'Snake Plant',
    date: '2024-07-20',
    activity: 'Observation',
    notes: 'New shoot emerging! Looking healthy.',
  },
  {
    id: '3',
    plantName: 'Fiddle Leaf Fig',
    date: '2024-07-01',
    activity: 'Fertilizing',
    notes: 'Applied diluted liquid fertilizer as per instructions.',
    imageUrl: 'https://placehold.co/300x300.png',
    dataAiHint: 'fiddle leaf',
  },
];
