const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function extractCRMData(records) {
  const prompt = `
You are a CRM data extraction AI.

Convert the following CSV records into GrowEasy CRM JSON.

Rules:

1. Output ONLY valid JSON array.
2. CRM fields:

created_at
name
email
country_code
mobile_without_country_code
company
city
state
country
lead_owner
crm_status
crm_note
data_source
possession_time
description

3. Allowed crm_status:

GOOD_LEAD_FOLLOW_UP
DID_NOT_CONNECT
BAD_LEAD
SALE_DONE

4. Allowed data_source:

leads_on_demand
meridian_tower
eden_park
varah_swamy
sarjapur_plots

5. Skip records having neither email nor phone.

CSV Records:

${JSON.stringify(records)}
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.log("Gemini unavailable, using fallback mapper");

    return JSON.stringify(
      records.map((item) => ({
        created_at: new Date().toISOString(),
        name: item.name || item.Name || "",
        email: item.email || item.Email || "",
        country_code: "+91",
        mobile_without_country_code:
          item.phone || item.Phone || item.mobile || "",
        company: item.company || item.Company || "",
        city: item.city || item.City || "",
        state: item.state || item.State || "",
        country: "India",
        lead_owner: "",
        crm_status: "GOOD_LEAD_FOLLOW_UP",
        crm_note: "",
        data_source: "",
        possession_time: "",
        description: ""
      }))
    );
}
}

module.exports = {
  extractCRMData,
};