import { Worker } from 'bullmq';
import { googleMapsService } from '../services/google-maps.service';
import { aiService } from '../services/ai.service';
import { digisearchService } from '../services/digisearch.service';
import { prisma } from '../lib/prisma';

const searchWorker = new Worker('search', async (job) => {
  const { location, radius, category } = job.data;
  
  const places = await googleMapsService.searchNearby(location, radius, category);
  
  for (const place of places) {
    const website = await digisearchService.verifyWebsite(place.name, place.vicinity);
    const social = await digisearchService.verifySocialProfiles(place.name);
    const aiScore = await aiService.calculateDigitalAbsenceScore({
      name: place.name,
      address: place.vicinity,
      website,
      social
    });
    
    await prisma.establishment.upsert({
      where: { googlePlaceId: place.place_id },
      update: {},
      create: {
        googlePlaceId: place.place_id,
        name: place.name,
        address: place.vicinity,
        location: place.geometry.location,
        categories: [category || 'establishment'],
        website: website.url || null,
        socialProfiles: social.handles,
        aiScore
      }
    });
    
    if (aiScore < 40) {
      await prisma.lead.create({
        data: {
          establishmentId: place.place_id,
          score: aiScore,
          status: 'new'
        }
      });
    }
  }
}, {
  connection: { host: process.env.REDIS_HOST || 'localhost', port: 6379 },
  concurrency: 5
});

searchWorker.on('completed', (job) => {
  console.log(`Job ${job.id} completed`);
});

export default searchWorker;