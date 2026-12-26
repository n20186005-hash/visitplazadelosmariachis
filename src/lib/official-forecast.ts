export const forecastUrl = "https://smn.conagua.gob.mx/es/pronostico-del-tiempo-por-municipios";

export const officialForecast: Record<string, { title: string; lead: string; link: string; note: string }> = {
  "es": {
    "title": "Pronóstico oficial de Guadalajara",
    "lead": "Selecciona Jalisco y Guadalajara en el pronóstico por municipios antes de visitar la plaza.",
    "link": "Consultar el Servicio Meteorológico Nacional",
    "note": "Esta guía no obtiene datos meteorológicos automáticamente. El enlace abre el sitio oficial del Servicio Meteorológico Nacional."
  },
  "en": {
    "title": "Official forecast for Guadalajara",
    "lead": "Select Jalisco and Guadalajara in the municipal forecast before visiting the plaza.",
    "link": "Open the official Mexican weather forecast",
    "note": "This guide does not retrieve weather data automatically. The link opens the official Mexican weather service website."
  },
  "zh": {
    "title": "瓜達拉哈拉官方天氣預報",
    "lead": "出發前請在市鎮預報選擇哈利斯科州和瓜達拉哈拉。",
    "link": "查看墨西哥國家氣象局預報",
    "note": "本站不會自動取得氣象資料。點選連結後會前往墨西哥國家氣象局網站。"
  }
};
