import { create } from "apisauce";

const API_BASE_URL = "https://api.datathistle.com/v1";
const API_KEY = process.env.EXPO_PUBLIC_API_KEY;

const api = create({
  baseURL: API_BASE_URL,
  headers: {
    Authorization: `Bearer ${API_KEY}`,
  },
});

export const searchEvents = async (request) => {
  try {
    const response = await api.get("/search", { query: request });
    return response.data;
  } catch (error) {
    console.error("Error searching events:", error);
    throw error;
  }
};

export const getEvent = async (id) => {
  try {
    const response = await api.get(`/events/${id}`);
    const eventData = response.data;

    return {
      event_id: eventData.event_id,
      name: eventData.name,
      start_ts: eventData.schedules?.[0]?.start_ts,
      end_ts: eventData.schedules?.[0]?.end_ts,
      description: eventData.descriptions?.[0]?.description,
      place_name: eventData.schedules?.[0]?.place?.name,
      imageUrl: eventData.images?.[0]?.url,
    };
  } catch (error) {
    console.error("Error retrieving event:", error);
    throw error;
  }
};