import { Request, Response } from 'express';
import { googleMapsService } from '../services/google-maps.service';
import { aiService } from '../services/ai.service';
import { digisearchService } from '../services/digisearch.service';

export async function searchEstablishments(req: Request, res: Response) {
  const { location, radius, category, scoreThreshold } = req.body;
  
  const places = await googleMapsService.searchNearby(location, radius, category);
  
  const results = await Promise.all(
    places.map(async (place) => {
      const website = await digisearchService.verifyWebsite(place.name, place.vicinity);
      const social = await digisearchService.verifySocialProfiles(place.name);
      const aiScore = await aiService.calculateDigitalAbsenceScore({
        name: place.name,
        address: place.vicinity,
        website,
        social
      });
      
      return {
        ...place,
        website,
        social,
        aiScore,
        hasDigitalPresence: aiScore > scoreThreshold
      };
    })
  );
  
  const filtered = results.filter(r => r.aiScore >= scoreThreshold);
  
  res.json(filtered);
}

export async function runAutomatedSearch(req: Request, res: Response) {
  const { location, radius, category } = req.body;
  res.json({ jobId: 'demo-job', message: 'Busca automatizada iniciada (modo demo)' });
}