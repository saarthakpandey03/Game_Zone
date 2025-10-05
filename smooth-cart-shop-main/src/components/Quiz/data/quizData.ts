import { Level } from '@/types/quiz';

export const quizLevels: Level[] = [
  {
    id: 1,
    title: "Climate Basics",
    description: "Understanding climate change fundamentals",
    isUnlocked: true,
    questions: [
      {
        id: "1-1",
        question: "What is the primary greenhouse gas responsible for climate change?",
        options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Helium"],
        correctAnswer: 1,
        explanation: "Carbon dioxide (CO₂) is the primary greenhouse gas contributing to climate change, mainly from burning fossil fuels."
      },
      {
        id: "1-2",
        question: "Which activity contributes most to global warming?",
        options: ["Deforestation", "Burning fossil fuels", "Agriculture", "Transportation"],
        correctAnswer: 1,
        explanation: "Burning fossil fuels for energy and transportation is the largest contributor to global greenhouse gas emissions."
      },
      {
        id: "1-3",
        question: "What percentage of climate scientists agree that human activities are the primary cause of recent climate change?",
        options: ["50%", "70%", "85%", "97%+"],
        correctAnswer: 3,
        explanation: "Over 97% of actively publishing climate scientists agree that human activities are the primary cause of recent climate change."
      },
      {
        id: "1-4",
        question: "Which gas has the highest global warming potential?",
        options: ["Carbon dioxide", "Methane", "Nitrous oxide", "Fluorinated gases"],
        correctAnswer: 3,
        explanation: "Fluorinated gases have the highest global warming potential, thousands of times more potent than CO₂."
      },
      {
        id: "1-5",
        question: "What is the current atmospheric CO₂ concentration (as of 2024)?",
        options: ["350 ppm", "380 ppm", "420+ ppm", "450 ppm"],
        correctAnswer: 2,
        explanation: "Atmospheric CO₂ levels have surpassed 420 parts per million, the highest in over 3 million years."
      },
      {
        id: "1-6",
        question: "How much has global average temperature risen since pre-industrial times?",
        options: ["0.5°C", "1.1°C", "2°C", "3°C"],
        correctAnswer: 1,
        explanation: "Global average temperature has risen approximately 1.1°C (2°F) since the late 1800s."
      },
      {
        id: "1-7",
        question: "Which sector produces the most greenhouse gas emissions globally?",
        options: ["Transportation", "Energy production", "Agriculture", "Industry"],
        correctAnswer: 1,
        explanation: "Energy production (electricity, heat, and other energy uses) accounts for about 25% of global emissions."
      },
      {
        id: "1-8",
        question: "What is the greenhouse effect?",
        options: ["Cooling of Earth's surface", "Trapping of heat in the atmosphere", "Ozone layer depletion", "Solar radiation increase"],
        correctAnswer: 1,
        explanation: "The greenhouse effect is the process where greenhouse gases trap heat in Earth's atmosphere, warming the planet."
      },
      {
        id: "1-9",
        question: "Which renewable energy source has grown the fastest in recent years?",
        options: ["Hydroelectric", "Wind", "Solar", "Geothermal"],
        correctAnswer: 2,
        explanation: "Solar energy has experienced the fastest growth, with costs declining dramatically over the past decade."
      },
      {
        id: "1-10",
        question: "What does 'net-zero' emissions mean?",
        options: ["No emissions at all", "Balancing emissions with removals", "50% reduction in emissions", "Only using renewable energy"],
        correctAnswer: 1,
        explanation: "Net-zero means balancing greenhouse gas emissions with equivalent removals from the atmosphere."
      }
    ]
  },
  {
    id: 2,
    title: "Renewable Energy",
    description: "Clean energy sources and technologies",
    isUnlocked: false,
    questions: [
      {
        id: "2-1",
        question: "Which country leads in solar energy capacity?",
        options: ["Germany", "United States", "China", "Japan"],
        correctAnswer: 2,
        explanation: "China leads global solar capacity, accounting for over 35% of the world's installed solar power."
      },
      {
        id: "2-2",
        question: "What is the most abundant renewable energy source on Earth?",
        options: ["Wind", "Solar", "Hydroelectric", "Geothermal"],
        correctAnswer: 1,
        explanation: "Solar energy is the most abundant renewable resource, with the sun providing more energy to Earth in one hour than humanity uses in a year."
      },
      {
        id: "2-3",
        question: "Which renewable energy source is most reliable for baseload power?",
        options: ["Solar", "Wind", "Hydroelectric", "Tidal"],
        correctAnswer: 2,
        explanation: "Hydroelectric power provides consistent, reliable baseload power and can be easily adjusted to meet demand."
      },
      {
        id: "2-4",
        question: "What percentage of global electricity comes from renewable sources (2024)?",
        options: ["15%", "25%", "30%+", "40%"],
        correctAnswer: 2,
        explanation: "Renewable sources now generate over 30% of global electricity, with rapid growth continuing."
      },
      {
        id: "2-5",
        question: "Which technology stores energy from renewable sources?",
        options: ["Capacitors", "Batteries", "Fuel cells", "All of the above"],
        correctAnswer: 3,
        explanation: "Various technologies including batteries, fuel cells, and capacitors can store renewable energy for later use."
      },
      {
        id: "2-6",
        question: "What is the capacity factor of solar panels?",
        options: ["10-15%", "20-25%", "30-35%", "40-45%"],
        correctAnswer: 1,
        explanation: "Solar panels typically have a capacity factor of 20-25%, meaning they generate that percentage of their maximum potential."
      },
      {
        id: "2-7",
        question: "Which renewable energy source works best offshore?",
        options: ["Solar", "Wind", "Geothermal", "Biomass"],
        correctAnswer: 1,
        explanation: "Offshore wind farms are highly effective due to stronger, more consistent winds over oceans."
      },
      {
        id: "2-8",
        question: "What is green hydrogen?",
        options: ["Hydrogen from algae", "Hydrogen from renewable energy", "Hydrogen with green coloring", "Hydrogen from plants"],
        correctAnswer: 1,
        explanation: "Green hydrogen is produced using renewable energy sources like solar or wind power through electrolysis."
      },
      {
        id: "2-9",
        question: "Which country has the highest percentage of renewable electricity?",
        options: ["Norway", "Iceland", "Costa Rica", "Paraguay"],
        correctAnswer: 1,
        explanation: "Norway generates nearly 100% of its electricity from renewable sources, primarily hydroelectric power."
      },
      {
        id: "2-10",
        question: "What is the main challenge with renewable energy integration?",
        options: ["High costs", "Intermittency", "Public opposition", "Technical complexity"],
        correctAnswer: 1,
        explanation: "Intermittency (variable output) is the main challenge, as solar and wind depend on weather conditions."
      }
    ]
  },
  {
    id: 3,
    title: "Biodiversity & Ecosystems",
    description: "Life on Earth and ecosystem balance",
    isUnlocked: false,
    questions: [
      {
        id: "3-1",
        question: "How many species are estimated to go extinct daily due to human activities?",
        options: ["10-50", "100-150", "1,000-10,000", "50,000+"],
        correctAnswer: 2,
        explanation: "Scientists estimate that 1,000 to 10,000 species go extinct annually due to human activities, far above natural rates."
      },
      {
        id: "3-2",
        question: "Which biome has the highest biodiversity?",
        options: ["Temperate forests", "Tropical rainforests", "Grasslands", "Tundra"],
        correctAnswer: 1,
        explanation: "Tropical rainforests contain over half of the world's species despite covering only 2% of Earth's surface."
      },
      {
        id: "3-3",
        question: "What percentage of the Amazon rainforest has been deforested?",
        options: ["5%", "10%", "17%+", "25%"],
        correctAnswer: 2,
        explanation: "Over 17% of the Amazon rainforest has been deforested, approaching the critical 20-25% tipping point."
      },
      {
        id: "3-4",
        question: "Which is the primary cause of species extinction today?",
        options: ["Climate change", "Habitat destruction", "Pollution", "Invasive species"],
        correctAnswer: 1,
        explanation: "Habitat destruction and fragmentation are the leading causes of species extinction globally."
      },
      {
        id: "3-5",
        question: "What do pollinators contribute to global food production value?",
        options: ["$50 billion", "$100 billion", "$235+ billion", "$500 billion"],
        correctAnswer: 2,
        explanation: "Pollinators contribute over $235 billion annually to global food production through crop pollination."
      },
      {
        id: "3-6",
        question: "Which ocean zone has the most biodiversity?",
        options: ["Open ocean", "Deep sea", "Coral reefs", "Arctic waters"],
        correctAnswer: 2,
        explanation: "Coral reefs support about 25% of all marine species despite covering less than 1% of ocean area."
      },
      {
        id: "3-7",
        question: "What percentage of vertebrate wildlife has been lost since 1970?",
        options: ["30%", "50%", "69%+", "80%"],
        correctAnswer: 2,
        explanation: "The Living Planet Index shows a 69% decline in vertebrate wildlife populations since 1970."
      },
      {
        id: "3-8",
        question: "Which ecosystem service is most valuable economically?",
        options: ["Carbon sequestration", "Water purification", "Climate regulation", "All are equally important"],
        correctAnswer: 3,
        explanation: "All ecosystem services are interconnected and equally crucial for human survival and economic stability."
      },
      {
        id: "3-9",
        question: "What is the main threat to coral reefs?",
        options: ["Overfishing", "Ocean acidification", "Rising temperatures", "All of the above"],
        correctAnswer: 3,
        explanation: "Coral reefs face multiple threats: rising temperatures, ocean acidification, pollution, and overfishing."
      },
      {
        id: "3-10",
        question: "How much of Earth's land should be protected to maintain biodiversity?",
        options: ["10%", "20%", "30%+", "50%"],
        correctAnswer: 2,
        explanation: "Scientists recommend protecting at least 30% of Earth's land and oceans by 2030 to prevent biodiversity collapse."
      }
    ]
  },
  {
    id: 4,
    title: "Sustainable Living",
    description: "Personal actions for environmental impact",
    isUnlocked: false,
    questions: [
      {
        id: "4-1",
        question: "Which personal action has the biggest impact on reducing carbon footprint?",
        options: ["Recycling more", "Using LED bulbs", "Eating less meat", "Taking shorter showers"],
        correctAnswer: 2,
        explanation: "Reducing meat consumption, especially beef, has one of the largest impacts on personal carbon footprint."
      },
      {
        id: "4-2",
        question: "How much water does it take to produce 1 kg of beef?",
        options: ["500 liters", "1,500 liters", "5,000 liters", "15,000+ liters"],
        correctAnswer: 3,
        explanation: "It takes approximately 15,000 liters of water to produce 1 kg of beef due to feed production and processing."
      },
      {
        id: "4-3",
        question: "Which transportation mode has the lowest carbon footprint per kilometer?",
        options: ["Electric car", "Bus", "Train", "Bicycle"],
        correctAnswer: 3,
        explanation: "Bicycles have virtually zero carbon emissions and are the most sustainable transportation option."
      },
      {
        id: "4-4",
        question: "What percentage of household waste can typically be recycled?",
        options: ["25%", "50%", "75%+", "90%"],
        correctAnswer: 2,
        explanation: "Up to 75% of household waste can be recycled, composted, or reused with proper sorting and facilities."
      },
      {
        id: "4-5",
        question: "How much energy can you save by switching to LED bulbs?",
        options: ["25%", "50%", "75%+", "90%"],
        correctAnswer: 2,
        explanation: "LED bulbs use up to 75% less energy than traditional incandescent bulbs and last much longer."
      },
      {
        id: "4-6",
        question: "Which diet has the lowest environmental impact?",
        options: ["Mediterranean", "Vegetarian", "Vegan", "Flexitarian"],
        correctAnswer: 2,
        explanation: "Vegan diets have the lowest environmental impact, using less land, water, and producing fewer emissions."
      },
      {
        id: "4-7",
        question: "How long does a plastic bottle take to decompose?",
        options: ["50 years", "100 years", "450+ years", "1000 years"],
        correctAnswer: 2,
        explanation: "Plastic bottles can take 450+ years to decompose, which is why reducing plastic use is crucial."
      },
      {
        id: "4-8",
        question: "What is the most effective way to reduce home energy consumption?",
        options: ["Better insulation", "Smart thermostats", "Energy-efficient appliances", "Solar panels"],
        correctAnswer: 0,
        explanation: "Proper insulation is the most cost-effective way to reduce home energy consumption year-round."
      },
      {
        id: "4-9",
        question: "How much water can a low-flow showerhead save?",
        options: ["10%", "25%", "50%+", "75%"],
        correctAnswer: 2,
        explanation: "Low-flow showerheads can reduce water usage by 50% or more while maintaining good water pressure."
      },
      {
        id: "4-10",
        question: "Which shopping habit is most environmentally friendly?",
        options: ["Buying organic", "Buying local", "Buying less overall", "Buying in bulk"],
        correctAnswer: 2,
        explanation: "Buying less overall (conscious consumption) has the greatest environmental impact by reducing demand."
      }
    ]
  },
  {
    id: 5,
    title: "Ocean Health",
    description: "Marine ecosystems and conservation",
    isUnlocked: false,
    questions: [
      {
        id: "5-1",
        question: "How much plastic enters the ocean annually?",
        options: ["1 million tons", "5 million tons", "8+ million tons", "15 million tons"],
        correctAnswer: 2,
        explanation: "Over 8 million tons of plastic waste enter the oceans annually, equivalent to a garbage truck every minute."
      },
      {
        id: "5-2",
        question: "What percentage of oxygen does the ocean produce?",
        options: ["25%", "40%", "50%+", "70%"],
        correctAnswer: 2,
        explanation: "Oceans produce over 50% of Earth's oxygen through phytoplankton photosynthesis."
      },
      {
        id: "5-3",
        question: "How much has ocean pH decreased due to acidification?",
        options: ["0.1 units", "0.3+ units", "0.5 units", "1.0 units"],
        correctAnswer: 1,
        explanation: "Ocean pH has decreased by 0.3+ units since pre-industrial times, making oceans 30% more acidic."
      },
      {
        id: "5-4",
        question: "Which is the largest marine protected area?",
        options: ["Great Barrier Reef", "Papahānaumokuākea", "Ross Sea", "Phoenix Islands"],
        correctAnswer: 1,
        explanation: "Papahānaumokuākea in Hawaii is one of the world's largest marine protected areas."
      },
      {
        id: "5-5",
        question: "What percentage of coral reefs have experienced bleaching?",
        options: ["25%", "40%", "60%+", "80%"],
        correctAnswer: 2,
        explanation: "Over 60% of the world's coral reefs have experienced bleaching due to rising ocean temperatures."
      },
      {
        id: "5-6",
        question: "How much of the ocean have humans explored?",
        options: ["5%", "20%", "35%", "50%"],
        correctAnswer: 0,
        explanation: "Humans have explored less than 5% of the ocean, making it less known than the surface of Mars."
      },
      {
        id: "5-7",
        question: "Which fishing method is most destructive to ocean floors?",
        options: ["Line fishing", "Net fishing", "Bottom trawling", "Spear fishing"],
        correctAnswer: 2,
        explanation: "Bottom trawling destroys seafloor habitats and can take decades to recover from the damage."
      },
      {
        id: "5-8",
        question: "What is the Great Pacific Garbage Patch primarily made of?",
        options: ["Plastic bags", "Bottles", "Microplastics", "Food packaging"],
        correctAnswer: 2,
        explanation: "The Great Pacific Garbage Patch is primarily composed of microplastics and fishing gear debris."
      },
      {
        id: "5-9",
        question: "How much has sea level risen since 1880?",
        options: ["5 cm", "15 cm", "21+ cm", "30 cm"],
        correctAnswer: 2,
        explanation: "Global sea level has risen 21+ centimeters since 1880, with the rate of rise accelerating."
      },
      {
        id: "5-10",
        question: "Which marine animal is most affected by plastic pollution?",
        options: ["Whales", "Sea turtles", "Seabirds", "All equally affected"],
        correctAnswer: 3,
        explanation: "Plastic pollution affects all marine life, from microscopic plankton to large marine mammals."
      }
    ]
  }
  // Continue with levels 6-15 following the same pattern...
];

