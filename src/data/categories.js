export const categories = {
  image: {
    name: 'Image Generation',
    icon: 'Image',
    description: 'Create prompts for AI image generators',
    options: {
      subject: {
        label: 'Subject',
        choices: ['Person', 'Animal', 'Landscape', 'Object', 'Abstract', 'Architecture', 'Vehicle', 'Food']
      },
      style: {
        label: 'Art Style',
        choices: ['Photorealistic', 'Digital Art', 'Oil Painting', 'Watercolor', 'Anime', 'Cartoon', '3D Render', 'Sketch']
      },
      lighting: {
        label: 'Lighting',
        choices: ['Natural Daylight', 'Golden Hour', 'Studio Lighting', 'Dramatic', 'Soft Diffused', 'Neon', 'Backlit', 'Cinematic']
      },
      mood: {
        label: 'Mood',
        choices: ['Happy', 'Peaceful', 'Energetic', 'Mysterious', 'Romantic', 'Dark', 'Whimsical', 'Professional']
      },
      color: {
        label: 'Color Scheme',
        choices: ['Vibrant', 'Pastel', 'Monochrome', 'Warm Tones', 'Cool Tones', 'Black & White', 'Sepia', 'Neon']
      }
    }
  },

  character: {
    name: 'Character Design',
    icon: 'User',
    description: 'Design characters with specific attributes',
    options: {
      gender: {
        label: 'Gender',
        choices: ['Male', 'Female', 'Non-binary', 'Androgynous']
      },
      age: {
        label: 'Age Group',
        choices: ['Child (5-12)', 'Teenager (13-19)', 'Young Adult (20-35)', 'Middle-aged (36-55)', 'Senior (56+)']
      },
      hairstyle: {
        label: 'Hairstyle',
        choices: ['Short', 'Long', 'Curly', 'Straight', 'Wavy', 'Bald', 'Braided', 'Ponytail']
      },
      hairColor: {
        label: 'Hair Color',
        choices: ['Black', 'Brown', 'Blonde', 'Red', 'Gray', 'White', 'Blue', 'Pink', 'Purple']
      },
      clothing: {
        label: 'Clothing Style',
        choices: ['Casual', 'Formal', 'Business', 'Sportswear', 'Traditional', 'Fantasy', 'Futuristic', 'Vintage']
      }
    }
  },

  scene: {
    name: 'Scene/Environment',
    icon: 'Mountain',
    description: 'Define settings and environments',
    options: {
      location: {
        label: 'Location Type',
        choices: ['Indoor', 'Outdoor', 'Urban', 'Rural', 'Nature', 'Fantasy World', 'Sci-fi Setting', 'Historical']
      },
      time: {
        label: 'Time of Day',
        choices: ['Dawn', 'Morning', 'Noon', 'Afternoon', 'Sunset', 'Dusk', 'Night', 'Midnight']
      },
      weather: {
        label: 'Weather',
        choices: ['Clear', 'Sunny', 'Cloudy', 'Rainy', 'Stormy', 'Snowy', 'Foggy', 'Windy']
      }
    }
  }
};

export default categories;