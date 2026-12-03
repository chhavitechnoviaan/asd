export function adDimensions(location, layout="stack") {
 if (/AI Chatbot$/i.test(location)) return [400, 280];
 if (layout === "sidebar" || /HS Code Lookup|Incentive Checker|Shipment Planning/i.test(location)) return [400,250];
 if (/Freight Calculator|AI CargoMate Assistant/i.test(location) && layout !== "banner") return [400,250];
 if (/Dashboard - Dashboard$/i.test(location)) return [1200,400];
 if (/Saved|Notifications|Shipments|Documents|Invoices|Settings|Subscription|Help & Support/i.test(location)) return [1200,250];
 return [1200,300];
}