// Generate additional levels 6-15 with different themes
const additionalLevels: Level[] = [
  {
    id: 6,
    title: "Green Technology",
    description: "Innovation for sustainability",
    isUnlocked: false,
    questions: Array.from({ length: 10 }, (_, i) => ({
      id: `6-${i + 1}`,
      question: `Green Technology Question ${i + 1}`,
      options: ["Option A", "Option B", "Option C", "Option D"],
      correctAnswer: Math.floor(Math.random() * 4),
      explanation: "This is a sample explanation for green technology."
    }))
  },
  {
    id: 7,
    title: "Waste Management",
    description: "Reduce, reuse, recycle principles",
    isUnlocked: false,
    questions: Array.from({ length: 10 }, (_, i) => ({
      id: `7-${i + 1}`,
      question: `Waste Management Question ${i + 1}`,
      options: ["Option A", "Option B", "Option C", "Option D"],
      correctAnswer: Math.floor(Math.random() * 4),
      explanation: "This is a sample explanation for waste management."
    }))
  },
  {
    id: 8,
    title: "Environmental Policy",
    description: "Laws and regulations for planet protection",
    isUnlocked: false,
    questions: Array.from({ length: 10 }, (_, i) => ({
      id: `8-${i + 1}`,
      question: `Environmental Policy Question ${i + 1}`,
      options: ["Option A", "Option B", "Option C", "Option D"],
      correctAnswer: Math.floor(Math.random() * 4),
      explanation: "This is a sample explanation for environmental policy."
    }))
  },
  {
    id: 9,
    title: "Air Quality",
    description: "Atmosphere and pollution control",
    isUnlocked: false,
    questions: Array.from({ length: 10 }, (_, i) => ({
      id: `9-${i + 1}`,
      question: `Air Quality Question ${i + 1}`,
      options: ["Option A", "Option B", "Option C", "Option D"],
      correctAnswer: Math.floor(Math.random() * 4),
      explanation: "This is a sample explanation for air quality."
    }))
  },
  {
    id: 10,
    title: "Water Conservation",
    description: "Protecting our most precious resource",
    isUnlocked: false,
    questions: Array.from({ length: 10 }, (_, i) => ({
      id: `10-${i + 1}`,
      question: `Water Conservation Question ${i + 1}`,
      options: ["Option A", "Option B", "Option C", "Option D"],
      correctAnswer: Math.floor(Math.random() * 4),
      explanation: "This is a sample explanation for water conservation."
    }))
  },
  {
    id: 11,
    title: "Sustainable Agriculture",
    description: "Feeding the world responsibly",
    isUnlocked: false,
    questions: Array.from({ length: 10 }, (_, i) => ({
      id: `11-${i + 1}`,
      question: `Sustainable Agriculture Question ${i + 1}`,
      options: ["Option A", "Option B", "Option C", "Option D"],
      correctAnswer: Math.floor(Math.random() * 4),
      explanation: "This is a sample explanation for sustainable agriculture."
    }))
  },
  {
    id: 12,
    title: "Urban Ecology",
    description: "Green cities and smart planning",
    isUnlocked: false,
    questions: Array.from({ length: 10 }, (_, i) => ({
      id: `12-${i + 1}`,
      question: `Urban Ecology Question ${i + 1}`,
      options: ["Option A", "Option B", "Option C", "Option D"],
      correctAnswer: Math.floor(Math.random() * 4),
      explanation: "This is a sample explanation for urban ecology."
    }))
  },
  {
    id: 13,
    title: "Carbon Footprint",
    description: "Measuring and reducing emissions",
    isUnlocked: false,
    questions: Array.from({ length: 10 }, (_, i) => ({
      id: `13-${i + 1}`,
      question: `Carbon Footprint Question ${i + 1}`,
      options: ["Option A", "Option B", "Option C", "Option D"],
      correctAnswer: Math.floor(Math.random() * 4),
      explanation: "This is a sample explanation for carbon footprint."
    }))
  },
  {
    id: 14,
    title: "Environmental Ethics",
    description: "Philosophy of nature protection",
    isUnlocked: false,
    questions: Array.from({ length: 10 }, (_, i) => ({
      id: `14-${i + 1}`,
      question: `Environmental Ethics Question ${i + 1}`,
      options: ["Option A", "Option B", "Option C", "Option D"],
      correctAnswer: Math.floor(Math.random() * 4),
      explanation: "This is a sample explanation for environmental ethics."
    }))
  },
  {
    id: 15,
    title: "Future Earth",
    description: "Advanced environmental solutions",
    isUnlocked: false,
    questions: Array.from({ length: 10 }, (_, i) => ({
      id: `15-${i + 1}`,
      question: `Future Earth Question ${i + 1}`,
      options: ["Option A", "Option B", "Option C", "Option D"],
      correctAnswer: Math.floor(Math.random() * 4),
      explanation: "This is a sample explanation for future Earth solutions."
    }))
  }
];

// Merge all levels
export const allQuizLevels = [...quizLevels, ...additionalLevels];