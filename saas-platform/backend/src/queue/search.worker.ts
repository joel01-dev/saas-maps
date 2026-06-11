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
    
    // CORRIGIDO: upsert retorna o registro completo; usamos o UUID do banco
    const establishment = await prisma.establishment.upsert({
      where: { googlePlaceId: place.place_id },
      update: {
        aiScore,
        lastUpdated: new Date(),
      },
      create: {
        googlePlaceId: place.place_id,
        name: place.name,
        address: place.vicinity,
        location: place.geometry.location as any,
        categories: [category || 'establishment'],
        website: website.url || null,
        socialProfiles: social.handles as any,
        aiScore
      }
    });
    
    // CORRIGIDO: usa establishment.id (UUID) em vez de place.place_id
    if (aiScore < 40) {
      await prisma.lead.upsert({
        where: {
          establishmentId: establishment.id,
        },
        update: {
          score: aiScore,
        },
        create: {
          establishmentId: establishment.id,
          score: aiScore,
          status: 'new',
        },
      });
    }
  }
}, {
  connection: {
    host: process.env.REDIS_HOST || 'localhost',
    port: Number(process.env.REDIS_PORT) || 6379,
  },
  concurrency: 5
});

searchWorker.on('completed', (job) => {
  console.log(`[Worker] Job ${job.id} completed successfully`);
});

searchWorker.on('failed', (job, err) => {
  console.error(`[Worker] Job ${job?.id} failed:`, err.message);
});

export default searchWorker;