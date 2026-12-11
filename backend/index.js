import cors from "cors";
import "dotenv/config";
import express from "express";

const app = express();
const port = Number(process.env.PORT || 4000);
const allowedOrigin = process.env.CORS_ORIGIN || "http://localhost:5173";

const destinations = [
  {
    id: 1,
    name: "Amba Mariam",
    location: "Tenta",
    category: "History",
    description:
      "Explore a historic mountain settlement surrounded by dramatic highland scenery.",
    image:
      "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "Mekdela",
    location: "Tenta",
    category: "Heritage",
    description:
      "Discover the stories, landscapes, and cultural heritage of the historic Mekdela area.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "Ambasel Highlands",
    location: "Ambasel",
    category: "Nature",
    description:
      "Walk through cool mountain air, open vistas, and traditional rural communities.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
  },
];

const southWolloKnowledge = [
  {
    keys: ["3-day", "itinerary", "dessie"],
    response:
      "A practical 3-day route from Dessie is: Day 1 — Lake Hayq and Debre Hayq Estifanos Monastery; Day 2 — a guided highland excursion in Borena-Saynt; Day 3 — Dessie heritage, local cuisine and community experiences. Best for this route: October–March. Confirm current road, guide and park conditions with local tourism offices before departure.",
  },
  {
    keys: ["borena", "sayint", "trek", "highland"],
    response:
      "For Borena-Saynt, use a licensed local guide, allow time for acclimatization, carry warm layers, water and sun protection, and plan for changing highland weather. October–March is generally the easier dry-season window. Elevation, trail difficulty and access should be confirmed with the park or a local guide before departure.",
  },
  {
    keys: ["lake hayq", "hayq", "etiquette", "culture"],
    response:
      "Lake Hayq is best visited during the drier months, generally October–March. Combine the lake with Debre Hayq Estifanos Monastery, dress modestly at sacred sites, ask before photographing people or ceremonies, and use a local boat or guide where available. Confirm current access and service availability locally.",
  },
  {
    keys: ["hotel", "kombolcha", "dessie", "stay", "service"],
    response:
      "Dessie and Kombolcha are the most practical bases for hotels, transport and local services. For a quieter lake stay, ask about local accommodation around Hayq. Availability and rates change, so confirm directly with the property or a licensed local booking service.",
  },
];

const southWolloTerms =
  /\b(south wollo|dessie|kombolcha|hayq|istifanos|estifanos|borena|sayint|legambo|guassa|tossa|amba ferit|kutaber|mekdela|tenta|lake|trek|hike|hotel|tour|culture|festival|food|guide|itinerary|waterfall|wildlife|monastery|church|museum|woreda|weather|road|transport)\b/i;

const outOfScopeTerms =
  /\b(coding|javascript|python|react|html|css|homework|politics|election|finance|stock|crypto|medical diagnosis|medicine|doctor|outside south wollo|addis ababa|lalibela|gondar)\b/i;

function getAssistantResponse(message) {
  const normalized = message.toLowerCase();

  if (outOfScopeTerms.test(normalized) || !southWolloTerms.test(normalized)) {
    return {
      answer:
        "I can assist only with South Wollo tourism, including destinations, trekking, culture, local services and trip planning.",
      actions: ["Explore Destinations", "Plan a South Wollo itinerary"],
    };
  }

  const match = southWolloKnowledge.find((item) =>
    item.keys.every((key) => normalized.includes(key)),
  );

  if (match) {
    return {
      answer: match.response,
      actions: ["Open Map", "Explore Destinations"],
    };
  }

  return {
    answer:
      "I can help with South Wollo destinations, routes, seasonal planning, cultural etiquette and local services. Tell me your starting town, available days and interests, and I will suggest a practical route.",
    actions: ["Plan a 3-day itinerary", "Explore Destinations"],
  };
}

app.use(
  cors({
    origin: allowedOrigin,
  }),
);
app.use(express.json());

app.get("/api/health", (_request, response) => {
  response.json({
    status: "ok",
    service: "smart-south-wollo-api",
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/destinations", (request, response) => {
  const search = String(request.query.search || "").trim().toLowerCase();
  const category = String(request.query.category || "").trim().toLowerCase();

  const results = destinations.filter((destination) => {
    const matchesSearch =
      !search ||
      `${destination.name} ${destination.location} ${destination.description}`
        .toLowerCase()
        .includes(search);
    const matchesCategory =
      !category || destination.category.toLowerCase() === category;

    return matchesSearch && matchesCategory;
  });

  response.json({ data: results });
});

app.get("/api/destinations/:id", (request, response) => {
  const destination = destinations.find(
    ({ id }) => id === Number(request.params.id),
  );

  if (!destination) {
    return response.status(404).json({
      error: "Destination not found",
    });

    app.post("/api/assistant/chat", (request, response) => {
      const message = String(request.body?.message || "").trim();

      if (!message) {
        return response.status(400).json({
          error: "A message is required.",
        });
      }

      if (message.length > 800) {
        return response.status(400).json({
          error: "Messages must be 800 characters or fewer.",
        });
      }

      return response.json({
        data: getAssistantResponse(message),
      });
    });
  }

  return response.json({ data: destination });
});

app.use((_request, response) => {
  response.status(404).json({ error: "Route not found" });
});

app.use((error, _request, response, _next) => {
  console.error(error);
  response.status(500).json({ error: "Unexpected server error" });
});

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
