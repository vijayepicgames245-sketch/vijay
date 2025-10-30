
import { GoogleGenAI, Type } from "@google/genai";
import { Driver } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateMockDrivers = async (): Promise<Driver[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Generate a list of 8 diverse, realistic drivers for a ride-sharing app. Include names from different ethnicities, varied vehicle types, plausible license plates, and star ratings between 3.5 and 5.0. Locations should be common city districts or neighborhoods.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.INTEGER },
              name: { type: Type.STRING },
              photoUrl: { type: Type.STRING, description: "A placeholder image URL from picsum.photos of size 200x200." },
              vehicle: { type: Type.STRING, description: "e.g., 'Toyota Camry', 'Honda Civic Hybrid', 'Ford Mustang'" },
              licensePlate: { type: Type.STRING, description: "A realistic license plate number, e.g., '7ABC123'" },
              contactNumber: { type: Type.STRING, description: "A realistic phone number, e.g., '(555) 123-4567'" },
              rating: { type: Type.NUMBER, description: "A rating between 3.5 and 5.0" },
              location: { type: Type.STRING, description: "e.g., 'Downtown', 'North Park', 'East Village'" },
              carLicenseUrl: { type: Type.STRING, description: "A placeholder image URL from picsum.photos of size 400x250." },
            },
          },
        },
      },
    });

    const jsonText = response.text.trim();
    const drivers = JSON.parse(jsonText);
    
    // Add unique IDs and format data if needed
    return drivers.map((driver: any, index: number) => ({
      ...driver,
      id: index + 1,
      photoUrl: `https://picsum.photos/seed/${driver.name}/200`,
      carLicenseUrl: `https://picsum.photos/seed/${driver.licensePlate}/400/250`,
      rating: parseFloat(driver.rating.toFixed(1)),
    }));

  } catch (error) {
    console.error("Error generating mock drivers:", error);
    // Fallback to static data in case of API error
    return [
      { id: 1, name: 'John Doe', photoUrl: 'https://picsum.photos/seed/johndoe/200', vehicle: 'Toyota Prius', licensePlate: '5XYZ123', contactNumber: '(555) 876-5432', rating: 4.8, location: 'Downtown', carLicenseUrl: 'https://picsum.photos/seed/5XYZ123/400/250' },
      { id: 2, name: 'Jane Smith', photoUrl: 'https://picsum.photos/seed/janesmith/200', vehicle: 'Honda CR-V', licensePlate: '8ABC456', contactNumber: '(555) 234-5678', rating: 4.9, location: 'North Park', carLicenseUrl: 'https://picsum.photos/seed/8ABC456/400/250' },
    ];
  }
};
