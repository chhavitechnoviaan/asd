import {useEffect,useState} from "react";
export const DEFAULT_SITE={websiteTitle:"ASD CargoMate",companyName:"CargoMate",maintenanceMode:false,systemLogo:"",loadingLogo:"",description:"",socialUrl:"",socialLogin:{google:{enabled:false,clientId:""},facebook:{enabled:false,clientId:""}}};
export const apiBase=()=>{const raw=(import.meta.env.VITE_API_URL||"http://localhost:8000/api").replace(/\/$/,"");return raw.endsWith("/api")?raw:`${raw}/api`;};
let current = DEFAULT_SITE;
let pending;
const listeners = new Set();
export function refreshPublicConfig() {
  if (pending) return pending;
  pending = (async () => {
    try {
      const response = await fetch(`${apiBase()}/public-config`, {cache:"no-store"});
      if (!response.ok) return current;
      const body = await response.json();
      if (body?.data) {
        current = {...DEFAULT_SITE, ...body.data, maintenanceMode: body.data.maintenanceMode === true};
        listeners.forEach(fn => fn(current));
      }
    } catch (error) {
      if (error?.name !== "AbortError") console.warn("Public configuration unavailable", error);
    }
    return current;
  })().finally(() => { pending = undefined; });
  return pending;
}
export function usePublicConfig() {
  const [config,setConfig] = useState(current);
  useEffect(() => {
    listeners.add(setConfig);
    setConfig(current);
    void refreshPublicConfig();
    return () => { listeners.delete(setConfig); };
  }, []);
  return config;
}
